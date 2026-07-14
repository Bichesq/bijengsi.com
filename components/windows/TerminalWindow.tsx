'use client'

import Window from '@/components/Window'
import TerminalContent from '@/components/content/TerminalContent'

interface TerminalWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
  openWindow: (id: string) => void
}

export default function TerminalWindow({ openWindow, ...props }: TerminalWindowProps) {
  return (
    <Window id="terminal" title="zsh — bichesq@portfolio" className="win-terminal" {...props}>
      <TerminalContent openWindow={openWindow} isOpen={props.isOpen} />
    </Window>
  )
}
