'use client'

import { useState, useRef } from 'react'
import Image from 'next/image'
import {
  LuPencil, LuGithub, LuLinkedin,
  LuMapPin, LuMail, LuSend,
} from 'react-icons/lu'
import { PERSONAL } from '@/lib/data'

interface ContactContentProps {
  mobile?: boolean
  /** Called when an input gains focus — desktop uses this to bring the window to front */
  onFieldFocus?: () => void
}

export default function ContactContent({ mobile = false, onFieldFocus }: ContactContentProps) {
  const [subject, setSubject]     = useState('')
  const [body, setBody]           = useState('')
  const [sendLabel, setSendLabel] = useState('Send')
  const [avatarError, setAvatarError] = useState(false)
  const bodyRef = useRef<HTMLTextAreaElement>(null)

  function handleSend() {
    const to  = encodeURIComponent(PERSONAL.email)
    const sub = encodeURIComponent(subject || '(no subject)')
    const msg = encodeURIComponent(body)
    window.open(`mailto:${to}?subject=${sub}&body=${msg}`, '_blank')
    setSendLabel('Opening Mail…')
    setTimeout(() => setSendLabel('Send'), 1500)
  }

  const toolbar = (
    <div style={{
      height: 40, flexShrink: 0,
      background: 'rgba(18,13,32,.9)',
      borderBottom: '1px solid rgba(255,255,255,.055)',
      display: 'flex', alignItems: 'center',
      justifyContent: 'space-between', padding: '0 14px',
    }}>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6 }}>
        <LuPencil size={12} style={{ color: 'rgba(255,255,255,.4)' }} />
        <span style={{ fontSize: 11.5, color: 'rgba(255,255,255,.4)' }}>New Message</span>
      </div>
      <div style={{ display: 'flex', gap: 8 }}>
        {[
          { Icon: LuGithub,   href: PERSONAL.github,   label: 'GitHub'   },
          { Icon: LuLinkedin, href: PERSONAL.linkedin,  label: 'LinkedIn' },
        ].map(({ Icon, href, label }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer" title={label}
            style={{
              width: 28, height: 28, borderRadius: 7,
              background: 'rgba(255,255,255,.06)', border: '1px solid rgba(255,255,255,.08)',
              display: 'flex', alignItems: 'center', justifyContent: 'center',
              color: 'rgba(255,255,255,.6)', textDecoration: 'none',
            }}
          >
            <Icon size={14} />
          </a>
        ))}
      </div>
    </div>
  )

  const compose = (
    <div style={{
      flex: 1, background: 'rgba(16,12,28,.84)',
      display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0,
    }}>
      {/* To */}
      <div style={fieldRow}>
        <span style={fieldLabel}>To:</span>
        <span style={{ fontSize: 13, color: 'rgba(255,255,255,.5)' }}>{PERSONAL.email}</span>
      </div>
      {/* Subject */}
      <div style={fieldRow}>
        <span style={fieldLabel}>Subject:</span>
        <input
          type="text" value={subject}
          onChange={e => setSubject(e.target.value)}
          placeholder="What's on your mind?"
          style={{
            flex: 1, background: 'transparent', border: 'none', outline: 'none',
            fontSize: 13, color: 'rgba(255,255,255,.85)', fontFamily: 'inherit',
          }}
          onFocus={onFieldFocus}
        />
      </div>
      <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,.055)', margin: 0, flexShrink: 0 }} />

      {/* Body */}
      <textarea
        ref={bodyRef} value={body}
        onChange={e => setBody(e.target.value)}
        placeholder={`Hi Deodatus,\n\nI came across your portfolio and wanted to reach out about…`}
        style={{
          flex: 1, background: 'transparent', border: 'none', outline: 'none',
          resize: 'none', padding: '14px 16px',
          fontSize: 13, color: 'rgba(255,255,255,.75)',
          fontFamily: "'SF Mono','Cascadia Code','Fira Code','Menlo',monospace",
          lineHeight: 1.7,
        }}
        onFocus={onFieldFocus}
      />

      {/* Send bar */}
      <div style={{
        height: 48, flexShrink: 0,
        background: 'rgba(12,8,22,.9)',
        borderTop: '1px solid rgba(255,255,255,.055)',
        display: 'flex', alignItems: 'center',
        justifyContent: 'space-between', padding: '0 16px',
      }}>
        <button
          onClick={handleSend}
          style={{
            display: 'flex', alignItems: 'center', gap: 6,
            padding: '6px 18px', borderRadius: 8,
            background: '#007AFF', border: 'none',
            color: '#fff', fontSize: 13, fontWeight: 500,
            cursor: 'pointer', fontFamily: 'inherit',
            opacity: sendLabel !== 'Send' ? 0.7 : 1,
            transition: 'opacity .15s',
          }}
        >
          <LuSend size={13} />
          {sendLabel}
        </button>
        <span style={{ fontSize: 11, color: 'rgba(255,255,255,.22)' }}>
          {body.length > 0 ? `${body.length} characters` : ''}
        </span>
      </div>
    </div>
  )

  if (mobile) {
    // Stacked: toolbar → compact contact card → compose fills the rest
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
        {toolbar}
        <div style={{
          display: 'flex', alignItems: 'center', gap: 12,
          padding: '13px 16px', flexShrink: 0,
          background: 'rgba(14,10,26,.82)',
          borderBottom: '1px solid rgba(255,255,255,.05)',
        }}>
          <div style={{
            width: 44, height: 44, borderRadius: '50%', overflow: 'hidden',
            background: 'linear-gradient(135deg,#0055ee,#6d28d9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid rgba(255,255,255,.1)', flexShrink: 0,
          }}>
            {!avatarError ? (
              <Image
                src={PERSONAL.avatar} alt={PERSONAL.name}
                width={44} height={44}
                style={{ objectFit: 'cover', borderRadius: '50%' }}
                onError={() => setAvatarError(true)}
              />
            ) : (
              <span style={{ fontSize: 16, fontWeight: 700, color: '#fff' }}>DB</span>
            )}
          </div>
          <div style={{ minWidth: 0, flex: 1 }}>
            <div style={{ fontSize: 13.5, fontWeight: 700, color: '#fff' }}>{PERSONAL.name}</div>
            <div style={{ display: 'flex', alignItems: 'center', gap: 6, marginTop: 3 }}>
              <PulseDot />
              <span style={{ fontSize: 11, color: '#4ade80' }}>Open to projects</span>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,.3)' }}>· Tiko, Cameroon</span>
            </div>
          </div>
        </div>
        {compose}
      </div>
    )
  }

  return (
    <>
      {toolbar}

      {/* ── Body: two panels ── */}
      <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

        {/* Left: contact card */}
        <div style={{
          width: 200, flexShrink: 0,
          background: 'rgba(14,10,26,.82)',
          borderRight: '1px solid rgba(255,255,255,.05)',
          padding: '24px 18px', display: 'flex',
          flexDirection: 'column', gap: 0, overflowY: 'auto',
        }}>
          {/* Avatar */}
          <div style={{
            width: 72, height: 72, borderRadius: '50%',
            overflow: 'hidden',
            background: 'linear-gradient(135deg,#0055ee,#6d28d9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            marginBottom: 14, border: '2px solid rgba(255,255,255,.1)', flexShrink: 0,
          }}>
            {!avatarError ? (
              <Image
                src={PERSONAL.avatar} alt={PERSONAL.name}
                width={72} height={72}
                style={{ objectFit: 'cover', borderRadius: '50%' }}
                onError={() => setAvatarError(true)}
              />
            ) : (
              <span style={{ fontSize: 26, fontWeight: 700, color: '#fff' }}>DB</span>
            )}
          </div>

          <div style={{ fontSize: 14, fontWeight: 700, color: '#fff', marginBottom: 3, lineHeight: 1.3 }}>
            {PERSONAL.name}
          </div>
          <div style={{ fontSize: 11, color: 'rgba(255,255,255,.38)', lineHeight: 1.5, marginBottom: 16 }}>
            {PERSONAL.title}
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,.055)', marginBottom: 14 }} />

          <div style={{ display: 'flex', flexDirection: 'column', gap: 10, marginBottom: 14 }}>
            <InfoRow icon={<LuMapPin size={12} />} text="Tiko, Cameroon" sub="WAT · UTC+1" />
            <InfoRow icon={<PulseDot />} text="Open to projects" textColor="#4ade80" />
            <a href={`mailto:${PERSONAL.email}`} style={{ textDecoration: 'none' }}>
              <InfoRow icon={<LuMail size={12} />} text={PERSONAL.email} hoverable />
            </a>
          </div>

          <hr style={{ border: 'none', borderTop: '1px solid rgba(255,255,255,.055)', marginBottom: 14 }} />

          <div style={{ display: 'flex', gap: 8 }}>
            {[
              { Icon: LuGithub,   href: PERSONAL.github,  label: 'GitHub'   },
              { Icon: LuLinkedin, href: PERSONAL.linkedin, label: 'LinkedIn' },
            ].map(({ Icon, href, label }) => (
              <a key={label} href={href} target="_blank" rel="noopener noreferrer"
                style={{
                  flex: 1, padding: '5px 0', borderRadius: 7,
                  background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.08)',
                  fontSize: 11, color: 'rgba(255,255,255,.55)',
                  textDecoration: 'none', textAlign: 'center',
                  display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 4,
                }}
              >
                <Icon size={12} /> {label}
              </a>
            ))}
          </div>
        </div>

        {/* Right: compose panel */}
        {compose}
      </div>
    </>
  )
}

