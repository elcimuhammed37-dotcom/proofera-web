import { Building2Icon, CheckIcon, GraduationCapIcon, LandmarkIcon } from "lucide-react"

import { IconTile, type TileTone } from "@/kit/ui-patterns/icon-tile"

import { AUDIENCES } from "./proofera-data"

const AUDIENCE_ICONS: { icon: typeof GraduationCapIcon; tone: TileTone }[] = [
  { icon: GraduationCapIcon, tone: "lead" },
  { icon: Building2Icon, tone: "info" },
  { icon: LandmarkIcon, tone: "success" },
]

/** Hedef kitle: IconTile destekli üç kurumsal kart. */
export function Audience() {
  return (
    <section id="kimler-icin" aria-labelledby="kimler-icin-baslik" className="scroll-mt-16 border-t py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="w-fit rounded-full border border-primary/20 bg-primary/6 px-3 py-1 text-xs font-semibold text-primary">
            Paydaşlar
          </span>
          <h2 id="kimler-icin-baslik" className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Yetenek ile kariyer arasında şeffaf köprü
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Genç yetenekleri, işe alım ekiplerini ve üniversite kariyer merkezlerini ortak bir kanıt standardında buluşturur.
          </p>
        </div>

        <div className="mt-14 grid gap-6 md:grid-cols-3">
          {AUDIENCES.map((audience, index) => {
            const visual = AUDIENCE_ICONS[index] ?? AUDIENCE_ICONS[0]
            return (
              <div
                key={audience.title}
                className="flex flex-col gap-5 rounded-2xl border bg-card p-7 shadow-(--surface-shadow) transition-all duration-300 hover:-translate-y-0.5 hover:border-primary/35 hover:shadow-(--surface-shadow-raised)"
              >
                <IconTile icon={visual.icon} tone={visual.tone} size="md" />
                <div>
                  <p className="text-xs font-semibold tracking-wide text-primary">{audience.subtitle}</p>
                  <h3 className="mt-1 font-heading text-xl font-semibold tracking-tight">{audience.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
                <ul className="mt-auto flex flex-col gap-2.5 border-t pt-4 text-sm">
                  {audience.points.map((point) => (
                    <li key={point} className="flex items-start gap-2.5">
                      <CheckIcon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                      <span>{point}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )
          })}
        </div>
      </div>
    </section>
  )
}
