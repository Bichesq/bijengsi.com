'use client'

import { LuSignal, LuWifi, LuBatteryFull } from 'react-icons/lu'
import { useClock } from '@/hooks/useClock'

export default function StatusBar() {
  const time = useClock('time')

  return (
    <div className="m-statusbar">
      <span>{time}</span>
      <span className="m-statusbar-icons">
        <LuSignal size={14} strokeWidth={2.2} />
        <LuWifi size={15} strokeWidth={2.2} />
        <LuBatteryFull size={20} strokeWidth={1.8} />
      </span>
    </div>
  )
}
