import { useCallback, useEffect, useRef, useState } from 'react'
import {
  fetchLikeCounts,
  isProductLiked,
  setProductLiked,
  toggleLike,
  type LikeAction,
} from '../data/reactions'
import { getVisitorId } from '../utils/visitor'
import { trackEvent } from '../utils/analytics'

export interface UseProductLikesResult {
  count: number | null
  liked: boolean
  pending: boolean
  error: string | null
  toggle: () => Promise<void>
}

export function useProductLikes(productId: string): UseProductLikesResult {
  const [count, setCount] = useState<number | null>(null)
  const [liked, setLiked] = useState<boolean>(() => isProductLiked(productId))
  const [pending, setPending] = useState(false)
  const [error, setError] = useState<string | null>(null)

  const versionRef = useRef(0)
  const pendingRef = useRef(false)
  const activeProductRef = useRef(productId)
  activeProductRef.current = productId

  useEffect(() => {
    versionRef.current += 1
    const version = versionRef.current

    pendingRef.current = false
    setPending(false)
    setCount(null)
    setLiked(isProductLiked(productId))
    setError(null)

    fetchLikeCounts()
      .then((counts) => {
        if (versionRef.current !== version) return
        setCount(counts[productId] ?? 0)
      })
      .catch(() => {
        if (versionRef.current !== version) return
        setCount(0)
        setError('Likes are unavailable right now.')
      })

    return () => {
      versionRef.current += 1
    }
  }, [productId])

  const toggle = useCallback(async () => {
    if (pendingRef.current || count === null) return

    const version = versionRef.current
    const requestProductId = productId
    const previousLiked = liked
    const previousCount = count
    const nextLiked = !previousLiked
    const action: LikeAction = nextLiked ? 'like' : 'unlike'

    pendingRef.current = true
    setPending(true)
    setError(null)
    setLiked(nextLiked)
    setCount(Math.max(0, previousCount + (nextLiked ? 1 : -1)))

    try {
      const result = await toggleLike(requestProductId, action, getVisitorId())
      if (versionRef.current !== version || activeProductRef.current !== requestProductId) return

      setLiked(result.liked)
      setCount(result.count)
      setProductLiked(requestProductId, result.liked)
      trackEvent(result.liked ? 'product_like' : 'product_unlike', { productId: requestProductId })
    } catch (err) {
      if (versionRef.current !== version || activeProductRef.current !== requestProductId) return

      setLiked(previousLiked)
      setCount(previousCount)
      setError(
        err instanceof Error && err.message
          ? err.message
          : 'Could not save your like. Please try again.',
      )
    } finally {
      if (versionRef.current === version) {
        pendingRef.current = false
        setPending(false)
      }
    }
  }, [count, liked, productId])

  return { count, liked, pending, error, toggle }
}
