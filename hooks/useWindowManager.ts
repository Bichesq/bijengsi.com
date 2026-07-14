'use client'

import { useState, useCallback } from 'react'

export interface WindowPosition {
  x: number
  y: number
}

interface WindowState {
  open: boolean
  zIndex: number
  position: WindowPosition
}

type WindowRecord = Record<string, WindowState>

let zCounter = 10

const DEFAULT_POSITIONS: Record<string, WindowPosition> = {
  about:    { x: 90,  y: 68  },
  projects: { x: 280, y: 88  },
  skills:   { x: 520, y: 100 },
  terminal: { x: 170, y: 190 },
  contact:  { x: 380, y: 140 },
  cv:       { x: 200, y: 60  },
  uses:     { x: 340, y: 100 },
  blog:     { x: 280, y: 120 },
}

function buildInitial(openIds: string[]): WindowRecord {
  const record: WindowRecord = {}
  const ids = Object.keys(DEFAULT_POSITIONS)
  ids.forEach((id) => {
    record[id] = {
      open: openIds.includes(id),
      zIndex: openIds.includes(id) ? ++zCounter : 1,
      position: { ...DEFAULT_POSITIONS[id] },
    }
  })
  return record
}

export function useWindowManager(defaultOpen: string[] = ['about']) {
  const [windows, setWindows] = useState<WindowRecord>(() => buildInitial(defaultOpen))

  const openWindow = useCallback((id: string) => {
    setWindows((prev) => {
      const next = { ...prev }
      const z = ++zCounter
      if (next[id]) {
        next[id] = { ...next[id], open: true, zIndex: z }
      } else {
        next[id] = {
          open: true,
          zIndex: z,
          position: DEFAULT_POSITIONS[id] ?? { x: 120, y: 120 },
        }
      }
      return next
    })
  }, [])

  const closeWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (!prev[id]) return prev
      return { ...prev, [id]: { ...prev[id], open: false } }
    })
  }, [])

  const focusWindow = useCallback((id: string) => {
    setWindows((prev) => {
      if (!prev[id]) return prev
      const z = ++zCounter
      return { ...prev, [id]: { ...prev[id], zIndex: z } }
    })
  }, [])

  const moveWindow = useCallback((id: string, x: number, y: number) => {
    setWindows((prev) => {
      if (!prev[id]) return prev
      return { ...prev, [id]: { ...prev[id], position: { x, y } } }
    })
  }, [])

  const isOpen = useCallback((id: string) => !!windows[id]?.open, [windows])

  const getZIndex = useCallback((id: string) => windows[id]?.zIndex ?? 1, [windows])

  const getPosition = useCallback(
    (id: string): WindowPosition =>
      windows[id]?.position ?? DEFAULT_POSITIONS[id] ?? { x: 120, y: 120 },
    [windows]
  )

  return { openWindow, closeWindow, focusWindow, isOpen, getZIndex, moveWindow, getPosition }
}