/* ── Helpers ── */
function PulseDot() {
  return (
    <span style={{
      display: 'inline-block', width: 8, height: 8,
      borderRadius: '50%', background: '#4ade80',
      animation: 'pulse-dot 2s ease-in-out infinite', flexShrink: 0,
    }} />
  )
}

function InfoRow({ icon, text, sub, textColor, hoverable }: {
  icon: React.ReactNode; text: string; sub?: string; textColor?: string; hoverable?: boolean
}) {
  return (
    <div style={{ display: 'flex', alignItems: 'flex-start', gap: 8, cursor: hoverable ? 'pointer' : 'default' }}>
      <span style={{ color: 'rgba(255,255,255,.4)', flexShrink: 0, marginTop: 1 }}>{icon}</span>
      <div>
        <div style={{ fontSize: 12, color: textColor ?? 'rgba(255,255,255,.7)', lineHeight: 1.4 }}>{text}</div>
        {sub && <div style={{ fontSize: 10.5, color: 'rgba(255,255,255,.3)', marginTop: 1 }}>{sub}</div>}
      </div>
    </div>
  )
}

const fieldRow: React.CSSProperties = {
  display: 'flex', alignItems: 'center', gap: 10,
  padding: '0 16px', height: 38, flexShrink: 0,
  borderBottom: '1px solid rgba(255,255,255,.045)',
}
const fieldLabel: React.CSSProperties = {
  fontSize: 12, color: 'rgba(255,255,255,.3)',
  width: 52, textAlign: 'right', flexShrink: 0,
}
