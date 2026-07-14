'use client'

import Window from '@/components/Window'
import ContactContent from '@/components/content/ContactContent'

interface ContactWindowProps {
  isOpen: boolean
  zIndex: number
  defaultPosition: { x: number; y: number }
  onClose: () => void
  onFocus: () => void
}

export default function ContactWindow(props: ContactWindowProps) {
  return (
    <Window id="contact" title="New Message" className="win-contact" {...props}>
      <ContactContent onFieldFocus={props.onFocus} />
    </Window>
  )
}
