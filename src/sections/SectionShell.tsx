import { type ReactNode } from 'react'

export default function SectionShell({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <div className="mx-auto max-w-4xl">
      <div className="rounded-2xl bg-[rgba(20,20,20,0.82)] p-5 backdrop-blur-md ring-1 ring-white/10 md:p-7">
        <div className="flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
          <div>
            <div className="font-signage text-[12px] tracking-[0.18em] text-[#e8a910]">{title}</div>
            {subtitle ? <div className="mt-1 text-[13px] text-white/70">{subtitle}</div> : null}
          </div>
        </div>
        <div className="mt-5">{children}</div>
      </div>
    </div>
  )
}

