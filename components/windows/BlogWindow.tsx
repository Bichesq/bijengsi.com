'use client'

import Window from '@/components/Window'
import BlogContent from '@/components/content/BlogContent'

interface BlogWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function BlogWindow(props: BlogWindowProps) {
  return (
    <Window id="blog" title="Blog" className="win-blog" {...props}>
      <div className="wb">
        <BlogContent />
      </div>
    </Window>
  )
}
