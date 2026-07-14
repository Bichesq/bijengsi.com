'use client'

import { LuSparkles } from 'react-icons/lu'
import { useClock } from '@/hooks/useClock'

interface MenuBarProps {
  openWindow: (id: string) => void
}

export default function MenuBar({ openWindow }: MenuBarProps) {
  const time = useClock()

  return (
    <div className="mb">
      <span className="mb-logo">
        <LuSparkles size={11} style={{ display: 'inline', verticalAlign: 'middle', marginRight: 5 }} />
        Deodatus Bijengsi
      </span>
      <span className="mb-item" onClick={() => openWindow('about')}>About</span>
      <span className="mb-item" onClick={() => openWindow('projects')}>Projects</span>
      <span className="mb-item" onClick={() => openWindow('skills')}>Skills</span>
      <span className="mb-item" onClick={() => openWindow('terminal')}>Terminal</span>

      <div className="mb-right">
        <div className="mb-status">
          <span className="status-dot" />
          <span>Available for work</span>
        </div>
        <span className="mb-clock">{time}</span>
      </div>
    </div>
  )
}
