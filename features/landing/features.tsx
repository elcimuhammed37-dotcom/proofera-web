import { BriefcaseIcon, FolderCheckIcon, MessagesSquareIcon, SparklesIcon } from "lucide-react"

import { BentoCard, BentoGrid } from "@/components/ui/bento-grid"
import { StatusBadge } from "@/kit/ui-patterns/status-badge"

import { BENTO_FEATURES } from "./proofera-data"

function EvidenceTierPreview() {
  const tiers = [
    { level: "Seviye 1", label: "Proje İncelemesi", tone: "muted" as const },
    { level: "Seviye 2", label: "İş Simülasyonu Onaylı", tone: "info" as const },
    { level: "Seviye 3", label: "Dinamik Mülakat Doğrulamalı", tone: "success" as const },
  ]
  return (
    <div
      aria-hidden
      className="flex flex-wrap items-center gap-2 rounded-xl border bg-muted/35 p-3.5"
    >
      {tiers.map((tier) => (
        <div
          key={tier.level}
          className="flex flex-1 items-center justify-between gap-2 rounded-lg border bg-card px-3 py-2 shadow-2xs"
        >
          <span className="truncate text-xs font-medium">{tier.label}</span>
          <StatusBadge tone={tier.tone} dot={false} className="font-mono text-[11px]">
            {tier.level}
          </StatusBadge>
        </div>
      ))}
    </div>
  )
}

function SimulationMiniPreview() {
  return (
    <div aria-hidden className="rounded-xl border border-sidebar-border bg-sidebar p-3.5 font-mono text-[11px] text-sidebar-foreground">
      <div className="mb-2 flex items-center justify-between text-sidebar-foreground/65">
        <span>orders.controller.ts</span>
        <span className="rounded bg-sidebar-primary/30 px-1.5 py-0.5 text-[10px] text-sidebar-primary-foreground">
          Vaka Analizi
        </span>
      </div>
      <p className="truncate text-sidebar-foreground/90">POST /orders → Kök neden &amp; çözüm</p>
      <p className="mt-1 truncate text-sidebar-foreground/65">4 standart değerlendirme kriteri</p>
    </div>
  )
}

function InterviewMiniPreview() {
  return (
    <div aria-hidden className="flex flex-col gap-2 rounded-xl border bg-muted/35 p-3.5 text-xs">
      <div className="flex items-center justify-between">
        <span className="font-semibold text-primary">Mimari Tasarım · Soru 1/3</span>
        <span className="font-mono text-[11px] text-muted-foreground">REST API</span>
      </div>
      <p className="line-clamp-2 text-muted-foreground">
        &ldquo;Katmanları (rota, servis, veri erişimi) nasıl ayırdınız ve neden?&rdquo;
      </p>
    </div>
  )
}

function MatchingMiniPreview() {
  const bars = [
    { label: "Teknik Mimari Uyumu", pct: "w-[88%]", val: "88/100" },
    { label: "Problem Çözme & Test Yaklaşımı", pct: "w-[82%]", val: "82/100" },
  ]
  return (
    <div aria-hidden className="grid gap-2.5 rounded-xl border bg-muted/35 p-3.5 sm:grid-cols-2">
      {bars.map((bar) => (
        <div key={bar.label} className="rounded-lg border bg-card p-2.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-medium">{bar.label}</span>
            <span className="font-mono text-[11px] font-semibold text-primary">{bar.val}</span>
          </div>
          <div className="mt-2 h-1.5 w-full overflow-hidden rounded-full bg-muted">
            <div className={`h-full rounded-full bg-primary ${bar.pct}`} />
          </div>
        </div>
      ))}
    </div>
  )
}

const VISUALS = [
  { Icon: FolderCheckIcon, eyebrow: "Modül 01", background: <EvidenceTierPreview /> },
  { Icon: BriefcaseIcon, eyebrow: "Modül 02", background: <SimulationMiniPreview /> },
  { Icon: MessagesSquareIcon, eyebrow: "Modül 03", background: <InterviewMiniPreview /> },
  { Icon: SparklesIcon, eyebrow: "Modül 04", background: <MatchingMiniPreview /> },
]

/** Temel özellikler: şablonun zengin mikro-önizlemeli Bento Grid yapısı. */
export function Features() {
  return (
    <section id="ozellikler" aria-labelledby="ozellikler-baslik" className="scroll-mt-16 border-t bg-muted/30 py-24 sm:py-32">
      <div className="mx-auto w-full max-w-6xl px-4 sm:px-6 lg:px-8">
        <div className="flex max-w-2xl flex-col gap-3">
          <span className="w-fit rounded-full border border-primary/20 bg-primary/6 px-3 py-1 text-xs font-semibold text-primary">
            Platform Mimarisi
          </span>
          <h2 id="ozellikler-baslik" className="font-heading text-3xl font-bold tracking-tight text-balance sm:text-4xl">
            Dört temel modül üzerine kurulu kanıt sistemi
          </h2>
          <p className="text-lg leading-relaxed text-muted-foreground">
            Projeden mülakata, değerlendirmeden eşleştirmeye kadar tüm süreç somut kanıta dayanır.
          </p>
        </div>

        <BentoGrid className="mt-14">
          {BENTO_FEATURES.map((feature, index) => {
            const visual = VISUALS[index]
            return (
              <BentoCard
                key={feature.name}
                name={feature.name}
                description={feature.description}
                className={feature.className}
                Icon={visual?.Icon}
                eyebrow={visual?.eyebrow}
                background={visual?.background}
              />
            )
          })}
        </BentoGrid>
      </div>
    </section>
  )
}
