import { AnimatePresence, motion } from 'framer-motion'
import { useEffect, useMemo, useState } from 'react'
import NavMenu, { type ViewId } from './components/NavMenu'
import Dashboard from './components/Dashboard'
import Departures from './sections/Departures'
import Radar from './sections/Radar'
import BoardingPass from './sections/BoardingPass'
import FlightLogs from './sections/FlightLogs'
import { useLocalTimeState } from './hooks/useLocalTimeState'

const BASE_BACKGROUND = '/backgrounds/airport_terminal.png'

function Overlay({ view }: { view: ViewId }) {
  if (view === 'departures') return <Departures />
  if (view === 'radar') return <Radar />
  if (view === 'boarding') return <BoardingPass />
  if (view === 'logs') return <FlightLogs />
  return null
}

export default function App() {
  const [view, setView] = useState<ViewId>('terminal')
  const [soundOn, setSoundOn] = useState(false)

  const { now, timeState } = useLocalTimeState()

  const bgUrl = BASE_BACKGROUND

  const uiTone = useMemo(() => {
    if (timeState === 'night') return 'night'
    if (timeState === 'day') return 'day'
    return 'sunset'
  }, [timeState])

  const overlayTint =
    timeState === 'day'
      ? 'bg-black/20'
      : timeState === 'sunset'
        ? 'bg-gradient-to-b from-orange-400/18 via-black/22 to-black/30'
        : 'bg-black/45'

  const bgFilter =
    timeState === 'day'
      ? 'brightness(1.06) contrast(1.06) saturate(1.02)'
      : timeState === 'sunset'
        ? 'brightness(1.00) contrast(1.06) saturate(1.10)'
        : 'brightness(0.78) contrast(1.14) saturate(0.92)'

  useEffect(() => {
    document.documentElement.dataset.tone = uiTone
  }, [uiTone])

  return (
    <div className="min-h-dvh w-full text-white">
      {/* Background container */}
      <div
        className="fixed inset-0 -z-10 transition-all duration-700 ease-in-out"
        style={{
          backgroundImage: `url(${bgUrl})`,
          backgroundSize: 'cover',
          backgroundPosition: 'center',
          filter: bgFilter,
        }}
      >
        {/* Readability overlay + subtle blur */}
        <div className={`absolute inset-0 ${overlayTint} transition-all duration-700 ease-in-out`} />
        <div className="absolute inset-0 backdrop-blur-[1.5px] transition-all duration-700 ease-in-out" />
      </div>

      <NavMenu
        view={view}
        onNavigate={setView}
        localTime={now}
        soundOn={soundOn}
        onToggleSound={() => setSoundOn((s) => !s)}
      />

      {/* Main stage */}
      <main className="pt-16 md:pt-[72px]">
        <AnimatePresence mode="wait">
          {view === 'terminal' ? (
            <motion.div
              key="dashboard"
              initial={{ opacity: 0, y: 8 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -8 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="w-full"
            >
              <Dashboard
                tone={uiTone}
                soundOn={soundOn}
                onToggleSound={() => setSoundOn((s) => !s)}
                onQuickNav={setView}
              />
            </motion.div>
          ) : (
            <motion.div
              key={view}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -10 }}
              transition={{ duration: 0.35, ease: 'easeOut' }}
              className="mx-auto max-w-6xl px-4 md:px-6"
            >
              <div className="mt-6 md:mt-10">
                <Overlay view={view} />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </main>
    </div>
  )
}

