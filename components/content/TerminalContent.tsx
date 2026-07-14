'use client'

import { useState, useRef, useEffect, useCallback, KeyboardEvent } from 'react'
import { PERSONAL, PROJECTS, LANGS, TOOLS, EDUCATION } from '@/lib/data'

type LineType = 'input' | 'output' | 'comment'

interface TermLine {
  type: LineType
  text: string
}

interface TerminalContentProps {
  /** Opens another window (desktop) or app (mobile) by id */
  openWindow: (id: string) => void
  /** Whether the surrounding window/app is visible — gates autofocus */
  isOpen?: boolean
  /** Autofocus the prompt when opened. Off on mobile: it would pop the keyboard immediately. */
  autoFocus?: boolean
}

const WINDOWS = ['about', 'projects', 'skills', 'cv', 'uses', 'blog', 'contact']

function buildWelcome(): TermLine[] {
  return [
    { type: 'comment', text: '# Welcome to Bichesq\'s terminal  —  type "help" to see available commands' },
    { type: 'output',  text: '' },
  ]
}

export default function TerminalContent({
  openWindow,
  isOpen = true,
  autoFocus = true,
}: TerminalContentProps) {
  const [lines, setLines] = useState<TermLine[]>(buildWelcome)
  const [inputValue, setInputValue] = useState('')
  const termRef  = useRef<HTMLDivElement>(null)
  const inputRef = useRef<HTMLInputElement>(null)

  // Auto-scroll on new output. Scroll the .term container directly —
  // scrollIntoView also scrolls overflow-hidden ancestors (the mobile
  // shell), leaving the whole layout offset after switching apps.
  useEffect(() => {
    const el = termRef.current
    if (el) el.scrollTo({ top: el.scrollHeight, behavior: 'smooth' })
  }, [lines])

  // Focus input when window opens
  useEffect(() => {
    if (isOpen && autoFocus) {
      setTimeout(() => inputRef.current?.focus(), 50)
    }
  }, [isOpen, autoFocus])

  const processCommand = useCallback(
    (raw: string): TermLine[] => {
      const cmd = raw.trim().toLowerCase()
      const out: TermLine[] = []

      if (!cmd) return out

      out.push({ type: 'input', text: raw.trim() })

      switch (true) {
        case cmd === 'help':
          out.push({ type: 'output', text: 'Available commands:' })
          out.push({ type: 'output', text: '  whoami       — who is Bichesq?' })
          out.push({ type: 'output', text: '  ls           — list projects' })
          out.push({ type: 'output', text: '  cat about.md — read full bio' })
          out.push({ type: 'output', text: '  skills       — tech stack' })
          out.push({ type: 'output', text: '  education    — education history' })
          out.push({ type: 'output', text: '  contact      — contact details' })
          out.push({ type: 'output', text: '  open <name>  — open a window (about|projects|skills|cv|uses|blog|contact)' })
          out.push({ type: 'output', text: '  ping         — say hello' })
          out.push({ type: 'output', text: '  date         — current date & time' })
          out.push({ type: 'output', text: '  clear        — clear the terminal' })
          break

        case cmd === 'whoami':
          out.push({ type: 'output', text: `${PERSONAL.name} (${PERSONAL.displayName})` })
          out.push({ type: 'output', text: PERSONAL.title })
          out.push({ type: 'output', text: `📍 ${PERSONAL.location}` })
          break

        case cmd === 'ls':
          out.push({ type: 'output', text: 'Projects:' })
          PROJECTS.forEach((p) => {
            out.push({ type: 'output', text: `  ${p.icon}  ${p.name}` })
          })
          break

        case cmd === 'cat about.md':
          out.push({ type: 'output', text: PERSONAL.bio })
          break

        case cmd === 'skills': {
          out.push({ type: 'output', text: 'Languages:' })
          LANGS.forEach((s) => {
            const filled = Math.round(s.pct / 10)
            const bar = '█'.repeat(filled) + '░'.repeat(10 - filled)
            out.push({ type: 'output', text: `  ${s.name.padEnd(14)} ${bar}  ${s.pct}%` })
          })
          out.push({ type: 'output', text: '' })
          out.push({ type: 'output', text: 'Frameworks & Tools:' })
          TOOLS.slice(0, 8).forEach((s) => {
            const filled = Math.round(s.pct / 10)
            const bar = '█'.repeat(filled) + '░'.repeat(10 - filled)
            out.push({ type: 'output', text: `  ${s.name.padEnd(14)} ${bar}  ${s.pct}%` })
          })
          break
        }

        case cmd === 'education':
          out.push({ type: 'output', text: 'Education:' })
          EDUCATION.forEach((e) => {
            out.push({ type: 'output', text: `  [${e.years}]  ${e.degree}` })
            out.push({ type: 'output', text: `            ${e.institution}` })
          })
          break

        case cmd === 'contact':
          out.push({ type: 'output', text: `Email:    ${PERSONAL.email}` })
          out.push({ type: 'output', text: `GitHub:   ${PERSONAL.github}` })
          out.push({ type: 'output', text: `LinkedIn: ${PERSONAL.linkedin}` })
          break

        case cmd.startsWith('open '): {
          const target = cmd.slice(5).trim()
          if (WINDOWS.includes(target)) {
            openWindow(target)
            out.push({ type: 'output', text: `Opening ${target} window...` })
          } else {
            out.push({ type: 'output', text: `Unknown window: "${target}". Available: ${WINDOWS.join(', ')}` })
          }
          break
        }

        case cmd === 'ping':
          out.push({ type: 'output', text: 'pong! 👋 Hey there, thanks for visiting.' })
          break

        case cmd === 'date':
          out.push({ type: 'output', text: new Date().toString() })
          break

        case cmd === 'clear':
          // Signal to clear — handled below
          return [{ type: 'comment', text: '# Terminal cleared — type "help" for commands' }]

        default:
          out.push({ type: 'output', text: `zsh: command not found: ${raw.trim()}` })
          out.push({ type: 'comment', text: '# Type "help" to see available commands' })
      }

      return out
    },
    [openWindow]
  )

  const handleKeyDown = useCallback(
    (e: KeyboardEvent<HTMLInputElement>) => {
      if (e.key !== 'Enter') return
      const newLines = processCommand(inputValue)
      if (newLines.length === 1 && newLines[0].type === 'comment' && newLines[0].text.includes('cleared')) {
        setLines(newLines)
      } else {
        setLines((prev) => [...prev, ...newLines])
      }
      setInputValue('')
    },
    [inputValue, processCommand]
  )

  return (
    <>
      <div
        ref={termRef}
        className="term"
        onClick={() => inputRef.current?.focus()}
      >
        {lines.map((line, i) => {
          if (line.type === 'comment') {
            return (
              <div key={i} className="term-line">
                <span className="term-cmt">{line.text}</span>
              </div>
            )
          }
          if (line.type === 'input') {
            return (
              <div key={i} className="term-line">
                <span className="term-prompt">bichesq@portfolio ~$</span>
                <span className="term-cmd">{line.text}</span>
              </div>
            )
          }
          return (
            <div key={i} className="term-line">
              {line.text === '' ? (
                <span>&nbsp;</span>
              ) : (
                <span className="term-out">{line.text}</span>
              )}
            </div>
          )
        })}
      </div>

      <div className="term-input-row">
        <span className="term-input-prompt">bichesq@portfolio ~$</span>
        <input
          ref={inputRef}
          className="term-input"
          type="text"
          value={inputValue}
          onChange={(e) => setInputValue(e.target.value)}
          onKeyDown={handleKeyDown}
          autoComplete="off"
          autoCorrect="off"
          autoCapitalize="off"
          spellCheck={false}
          aria-label="Terminal input"
        />
      </div>
    </>
  )
}
