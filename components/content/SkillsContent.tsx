'use client'

import { LANGS, TOOLS } from '@/lib/data'

export default function SkillsContent() {
  return (
    <>
      <p className="skills-section-title">Languages</p>
      {LANGS.map((s) => (
        <div key={s.name} className="skill-row">
          <span className="skill-name">{s.name}</span>
          <div className="skill-bar-bg">
            <div
              className="skill-bar-fill"
              style={{ width: `${s.pct}%`, background: s.color }}
            />
          </div>
          <span className="skill-pct">{s.pct}%</span>
        </div>
      ))}

      <div className="skills-divider" />

      <p className="skills-section-title">Frameworks &amp; Tools</p>
      {TOOLS.map((s) => (
        <div key={s.name} className="skill-row">
          <span className="skill-name">{s.name}</span>
          <div className="skill-bar-bg">
            <div
              className="skill-bar-fill"
              style={{ width: `${s.pct}%`, background: s.color }}
            />
          </div>
          <span className="skill-pct">{s.pct}%</span>
        </div>
      ))}
    </>
  )
}
