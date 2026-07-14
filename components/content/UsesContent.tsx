'use client'

import {
  LuCodeXml, LuTerminal, LuPalette, LuBot,
  LuBookOpen, LuPenTool, LuGithub, LuZap,
  LuDatabase, LuCloud, LuPackage, LuServer,
  LuWrench,
} from 'react-icons/lu'
import type { IconType } from 'react-icons'

interface UseItem { Icon: IconType; name: string; desc: string }
interface UseSection { category: string; items: UseItem[] }

const USES_DATA: UseSection[] = [
  {
    category: 'Editor & Terminal',
    items: [
      { Icon: LuCodeXml,  name: 'VS Code',          desc: 'Primary editor'        },
      { Icon: LuTerminal, name: 'Windows Terminal',  desc: 'Terminal emulator'     },
      { Icon: LuTerminal, name: 'PowerShell',        desc: 'Shell'                 },
      { Icon: LuPalette,  name: 'One Dark Pro',      desc: 'Theme'                 },
    ],
  },
  {
    category: 'Productivity',
    items: [
      { Icon: LuBot,      name: 'Claude (Anthropic)', desc: 'AI assistant & pair programmer' },
      { Icon: LuBookOpen, name: 'Notion',              desc: 'Notes & docs'                  },
      { Icon: LuPenTool,  name: 'Figma',               desc: 'UI design'                     },
      { Icon: LuGithub,   name: 'GitHub',              desc: 'Source control'                },
    ],
  },
  {
    category: 'Tech Stack',
    items: [
      { Icon: LuZap,      name: 'Next.js 14',   desc: 'React framework'  },
      { Icon: LuCodeXml,  name: 'TypeScript',   desc: 'Type-safe JS'     },
      { Icon: LuWrench,   name: 'Tailwind CSS', desc: 'Utility CSS'      },
      { Icon: LuDatabase, name: 'PostgreSQL',   desc: 'Primary database' },
    ],
  },
  {
    category: 'Infrastructure',
    items: [
      { Icon: LuCloud,   name: 'AWS',       desc: 'Cloud infrastructure' },
      { Icon: LuZap,     name: 'Vercel',    desc: 'Frontend hosting'     },
      { Icon: LuPackage, name: 'Docker',    desc: 'Containers'           },
      { Icon: LuServer,  name: 'Terraform', desc: 'IaC'                  },
    ],
  },
]

export default function UsesContent() {
  return (
    <>
      <div className="win-section-header">
        <LuWrench size={16} className="win-section-icon" />
        <span className="win-section-title">Tools &amp; Setup</span>
      </div>

      {USES_DATA.map((section) => (
        <div key={section.category} className="uses-section">
          <div className="uses-section-title">{section.category}</div>
          <div className="uses-grid">
            {section.items.map((item) => (
              <div key={item.name} className="uses-item">
                <span className="uses-item-icon" style={{ display: 'flex', alignItems: 'center', justifyContent: 'center' }}>
                  <item.Icon size={18} strokeWidth={1.5} />
                </span>
                <div className="uses-item-info">
                  <div className="uses-item-name">{item.name}</div>
                  <div className="uses-item-desc">{item.desc}</div>
                </div>
              </div>
            ))}
          </div>
        </div>
      ))}
    </>
  )
}
