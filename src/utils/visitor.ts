const VISITOR_STORAGE_KEY = 'inixa_visitor_id'
const VISITOR_ID_RE = /^[\x21-\x7e]{8,100}$/

let memoryVisitorId: string | null = null

function generateVisitorId(): string {
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.randomUUID === 'function') {
      return crypto.randomUUID()
    }
  } catch {
    // fall through to manual generation
  }

  const bytes = new Uint8Array(16)
  try {
    if (typeof crypto !== 'undefined' && typeof crypto.getRandomValues === 'function') {
      crypto.getRandomValues(bytes)
    } else {
      for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256)
    }
  } catch {
    for (let i = 0; i < bytes.length; i += 1) bytes[i] = Math.floor(Math.random() * 256)
  }
  return Array.from(bytes, (byte) => byte.toString(16).padStart(2, '0')).join('')
}

/**
 * Stable anonymous browser ID, used only to hash a "like" so one browser gets
 * one like per product. Falls back to an in-memory ID if localStorage is blocked.
 */
export function getVisitorId(): string {
  if (memoryVisitorId) return memoryVisitorId

  try {
    const existing = window.localStorage.getItem(VISITOR_STORAGE_KEY)
    if (existing && VISITOR_ID_RE.test(existing)) {
      memoryVisitorId = existing
      return existing
    }
  } catch {
    // localStorage blocked -> use in-memory fallback below
  }

  const id = generateVisitorId()
  try {
    window.localStorage.setItem(VISITOR_STORAGE_KEY, id)
  } catch {
    // ignore storage failures
  }
  memoryVisitorId = id
  return id
}
