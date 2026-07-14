'use client'

import { LuChevronLeft } from 'react-icons/lu'
import type { MobileAppDef } from './apps'
import StatusBar from './StatusBar'

interface MobileAppProps {
  def: MobileAppDef
  /** transform-origin ("Xpx Ypx") — the tapped icon's centre, so the app zooms out of it */
  origin: string
  closing: boolean
  openApp: (id: string) => void
  onHome: () => void
}

export default function MobileApp({ def, origin, closing, openApp, onHome }: MobileAppProps) {
  return (
    <div
      className={`m-app ${closing ? 'm-app-closing' : 'm-app-opening'}`}
      style={{ transformOrigin: origin }}
    >
      <StatusBar />

      <div className="m-app-bar">
        <button className="m-app-back" onClick={onHome}>
          <LuChevronLeft size={20} />
          Home
        </button>
        <span className="m-app-title">{def.title}</span>
        <span className="m-app-bar-spacer" />
      </div>

      <div className="m-app-body">{def.render(openApp)}</div>

      <button className="m-home-indicator" onClick={onHome} aria-label="Go to Home Screen" />
    </div>
  )
}
