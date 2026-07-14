'use client'

import Window from '@/components/Window'
import UsesContent from '@/components/content/UsesContent'

interface UsesWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function UsesWindow(props: UsesWindowProps) {
  return (
    <Window id="uses" title="Uses — Tools & Setup" className="win-uses" {...props}>
      <div className="wb">
        <UsesContent />
      </div>
    </Window>
  )
}
