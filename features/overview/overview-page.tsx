"use client"

import {
  ArrowRightIcon,
  BadgeCheckIcon,
  BriefcaseIcon,
  FolderCheckIcon,
  GaugeIcon,
  MessagesSquareIcon,
  QrCodeIcon,
  ShieldCheckIcon,
  SparklesIcon,
} from "lucide-react"
import Link from "next/link"

import { buttonVariants } from "@/components/ui/button"
import { averageLevel, BASE_SIMULATIONS_COMPLETED, buildEvidence } from "@/features/profile/data"
import { GradientBars, type MiniDatum } from "@/kit/charts/mini-charts"
import { PillBars, type PillDatum } from "@/kit/charts/pill-bars"
import { IconTile } from "@/kit/ui-patterns/icon-tile"
import { StatusBadge, type Tone } from "@/kit/ui-patterns/status-badge"
import { BreakdownTable, Widget, WidgetHeader, WidgetValue } from "@/kit/widgets/widget"
import { useCareer } from "@/lib/career-store"
import { DEMO_DEFAULT_USER, useDemoSession } from "@/lib/demo-session"
import { cn } from "@/lib/utils"

const QUICK_ACTIONS = [
  {
    title: "İş Simülasyonuna Başla",
    eyebrow: "Uygulamalı Değerlendirme",
    description:
      "Gerçek sektör senaryolarında (API hata ayıklama, sorgu optimizasyonu, sistem tasarımı) çözümünüzü gönderin ve kriter bazlı rapor alın.",
    href: "/is-simulasyonlari",
    cta: "Simülasyon Stüdyosunu Aç",
    icon: BriefcaseIcon,
    tone: "lead" as const,
    primary: true,
  },
  {
    title: "Yetkinlik Profilimi Görüntüle",
    eyebrow: "Paylaşılabilir Kariyer Kanıtı",
    description:
      "Projelerinizin Seviye 1–3 güvenilirlik sınıflandırmasını inceleyin ve işveren erişimi için QR kodlu profil bağlantınızı paylaşın.",
    href: "/profilim",
    cta: "Profilimi ve QR Kodu Aç",
    icon: QrCodeIcon,
    tone: "info" as const,
    primary: false,
  },
]

const SKILL_PILLS: PillDatum[] = [
  { label: "API", title: "API Tasarımı", value: 88 },
  { label: "SQL", title: "Veritabanı & İndeks", value: 82 },
  { label: "Mimari", title: "Sistem Tasarımı", value: 79 },
  { label: "Güv.", title: "Kimlik & Güvenlik", value: 91 },
  { label: "Test", title: "Kalite & Test", value: 76 },
]

const EVIDENCE_TREND: MiniDatum[] = [
  { label: "Ağu", value: 1 },
  { label: "Eyl", value: 2 },
  { label: "Eki", value: 3 },
  { label: "Kas", value: 4 },
  { label: "Ara", value: 5 },
]

