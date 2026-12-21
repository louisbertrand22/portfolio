import { useEffect, useState } from 'react'

export const moments = {
  auto: 'Heure locale',
  dawn: 'Aurore',
  day: 'Jour',
  dusk: 'Crépuscule',
  night: 'Nuit',
}
export type Moment = keyof typeof moments

function localHour() {
  const now = new Date()
  return now.getHours() + now.getMinutes() / 60
}

// Cycle stylisé sans géolocalisation. Les transitions suivent l’horloge du visiteur.
export function useDaylight(paused: boolean) {
  const [moment, setMoment] = useState<Moment>('auto')
  const [local, setLocal] = useState(localHour)
  useEffect(() => {
    if (paused || moment !== 'auto') return
    const refresh = () => setLocal(localHour())
    refresh()
    const timer = window.setInterval(refresh, 60000)
    document.addEventListener('visibilitychange', refresh)
    return () => {
      clearInterval(timer)
      document.removeEventListener('visibilitychange', refresh)
    }
  }, [paused, moment])
  const hour = { auto: local, dawn: 6.5, day: 13, dusk: 19.75, night: 23 }[moment]
  const distance = Math.abs(hour - 13)
  const night = Math.min(1, Math.max(0, (distance - 5.5) / 2.5))
  const warmth = Math.max(0, 1 - Math.abs(distance - 6.5) / 2)
  return { hour, night, warmth, moment, setMoment }
}
