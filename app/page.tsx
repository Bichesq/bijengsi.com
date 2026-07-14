'use client'

import { useIsMobile } from '@/hooks/useIsMobile'
import DesktopShell from '@/components/DesktopShell'
import MobileShell from '@/components/mobile/MobileShell'

export default function Page() {
  const isMobile = useIsMobile()

  // Viewport unknown until mount — show the bare wallpaper for one frame
  // instead of guessing a shell (avoids desktop chrome flashing on phones).
  if (isMobile === null) return <div className="desktop" aria-hidden />

  return isMobile ? <MobileShell /> : <DesktopShell />
}
