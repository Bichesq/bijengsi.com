'use client'

import { useState } from 'react'
import Image from 'next/image'
import { PERSONAL } from '@/lib/data'
import { MOBILE_APPS, GRID_APP_IDS, DOCK_APP_IDS } from './apps'
import AppIcon from './AppIcon'

interface HomeScreenProps {
  openApp: (id: string, e?: React.MouseEvent<HTMLElement>) => void
}

export default function HomeScreen({ openApp }: HomeScreenProps) {
  const [imgError, setImgError] = useState(false)

  return (
    <div className="m-home">
      {/* Profile widget — replaces the desktop's auto-opening About window */}
      <button className="m-widget" onClick={(e) => openApp('about', e)}>
        <span className="m-widget-avatar">
          {!imgError ? (
            <Image
              src={PERSONAL.avatar}
              alt={PERSONAL.name}
              width={54}
              height={54}
              style={{ objectFit: 'cover', borderRadius: '50%' }}
              onError={() => setImgError(true)}
              priority
            />
          ) : (
            <span style={{ fontSize: 19, fontWeight: 700, color: '#fff' }}>DB</span>
          )}
        </span>
        <span style={{ minWidth: 0 }}>
          <span className="m-widget-name" style={{ display: 'block' }}>{PERSONAL.name}</span>
          <span className="m-widget-title" style={{ display: 'block' }}>{PERSONAL.title}</span>
          <span className="m-widget-status">
            <span className="status-dot" />
            Available for work
          </span>
        </span>
      </button>

      {/* Springboard grid */}
      <div className="m-grid">
        {GRID_APP_IDS.map((id, i) => (
          <AppIcon
            key={id}
            def={MOBILE_APPS[id]}
            onOpen={openApp}
            delay={0.16 + i * 0.05}
          />
        ))}
      </div>

      {/* Dock */}
      <div className="m-dock">
        {DOCK_APP_IDS.map((id) => (
          <AppIcon key={id} def={MOBILE_APPS[id]} onOpen={openApp} inDock />
        ))}
      </div>
    </div>
  )
}
