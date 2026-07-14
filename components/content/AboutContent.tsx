'use client'

import Image from 'next/image'
import { useState } from 'react'
import {
  LuUser, LuBriefcase, LuGraduationCap,
  LuMapPin, LuMail, LuGithub, LuLinkedin,
} from 'react-icons/lu'
import { PERSONAL, EXPERIENCE, EDUCATION } from '@/lib/data'

const NAV = [
  { id: 'overview',   label: 'Overview',   Icon: LuUser           },
  { id: 'experience', label: 'Experience', Icon: LuBriefcase      },
  { id: 'education',  label: 'Education',  Icon: LuGraduationCap  },
] as const

type Section = typeof NAV[number]['id']

export default function AboutContent({ mobile = false }: { mobile?: boolean }) {
  const [imgError, setImgError] = useState(false)
  const [active, setActive]     = useState<Section>('overview')

  const body = (
    <div style={{
      flex: 1, overflowY: 'auto', overflowX: 'hidden',
      padding: mobile ? '20px 18px 32px' : '24px 28px',
      background: 'rgba(16,12,28,.84)',
    }}>
      {active === 'overview'   && <OverviewSection />}
      {active === 'experience' && <ExperienceSection />}
      {active === 'education'  && <EducationSection />}
    </div>
  )

  if (mobile) {
    // Horizontal segmented tabs instead of a sidebar; the home-screen
    // widget already shows the profile card, so it isn't repeated here.
    return (
      <div style={{ flex: 1, display: 'flex', flexDirection: 'column', overflow: 'hidden', minHeight: 0 }}>
        <nav style={{
          display: 'flex', gap: 6, padding: '10px 12px', flexShrink: 0,
          background: 'rgba(14,10,26,.85)',
          borderBottom: '1px solid rgba(255,255,255,.06)',
        }}>
          {NAV.map(({ id, label, Icon }) => (
            <button
              key={id}
              onClick={() => setActive(id)}
              style={{
                flex: 1, display: 'flex', alignItems: 'center', justifyContent: 'center', gap: 6,
                padding: '9px 4px', borderRadius: 9, border: 'none',
                background: active === id ? 'rgba(99,102,241,.22)' : 'rgba(255,255,255,.04)',
                color: active === id ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.45)',
                fontSize: 12.5, fontWeight: active === id ? 600 : 400,
                cursor: 'pointer', fontFamily: 'inherit',
              }}
            >
              <Icon size={14} />
              {label}
            </button>
          ))}
        </nav>
        {body}
      </div>
    )
  }

  return (
    <div style={{ flex: 1, display: 'flex', overflow: 'hidden' }}>

      {/* ── Sidebar ── */}
      <nav style={{
        width: 168,
        flexShrink: 0,
        background: 'rgba(14,10,26,.85)',
        borderRight: '1px solid rgba(255,255,255,.06)',
        padding: '16px 10px',
        display: 'flex',
        flexDirection: 'column',
        gap: 4,
      }}>
        {/* Mini profile card */}
        <div style={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          gap: 8,
          marginBottom: 16,
          paddingBottom: 16,
          borderBottom: '1px solid rgba(255,255,255,.06)',
        }}>
          <div style={{
            width: 56, height: 56,
            borderRadius: '50%',
            overflow: 'hidden',
            background: 'linear-gradient(135deg,#0055ee,#6d28d9)',
            display: 'flex', alignItems: 'center', justifyContent: 'center',
            border: '2px solid rgba(255,255,255,.1)',
            flexShrink: 0,
          }}>
            {!imgError ? (
              <Image
                src={PERSONAL.avatar}
                alt={PERSONAL.name}
                width={56}
                height={56}
                style={{ objectFit: 'cover', borderRadius: '50%' }}
                onError={() => setImgError(true)}
                priority
              />
            ) : (
              <span style={{ fontSize: 20, fontWeight: 700, color: '#fff' }}>DB</span>
            )}
          </div>
          <div style={{ textAlign: 'center' }}>
            <div style={{ fontSize: 12, fontWeight: 600, color: 'rgba(255,255,255,.88)' }}>
              {PERSONAL.displayName}
            </div>
            <div style={{ fontSize: 10, color: 'rgba(255,255,255,.38)', marginTop: 2 }}>
              {PERSONAL.location}
            </div>
          </div>
        </div>

        {/* Nav */}
        {NAV.map(({ id, label, Icon }) => (
          <button
            key={id}
            onClick={() => setActive(id)}
            style={{
              display: 'flex', alignItems: 'center', gap: 8,
              padding: '7px 10px', borderRadius: 7,
              border: 'none',
              background: active === id ? 'rgba(99,102,241,.22)' : 'transparent',
              color: active === id ? 'rgba(255,255,255,.9)' : 'rgba(255,255,255,.45)',
              fontSize: 12.5, fontWeight: active === id ? 600 : 400,
              cursor: 'pointer', width: '100%', textAlign: 'left',
              fontFamily: 'inherit', transition: 'background .12s, color .12s',
            }}
          >
            <Icon size={14} />
            {label}
          </button>
        ))}
      </nav>

      {/* ── Content ── */}
      {body}
    </div>
  )
}

