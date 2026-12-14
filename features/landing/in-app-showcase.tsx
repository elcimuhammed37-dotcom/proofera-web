import {
  BadgeCheckIcon,
  BriefcaseIcon,
  Building2Icon,
  CheckCircle2Icon,
  FolderCheckIcon,
  GraduationCapIcon,
  LandmarkIcon,
  MessagesSquareIcon,
  MinusCircleIcon,
  SparklesIcon,
} from "lucide-react"
import Link from "next/link"

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { buttonVariants } from "@/components/ui/button"
import { IconTile, type TileTone } from "@/kit/ui-patterns/icon-tile"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { StatusBadge } from "@/kit/ui-patterns/status-badge"
import { cn } from "@/lib/utils"

import { AUDIENCES, BENTO_FEATURES, COMPARISON, HERO_PREVIEW_ROWS, VALUE_PROPOSITION } from "./proofera-data"

const MODULE_ICONS = [FolderCheckIcon, BriefcaseIcon, MessagesSquareIcon, SparklesIcon]
const AUDIENCE_ICONS: { icon: typeof GraduationCapIcon; tone: TileTone }[] = [
  { icon: GraduationCapIcon, tone: "lead" },
  { icon: Building2Icon, tone: "info" },
  { icon: LandmarkIcon, tone: "success" },
]
const ROW_TONES = ["success", "info", "muted"] as const

/**
 * Panel içi tanıtım ekranı (`/tanitim`): kullanıcıyı oturumdan veya kenar
 * çubuğundan koparmadan ProofEra yaklaşımını kurumsal görsellikle sunar.
 */
