import { useEffect } from 'react'

/**
 * Keeps page scrolling on the browser's native GPU compositor thread
 * (zero JS wheel-hijack latency on laptop touchpads & mice) while providing
 * smooth native scrolling for in-page hash anchor navigation.
 */
export function useLenis() {
  useEffect(() => {
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches

    const onClick = (e: MouseEvent) => {
      const target = e.target as HTMLElement | null
      const anchor = target?.closest?.('a[href^="#"]') as HTMLAnchorElement | null
      if (!anchor) return
      const hash = anchor.getAttribute('href')
      if (!hash || hash.length < 2) return
      const el = document.getElementById(hash.slice(1))
      if (!el) return
      e.preventDefault()
      el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth', block: 'start' })
    }

    document.addEventListener('click', onClick)
    return () => document.removeEventListener('click', onClick)
  }, [])
}
