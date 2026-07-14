'use client'

import { useRef, useState, useEffect, useCallback } from 'react'

interface WindowProps {
  id: string
  title: string
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
  children: React.ReactNode
  className?: string
  /** Keep the window horizontally centred in the viewport until the user drags or resizes it */
  keepCenteredX?: boolean
}

type ResizeDir = 'n' | 's' | 'e' | 'w' | 'ne' | 'nw' | 'se' | 'sw'

const CURSORS: Record<ResizeDir, string> = {
  n: 'n-resize', s: 's-resize', e: 'e-resize', w: 'w-resize',
  ne: 'ne-resize', nw: 'nw-resize', se: 'se-resize', sw: 'sw-resize',
}

// Edge + corner handles (transparent, positioned inside the border)
const HANDLES: { dir: ResizeDir; style: React.CSSProperties }[] = [
  { dir: 'n',  style: { top: 0,    left: 14,   right: 14,   height: 6  } },
  { dir: 's',  style: { bottom: 0, left: 14,   right: 14,   height: 6  } },
  { dir: 'e',  style: { right: 0,  top: 14,    bottom: 14,  width: 6   } },
  { dir: 'w',  style: { left: 0,   top: 14,    bottom: 14,  width: 6   } },
  { dir: 'nw', style: { top: 0,    left: 0,    width: 14,   height: 14 } },
  { dir: 'ne', style: { top: 0,    right: 0,   width: 14,   height: 14 } },
  { dir: 'sw', style: { bottom: 0, left: 0,    width: 14,   height: 14 } },
  { dir: 'se', style: { bottom: 0, right: 0,   width: 14,   height: 14 } },
]

