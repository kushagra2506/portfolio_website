import SectionShell from './SectionShell'

const LOGS = [
  { id: '01', title: 'Recon notes: building a clean target map', date: '2026-04-01' },
  { id: '02', title: 'Auth testing checklist (practical, fast)', date: '2026-04-10' },
  { id: '03', title: 'Packet triage: what to look at first', date: '2026-04-18' },
]

export default function FlightLogs() {
  return (
    <SectionShell title="FLIGHT LOGS" subtitle="Blog / writeups styled as terminal logs.">
      <div className="grid gap-3">
        {LOGS.map((l) => (
          <article key={l.id} className="rounded-xl bg-black/35 p-4 ring-1 ring-white/10">
            <div className="flex items-baseline justify-between gap-3">
              <div className="font-signage text-[12px] tracking-[0.14em] text-[#e8a910]">{`Flight Log #${l.id}`}</div>
              <div className="text-[12px] text-white/55">{l.date}</div>
            </div>
            <div className="mt-2 text-[14px] font-medium text-white/85">{l.title}</div>
            <div className="mt-2 text-[13px] leading-relaxed text-white/70">
              Replace this stub with your writeup content or link out to a full post.
            </div>
          </article>
        ))}
      </div>
    </SectionShell>
  )
}

