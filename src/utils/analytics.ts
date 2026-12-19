import { track } from '@vercel/analytics'

type AnalyticsValue = string | number | boolean | null | undefined

/**
 * Safe wrapper around Vercel Web Analytics custom events.
 * Analytics must never break a user action, so all failures are swallowed.
 */
export function trackEvent(name: string, props?: Record<string, AnalyticsValue>): void {
  if (typeof window === 'undefined') return

  try {
    if (!props) {
      track(name)
      return
    }

    const clean: Record<string, string | number | boolean | null> = {}
    for (const [key, value] of Object.entries(props)) {
      if (value !== undefined) clean[key] = value
    }
    track(name, clean)
  } catch {
    // ignore analytics failures (ad blockers, offline, etc.)
  }
}
