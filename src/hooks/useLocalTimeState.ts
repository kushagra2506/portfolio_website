import { useEffect, useMemo, useState } from 'react'

export type TimeState = 'day' | 'sunset' | 'night'

function computeTimeState(hour: number): TimeState {
  if (hour >= 6 && hour < 17) return 'day'
  if (hour >= 17 && hour < 20) return 'sunset'
  return 'night'
}

export function useLocalTimeState() {
  const [now, setNow] = useState(() => new Date())

  useEffect(() => {
    const tick = () => setNow(new Date())
    tick()
    const id = window.setInterval(tick, 60_000)
    return () => window.clearInterval(id)
  }, [])

  const timeState = useMemo(() => computeTimeState(now.getHours()), [now])

  return { now, timeState }
}

