export const config = {
  runtime: 'edge',
}

const PRODUCT_ID_RE = /^[a-z0-9-]{1,64}$/
const VISITOR_ID_RE = /^[\x21-\x7e]{8,100}$/

const RATE_LIMIT_MAX = 60
const RATE_LIMIT_WINDOW_MS = 60 * 1000
const rateBuckets = new Map()

const CORS_HEADERS = {
  'Access-Control-Allow-Origin': '*',
  'Access-Control-Allow-Methods': 'GET, POST, OPTIONS',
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

// Best-effort, per-instance rate limit. Enough to stop casual abuse/spam loops.
function checkRateLimit(req) {
  const now = Date.now()
  if (rateBuckets.size > 2000) {
    for (const [key, bucket] of rateBuckets) {
      if (bucket.resetAt <= now) rateBuckets.delete(key)
    }
  }

  const key = `likes:${getClientIp(req)}`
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

async function logSupabaseError(label, res) {
  let detail = ''
  try {
    detail = (await res.text()).slice(0, 300)
  } catch {
    // ignore body read errors
  }
  console.error(`[api/likes] ${label} failed (${res.status}): ${detail}`)
}

async function sha256Hex(value) {
  const digest = await crypto.subtle.digest('SHA-256', new TextEncoder().encode(value))
  return Array.from(new Uint8Array(digest), (byte) => byte.toString(16).padStart(2, '0')).join('')
}

async function fetchCounts(cfg) {
  const res = await fetch(`${cfg.url}/rest/v1/rpc/get_like_counts`, {
    method: 'POST',
    headers: supabaseHeaders(cfg, { 'Content-Type': 'application/json' }),
    body: '{}',
  })
  if (!res.ok) {
    await logSupabaseError('get_like_counts', res)
    throw new Error(`get_like_counts failed (${res.status})`)
  }

  let rows
  try {
    rows = await res.json()
  } catch {
    throw new Error('get_like_counts returned invalid JSON')
  }

  const counts = {}
  if (Array.isArray(rows)) {
    for (const row of rows) {
      if (!row || typeof row.product_id !== 'string') continue
      const likes = Number(row.likes)
      if (Number.isFinite(likes) && likes > 0) counts[row.product_id] = Math.floor(likes)
    }
  }
  return counts
}

export default async function handler(req) {
  if (req.method === 'OPTIONS') {
    return new Response(null, { status: 204, headers: CORS_HEADERS })
  }

  if (req.method !== 'GET' && req.method !== 'POST') {
    return json({ error: 'Method not allowed.' }, 405, { Allow: 'GET, POST, OPTIONS' })
  }

  const limit = checkRateLimit(req)
  if (!limit.ok) {
    return json(
      { error: 'Too many requests. Please slow down and try again shortly.' },
      429,
      { 'Retry-After': String(limit.retryAfter) },
    )
  }

  const cfg = getSupabaseConfig()
  if (!cfg) {
    console.error('[api/likes] Missing SUPABASE_URL or SUPABASE_SERVICE_ROLE_KEY')
    return json({ error: 'Likes are not configured yet. Please try again later.' }, 503)
  }

  if (req.method === 'GET') {
    try {
      const counts = await fetchCounts(cfg)
      return json({ counts })
    } catch (err) {
      console.error('[api/likes] GET failed:', err instanceof Error ? err.message : err)
      return json({ error: 'Likes are temporarily unavailable. Please try again.' }, 502)
    }
  }

  // ---- POST: like / unlike -------------------------------------------------
  const contentLength = Number(req.headers.get('content-length') || 0)
  if (contentLength > 4096) {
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

  const productId = typeof body.productId === 'string' ? body.productId.trim() : ''
  const action = body.action
  const visitorId = typeof body.visitorId === 'string' ? body.visitorId.trim() : ''

  if (!PRODUCT_ID_RE.test(productId)) {
    return json({ error: 'Invalid productId.' }, 400)
  }
  if (action !== 'like' && action !== 'unlike') {
    return json({ error: 'Invalid action. Use "like" or "unlike".' }, 400)
  }
  if (!VISITOR_ID_RE.test(visitorId)) {
    return json({ error: 'Invalid visitorId.' }, 400)
  }

  const salt = process.env.LIKE_HASH_SALT || ''
  if (!salt) {
    console.error('[api/likes] Missing LIKE_HASH_SALT')
    return json({ error: 'Likes are not configured yet. Please try again later.' }, 503)
  }

  try {
    const likerId = await sha256Hex(`${salt}${visitorId}`)

    if (action === 'like') {
      const res = await fetch(
        `${cfg.url}/rest/v1/product_likes?on_conflict=product_id,liker_id`,
        {
          method: 'POST',
          headers: supabaseHeaders(cfg, {
            'Content-Type': 'application/json',
            Prefer: 'resolution=merge-duplicates,return=minimal',
          }),
          body: JSON.stringify({ product_id: productId, liker_id: likerId }),
        },
      )
      if (!res.ok) {
        await logSupabaseError('like upsert', res)
        return json({ error: 'Unable to save your like right now. Please try again.' }, 502)
      }
    } else {
      const query =
        `product_id=eq.${encodeURIComponent(productId)}` +
        `&liker_id=eq.${encodeURIComponent(likerId)}`
      const res = await fetch(`${cfg.url}/rest/v1/product_likes?${query}`, {
        method: 'DELETE',
        headers: supabaseHeaders(cfg, { Prefer: 'return=minimal' }),
      })
      if (!res.ok) {
        await logSupabaseError('unlike delete', res)
        return json({ error: 'Unable to remove your like right now. Please try again.' }, 502)
      }
    }

    const counts = await fetchCounts(cfg)
    return json({ count: counts[productId] ?? 0, liked: action === 'like' })
  } catch (err) {
    console.error('[api/likes] POST failed:', err instanceof Error ? err.message : err)
    return json({ error: 'Unable to update likes right now. Please try again.' }, 502)
  }
}
