import { AnimatePresence, motion } from 'framer-motion'
import { useState } from 'react'
import SectionShell from './SectionShell'

type Project = {
  flight: string
  title: string
  stack: string
  status: string
  gate: string
  details: string
}

const PROJECTS: Project[] = [
  {
    flight: 'KA-101',
    title: 'Web Security Toolkit',
    stack: 'React • Node • OWASP tooling',
    status: 'Boarding',
    gate: 'A7',
    details:
      'A curated set of scripts and utilities for recon, request replay, and security checks. Designed for fast iteration and clear reporting.',
  },
  {
    flight: 'KA-204',
    title: 'Network Visibility Dashboard',
    stack: 'Wireshark • Zeek • ELK',
    status: 'On Time',
    gate: 'B3',
    details:
      'A lightweight workflow to convert packet + log telemetry into actionable insights, focused on triage and incident timelines.',
  },
  {
    flight: 'KA-330',
    title: 'Recon Automation',
    stack: 'Python • OSINT • Wordlists',
    status: 'Final Call',
    gate: 'C2',
    details:
      'Automates target enumeration and prioritization, with a bias toward reproducible results and clean output suitable for writeups.',
  },
  {
    flight: 'KA-512',
    title: 'CTF Notes & Labs',
    stack: 'Binary • Web • Crypto',
    status: 'Delayed',
    gate: 'D1',
    details:
      'Structured notes and solved labs emphasizing methodology: constraints, hypotheses, experiments, and post-solve cleanup.',
  },
]

export default function Departures() {
  const [open, setOpen] = useState<string | null>(PROJECTS[0]?.flight ?? null)

  return (
    <SectionShell title="DEPARTURES" subtitle="Projects listed as flights (expand for details).">
      <div className="overflow-hidden rounded-xl ring-1 ring-white/10">
        <div className="grid grid-cols-12 bg-black/60 px-4 py-3 text-[11px] font-semibold tracking-[0.18em] text-white/70">
          <div className="col-span-2">FLIGHT</div>
          <div className="col-span-4">DESTINATION</div>
          <div className="col-span-4">STATUS</div>
          <div className="col-span-2 text-right">GATE</div>
        </div>

        <div className="divide-y divide-white/10 bg-black/40">
          {PROJECTS.map((p) => {
            const expanded = open === p.flight
            return (
              <motion.div key={p.flight} layout>
                <button
                  onClick={() => setOpen((cur) => (cur === p.flight ? null : p.flight))}
                  className="grid w-full grid-cols-12 items-center px-4 py-3 text-left transition hover:bg-white/5"
                >
                  <div className="col-span-2 font-signage tracking-[0.12em] text-[#e8a910]">{p.flight}</div>
                  <div className="col-span-4">
                    <div className="text-[13px] text-white/90">{p.title}</div>
                    <div className="mt-0.5 text-[12px] text-white/60">{p.stack}</div>
                  </div>
                  <div className="col-span-4 text-[13px] text-white/80">{p.status}</div>
                  <div className="col-span-2 text-right font-signage tracking-[0.10em] text-white/85">{p.gate}</div>
                </button>

                <AnimatePresence initial={false}>
                  {expanded ? (
                    <motion.div
                      key="details"
                      initial={{ height: 0, opacity: 0 }}
                      animate={{ height: 'auto', opacity: 1 }}
                      exit={{ height: 0, opacity: 0 }}
                      transition={{ duration: 0.35, ease: 'easeInOut' }}
                      style={{ overflow: 'hidden' }}
                    >
                      <motion.div
                        initial={{ y: -4 }}
                        animate={{ y: 0 }}
                        exit={{ y: -4 }}
                        transition={{ duration: 0.25, ease: 'easeOut' }}
                        className="px-4 pb-4"
                      >
                        <div className="rounded-xl bg-[rgba(20,20,20,0.55)] p-4 ring-1 ring-white/10">
                          <div className="text-[13px] leading-relaxed text-white/75">{p.details}</div>
                          <div className="mt-3 flex flex-wrap gap-2">
                            <span className="rounded-md bg-black/40 px-2 py-1 text-[11px] text-white/70 ring-1 ring-white/10">
                              Add links here
                            </span>
                            <span className="rounded-md bg-black/40 px-2 py-1 text-[11px] text-white/70 ring-1 ring-white/10">
                              GitHub / Demo
                            </span>
                          </div>
                        </div>
                      </motion.div>
                    </motion.div>
                  ) : null}
                </AnimatePresence>
              </motion.div>
            )
          })}
        </div>
      </div>
    </SectionShell>
  )
}

