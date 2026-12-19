export const config = {
  runtime: 'edge',
}

const PRODUCT_ID_RE = /^[a-z0-9-]{1,64}$/
const CATEGORIES = new Set(['bug', 'feature', 'general'])
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/

const RATE_LIMIT_MAX = 5
const RATE_LIMIT_WINDOW_MS = 10 * 60 * 1000
const rateBuckets = new Map()

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'POST, OPTIONS',
  'Access-Control-Allow-Headers': 'Content-Type',
  'Access-Control-Max-Age': '86400',
}

function json(data, status = 200, extraHeaders = {}) {
  return new Response(JSON.stringify(data), {
    status,
    headers: {
      'Content-Type': 'application/json; charset=utf-8',
      'Cache-Control': 'no-store',
      'X-Content-Type-Options': 'nosniff',
      ...CORS_HEADERS,
      ...extraHeaders,
    },
  })
}

function getClientIp(req) {
  const forwarded = req.headers.get('x-forwarded-for')
  if (forwarded) return forwarded.split(',')[0].trim()
  return req.headers.get('x-real-ip') || req.headers.get('cf-connecting-ip') || 'unknown'
}

// Best-effort, per-instance rate limit: max 5 feedback submissions per 10 min / IP.
function checkRateLimit(req) {
  const now = Date.now()
  if (rateBuckets.size > 2000) {
    for (const [key, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(key)
    }
  }

  const key = `feedback:${getClientIp(req)}`
  let bucket = rateBuckets.get(key)
  if (!bucket || bucket.resetAt <= now) {
    bucket = { count: 0, resetAt: now + RATE_LIMIT_WINDOW_MS }
    rateBuckets.set(key, bucket)
  }

  if (bucket.count >= RATE_LIMIT_MAX) {
    return { ok: false, retryAfter: Math.max(1, Math.ceil((bucket.resetAt - now) / 1000)) }
  }

  bucket.count += 1
  return { ok: true }
}

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL || '').replace(/\/+$/, '')
  const key = process.env.SUPABASE_SERVICE_ROLE_KEY || ''
  if (!url || !key) return null
  return { url, key }
}

function supabaseHeaders(cfg, extra = {}) {
  return {
    apikey: cfg.key,
    Authorization: `Bearer ${cfg.key}`,
    ...extra,
  }
}

function cleanMultiline(value) {
  return value.replace(/\u0000/g, '').trim()
}

function cleanSingleLine(value) {
  return value.replace(/[\u0000-\u001f\u007f]+/g, ' ').replace(/\s+/g, ' ').trim()
}

async function logSupabaseError(label, res) {
  let detail = ''
  try {
    detail = (await res.text()).slice(0, 300)
  } catch {
    // ignore body read errors
  }
  console.error(`[api/feedback] ${label} failed (${res.status}): ${detail}`)
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS })
  }

  if (req.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405, { Allow: 'POST, OPTIONS' })
  }

  const limit = checkRateLimit(req)
  if (!limit.ok) {
    return json(
      { error: 'Too many feedback submissions. Please try again in a few minutes.' },
      429,
      { 'Retry-After': String(limit.retryAfter) },
    )
  }

  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > 20000) {
    return json({ error: 'Request body is too large.' }, 413)
  }

  let body
  try {
    body = await req.json()
  } catch {
    return json({ error: 'Invalid JSON body.' }, 400)
  }
  if (!body || typeof body !== 'object' || Array.isArray(body)) {
    return json({ error: 'Invalid request body.' }, 400)
  }

  // Honeypot: real users never fill this hidden field.
  if (typeof body.website === 'string' && body.website.trim() !== '') {
    return json({ error: 'Invalid submission.' }, 400)
  }
  if (body.website !== undefined && body.website !== null && typeof body.website !== 'string') {
    return json({ error: 'Invalid submission.' }, 400)
  }

  const productId = typeof body.productId === 'string' ? body.productId.trim() : ''
  if (!PRODUCT_ID_RE.test(productId)) {
    return json({ error: 'Invalid productId.' }, 400)
  }

  const category = body.category === undefined ? 'general' : body.category
  if (typeof category !== 'string' || !CATEGORIES.has(category)) {
    return json({ error: 'Invalid category. Use "bug", "feature", or "general".' }, 400)
  }

  const rawMessage = typeof body.message === 'string' ? cleanMultiline(body.message) : ''
  if (rawMessage.length < 5 || rawMessage.length > 2000) {
    return json({ error: 'Message must be between 5 and 2000 characters.' }, 400)
  }

  // Rating is required for product feedback; general contact dispatches may omit it.
  let rating = null
  const rawRating = body.rating
  if (rawRating !== undefined && rawRating !== null && rawRating !== '') {
    let parsedRating = NaN
    if (typeof rawRating === 'number') parsedRating = rawRating
    else if (typeof rawRating === 'string' && rawRating.trim() !== '') parsedRating = Number(rawRating)

    if (!Number.isInteger(parsedRating) || parsedRating < 1 || parsedRating > 5) {
      return json({ error: 'Rating must be a whole number from 1 to 5.' }, 400)
    }
    rating = parsedRating
  } else if (productId !== 'general') {
    return json({ error: 'Please choose a rating from 1 to 5.' }, 400)
  }

  let name = null
  if (body.name !== undefined && body.name !== null) {
    if (typeof body.name !== 'string') return json({ error: 'Invalid name.' }, 400)
    name = cleanSingleLine(body.name)
    if (name.length > 80) return json({ error: 'Name must be 80 characters or fewer.' }, 400)
    if (!name) name = null
  }

  let email = null
  if (body.email !== undefined && body.email !== null) {
    if (typeof body.email !== 'string') return json({ error: 'Invalid email address.' }, 400)
    email = cleanSingleLine(body.email).toLowerCase()
    if (email.length > 120) return json({ error: 'Email must be 120 characters or fewer.' }, 400)
    if (!email) {
      email = null
    } else if (!EMAIL_RE.test(email)) {
      return json({ error: 'Please enter a valid email address.' }, 400)
    }
  }

  const cfg = getSupabaseConfig()
  if (!cfg) {
    console.error('[api/feedback] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
    return json({ error: 'Feedback is not configured yet. Please try again later.' }, 503)
  }

  try {
    const res = await fetch(`${cfg.url}/rest/v1/product_feedback`, {
      method: 'POST',
      headers: supabaseHeaders(cfg, {
        'Content-Type': 'application/json',
        Prefer: 'return=representation',
      }),
      body: JSON.stringify({
        product_id: productId,
        rating,
        category,
        message: rawMessage,
        name,
        email,
      }),
    })

    if (!res.ok) {
      await logSupabaseError('feedback insert', res)
      return json({ error: 'Unable to save your feedback right now. Please try again.' }, 502)
    }

    let id = null
    try {
      const rows = await res.json()
      const row = Array.isArray(rows) ? rows[0] : rows
      if (row && typeof row.id === 'string') id = row.id
    } catch {
      // Row was inserted; the id is only a convenience for the client.
    }

    return json({ success: true, id }, 201)
  } catch (err) {
    console.error('[api/feedback] POST failed:', err instanceof Error ? err.message : err)
    return json({ error: 'Unable to save your feedback right now. Please try again.' }, 502)
  }
}
