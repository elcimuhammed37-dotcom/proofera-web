import { CheckCircle2Icon, MinusCircleIcon } from "lucide-react"

import { StatusBadge } from "@/kit/ui-patterns/status-badge"

import { COMPARISON } from "./proofera-data"

/** Klasik model ile ProofEra: kurumsal iki sütunlu karşılaştırma matrisi. */
export function Comparison() {
  return (
    <section id="yaklasim" aria-labelledby="yaklasim-baslik" className="scroll-mt-16 border-t py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="w-fit rounded-full border border-primary/20 bg-primary/6 px-3 py-1 text-xs font-semibold text-primary">
            Neden ProofEra?
          </span>
          <h2 id="yaklasim-baslik" className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Beyan değil, somut çalışma ve kanıt.
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            CV ve sertifikalar adayın ne yapabildiğini göstermez. ProofEra, her yeteneğin arkasına incelenebilir bir çalışma ve güvenilirlik düzeyi koyar.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-2">
          <div className="flex flex-col rounded-2xl border bg-muted/30 p-7 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b pb-4">
              <h3 className="font-heading text-base font-semibold text-muted-foreground">
                {COMPARISON.classic.title}
              </h3>
              <StatusBadge tone="muted" dot={false}>
                Geleneksel
              </StatusBadge>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {COMPARISON.classic.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <MinusCircleIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground/60" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>

          <div className="flex flex-col rounded-2xl border border-primary/30 bg-card p-7 shadow-(--surface-shadow-raised) ring-2 ring-primary/8 sm:p-8">
            <div className="flex items-center justify-between gap-3 border-b border-primary/15 pb-4">
              <h3 className="font-heading text-base font-semibold text-primary">
                {COMPARISON.proofera.title}
              </h3>
              <StatusBadge tone="info">Kanıta Dayalı</StatusBadge>
            </div>
            <ul className="mt-6 flex flex-col gap-4">
              {COMPARISON.proofera.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm font-medium leading-relaxed text-foreground">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
