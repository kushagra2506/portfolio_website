import SectionShell from './SectionShell'

const SKILLS: Array<{ label: string; value: number; hint: string }> = [
  { label: 'Web Security', value: 86, hint: 'OWASP testing, auth, input, sessions' },
  { label: 'Networking', value: 74, hint: 'traffic analysis, fundamentals, tooling' },
  { label: 'Recon / OSINT', value: 80, hint: 'enumeration, automation, prioritization' },
  { label: 'CTF / Labs', value: 77, hint: 'methodology, writeups, repeatable steps' },
]

export default function Radar() {
  return (
    <SectionShell title="RADAR" subtitle="Skills visualization (clean, 2D).">
      <div className="grid gap-4 md:grid-cols-2">
        <div className="rounded-xl bg-black/35 p-4 ring-1 ring-white/10">
          <div className="font-signage text-[12px] tracking-[0.14em] text-white/70">Signal Strength</div>
          <div className="mt-4 grid gap-4">
            {SKILLS.map((s) => (
              <div key={s.label}>
                <div className="flex items-baseline justify-between gap-3">
                  <div className="text-[13px] text-white/85">{s.label}</div>
                  <div className="font-signage text-[12px] tracking-[0.12em] text-[#e8a910]">{s.value}%</div>
                </div>
                <div className="mt-2 h-2 overflow-hidden rounded-full bg-white/10">
                  <div
                    className="h-full rounded-full bg-[#e8a910]"
                    style={{ width: `${s.value}%`, transition: 'width 0.8s ease-in-out' }}
                  />
                </div>
                <div className="mt-1 text-[12px] text-white/55">{s.hint}</div>
              </div>
            ))}
          </div>
        </div>

        <div className="rounded-xl bg-black/35 p-4 ring-1 ring-white/10">
          <div className="font-signage text-[12px] tracking-[0.14em] text-white/70">Categories</div>
          <div className="mt-4 grid gap-3 text-[13px] text-white/75">
            <div className="rounded-lg bg-black/30 p-3 ring-1 ring-white/10">
              <div className="text-white/85">Web App Testing</div>
              <div className="mt-1 text-[12px] text-white/55">Auth flows, access control, input validation, SSRF/XSS basics</div>
            </div>
            <div className="rounded-lg bg-black/30 p-3 ring-1 ring-white/10">
              <div className="text-white/85">Recon & Automation</div>
              <div className="mt-1 text-[12px] text-white/55">subdomains, endpoints, prioritization, clean outputs</div>
            </div>
            <div className="rounded-lg bg-black/30 p-3 ring-1 ring-white/10">
              <div className="text-white/85">Network Analysis</div>
              <div className="mt-1 text-[12px] text-white/55">packets → hypotheses → validation</div>
            </div>
          </div>
        </div>
      </div>
    </SectionShell>
  )
}

