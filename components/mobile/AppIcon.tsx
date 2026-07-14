'use client'

import type { MobileAppDef } from './apps'

interface AppIconProps {
  def: MobileAppDef
  onOpen: (id: string, e: React.MouseEvent<HTMLElement>) => void
  /** Dock icons have no label, like real iOS */
  inDock?: boolean
  /** Wake-animation stagger (seconds); only visible during boot */
  delay?: number
}

export default function AppIcon({ def, onOpen, inDock = false, delay = 0 }: AppIconProps) {
  return (
    <button
      className="m-icon"
      style={delay ? { animationDelay: `${delay}s` } : undefined}
      onClick={(e) => onOpen(def.id, e)}
      aria-label={`Open ${def.label}`}
    >
      <span className="m-icon-tile" style={{ background: def.gradient }}>
        <def.Icon size={28} strokeWidth={1.6} />
      </span>
      {!inDock && <span className="m-icon-label">{def.label}</span>}
    </button>
  )
}
