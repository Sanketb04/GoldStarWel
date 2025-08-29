import type { ReactNode } from "react"

export function Section({
  title,
  subtitle,
  children,
}: {
  title: string
  subtitle?: string
  children: ReactNode
}) {
  return (
    <section className="bg-white">
      <div className="mx-auto max-w-6xl px-4 py-10">
        <header className="mb-6">
          <h2 className="text-2xl font-semibold text-slate-900 text-pretty">{title}</h2>
          {subtitle ? <p className="mt-2 text-slate-700 leading-relaxed">{subtitle}</p> : null}
        </header>
        {children}
      </div>
    </section>
  )
}