/* ── Overview ── */
function OverviewSection() {
  return (
    <>
      <Label>Overview</Label>
      <p style={{ fontSize: 13, color: 'rgba(255,255,255,.68)', lineHeight: 1.8, marginBottom: 20 }}>
        {PERSONAL.bio}
      </p>
      <div style={{ display: 'flex', flexWrap: 'wrap', gap: 7, marginBottom: 24 }}>
        {PERSONAL.tags.map(tag => (
          <span key={tag} style={{
            padding: '4px 11px', borderRadius: 20, fontSize: 11, fontWeight: 500,
            background: 'rgba(99,102,241,.15)', border: '1px solid rgba(99,102,241,.3)',
            color: '#a5b4fc',
          }}>
            {tag}
          </span>
        ))}
      </div>

      <Label>Contact &amp; Links</Label>
      <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap', marginBottom: 20 }}>
        {[
          { Icon: LuMail,     label: 'Email',    href: `mailto:${PERSONAL.email}` },
          { Icon: LuGithub,   label: 'GitHub',   href: PERSONAL.github },
          { Icon: LuLinkedin, label: 'LinkedIn', href: PERSONAL.linkedin },
        ].map(({ Icon, label, href }) => (
          <a key={label} href={href} target="_blank" rel="noopener noreferrer"
            style={{
              display: 'flex', alignItems: 'center', gap: 6,
              padding: '7px 14px', borderRadius: 8,
              background: 'rgba(255,255,255,.05)', border: '1px solid rgba(255,255,255,.09)',
              color: 'rgba(255,255,255,.7)', fontSize: 12.5,
              textDecoration: 'none', fontWeight: 500,
            }}
          >
            <Icon size={14} />
            {label}
          </a>
        ))}
      </div>

      <Label>Location</Label>
      <div style={{ display: 'flex', alignItems: 'center', gap: 6, fontSize: 12.5, color: 'rgba(255,255,255,.55)' }}>
        <LuMapPin size={13} />
        {PERSONAL.location} · WAT (UTC+1)
      </div>
    </>
  )
}

/* ── Experience ── */
function ExperienceSection() {
  return (
    <>
      <Label>Work Experience</Label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
        {EXPERIENCE.map((e, i) => (
          <div key={i} style={{
            padding: '14px 16px', borderRadius: 10,
            background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.06)',
          }}>
            <div style={{ display: 'flex', justifyContent: 'space-between', gap: 12, marginBottom: 4 }}>
              <div>
                <div style={{ fontSize: 13.5, fontWeight: 600, color: 'rgba(255,255,255,.88)' }}>{e.role}</div>
                <div style={{ fontSize: 12, color: '#6366f1', marginTop: 2 }}>{e.org}</div>
              </div>
              <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
                <span style={{ fontSize: 11, color: 'rgba(255,255,255,.38)' }}>{e.dates}</span>
                {e.current && <Badge color="green">Current</Badge>}
              </div>
            </div>
            <p style={{ fontSize: 12, color: 'rgba(255,255,255,.5)', lineHeight: 1.6, marginTop: 8 }}>{e.desc}</p>
          </div>
        ))}
      </div>
    </>
  )
}

/* ── Education ── */
function EducationSection() {
  return (
    <>
      <Label>Education</Label>
      <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
        {EDUCATION.map((e, i) => (
          <div key={i} style={{
            padding: '12px 16px', borderRadius: 10,
            background: 'rgba(255,255,255,.03)', border: '1px solid rgba(255,255,255,.06)',
            display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12,
          }}>
            <div>
              <div style={{ fontSize: 13, fontWeight: 600, color: 'rgba(255,255,255,.85)' }}>{e.degree}</div>
              <div style={{ fontSize: 11.5, color: '#6366f1', marginTop: 3 }}>{e.institution}</div>
            </div>
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'flex-end', gap: 4, flexShrink: 0 }}>
              <span style={{ fontSize: 11, color: 'rgba(255,255,255,.38)' }}>{e.years}</span>
              {e.current && <Badge color="indigo">Active</Badge>}
            </div>
          </div>
        ))}
      </div>
    </>
  )
}

/* ── Shared helpers ── */
function Label({ children }: { children: React.ReactNode }) {
  return (
    <div style={{
      fontSize: 10.5, fontWeight: 600, color: 'rgba(255,255,255,.28)',
      textTransform: 'uppercase', letterSpacing: '.09em',
      marginBottom: 12,
    }}>
      {children}
    </div>
  )
}

function Badge({ children, color }: { children: React.ReactNode; color: 'green' | 'indigo' }) {
  const map = {
    green:  { bg: 'rgba(40,200,64,.12)',  border: 'rgba(40,200,64,.25)',  text: '#4ade80' },
    indigo: { bg: 'rgba(99,102,241,.12)', border: 'rgba(99,102,241,.25)', text: '#a5b4fc' },
  }
  const c = map[color]
  return (
    <span style={{
      fontSize: 10, padding: '2px 7px', borderRadius: 20,
      background: c.bg, border: `1px solid ${c.border}`, color: c.text, fontWeight: 500,
    }}>
      {children}
    </span>
  )
}