export function InAppShowcase() {
  return (
    <>
      <PageHeader
        title="Tanıtım Sayfası"
        description="ProofEra'nın somut çalışma ve kanıta dayalı kariyer yaklaşımı."
        meta={<StatusBadge tone="info">v2.0 Platform Mimarisi</StatusBadge>}
      />

      <section
        aria-labelledby="tanitim-hero-baslik"
        className="relative isolate overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-(--surface-shadow-raised) sm:p-8 lg:p-10"
      >
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(90%_90%_at_0%_0%,color-mix(in_oklch,var(--sidebar-primary)_42%,transparent),transparent_65%)]"
        />

        <div className="grid items-center gap-8 lg:grid-cols-[1.1fr_1fr]">
          <div className="flex flex-col items-start">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-3 py-1 text-xs font-medium text-sidebar-foreground">
              <SparklesIcon className="size-3.5" aria-hidden />
              Kanıta Dayalı Kariyer Platformu
            </span>

            <h2 id="tanitim-hero-baslik" className="mt-4 font-heading text-2xl font-bold tracking-tight text-balance sm:text-3xl lg:text-4xl">
              Becerilerini somut çalışmalarla kanıtla.
            </h2>

            <p className="mt-4 max-w-xl text-sm leading-relaxed text-sidebar-foreground/85 sm:text-base">
              {VALUE_PROPOSITION}
            </p>

            <div className="mt-7 flex flex-wrap gap-3">
              <Link
                href="/is-simulasyonlari"
                className={cn(buttonVariants({ size: "lg" }), "bg-card text-foreground shadow-sm hover:bg-card/90")}
              >
                <BriefcaseIcon data-icon="inline-start" />
                İş Simülasyonuna Başla
              </Link>
              <Link
                href="/profilim"
                className={cn(
                  buttonVariants({ variant: "outline", size: "lg" }),
                  "border-sidebar-foreground/25 bg-sidebar-foreground/10 text-sidebar-foreground hover:bg-sidebar-foreground/20 hover:text-sidebar-foreground"
                )}
              >
                <BadgeCheckIcon data-icon="inline-start" />
                Profilimi Görüntüle
              </Link>
            </div>
          </div>

          <div
            aria-label="Örnek Yetkinlik Profili"
            className="overflow-hidden rounded-xl border border-border bg-card text-card-foreground shadow-lg"
          >
            <div className="flex items-start justify-between gap-4 border-b bg-muted/25 p-5">
              <div>
                <span className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                  YETKİNLİK PROFİLİ
                </span>
                <h3 className="mt-0.5 text-base font-semibold">Backend Geliştirici Adayı</h3>
              </div>
              <StatusBadge tone="success">Kanıtlandı</StatusBadge>
            </div>

            <ul className="divide-y">
              {HERO_PREVIEW_ROWS.map((row, idx) => (
                <li key={row.name} className="flex items-center justify-between gap-4 px-5 py-3.5">
                  <div className="flex min-w-0 flex-col">
                    <span className="truncate text-sm font-medium">{row.name}</span>
                    <span className="text-xs text-muted-foreground">{row.kind}</span>
                  </div>
                  <StatusBadge tone={ROW_TONES[idx] ?? "info"} dot={false} className="shrink-0 font-mono text-xs">
                    {row.metric}
                  </StatusBadge>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="tanitim-yaklasim-baslik" className="flex flex-col gap-5 pt-2">
        <div className="max-w-2xl">
          <h2 id="tanitim-yaklasim-baslik" className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
            Beyan değil, somut çalışma ve kanıt.
          </h2>
          <p className="mt-1.5 text-sm leading-relaxed text-muted-foreground sm:text-base">
            CV ve sertifikalar adayın ne yapabildiğini göstermez. ProofEra, her yeteneğin arkasına incelenebilir bir çalışma ve güvenilirlik düzeyi koyar.
          </p>
        </div>

        <div className="grid gap-5 md:grid-cols-2">
          <div className="rounded-2xl border bg-card p-6 shadow-(--surface-shadow)">
            <div className="flex items-center justify-between gap-2 border-b pb-3">
              <h3 className="text-sm font-semibold text-muted-foreground">{COMPARISON.classic.title}</h3>
              <StatusBadge tone="muted" dot={false}>
                Geleneksel
              </StatusBadge>
            </div>
            <ul className="mt-4 flex flex-col gap-3.5">
              {COMPARISON.classic.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm leading-relaxed text-muted-foreground">
                  <MinusCircleIcon className="mt-0.5 size-4 shrink-0 text-muted-foreground/60" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>

          <div className="rounded-2xl border border-primary/30 bg-card p-6 shadow-(--surface-shadow) ring-1 ring-primary/10">
            <div className="flex items-center justify-between gap-2 border-b border-primary/15 pb-3">
              <h3 className="text-sm font-semibold text-primary">{COMPARISON.proofera.title}</h3>
              <StatusBadge tone="info">ProofEra</StatusBadge>
            </div>
            <ul className="mt-4 flex flex-col gap-3.5">
              {COMPARISON.proofera.items.map((item) => (
                <li key={item} className="flex gap-3 text-sm font-medium leading-relaxed">
                  <CheckCircle2Icon className="mt-0.5 size-4 shrink-0 text-primary" aria-hidden />
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>
      </section>

      <section aria-labelledby="tanitim-ozellikler-baslik" className="flex flex-col gap-5 pt-2">
        <h2 id="tanitim-ozellikler-baslik" className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
          Dört temel modül
        </h2>
        <BentoGrid className="gap-5">
          {BENTO_FEATURES.map((feature, idx) => (
            <BentoCard
              key={feature.name}
              name={feature.name}
              description={feature.description}
              Icon={MODULE_ICONS[idx]}
              eyebrow={`Modül 0${idx + 1}`}
              className={feature.className}
            />
          ))}
        </BentoGrid>
      </section>

      <section aria-labelledby="tanitim-kitle-baslik" className="flex flex-col gap-5 pt-2">
        <h2 id="tanitim-kitle-baslik" className="font-heading text-xl font-bold tracking-tight sm:text-2xl">
          Kimler için?
        </h2>
        <div className="grid gap-5 md:grid-cols-3">
          {AUDIENCES.map((audience, idx) => {
            const visual = AUDIENCE_ICONS[idx] ?? AUDIENCE_ICONS[0]
            return (
              <div key={audience.title} className="flex flex-col gap-3.5 rounded-2xl border bg-card p-6 shadow-(--surface-shadow)">
                <IconTile icon={visual.icon} tone={visual.tone} size="sm" />
                <div>
                  <p className="text-xs font-semibold text-primary">{audience.subtitle}</p>
                  <h3 className="mt-0.5 font-heading text-base font-semibold">{audience.title}</h3>
                </div>
                <p className="text-sm leading-relaxed text-muted-foreground">{audience.description}</p>
              </div>
            )
          })}
        </div>
      </section>
    </>
  )
}
