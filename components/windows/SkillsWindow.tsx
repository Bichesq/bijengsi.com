'use client'

import Window from '@/components/Window'
import SkillsContent from '@/components/content/SkillsContent'

interface SkillsWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function SkillsWindow(props: SkillsWindowProps) {
  return (
    <Window id="skills" title="Skills & Technologies" className="win-skills" {...props}>
      <div className="wb">
        <SkillsContent />
      </div>
    </Window>
  )
}
