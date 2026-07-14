'use client'

import {
  LuUser, LuFolder, LuZap, LuTerminal,
  LuMail, LuFileText, LuWrench, LuPencil,
} from 'react-icons/lu'
import type { IconType } from 'react-icons'

interface DockItem {
  id: string
  Icon: IconType
  label: string
}

const DOCK_ITEMS: DockItem[] = [
  { id: 'about',    Icon: LuUser,     label: 'About'    },
  { id: 'projects', Icon: LuFolder,   label: 'Projects' },
  { id: 'skills',   Icon: LuZap,      label: 'Skills'   },
  { id: 'terminal', Icon: LuTerminal, label: 'Terminal' },
  { id: 'contact',  Icon: LuMail,     label: 'Contact'  },
  { id: 'cv',       Icon: LuFileText, label: 'CV'       },
  { id: 'uses',     Icon: LuWrench,   label: 'Uses'     },
  { id: 'blog',     Icon: LuPencil,   label: 'Blog'     },
]

interface DockProps {
  openWindow: (id: string) => void
  isOpen: (id: string) => boolean
  onFirstClick?: () => void
}

export default function Dock({ openWindow, isOpen, onFirstClick }: DockProps) {
  return (
    <div className="dock">
      {DOCK_ITEMS.map(({ id, Icon, label }) => (
        <div
          key={id}
          className="di"
          onClick={() => {
            openWindow(id)
            onFirstClick?.()
          }}
          title={label}
        >
          <div className="di-icon">
            <Icon size={26} strokeWidth={1.4} />
          </div>
          <span className="di-label">{label}</span>
          <span className={`di-dot${isOpen(id) ? ' active' : ''}`} />
        </div>
      ))}
    </div>
  )
}
