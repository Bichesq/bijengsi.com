'use client'

import { LuFileText, LuDownload } from 'react-icons/lu'
import { EXPERIENCE, EDUCATION } from '@/lib/data'

export default function CVContent() {
  return (
    <>
      <div className="win-section-header">
        <LuFileText size={16} className="win-section-icon" />
        <span className="win-section-title">Curriculum Vitae</span>
      </div>

      {/* Experience */}
      <div className="cv-section">
        <div className="cv-section-title">Experience</div>
        {EXPERIENCE.map((exp) => (
          <div key={`${exp.role}-${exp.org}`} className="cv-item">
            <span className={`cv-dot${exp.current ? ' current' : ''}`} />
            <div className="cv-content">
              <div className="cv-role">{exp.role}</div>
              <div className="cv-org">{exp.org}</div>
              <div className="cv-dates">
                {exp.dates}
                {exp.current && (
                  <span style={{
                    marginLeft: 8, fontSize: 10, padding: '1px 6px', borderRadius: 99,
                    background: 'rgba(40,200,64,0.15)', border: '0.5px solid rgba(40,200,64,0.3)',
                    color: '#4ade80',
                  }}>
                    current
                  </span>
                )}
              </div>
              <div className="cv-desc">{exp.desc}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Education */}
      <div className="cv-section">
        <div className="cv-section-title">Education</div>
        {EDUCATION.map((edu) => (
          <div key={`${edu.degree}-${edu.institution}`} className="cv-edu-item">
            <span className="cv-edu-dot" />
            <div>
              <div className="cv-edu-degree">{edu.degree}</div>
              <div className="cv-edu-inst">{edu.institution}</div>
              <div className="cv-edu-years">
                {edu.years}
                {edu.current && (
                  <span style={{
                    marginLeft: 8, fontSize: 10, padding: '1px 6px', borderRadius: 99,
                    background: 'rgba(99,102,241,0.15)', border: '0.5px solid rgba(99,102,241,0.3)',
                    color: 'rgba(165,167,255,0.9)',
                  }}>
                    in progress
                  </span>
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Download */}
      <div className="cv-section">
        <button className="cv-download-btn" onClick={() => window.open('/cv.pdf', '_blank')}>
          <LuDownload size={14} />
          <span>Download PDF CV</span>
        </button>
      </div>
    </>
  )
}
