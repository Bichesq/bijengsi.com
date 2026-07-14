'use client'

import { useState, useRef, useEffect, useCallback } from 'react'
import { MOBILE_APPS } from './apps'
import StatusBar from './StatusBar'
import HomeScreen from './HomeScreen'
import MobileApp from './MobileApp'

const CLOSE_MS = 260

export default function MobileShell() {
  // Short "wake" instead of the desktop's 1.6s boot
  const [booted, setBooted] = useState(false)
  const [activeApp, setActiveApp] = useState<string | null>(null)
  const [closing, setClosing] = useState(false)
  // Where the zoom animation grows from — centre of the tapped icon
  const [origin, setOrigin] = useState('50% 85%')
  const closeTimer = useRef<ReturnType<typeof setTimeout> | null>(null)
  const shellRef = useRef<HTMLDivElement>(null)

  // The browser can scroll the overflow-hidden shell programmatically
  // (input focus, scrollIntoView); undo any stray offset on app switch
  useEffect(() => {
    if (shellRef.current) shellRef.current.scrollTop = 0
  }, [activeApp])

  useEffect(() => {
    const t = setTimeout(() => setBooted(true), 900)
    return () => clearTimeout(t)
  }, [])

  useEffect(() => () => {
    if (closeTimer.current) clearTimeout(closeTimer.current)
  }, [])

  const openApp = useCallback((id: string, e?: React.MouseEvent<HTMLElement>) => {
    if (!MOBILE_APPS[id]) return
    if (closeTimer.current) clearTimeout(closeTimer.current)
    if (e) {
      const r = e.currentTarget.getBoundingClientRect()
      setOrigin(`${Math.round(r.left + r.width / 2)}px ${Math.round(r.top + r.height / 2)}px`)
    } else {
      // Opened without a tap (e.g. terminal "open <name>") — grow from lower centre
      setOrigin('50% 85%')
    }
    setClosing(false)
    setActiveApp(id)
  }, [])

  const closeApp = useCallback(() => {
    setClosing(true)
    closeTimer.current = setTimeout(() => {
      setActiveApp(null)
      setClosing(false)
    }, CLOSE_MS)
  }, [])

  const app = activeApp ? MOBILE_APPS[activeApp] : null

  return (
    <div ref={shellRef} className={`m-shell${booted ? '' : ' m-boot'}`}>
      {/* Atmospheric orbs — shared wallpaper with the desktop */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      <StatusBar />
      <HomeScreen openApp={openApp} />

      {app && (
        <MobileApp
          key={app.id}
          def={app}
          origin={origin}
          closing={closing}
          openApp={openApp}
          onHome={closeApp}
        />
      )}
    </div>
  )
}