export function OverviewPage() {
  const session = useDemoSession()
  const career = useCareer()
  const firstName = (session?.name ?? DEMO_DEFAULT_USER.name).split(/\s+/)[0]
  const evidence = buildEvidence(career)
  const completedSimulations = BASE_SIMULATIONS_COMPLETED + career.simulations.length
  const avgLvl = averageLevel(evidence)

  const recentRecords = [
    ...career.interviews.map((r) => ({ ...r, kind: "mulakat" as const })),
    ...career.simulations.map((r) => ({ ...r, kind: "simulasyon" as const })),
  ]
    .sort((a, b) => b.at.localeCompare(a.at))
    .slice(0, 2)

  const activities: { title: string; subtitle: string; badge: string; tone: Tone; time: string }[] = [
    ...recentRecords.map((record) => ({
      title: record.kind === "simulasyon" ? "İş simülasyonu değerlendirmesi tamamlandı" : "Dinamik mülakat analizi tamamlandı",
      subtitle: record.kind === "simulasyon" ? "Seviye 2 kanıt profilinize işlendi" : "Seviye 3 doğrulanmış kanıt eklendi",
      badge: `${record.score}/100`,
      tone: (record.score >= 75 ? "success" : "info") as Tone,
      time: new Date(record.at).toLocaleDateString("tr-TR"),
    })),
    {
      title: "Kimlik Doğrulamalı REST API Servisi doğrulandı",
      subtitle: "Dinamik Mülakat Doğrulamalı proje çıktısı",
      badge: "Seviye 3",
      tone: "success" as Tone,
      time: "2 gün önce",
    },
    {
      title: "Veritabanı Sorgu Optimizasyonu onaylandı",
      subtitle: "İş Simülasyonu Onaylı performans analizi",
      badge: "Seviye 2",
      tone: "info" as Tone,
      time: "5 gün önce",
    },
    {
      title: "Kişisel Görev Takip Uygulaması sınıflandırıldı",
      subtitle: "Proje İncelemesi tamamlandı",
      badge: "Seviye 1",
      tone: "muted" as Tone,
      time: "1 hafta önce",
    },
  ].slice(0, 4)

  const lvl1 = evidence.filter((e) => e.level === 1).length
  const lvl2 = evidence.filter((e) => e.level === 2).length
  const lvl3 = evidence.filter((e) => e.level === 3).length

  return (
    <>
      {/* Kurumsal Mavi-Beyaz Karşılama Alanı */}
      <div className="relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-(--surface-shadow-raised) sm:p-7 lg:flex-row lg:items-center">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(95%_90%_at_0%_0%,color-mix(in_oklch,var(--sidebar-primary)_42%,transparent),transparent_65%)]"
        />
        <div className="flex flex-col gap-2">
          <span className="inline-flex w-fit items-center gap-1.5 rounded-full border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-3 py-0.5 text-xs font-medium">
            <SparklesIcon className="size-3.5" aria-hidden />
            Öğrenci Paneli · Genel Bakış
          </span>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Hoş geldin, {firstName}.
          </h1>
          <p className="max-w-2xl text-sm leading-relaxed text-sidebar-foreground/85">
            Somut çalışmalarını ve güvenilirlik seviyelerini buradan takip edebilir, iş simülasyonları ve dinamik mülakatlarla kanıt profilini güçlendirebilirsin.
          </p>
        </div>
        <div className="flex shrink-0 flex-wrap gap-2.5">
          <Link
            href="/is-simulasyonlari"
            className={cn(buttonVariants({ size: "lg" }), "bg-card text-foreground shadow-sm hover:bg-card/90")}
          >
            Simülasyona Başla
            <ArrowRightIcon data-icon="inline-end" />
          </Link>
          <Link
            href="/dinamik-mulakat"
            className={cn(
              buttonVariants({ variant: "outline", size: "lg" }),
              "border-sidebar-foreground/25 bg-sidebar-foreground/10 text-sidebar-foreground hover:bg-sidebar-foreground/20 hover:text-sidebar-foreground"
            )}
          >
            <MessagesSquareIcon data-icon="inline-start" />
            Dinamik Mülakat
          </Link>
        </div>
      </div>

      {/* 3 Kit Özet Widget'ı (Grafik Destekli) */}
      <div className="grid gap-4 lg:grid-cols-3">
        <Widget className="justify-between">
          <WidgetHeader
            title="Doğrulanmış Proje Kanıtı"
            icon={BadgeCheckIcon}
            action={<StatusBadge tone="success">Aktif Profil</StatusBadge>}
          />
          <div className="flex items-end justify-between gap-4 pe-(--card-spacing)">
            <WidgetValue
              value={String(evidence.length)}
              caption={`${lvl3} Seviye 3 · ${lvl2} Seviye 2 · ${lvl1} Seviye 1`}
              size="lg"
            />
            <div className="h-14 w-28 shrink-0">
              <GradientBars
                data={[...EVIDENCE_TREND.slice(0, 4), { label: "Bugün", value: evidence.length }]}
                className="h-14"
              />
            </div>
          </div>
        </Widget>

        <Widget className="justify-between">
          <WidgetHeader
            title="Tamamlanan İş Simülasyonu"
            icon={BriefcaseIcon}
            action={<StatusBadge tone="info">Seviye 2 Kanıtı</StatusBadge>}
          />
          <div className="flex items-end justify-between gap-4 pe-(--card-spacing)">
            <WidgetValue
              value={String(completedSimulations)}
              caption="Gerçekçi sektör senaryoları"
              size="lg"
            />
            <IconTile icon={FolderCheckIcon} tone="info" size="lg" />
          </div>
        </Widget>

        <Widget className="justify-between">
          <WidgetHeader
            title="Ortalama Güvenilirlik Düzeyi"
            icon={GaugeIcon}
            action={<StatusBadge tone="info">3 Üzerinden</StatusBadge>}
          />
          <div className="flex items-end justify-between gap-4 pe-(--card-spacing)">
            <WidgetValue
              value={`Seviye ${avgLvl.toLocaleString("tr-TR")}`}
              caption="Tüm kanıtların ağırlıklı ortalaması"
              size="lg"
            />
            <IconTile icon={ShieldCheckIcon} tone="lead" size="lg" />
          </div>
        </Widget>
      </div>

      {/* Hızlı İşlem Kartları */}
      <div className="grid gap-4 md:grid-cols-2">
        {QUICK_ACTIONS.map((action) => (
          <Widget
            key={action.href}
            className={cn(
              "justify-between transition-all duration-250 hover:-translate-y-0.5 hover:shadow-(--surface-shadow-raised)",
              action.primary && "ring-2 ring-primary/18"
            )}
          >
            <div className="flex flex-col gap-3 px-(--card-spacing)">
              <div className="flex items-center justify-between gap-3">
                <IconTile icon={action.icon} tone={action.tone} size="md" />
                <span className="font-mono text-[11px] font-semibold tracking-wider text-primary uppercase">
                  {action.eyebrow}
                </span>
              </div>
              <div>
                <h2 className="font-heading text-lg font-semibold tracking-tight">{action.title}</h2>
                <p className="mt-1 text-sm leading-relaxed text-muted-foreground">{action.description}</p>
              </div>
            </div>
            <div className="px-(--card-spacing)">
              <Link
                href={action.href}
                className={cn(buttonVariants({ variant: action.primary ? "default" : "outline" }))}
              >
                {action.cta}
                <ArrowRightIcon data-icon="inline-end" />
              </Link>
            </div>
          </Widget>
        ))}
      </div>

      {/* Alt Satır: Yetkinlik Alanı Analizi + Son Aktiviteler */}
      <div className="grid gap-4 lg:grid-cols-[minmax(0,1fr)_minmax(0,1.35fr)]">
        <Widget className="justify-between">
          <WidgetHeader
            title="Yetkinlik Alanı Dağılımı"
            icon={GaugeIcon}
            action={
              <Link href="/profilim" className="text-xs font-medium text-primary hover:underline">
                Tümünü Gör
              </Link>
            }
          />
          <div className="px-(--card-spacing)">
            <PillBars data={SKILL_PILLS} barSize={26} className="h-32" format={(v) => `${v}/100`} />
          </div>
          <BreakdownTable
            columns={["Seviye 1", "Seviye 2", "Seviye 3"]}
            rows={[
              { label: "Kanıt Dağılımı", values: [String(lvl1), String(lvl2), String(lvl3)] },
            ]}
          />
        </Widget>

        <Widget>
          <WidgetHeader
            title="Son Aktiviteler"
            icon={SparklesIcon}
            action={
              <Link href="/profilim" className="text-xs font-medium text-primary hover:underline">
                Kanıt Geçmişi
              </Link>
            }
          />
          <ul className="divide-y px-(--card-spacing)">
            {activities.map((activity, index) => (
              <li key={`${activity.title}-${index}`} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div className="flex min-w-0 flex-col gap-0.5">
                  <span className="truncate font-medium">{activity.title}</span>
                  <span className="truncate text-xs text-muted-foreground">
                    {activity.subtitle} · {activity.time}
                  </span>
                </div>
                <StatusBadge tone={activity.tone} dot={false} className="shrink-0 font-mono text-xs">
                  {activity.badge}
                </StatusBadge>
              </li>
            ))}
          </ul>
        </Widget>
      </div>
    </>
  )
}
