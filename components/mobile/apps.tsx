'use client'

import type { IconType } from 'react-icons'
import {
  LuUser, LuFolder, LuZap, LuTerminal,
  LuMail, LuFileText, LuWrench, LuPencil,
} from 'react-icons/lu'
import AboutContent from '@/components/content/AboutContent'
import ProjectsContent from '@/components/content/ProjectsContent'
import SkillsContent from '@/components/content/SkillsContent'
import TerminalContent from '@/components/content/TerminalContent'
import ContactContent from '@/components/content/ContactContent'
import CVContent from '@/components/content/CVContent'
import UsesContent from '@/components/content/UsesContent'
import BlogContent from '@/components/content/BlogContent'

export interface MobileAppDef {
  id: string
  /** Short name under the icon */
  label: string
  /** Title shown in the open app's top bar */
  title: string
  Icon: IconType
  /** iOS-style squircle tile background */
  gradient: string
  render: (openApp: (id: string) => void) => React.ReactNode
}

const scroll = (children: React.ReactNode) => (
  <div className="m-scroll">{children}</div>
)

export const MOBILE_APPS: Record<string, MobileAppDef> = {
  about: {
    id: 'about', label: 'About', title: 'About',
    Icon: LuUser, gradient: 'linear-gradient(135deg, #38bdf8, #2563eb)',
    render: () => <AboutContent mobile />,
  },
  projects: {
    id: 'projects', label: 'Projects', title: 'Projects',
    Icon: LuFolder, gradient: 'linear-gradient(135deg, #60a5fa, #4338ca)',
    render: () => scroll(<ProjectsContent />),
  },
  skills: {
    id: 'skills', label: 'Skills', title: 'Skills & Technologies',
    Icon: LuZap, gradient: 'linear-gradient(135deg, #fbbf24, #ea580c)',
    render: () => scroll(<SkillsContent />),
  },
  terminal: {
    id: 'terminal', label: 'Terminal', title: 'Terminal',
    Icon: LuTerminal, gradient: 'linear-gradient(135deg, #374151, #0b0f19)',
    render: (openApp) => <TerminalContent openWindow={openApp} autoFocus={false} />,
  },
  contact: {
    id: 'contact', label: 'Contact', title: 'New Message',
    Icon: LuMail, gradient: 'linear-gradient(135deg, #4ade80, #15803d)',
    render: () => <ContactContent mobile />,
  },
  cv: {
    id: 'cv', label: 'CV', title: 'Curriculum Vitae',
    Icon: LuFileText, gradient: 'linear-gradient(135deg, #a78bfa, #6d28d9)',
    render: () => scroll(<CVContent />),
  },
  uses: {
    id: 'uses', label: 'Uses', title: 'Uses — Tools & Setup',
    Icon: LuWrench, gradient: 'linear-gradient(135deg, #94a3b8, #334155)',
    render: () => scroll(<UsesContent />),
  },
  blog: {
    id: 'blog', label: 'Blog', title: 'Blog',
    Icon: LuPencil, gradient: 'linear-gradient(135deg, #fb7185, #be123c)',
    render: () => scroll(<BlogContent />),
  },
}

// 2A layout: recruiter path (Projects, CV, Contact, About) lives in the
// dock under the thumb; everything else on the springboard grid.
export const GRID_APP_IDS = ['skills', 'terminal', 'uses', 'blog']
export const DOCK_APP_IDS = ['projects', 'cv', 'contact', 'about']
