'use client'

import { useState, useEffect } from 'react'

// Phones: narrow viewports, plus touch-first devices up to tablet size.
// ≥768px with a fine pointer (desktops, iPads with trackpads) gets the macOS shell.
const QUERIES = [
  '(max-width: 767px)',
  '(pointer: coarse) and (max-width: 1023px)',
]

/**
 * Returns null on the server / first render (viewport unknown until mount),
 * then true for phone-sized or touch-first viewports, false otherwise.
 * Re-evaluates on resize and orientation change via matchMedia listeners.
 */
export function useIsMobile(): boolean | null {
  const [isMobile, setIsMobile] = useState<boolean | null>(null)

  useEffect(() => {
    const mqls = QUERIES.map(q => window.matchMedia(q))
    const update = () => setIsMobile(mqls.some(m => m.matches))
    update()
    mqls.forEach(m => m.addEventListener('change', update))
    return () => mqls.forEach(m => m.removeEventListener('change', update))
  }, [])

  return isMobile
}
