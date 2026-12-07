import { useEffect, useState } from 'react'

export type CountdownParts = {
  readonly days: number
  readonly hours: number
  readonly minutes: number
  readonly seconds: number
  readonly expired: boolean
}

function getCountdownParts(endsAtMs: number, nowMs: number): CountdownParts {
  const remainingMs = Math.max(0, endsAtMs - nowMs)
  const totalSeconds = Math.floor(remainingMs / 1000)

  return {
    days: Math.floor(totalSeconds / 86_400),
    hours: Math.floor((totalSeconds % 86_400) / 3_600),
    minutes: Math.floor((totalSeconds % 3_600) / 60),
    seconds: totalSeconds % 60,
    expired: remainingMs <= 0,
  }
}

/**
 * Ticks once a second until `endsAtIso`. Returns `null` until mounted on the client so the
 * server-rendered markup never disagrees with the first client render.
 */
export function useOfferCountdown(endsAtIso: string): CountdownParts | null {
  const endsAtMs = Date.parse(endsAtIso)
  const [parts, setParts] = useState<CountdownParts | null>(null)

  useEffect(() => {
    if (Number.isNaN(endsAtMs)) return

    const tick = () => setParts(getCountdownParts(endsAtMs, Date.now()))
    tick()

    const id = window.setInterval(tick, 1000)
    return () => window.clearInterval(id)
  }, [endsAtMs])

  return parts
}
