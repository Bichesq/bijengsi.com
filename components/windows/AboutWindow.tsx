'use client'

import Window from '@/components/Window'
import AboutContent from '@/components/content/AboutContent'

interface AboutWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function AboutWindow(props: AboutWindowProps) {
  return (
    <Window
      id="about"
      title="About — Deodatus Bijengsi"
      className="win-about"
      keepCenteredX
      {...props}
    >
      <AboutContent />
    </Window>
  )
}