export default function Window({
  id,
  title,
  isOpen,
  zIndex,
  defaultPosition,
  onClose,
  onFocus,
  children,
  className = '',
  keepCenteredX = false,
}: WindowProps) {
  const winRef = useRef<HTMLDivElement>(null)

  const [pos, setPos]           = useState(defaultPosition)
  // Size is null until we read it from the DOM after first mount
  const [size, setSize]         = useState<{ w: number; h: number } | null>(null)
  const [minimized, setMin]     = useState(false)
  const [opening, setOpening]   = useState(false)

  // Saved state before maximise
  const prevState = useRef<{ pos: typeof pos; size: { w: number; h: number } } | null>(null)

  // Drag refs
  const dragging    = useRef(false)
  const dragOffset  = useRef({ x: 0, y: 0 })

  // Resize refs
  const resizing    = useRef(false)
  const resizeDir   = useRef<ResizeDir>('se')
  const resizeStart = useRef({ mx: 0, my: 0, w: 0, h: 0, x: 0, y: 0 })

  // Once the user moves/resizes the window, auto-centering stops
  const userMoved = useRef(false)

  // ── Read initial size from CSS class once the window is open ──
  // Measuring while closed (display: none) would capture 0×0 and the
  // CSS min-width/min-height would clamp every window to 320×200.
  useEffect(() => {
    if (isOpen && !size && winRef.current) {
      const { width, height } = winRef.current.getBoundingClientRect()
      if (width > 0 && height > 0) setSize({ w: width, h: height })
    }
  }, [isOpen, size])

  // ── Sync default position until the window first opens ───────
  // (the page may reposition a window client-side, e.g. centering,
  // before its first open; after that the user's dragging owns pos)
  const posInit = useRef(false)
  useEffect(() => {
    if (!posInit.current) setPos(defaultPosition)
    if (isOpen) posInit.current = true
  }, [defaultPosition, isOpen])

  // ── Keep horizontally centred until the user takes over ──────
  useEffect(() => {
    if (!keepCenteredX || !isOpen) return
    function center() {
      if (userMoved.current) return
      const w = size?.w ?? winRef.current?.getBoundingClientRect().width ?? 0
      if (w > 0) setPos(p => ({ ...p, x: Math.max(12, Math.round((window.innerWidth - w) / 2)) }))
    }
    center()
    window.addEventListener('resize', center)
    return () => window.removeEventListener('resize', center)
  }, [keepCenteredX, isOpen, size?.w])

  // ── Play opening animation when window goes from closed → open ─
  const prevOpen = useRef(isOpen)
  useEffect(() => {
    if (isOpen && !prevOpen.current) {
      setOpening(true)
      const t = setTimeout(() => setOpening(false), 380)
      return () => clearTimeout(t)
    }
    prevOpen.current = isOpen
  }, [isOpen])

  // ── Mouse event handlers ─────────────────────────────────────
  const onTitleDown = useCallback((e: React.MouseEvent) => {
    if ((e.target as HTMLElement).closest('.tl')) return
    e.preventDefault()
    onFocus()
    dragging.current = true
    dragOffset.current = { x: e.clientX - pos.x, y: e.clientY - pos.y }
  }, [pos, onFocus])

  const onResizeDown = useCallback((e: React.MouseEvent, dir: ResizeDir) => {
    e.preventDefault()
    e.stopPropagation()
    onFocus()
    if (!size) return
    userMoved.current = true
    resizing.current = true
    resizeDir.current = dir
    resizeStart.current = { mx: e.clientX, my: e.clientY, w: size.w, h: size.h, x: pos.x, y: pos.y }
  }, [size, pos, onFocus])

  useEffect(() => {
    function onMove(e: MouseEvent) {
      if (dragging.current) {
        userMoved.current = true
        setPos({
          x: Math.max(0, e.clientX - dragOffset.current.x),
          y: Math.max(28, e.clientY - dragOffset.current.y),
        })
      }
      if (resizing.current) {
        const { mx, my, w, h, x, y } = resizeStart.current
        const dx = e.clientX - mx
        const dy = e.clientY - my
        const dir = resizeDir.current
        const minW = 320, minH = 200
        let nw = w, nh = h, nx = x, ny = y

        if (dir.includes('e')) nw = Math.max(minW, w + dx)
        if (dir.includes('s')) nh = Math.max(minH, h + dy)
        if (dir.includes('w')) { nw = Math.max(minW, w - dx); nx = x + (w - nw) }
        if (dir.includes('n')) { nh = Math.max(minH, h - dy); ny = Math.max(28, y + (h - nh)) }

        setSize({ w: nw, h: nh })
        setPos({ x: nx, y: ny })
      }
    }
    function onUp() { dragging.current = false; resizing.current = false }

    document.addEventListener('mousemove', onMove)
    document.addEventListener('mouseup', onUp)
    return () => {
      document.removeEventListener('mousemove', onMove)
      document.removeEventListener('mouseup', onUp)
    }
  }, [])

  // ── Traffic light handlers ───────────────────────────────────
  function handleMinimize(e: React.MouseEvent) {
    e.stopPropagation()
    setMin(m => !m)
  }

  function handleMaximize(e: React.MouseEvent) {
    e.stopPropagation()
    userMoved.current = true
    if (prevState.current) {
      // Restore
      setPos(prevState.current.pos)
      setSize(prevState.current.size)
      prevState.current = null
    } else {
      // Save current and expand to ~75% viewport
      prevState.current = { pos: { ...pos }, size: size ?? { w: 600, h: 460 } }
      const vw = window.innerWidth
      const vh = window.innerHeight - 28 - 80 // minus menubar and dock
      const nw = Math.round(vw * 0.75)
      const nh = Math.round(vh * 0.78)
      setSize({ w: nw, h: nh })
      setPos({
        x: Math.round((vw - nw) / 2),
        y: Math.round(28 + (vh - nh) / 2),
      })
    }
    setMin(false)
  }

  // ── Render ───────────────────────────────────────────────────
  const inlineSize = size
    ? { width: size.w, height: minimized ? 40 : size.h }
    : {}

  return (
    <div
      id={`win-${id}`}
      ref={winRef}
      className={`win ${className}${opening ? ' win-opening' : ''}`}
      style={{
        left: pos.x,
        top: pos.y,
        zIndex,
        display: isOpen ? 'flex' : 'none',
        ...inlineSize,
      }}
      onMouseDown={onFocus}
    >
      {/* Title bar */}
      <div className="tb" onMouseDown={onTitleDown}>
        <div className="tls">
          <div className="tl tl-red"    onClick={(e) => { e.stopPropagation(); onClose() }} title="Close" />
          <div className="tl tl-yellow" onClick={handleMinimize} title={minimized ? 'Restore' : 'Minimise'} />
          <div className="tl tl-green"  onClick={handleMaximize} title={prevState.current ? 'Restore' : 'Maximise'} />
        </div>
        <span className="tb-title">{title}</span>
        <div style={{ width: 52 }} />
      </div>

      {/* Content — hidden when minimised */}
      {!minimized && children}

      {/* Resize handles — invisible, cursor-only */}
      {size && !minimized && HANDLES.map(h => (
        <div
          key={h.dir}
          style={{ position: 'absolute', zIndex: 20, cursor: CURSORS[h.dir], ...h.style }}
          onMouseDown={e => onResizeDown(e, h.dir)}
        />
      ))}
    </div>
  )
}
