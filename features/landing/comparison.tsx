import { CheckIcon, XIcon } from "lucide-react"

import { COMPARISON } from "./proofera-data"

/** Klasik model ile ProofEra: temiz, iki sütunlu karşılaştırma. */
export function Comparison() {
  return (
    <section id="yaklasim" aria-labelledby="yaklasim-baslik" className="border-t py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <h2 id="yaklasim-baslik" className="text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            İzlenen saatleri değil, çalışan çıktıları ölçer.
          </h2>
          <p className="mt-5 text-lg leading-relaxed text-muted-foreground">
            Çevrim içi eğitimlerden alınan standart sertifikalar adayın gerçek problem çözme becerisini kanıtlamaz. ProofEra, her yetkinlik belgesinin arkasına şeffaf bir üretim geçmişi yerleştirir.
          </p>
        </div>

        <div className="mt-16 grid gap-6 md:grid-cols-2">
          <div className="rounded-2xl border bg-muted/40 p-8">
            <h3 className="text-base font-semibold text-muted-foreground">{COMPARISON.classic.title}</h3>
            <ul className="mt-6 flex flex-col gap-5">
              {COMPARISON.classic.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <XIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground/70" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-card p-8 shadow-sm">
            <h3 className="text-base font-semibold text-primary">{COMPARISON.proofera.title}</h3>
            <ul className="mt-6 flex flex-col gap-5">
              {COMPARISON.proofera.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed">
                  <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  )
}
