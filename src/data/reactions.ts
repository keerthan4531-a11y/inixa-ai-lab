export type FeedbackCategory = 'bug' | 'feature' | 'general'
export type LikeAction = 'like' | 'unlike'

export interface FeedbackPayload {
  productId: string
  rating?: number | null
  category: FeedbackCategory
  message: string
  name?: string
  email?: string
  website?: string
}

export interface FeedbackResponse {
  success: boolean
  id?: string | null
}

export interface LikeToggleResult {
  count: number
  liked: boolean
}

const LIKED_STORAGE_KEY = 'inixa_liked_products'

function readLikedIds(): string[] {
  if (typeof window === 'undefined') return []
  try {
    const raw = window.localStorage.getItem(LIKED_STORAGE_KEY)
    if (!raw) return []
    const parsed = JSON.parse(raw)
    return Array.isArray(parsed)
      ? parsed.filter((value): value is string => typeof value === 'string')
      : []
  } catch {
    return []
  }
}

function writeLikedIds(ids: string[]): void {
  if (typeof window === 'undefined') return
  try {
    window.localStorage.setItem(LIKED_STORAGE_KEY, JSON.stringify(ids))
  } catch {
    // localStorage blocked/full -> session state still works in the hook
  }
}

export function isProductLiked(productId: string): boolean {
  return readLikedIds().includes(productId)
}

export function setProductLiked(productId: string, liked: boolean): void {
  const current = readLikedIds()
  const next = liked
    ? Array.from(new Set([...current, productId]))
    : current.filter((id) => id !== productId)
  writeLikedIds(next)
}

async function readErrorMessage(res: Response, fallback: string): Promise<string> {
  try {
    const data = await res.json()
    if (data && typeof data.error === 'string' && data.error.trim()) {
      return data.error
    }
  } catch {
    // non-JSON error response
  }
  return fallback
}

export async function fetchLikeCounts(signal?: AbortSignal): Promise<Record<string, number>> {
  let res: Response
  try {
    res = await fetch('/api/likes', {
      method: 'GET',
      headers: { Accept: 'application/json' },
      signal,
    })
  } catch {
    throw new Error('Could not load likes right now.')
  }

  if (!res.ok) {
    throw new Error(await readErrorMessage(res, 'Could not load likes right now.'))
  }

  const data = await res.json().catch(() => null)
  const rawCounts = data && typeof data === 'object' ? data.counts : null
  if (!rawCounts || typeof rawCounts !== 'object') {
    throw new Error('Likes response was not in the expected format.')
  }

  const counts: Record<string, number> = {}
  for (const [productId, value] of Object.entries(rawCounts)) {
    const numeric = Number(value)
    if (Number.isFinite(numeric) && numeric >= 0) {
      counts[productId] = Math.floor(numeric)
    }
  }
  return counts
}

export async function toggleLike(
  productId: string,
  action: LikeAction,
  visitorId: string,
): Promise<LikeToggleResult> {
  let res: Response
  try {
    res = await fetch('/api/likes', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify({ productId, action, visitorId }),
    })
  } catch {
    throw new Error('Could not save your like. Please check your connection and try again.')
  }

  if (!res.ok) {
    throw new Error(await readErrorMessage(res, 'Could not save your like. Please try again.'))
  }

  const data = await res.json().catch(() => null)
  const count = Number(data?.count)
  if (!data || !Number.isFinite(count) || count < 0) {
    throw new Error('Likes response was not in the expected format.')
  }

  return {
    count: Math.floor(count),
    liked: Boolean(data.liked),
  }
}

export async function submitFeedback(payload: FeedbackPayload): Promise<FeedbackResponse> {
  let res: Response
  try {
    res = await fetch('/api/feedback', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json', Accept: 'application/json' },
      body: JSON.stringify(payload),
    })
  } catch {
    throw new Error('Could not send your feedback. Please check your connection and try again.')
  }

  if (!res.ok) {
    throw new Error(await readErrorMessage(res, 'Could not send your feedback. Please try again.'))
  }

  const data = await res.json().catch(() => null)
  return {
    success: true,
    id: data && typeof data.id === 'string' ? data.id : null,
  }
}
