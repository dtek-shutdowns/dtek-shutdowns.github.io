import { useState } from 'react'

export function useDayPicker(today: number | undefined, dayKeys: string[], now: Date) {
  const [showTomorrow, setShowTomorrow] = useState(false)

  const tomorrow = today !== undefined
    ? dayKeys
      .filter(key => Number(key) > today)
      .sort((a, b) => Number(a) - Number(b))[0] || null
    : null
  const currentTimestamp = Math.floor(now.getTime() / 1000)
  const autoShowTomorrow = today !== undefined && currentTimestamp - today >= 86400
  const selectedDay = (showTomorrow || autoShowTomorrow) ? tomorrow : today

  return {
    showTomorrow,
    autoShowTomorrow,
    selectedDay,
    setShowTomorrow,
  }
}
