'use client'

import Window from '@/components/Window'
import CVContent from '@/components/content/CVContent'

interface CVWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function CVWindow(props: CVWindowProps) {
  return (
    <Window id="cv" title="CV — Deodatus Bijengsi" className="win-cv" {...props}>
      <div className="wb">
        <CVContent />
      </div>
    </Window>
  )
}
