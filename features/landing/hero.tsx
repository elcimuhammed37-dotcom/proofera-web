"use client"

import { ArrowRightIcon, BadgeCheckIcon, LayersIcon, SparklesIcon } from "lucide-react"
import { useRouter } from "next/navigation"

import { Badge } from "@/components/ui/badge"
import { ShimmerButton } from "@/components/ui/shimmer-button"
import { StatusBadge } from "@/kit/ui-patterns/status-badge"

import { HERO_PREVIEW_ROWS, VALUE_PROPOSITION } from "./proofera-data"

const TONES = ["success", "info", "muted"] as const

export function Hero() {
  const router = useRouter()

  return (
    <section id="top" className="relative isolate overflow-hidden pt-20 pb-24 sm:pt-28 sm:pb-32">
      {/* Şablonun karakteristik noktalı ızgara atmosferi */}
      <div
        aria-hidden
        className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(color-mix(in_oklch,var(--primary)_28%,transparent)_1px,transparent_1px)] [background-size:18px_18px] [mask-image:radial-gradient(ellipse_65%_55%_at_50%_30%,black,transparent)]"
      />
      <div
        aria-hidden
        className="pointer-events-none absolute -top-24 left-1/2 -z-10 h-72 w-[70%] -translate-x-1/2 rounded-full bg-primary/12 blur-3xl"
      />

      <div className="mx-auto grid w-full max-w-6xl items-center gap-14 px-4 sm:px-6 lg:grid-cols-[1.08fr_1fr] lg:gap-16 lg:px-8">
        <div className="flex flex-col items-start">
          <span className="mb-6 inline-flex items-center gap-2 rounded-full border border-primary/25 bg-primary/6 px-3.5 py-1 text-xs font-semibold tracking-wide text-primary">
            <SparklesIcon className="size-3.5" aria-hidden />
            Kanıta Dayalı Kariyer ve Yetenek Keşif Platformu
          </span>

          <h1 className="font-heading text-4xl font-bold tracking-tight text-balance sm:text-5xl lg:text-[3.5rem] lg:leading-[1.1]">
            Becerilerini{" "}
            <span className="bg-linear-to-r from-primary to-chart-2 bg-clip-text text-transparent">
              somut çalışmalarla
            </span>{" "}
            kanıtla.
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-relaxed text-pretty text-muted-foreground">
            {VALUE_PROPOSITION}
          </p>

          <div className="mt-9 flex flex-wrap items-center gap-4">
            <ShimmerButton
              background="var(--primary)"
              shimmerColor="var(--primary-foreground)"
              className="h-11 gap-2 px-6 text-base font-medium shadow-lg shadow-primary/25"
              onClick={() => router.push("/kayit")}
            >
              Hemen Kayıt Ol
              <ArrowRightIcon className="size-4" aria-hidden />
            </ShimmerButton>
          </div>
        </div>

        {/* Katmanlı Kurumsal Yetkinlik Profili Önizleme Çerçevesi */}
        <div className="relative">
          <div
            aria-hidden
            className="pointer-events-none absolute -inset-3 -z-10 rounded-3xl bg-primary/12 blur-2xl"
          />
          <div className="rounded-2xl border border-primary/15 bg-card/70 p-2 shadow-(--surface-shadow-raised) ring-4 ring-primary/6 backdrop-blur-xs">
            <div
              aria-label="Örnek Yetkinlik Profili"
              className="overflow-hidden rounded-xl border bg-card"
            >
              <div className="flex items-start justify-between gap-4 border-b bg-muted/25 p-5">
                <div className="flex items-center gap-3">
                  <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-primary text-sm font-bold text-primary-foreground shadow-xs">
                    TE
                  </span>
                  <div>
                    <div className="flex items-center gap-1.5">
                      <span className="text-[11px] font-semibold tracking-wider text-primary uppercase">
                        Yetkinlik Profili
                      </span>
                      <BadgeCheckIcon className="size-3.5 text-primary" aria-hidden />
                    </div>
                    <h2 className="text-base font-semibold">Taha Elçi · Backend Geliştirici</h2>
                  </div>
                </div>
                <StatusBadge tone="success">Kanıtlandı</StatusBadge>
              </div>

              <ul className="divide-y">
                {HERO_PREVIEW_ROWS.map((row, idx) => (
                  <li
                    key={row.name}
                    className="flex items-center justify-between gap-4 px-5 py-3.5 transition-colors hover:bg-muted/20"
                  >
                    <div className="flex min-w-0 items-start gap-2.5">
                      <span className="mt-0.5 flex size-6 shrink-0 items-center justify-center rounded-md bg-primary/8 text-primary">
                        <LayersIcon className="size-3.5" aria-hidden />
                      </span>
                      <div className="flex min-w-0 flex-col">
                        <span className="truncate text-sm font-medium">{row.name}</span>
                        <span className="text-xs text-muted-foreground">{row.kind}</span>
                      </div>
                    </div>
                    <StatusBadge tone={TONES[idx] ?? "info"} dot={false} className="shrink-0 font-mono text-xs">
                      {row.metric}
                    </StatusBadge>
                  </li>
                ))}
              </ul>

              <div className="flex flex-wrap items-center justify-between gap-2 border-t bg-muted/35 px-5 py-3 text-xs text-muted-foreground">
                <div className="flex items-center gap-1.5">
                  <Badge variant="secondary" className="text-[11px]">
                    Node.js
                  </Badge>
                  <Badge variant="secondary" className="text-[11px]">
                    SQL
                  </Badge>
                  <Badge variant="secondary" className="text-[11px]">
                    Sistem Tasarımı
                  </Badge>
                </div>
                <span className="font-mono text-[11px]">
                  Güvenilirlik: <strong className="text-foreground">Seviye 2,3 / 3</strong>
                </span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  )
}
