import { motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import type { ViewId } from './NavMenu'
import { setAmbienceEnabled } from '../lib/ambient'

type Tone = 'day' | 'sunset' | 'night'

type FlightRow = {
  flight: string
  destination: string
  status: string
  gate: string
}

const FLIGHTS: FlightRow[] = [
  { flight: 'KA-101', destination: 'Web Security', status: 'Boarding', gate: 'A7' },
  { flight: 'KA-204', destination: 'Networking', status: 'On Time', gate: 'B3' },
  { flight: 'KA-330', destination: 'Recon & OSINT', status: 'Final Call', gate: 'C2' },
  { flight: 'KA-512', destination: 'CTF / Labs', status: 'Delayed', gate: 'D1' },
  { flight: 'KA-777', destination: 'Malware Analysis', status: 'Scheduled', gate: 'E5' },
]

function useRotatingRows(rows: FlightRow[]) {
  const [tick, setTick] = useState(0)
  useEffect(() => {
    const id = window.setInterval(() => setTick((t) => t + 1), 3500)
    return () => window.clearInterval(id)
  }, [])
  return useMemo(() => {
    const start = tick % rows.length
    return [...rows.slice(start), ...rows.slice(0, start)].slice(0, 6)
  }, [rows, tick])
}

export default function Dashboard({
  tone,
  soundOn,
  onToggleSound,
  onQuickNav,
}: {
  tone: Tone
  soundOn: boolean
  onToggleSound: () => void
  onQuickNav: (v: ViewId) => void
}) {
  const rows = useRotatingRows(FLIGHTS)

  useEffect(() => {
    setAmbienceEnabled(soundOn)
  }, [soundOn])

  const uiDim = tone === 'night' ? 'opacity-[0.94]' : 'opacity-100'

  return (
    <div className={`mx-auto max-w-6xl px-4 md:px-6 ${uiDim}`}>
      <div className="grid gap-6 py-6 md:grid-cols-12 md:gap-10 md:py-12">
        {/* Right column: departure board (primary focus) */}
        <section className="md:col-span-8">
          <div className="rounded-2xl bg-black/60 p-4 ring-1 ring-[#e8a910]/25 backdrop-blur-md md:p-6">
            <div className="flex items-baseline justify-between gap-4">
              <div>
                <div className="font-signage text-[12px] tracking-[0.18em] text-white/70">DEPARTURES</div>
                <div className="mt-1 text-[12px] text-white/55">Each project is a “flight” — click Departures for full details.</div>
              </div>
              <div className="rounded-lg bg-[#e8a910]/10 px-3 py-1 text-[12px] text-[#e8a910] ring-1 ring-[#e8a910]/25">
                Lounge Board
              </div>
            </div>

            <div className="mt-4 overflow-hidden rounded-xl ring-1 ring-white/10">
              <div className="grid grid-cols-4 bg-black/80 px-4 py-3 text-[11px] font-semibold tracking-[0.18em] text-[#e8a910]">
                <div>FLIGHT</div>
                <div>DESTINATION</div>
                <div>STATUS</div>
                <div className="text-right">GATE</div>
              </div>

              <div className="divide-y divide-white/10 bg-black/65">
                {rows.map((r) => (
                  <motion.div
                    key={`${r.flight}-${r.destination}`}
                    initial={{ opacity: 0, y: 6 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.35, ease: 'easeOut' }}
                    className="grid grid-cols-4 px-4 py-3 text-[13px]"
                  >
                    <div className="font-signage tracking-[0.12em] text-[#e8a910]">{r.flight}</div>
                    <div className="text-white/85">{r.destination}</div>
                    <div className="text-white/80">{r.status}</div>
                    <div className="text-right font-signage tracking-[0.10em] text-white/85">{r.gate}</div>
                  </motion.div>
                ))}
              </div>
            </div>
          </div>

          {/* Quick access row (keeps the UI useful but lighter) */}
          <div className="mt-5 grid grid-cols-2 gap-4 md:mt-6 md:grid-cols-4">
            {[
              { title: 'Departures', subtitle: 'Projects', id: 'departures' as const },
              { title: 'Radar', subtitle: 'Skills', id: 'radar' as const },
              { title: 'Boarding Pass', subtitle: 'Resume', id: 'boarding' as const },
              { title: 'Flight Logs', subtitle: 'Writeups', id: 'logs' as const },
            ].map((card) => (
              <button
                key={card.id}
                onClick={() => onQuickNav(card.id)}
                className="rounded-2xl bg-[rgba(20,20,20,0.72)] p-4 text-left backdrop-blur-md ring-1 ring-white/10 transition hover:bg-[rgba(20,20,20,0.78)] hover:ring-white/15"
              >
                <div className="font-signage text-[12px] tracking-[0.14em] text-[#e8a910]">{card.title}</div>
                <div className="mt-1 text-[12px] text-white/70">{card.subtitle}</div>
              </button>
            ))}
          </div>
        </section>

        {/* Left column: compact welcome + ambience */}
        <section className="md:col-span-4">
          <div className="rounded-2xl bg-[rgba(20,20,20,0.72)] p-5 backdrop-blur-md ring-1 ring-white/10 md:p-6">
            <div className="font-signage text-[12px] tracking-[0.16em] text-white/70">WELCOME ONBOARD</div>
            <h1 className="mt-3 text-2xl font-semibold leading-tight md:text-[28px]">
              Kushagra Agnihotri
              <span className="block text-[13px] font-medium text-white/70">
                Cybersecurity • Web App Security • Recon • CTF
              </span>
            </h1>
            <p className="mt-3 text-[13px] leading-relaxed text-white/75">
              A calm, airport-lounge style portfolio. Use the menu to open sections as overlays while the environment adapts to your local time.
            </p>
          </div>

          <div className="mt-6 rounded-2xl bg-[rgba(20,20,20,0.72)] p-5 backdrop-blur-md ring-1 ring-white/10">
            <div className="flex items-center justify-between gap-3">
              <div>
                <div className="font-signage text-[12px] tracking-[0.14em] text-white/70">Airport Ambience</div>
                <div className="mt-1 text-[12px] text-white/65">Terminal announcements • distant aircraft</div>
              </div>
              <button
                onClick={onToggleSound}
                className="rounded-lg bg-black/35 px-3 py-2 text-[12px] text-white/85 ring-1 ring-white/10 transition hover:bg-black/50"
              >
                {soundOn ? 'Mute' : 'Play'}
              </button>
            </div>

            <div className="mt-4 flex items-end gap-1">
              {Array.from({ length: 16 }).map((_, i) => (
                <motion.div
                  key={i}
                  className="w-2 rounded bg-[#e8a910]/75"
                  animate={{
                    height: soundOn ? [6, 16, 10, 18, 8][i % 5] : 6,
                    opacity: soundOn ? 1 : 0.35,
                  }}
                  transition={{ duration: 0.8, repeat: soundOn ? Infinity : 0, repeatType: 'mirror', delay: i * 0.03 }}
                  style={{ filter: tone === 'night' ? 'drop-shadow(0 0 0.2px rgba(232,169,16,0.35))' : undefined }}
                />
              ))}
            </div>
          </div>
        </section>
      </div>
    </div>
  )
}

