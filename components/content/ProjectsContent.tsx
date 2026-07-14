'use client'

import { LuFolder, LuGlobe, LuGithub, LuLock } from 'react-icons/lu'
import { PROJECTS } from '@/lib/data'

export default function ProjectsContent() {
  return (
    <>
      <div className="win-section-header">
        <LuFolder size={16} className="win-section-icon" />
        <span className="win-section-title">Featured Projects</span>
      </div>

      {PROJECTS.map((proj) => (
        <div key={proj.name} className="proj-card">
          <div className="proj-header">
            <span className="proj-icon">{proj.icon}</span>
            <span className="proj-name">{proj.name}</span>
          </div>
          <p className="proj-desc">{proj.desc}</p>
          <p className="proj-stack">{proj.stack}</p>
          <div className="proj-actions">
            {proj.live && (
              <a className="proj-btn primary" href={proj.live} target="_blank" rel="noopener noreferrer">
                <LuGlobe size={12} /> Live Site
              </a>
            )}
            {proj.gh && (
              <a className="proj-btn" href={proj.gh} target="_blank" rel="noopener noreferrer">
                <LuGithub size={12} /> Source
              </a>
            )}
            {!proj.live && !proj.gh && (
              <span className="proj-btn" style={{ cursor: 'default', opacity: 0.5 }}>
                <LuLock size={12} /> Private
              </span>
            )}
          </div>
        </div>
      ))}
    </>
  )
}
