'use client'

import { useState, useEffect } from 'react'
import { LuFileText, LuFileCode } from 'react-icons/lu'
import { useWindowManager } from '@/hooks/useWindowManager'
import MenuBar from '@/components/MenuBar'
import Dock from '@/components/Dock'
import AboutWindow from '@/components/windows/AboutWindow'
import ProjectsWindow from '@/components/windows/ProjectsWindow'
import SkillsWindow from '@/components/windows/SkillsWindow'
import TerminalWindow from '@/components/windows/TerminalWindow'
import ContactWindow from '@/components/windows/ContactWindow'
import CVWindow from '@/components/windows/CVWindow'
import UsesWindow from '@/components/windows/UsesWindow'
import BlogWindow from '@/components/windows/BlogWindow'

const DEFAULT_POSITIONS = {
  about:    { x: 90,  y: 68  },
  projects: { x: 280, y: 88  },
  skills:   { x: 520, y: 100 },
  terminal: { x: 170, y: 190 },
  contact:  { x: 380, y: 140 },
  cv:       { x: 200, y: 60  },
  uses:     { x: 340, y: 100 },
  blog:     { x: 280, y: 120 },
}

export default function DesktopShell() {
  // Boot: starts as 'booting', transitions to 'done' after animations finish
  const [booted, setBooted]     = useState(false)
  const [showHint, setShowHint] = useState(false)

  const { openWindow, closeWindow, focusWindow, isOpen, getZIndex, getPosition, moveWindow } =
    useWindowManager([]) // start empty — About opens after boot delay

  useEffect(() => {
    // Open About window after menu bar + dock have animated in,
    // horizontally centred in the viewport (730px = .win-about CSS width)
    const openAbout = setTimeout(() => {
      moveWindow('about', Math.max(12, Math.round((window.innerWidth - 730) / 2)), 68)
      openWindow('about')
    }, 700)

    // Remove boot class once all animations have completed
    const bootDone = setTimeout(() => setBooted(true), 1600)

    // Show dock hint if first visit (localStorage is client-only)
    if (!localStorage.getItem('dock-hint-seen')) {
      const hintIn = setTimeout(() => {
        setShowHint(true)
        // Mark as seen the moment it appears — show only once, ever
        localStorage.setItem('dock-hint-seen', '1')
      }, 1300)
      const hintOut = setTimeout(() => setShowHint(false), 5500)
      return () => {
        clearTimeout(openAbout)
        clearTimeout(bootDone)
        clearTimeout(hintIn)
        clearTimeout(hintOut)
      }
    }

    return () => {
      clearTimeout(openAbout)
      clearTimeout(bootDone)
    }
  // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  function dismissHint() {
    setShowHint(false)
    localStorage.setItem('dock-hint-seen', '1')
  }

  return (
    <div className={`desktop${booted ? '' : ' desktop-boot'}`}>
      {/* Atmospheric orbs */}
      <div className="orb orb-1" />
      <div className="orb orb-2" />
      <div className="orb orb-3" />

      {/* Desktop file icons — bottom-right, above dock */}
      <div className="desktop-files">
        <DesktopFile
          Icon={LuFileText}
          label="resume.pdf"
          onClick={() => openWindow('cv')}
          color="#60a5fa"
        />
        <DesktopFile
          Icon={LuFileCode}
          label="README.md"
          onClick={() => openWindow('about')}
          color="#a78bfa"
        />
      </div>

      {/* Menu bar */}
      <MenuBar openWindow={openWindow} />

      {/* Windows */}
      <AboutWindow
        isOpen={isOpen('about')}
        zIndex={getZIndex('about')}
        defaultPosition={getPosition('about') ?? DEFAULT_POSITIONS.about}
        onClose={() => closeWindow('about')}
        onFocus={() => focusWindow('about')}
      />
      <ProjectsWindow
        isOpen={isOpen('projects')}
        zIndex={getZIndex('projects')}
        defaultPosition={getPosition('projects') ?? DEFAULT_POSITIONS.projects}
        onClose={() => closeWindow('projects')}
        onFocus={() => focusWindow('projects')}
      />
      <SkillsWindow
        isOpen={isOpen('skills')}
        zIndex={getZIndex('skills')}
        defaultPosition={getPosition('skills') ?? DEFAULT_POSITIONS.skills}
        onClose={() => closeWindow('skills')}
        onFocus={() => focusWindow('skills')}
      />
      <TerminalWindow
        isOpen={isOpen('terminal')}
        zIndex={getZIndex('terminal')}
        defaultPosition={getPosition('terminal') ?? DEFAULT_POSITIONS.terminal}
        onClose={() => closeWindow('terminal')}
        onFocus={() => focusWindow('terminal')}
        openWindow={openWindow}
      />
      <ContactWindow
        isOpen={isOpen('contact')}
        zIndex={getZIndex('contact')}
        defaultPosition={getPosition('contact') ?? DEFAULT_POSITIONS.contact}
        onClose={() => closeWindow('contact')}
        onFocus={() => focusWindow('contact')}
      />
      <CVWindow
        isOpen={isOpen('cv')}
        zIndex={getZIndex('cv')}
        defaultPosition={getPosition('cv') ?? DEFAULT_POSITIONS.cv}
        onClose={() => closeWindow('cv')}
        onFocus={() => focusWindow('cv')}
      />
      <UsesWindow
        isOpen={isOpen('uses')}
        zIndex={getZIndex('uses')}
        defaultPosition={getPosition('uses') ?? DEFAULT_POSITIONS.uses}
        onClose={() => closeWindow('uses')}
        onFocus={() => focusWindow('uses')}
      />
      <BlogWindow
        isOpen={isOpen('blog')}
        zIndex={getZIndex('blog')}
        defaultPosition={getPosition('blog') ?? DEFAULT_POSITIONS.blog}
        onClose={() => closeWindow('blog')}
        onFocus={() => focusWindow('blog')}
      />

      {/* Dock */}
      <Dock
        openWindow={openWindow}
        isOpen={isOpen}
        onFirstClick={dismissHint}
      />

      {/* First-visit hint */}
      {showHint && (
        <div className="dock-hint" onClick={dismissHint}>
          Click an icon to explore ↓
        </div>
      )}
    </div>
  )
}

/* ── Desktop file icon ── */
function DesktopFile({
  Icon, label, onClick, color,
}: {
  Icon: React.ComponentType<{ size?: number; strokeWidth?: number; color?: string }>
  label: string
  onClick: () => void
  color: string
}) {
  return (
    <div className="dsk-file" onClick={onClick} title={label}>
      <div className="dsk-file-icon" style={{ borderColor: `${color}22` }}>
        <Icon size={24} strokeWidth={1.4} color={color} />
      </div>
      <span className="dsk-file-name">{label}</span>
    </div>
  )
}
