import SectionShell from './SectionShell'

export default function BoardingPass() {
  return (
    <SectionShell title="BOARDING PASS" subtitle="Resume download, styled like a boarding pass.">
      <div className="mx-auto max-w-4xl">
        <div className="overflow-hidden rounded-2xl bg-gradient-to-b from-[#161616]/90 to-[#0c0c0c]/90 text-white ring-1 ring-white/10 backdrop-blur-md">
          {/* Top strip */}
          <div className="flex items-center justify-between gap-3 border-b border-white/10 px-5 py-4">
            <div className="flex items-center gap-3">
              <div className="rounded-md bg-[#e8a910]/15 px-2 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#e8a910] ring-1 ring-[#e8a910]/25">
                BOARDING PASS
              </div>
              <div className="text-[11px] tracking-[0.18em] text-white/70">
                TERMINAL AIR <span className="text-white/40">•</span> PORTFOLIO AIRLINES
              </div>
            </div>
            <div className="text-[11px] tracking-[0.16em] text-white/55">SEC-2026</div>
          </div>

          {/* Main pass */}
          <div className="grid gap-0 md:grid-cols-12">
            {/* Left details */}
            <div className="p-5 md:col-span-8 md:p-6">
              <div className="grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-[11px] tracking-[0.18em] text-white/55">PASSENGER</div>
                  <div className="mt-2 text-[18px] font-semibold tracking-[0.04em]">Kushagra Agnihotri</div>
                </div>
                <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-[11px] tracking-[0.18em] text-white/55">ROLE</div>
                  <div className="mt-2 text-[14px] font-medium text-white/85">Cybersecurity Specialist</div>
                  <div className="mt-1 text-[12px] text-white/55">Web App Security • Recon • CTF</div>
                </div>
              </div>

              {/* Airport codes */}
              <div className="mt-5 rounded-xl bg-black/30 p-4 ring-1 ring-white/10 md:p-5">
                <div className="grid grid-cols-3 items-center gap-3">
                  <div>
                    <div className="text-[11px] tracking-[0.18em] text-white/55">FROM</div>
                    <div className="mt-1 font-signage text-[36px] font-semibold tracking-[0.22em] text-white">SEC</div>
                    <div className="text-[12px] text-white/60">Security Analyst</div>
                  </div>
                  <div className="flex items-center justify-center">
                    <div className="h-px w-full bg-white/10" />
                    <div className="mx-3 rounded-full bg-[#e8a910]/15 px-2 py-1 text-[11px] font-semibold tracking-[0.18em] text-[#e8a910] ring-1 ring-[#e8a910]/25">
                      ✈
                    </div>
                    <div className="h-px w-full bg-white/10" />
                  </div>
                  <div className="text-right">
                    <div className="text-[11px] tracking-[0.18em] text-white/55">TO</div>
                    <div className="mt-1 font-signage text-[36px] font-semibold tracking-[0.22em] text-white">LEA</div>
                    <div className="text-[12px] text-white/60">Lead Pentester</div>
                  </div>
                </div>
              </div>

              {/* Small grid */}
              <div className="mt-5 grid gap-4 md:grid-cols-2">
                <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-[11px] tracking-[0.18em] text-white/55">FLIGHT</div>
                  <div className="mt-2 font-signage text-[14px] tracking-[0.18em] text-white/85">KA-RESUME</div>
                  <div className="mt-1 text-[12px] text-white/55">Career Track</div>
                </div>
                <div className="rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-[11px] tracking-[0.18em] text-white/55">LOCATION</div>
                  <div className="mt-2 text-[14px] font-medium text-white/85">New Delhi, India</div>
                  <div className="mt-1 text-[12px] text-white/55">Open to remote / onsite</div>
                </div>
              </div>

              {/* Skill tags */}
              <div className="mt-5 flex flex-wrap gap-2">
                {['AppSec', 'Recon', 'OSINT', 'CTF', 'Networking', 'Log Analysis'].map((t) => (
                  <span
                    key={t}
                    className="rounded-full bg-black/35 px-3 py-1 text-[11px] tracking-[0.12em] text-white/70 ring-1 ring-white/10"
                  >
                    {t}
                  </span>
                ))}
                <span className="rounded-full bg-[#e8a910]/15 px-3 py-1 text-[11px] font-semibold tracking-[0.12em] text-[#e8a910] ring-1 ring-[#e8a910]/25">
                  Available
                </span>
              </div>
            </div>

            {/* Right “stub” */}
            <div className="relative border-t border-white/10 md:col-span-4 md:border-l md:border-t-0">
              <div className="p-5 md:p-6">
                <div className="text-[11px] tracking-[0.18em] text-white/55">BOARDING GROUP</div>
                <div className="mt-2 text-[28px] font-semibold tracking-[0.10em] text-[#e8a910]">A</div>

                <div className="mt-5 grid grid-cols-2 gap-3">
                  <div className="rounded-xl bg-black/30 p-3 ring-1 ring-white/10">
                    <div className="text-[11px] tracking-[0.16em] text-white/55">SEAT</div>
                    <div className="mt-1 font-signage text-[14px] tracking-[0.20em] text-white/85">1A</div>
                  </div>
                  <div className="rounded-xl bg-black/30 p-3 ring-1 ring-white/10">
                    <div className="text-[11px] tracking-[0.16em] text-white/55">GATE</div>
                    <div className="mt-1 font-signage text-[14px] tracking-[0.20em] text-white/85">A1</div>
                  </div>
                </div>

                <div className="mt-5 rounded-xl bg-black/30 p-4 ring-1 ring-white/10">
                  <div className="text-[11px] tracking-[0.18em] text-white/55">PASS ID</div>
                  <div className="mt-2 font-signage text-[12px] tracking-[0.18em] text-white/75">SEC-LEA-2506</div>
                  <div className="mt-1 text-[12px] text-white/55">Verified • Lounge Access</div>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom bar */}
          <div className="flex flex-col gap-3 border-t border-white/10 px-5 py-4 md:flex-row md:items-center md:justify-between md:px-6">
            <div className="flex items-center gap-2 text-[12px] text-white/65">
              <div className="h-6 w-32 rounded bg-white/5 ring-1 ring-white/10" />
              <span className="hidden sm:inline">Airport verification scan</span>
            </div>
            <a
              href="/resume.pdf"
              className="inline-flex items-center justify-center rounded-xl bg-[#e8a910] px-4 py-3 text-[13px] font-semibold text-black transition hover:brightness-95"
            >
              Download Boarding Pass
            </a>
          </div>
        </div>

        <div className="mt-3 text-center text-[12px] text-white/55">
          Add your PDF at <code className="rounded bg-white/10 px-1 py-0.5">public/resume.pdf</code>.
        </div>
      </div>
    </SectionShell>
  )
}

