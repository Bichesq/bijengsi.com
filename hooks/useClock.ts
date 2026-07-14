'use client'

import { useState, useEffect } from 'react'

type ClockVariant = 'full' | 'time'

const FORMATS: Record<ClockVariant, Intl.DateTimeFormatOptions> = {
  // "Mon, Jul 14, 10:30 AM" — macOS menu bar
  full: { hour: 'numeric', minute: '2-digit', hour12: true, weekday: 'short', month: 'short', day: 'numeric' },
  // "10:30 AM" — iOS status bar
  time: { hour: 'numeric', minute: '2-digit', hour12: true },
}

export function useClock(variant: ClockVariant = 'full'): string {
  const [time, setTime] = useState<string>('')

  useEffect(() => {
    function format(): string {
      return new Date().toLocaleTimeString('en-US', FORMATS[variant])
    }
    setTime(format())
    const id = setInterval(() => setTime(format()), 1000)
    return () => clearInterval(id)
  }, [variant])

  return time
}
