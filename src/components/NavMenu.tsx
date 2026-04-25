import { useEffect, useMemo, useState } from 'react'

export type ViewId = 'terminal' | 'departures' | 'radar' | 'boarding' | 'logs'

const ITEMS: Array<{ id: ViewId; label: string }> = [
  { id: 'terminal', label: 'Terminal' },
  { id: 'departures', label: 'Departures' },
  { id: 'radar', label: 'Radar' },
  { id: 'boarding', label: 'Boarding Pass' },
  { id: 'logs', label: 'Flight Logs' },
]

function formatLocalTime(d: Date) {
  // Keep it signage-simple and locale-friendly.
  return d.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' })
}

export default function NavMenu({
  view,
  onNavigate,
  localTime,
  soundOn,
  onToggleSound,
}: {
  view: ViewId
  onNavigate: (v: ViewId) => void
  localTime: Date
  soundOn: boolean
  onToggleSound: () => void
}) {
  const [mounted, setMounted] = useState(false)
  useEffect(() => setMounted(true), [])

  const timeText = useMemo(() => (mounted ? formatLocalTime(localTime) : '--:--'), [localTime, mounted])

  return (
    <header className="fixed inset-x-0 top-0 z-50">
      <div className="mx-auto max-w-6xl px-3 md:px-6">
        <div className="mt-3 flex items-center justify-between rounded-xl bg-[rgba(20,20,20,0.70)] px-3 py-2 backdrop-blur-md ring-1 ring-white/10 md:px-4 md:py-3">
          {/* Left */}
          <div className="min-w-0">
            <div className="font-signage text-[13px] font-semibold tracking-[0.14em] md:text-[14px]">
              KUSHAGRA PORTFOLIO
            </div>
            <div className="text-[11px] text-white/70 md:text-[12px]">CYBERSECURITY TERMINAL</div>
          </div>

          {/* Center */}
          <nav className="hidden flex-1 justify-center md:flex">
            <div className="flex items-center gap-1 rounded-lg bg-black/20 p-1 ring-1 ring-white/10">
              {ITEMS.map((item) => {
                const active = item.id === view
                return (
                  <button
                    key={item.id}
                    onClick={() => onNavigate(item.id)}
                    className={[
                      'font-signage rounded-md px-3 py-2 text-[12px] transition-colors',
                      active
                        ? 'bg-black/60 text-[#e8a910] ring-1 ring-[#e8a910]/30'
                        : 'text-white/80 hover:bg-black/40 hover:text-white',
                    ].join(' ')}
                  >
                    {item.label}
                  </button>
                )
              })}
            </div>
          </nav>

          {/* Right */}
          <div className="flex items-center gap-2 md:gap-3">
            <div className="hidden text-right md:block">
              <div className="text-[11px] text-white/60">Local Time</div>
              <div className="font-signage text-[13px] tracking-[0.10em]">{timeText}</div>
            </div>

            <button
              onClick={onToggleSound}
              className="rounded-lg bg-black/30 px-3 py-2 text-[12px] text-white/80 ring-1 ring-white/10 transition hover:bg-black/45 hover:text-white"
              aria-pressed={soundOn}
            >
              {soundOn ? 'Sound: On' : 'Sound: Off'}
            </button>
          </div>
        </div>

        {/* Mobile nav */}
        <div className="mt-2 md:hidden">
          <div className="flex flex-wrap gap-2 rounded-xl bg-[rgba(20,20,20,0.70)] p-2 backdrop-blur-md ring-1 ring-white/10">
            {ITEMS.map((item) => {
              const active = item.id === view
              return (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={[
                    'font-signage flex-1 rounded-lg px-3 py-2 text-[12px] transition-colors',
                    active ? 'bg-black/60 text-[#e8a910] ring-1 ring-[#e8a910]/30' : 'bg-black/20 text-white/80',
                  ].join(' ')}
                >
                  {item.label}
                </button>
              )
            })}
            <div className="ml-auto flex items-center gap-2 px-1 text-[12px] text-white/70">
              <span className="text-white/50">Time</span>
              <span className="font-signage tracking-[0.10em]">{timeText}</span>
            </div>
          </div>
        </div>
      </div>
    </header>
  )
}

