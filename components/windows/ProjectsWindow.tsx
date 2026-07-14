'use client'

import Window from '@/components/Window'
import ProjectsContent from '@/components/content/ProjectsContent'

interface ProjectsWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function ProjectsWindow(props: ProjectsWindowProps) {
  return (
    <Window id="projects" title="Projects" className="win-projects" {...props}>
      <div className="wb">
        <ProjectsContent />
      </div>
    </Window>
  )
}
