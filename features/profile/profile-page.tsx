"use client"

import {
  BadgeCheckIcon,
  BriefcaseIcon,
  CheckIcon,
  CopyIcon,
  DownloadIcon,
  FolderCheckIcon,
  MessagesSquareIcon,
  QrCodeIcon,
  ShieldCheckIcon,
} from "lucide-react"
import Link from "next/link"
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react"
import { useRef, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { IconTile, type TileTone } from "@/kit/ui-patterns/icon-tile"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { Segmented } from "@/kit/ui-patterns/segmented"
import { StatusBadge, type Tone } from "@/kit/ui-patterns/status-badge"
import { Widget, WidgetHeader } from "@/kit/widgets/widget"
import { useCareer } from "@/lib/career-store"
import { DEMO_DEFAULT_USER, useDemoSession } from "@/lib/demo-session"

import { averageLevel, buildEvidence, LEVELS, profileSlug, type EvidenceLevel } from "./data"

const LEVEL_META: Record<EvidenceLevel, { statusTone: Tone; tileTone: TileTone; icon: typeof FolderCheckIcon }> = {
  1: { statusTone: "muted", tileTone: "muted", icon: FolderCheckIcon },
  2: { statusTone: "info", tileTone: "info", icon: BriefcaseIcon },
  3: { statusTone: "success", tileTone: "success", icon: MessagesSquareIcon },
}

type FilterKey = "all" | "1" | "2" | "3"

function LevelBadge({ level }: { level: EvidenceLevel }) {
  return (
    <StatusBadge tone={LEVEL_META[level].statusTone}>
      Seviye {level}: {LEVELS[level].label}
    </StatusBadge>
  )
}

export function ProfilePage() {
  const session = useDemoSession()
  const career = useCareer()
  const user = session ?? DEMO_DEFAULT_USER
  const evidence = buildEvidence(career)
  const [filter, setFilter] = useState<FilterKey>("all")
  const [copied, setCopied] = useState(false)
  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null)

  const slug = profileSlug(user.name)
  const profileUrl = `https://proofera.com/profil/${slug}`
  const visible = evidence.filter((item) => filter === "all" || String(item.level) === filter)
  const counts: Record<EvidenceLevel, number> = {
    1: evidence.filter((item) => item.level === 1).length,
    2: evidence.filter((item) => item.level === 2).length,
    3: evidence.filter((item) => item.level === 3).length,
  }
  const highestLevel = Math.max(...evidence.map((item) => item.level))

  async function copyLink() {
    try {
      await navigator.clipboard.writeText(profileUrl)
      setCopied(true)
      window.setTimeout(() => setCopied(false), 1800)
    } catch {
      // Panoya erişim yoksa sessizce geç.
    }
  }

  function downloadQr() {
    const canvas = qrCanvasRef.current
    if (!canvas) {
      return
    }
    const anchor = document.createElement("a")
    anchor.href = canvas.toDataURL("image/png")
    anchor.download = `proofera-${slug}-qr.png`
    anchor.click()
  }

  return (
    <>
      <PageHeader
        title="Yetkinlik Profilim & Kanıtlar"
        description="Projelerinizin güvenilirlik düzeyine göre sınıflandırıldığı, işverenlerle paylaşılabilir dijital kariyer dosyanız."
        meta={<StatusBadge tone="success">Paylaşıma Açık Profil</StatusBadge>}
        actions={
          <>
            <Link href="/dinamik-mulakat" className={buttonVariants({ variant: "outline" })}>
              <MessagesSquareIcon data-icon="inline-start" />
              Mülakatla Doğrula
            </Link>
            <Link href="/is-simulasyonlari" className={buttonVariants()}>
              <BriefcaseIcon data-icon="inline-start" />
              Yeni Kanıt Ekle
            </Link>
          </>
        }
      />

      {/* Dijital Kariyer Kimlik Kartı & İşveren QR Erişim Pasaportu */}
      <div className="overflow-hidden rounded-2xl border bg-card shadow-(--surface-shadow-raised)">
        <div className="relative isolate border-b bg-sidebar px-6 py-5 text-sidebar-foreground sm:px-7">
          <div
            aria-hidden
            className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(90%_90%_at_0%_0%,color-mix(in_oklch,var(--sidebar-primary)_40%,transparent),transparent_65%)]"
          />
          <div className="flex flex-wrap items-center justify-between gap-4">
            <div className="flex items-center gap-3.5">
              <span className="flex size-13 shrink-0 items-center justify-center rounded-2xl bg-sidebar-primary text-lg font-bold text-sidebar-primary-foreground shadow-sm ring-2 ring-sidebar-foreground/20">
                {user.name
                  .split(/\s+/)
                  .map((part) => part[0])
                  .slice(0, 2)
                  .join("")
                  .toUpperCase()}
              </span>
              <div>
                <div className="flex flex-wrap items-center gap-2">
                  <h2 className="font-heading text-xl font-bold tracking-tight">{user.name}</h2>
                  <span className="inline-flex items-center gap-1 rounded-full bg-sidebar-foreground/12 px-2.5 py-0.5 text-xs font-medium">
                    <ShieldCheckIcon className="size-3.5" aria-hidden />
                    Doğrulanmış Aday Profili
                  </span>
                </div>
                <p className="mt-0.5 text-sm text-sidebar-foreground/80">
                  Backend Geliştirici Adayı · {user.email}
                </p>
              </div>
            </div>

            <div className="flex flex-wrap items-center gap-2">
              <span className="rounded-lg border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-3 py-1.5 font-mono text-xs text-sidebar-foreground">
                {profileUrl}
              </span>
              <Button
                variant="secondary"
                size="sm"
                className="bg-card text-foreground hover:bg-card/90"
                onClick={() => void copyLink()}
              >
                {copied ? <CheckIcon data-icon="inline-start" /> : <CopyIcon data-icon="inline-start" />}
                {copied ? "Kopyalandı" : "Profil Bağlantısını Kopyala"}
              </Button>
            </div>
          </div>
        </div>

        <div className="grid gap-6 p-6 sm:p-7 lg:grid-cols-[minmax(0,1fr)_15.5rem]">
          <div className="flex flex-col justify-between gap-5">
            <div className="grid gap-3.5 sm:grid-cols-3">
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs font-medium text-muted-foreground">Toplam Kanıt</p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums">{evidence.length}</p>
                <p className="mt-1 text-xs text-muted-foreground">İncelenebilir çalışma kaydı</p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs font-medium text-muted-foreground">Ortalama Güvenilirlik</p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight text-primary tabular-nums">
                  {averageLevel(evidence).toLocaleString("tr-TR")}
                  <span className="text-base font-normal text-muted-foreground"> / 3</span>
                </p>
                <p className="mt-1 text-xs text-muted-foreground">Kanıt ağırlıklı düzey</p>
              </div>
              <div className="rounded-xl border bg-muted/30 p-4">
                <p className="text-xs font-medium text-muted-foreground">En Yüksek Doğrulama</p>
                <p className="mt-1 font-mono text-3xl font-bold tracking-tight tabular-nums">
                  Seviye {highestLevel}
                </p>
                <p className="mt-1 text-xs text-muted-foreground">
                  {LEVELS[highestLevel as EvidenceLevel]?.label}
                </p>
              </div>
            </div>

            {/* Güvenilirlik Sınıflandırma Rehberi */}
            <div className="grid gap-3 sm:grid-cols-3">
              {([1, 2, 3] as const).map((level) => {
                const meta = LEVEL_META[level]
                return (
                  <div key={level} className="flex flex-col gap-2 rounded-xl border p-3.5">
                    <div className="flex items-center justify-between gap-2">
                      <IconTile icon={meta.icon} tone={meta.tileTone} size="sm" />
                      <span className="font-mono text-xs font-semibold text-muted-foreground">
                        {counts[level]} kanıt
                      </span>
                    </div>
                    <div>
                      <p className="text-xs font-semibold">
                        Seviye {level}: {LEVELS[level].label}
                      </p>
                      <p className="mt-0.5 text-xs leading-relaxed text-muted-foreground">
                        {LEVELS[level].description}
                      </p>
                    </div>
                  </div>
                )
              })}
            </div>
          </div>

          {/* İşveren Hızlı Erişim QR Kod Kartı */}
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border bg-muted/25 p-4 text-center">
            <div className="rounded-xl border bg-white p-3 shadow-xs">
              <QRCodeSVG
                value={profileUrl}
                size={148}
                level="H"
                marginSize={1}
                title="Yetkinlik profili işveren erişim QR kodu"
              />
              <QRCodeCanvas
                ref={qrCanvasRef}
                value={profileUrl}
                size={512}
                level="H"
                marginSize={4}
                className="hidden"
              />
            </div>
            <div className="flex flex-col gap-0.5">
              <p className="flex items-center justify-center gap-1.5 text-xs font-semibold">
                <QrCodeIcon className="size-3.5 text-primary" />
                İşveren Hızlı Erişim Kodu
              </p>
              <p className="text-[11px] leading-snug text-muted-foreground">
                Özgeçmişinize veya sunumunuza ekleyerek doğrulanmış profilinize anında erişim sağlayın.
              </p>
            </div>
            <Button variant="outline" size="sm" className="w-full bg-card" onClick={downloadQr}>
              <DownloadIcon data-icon="inline-start" />
              QR Kodu İndir (PNG)
            </Button>
          </div>
        </div>
      </div>

      {/* Proje Kanıtları ve Animasyonlu Seviye Filtresi */}
      <section aria-labelledby="kanitlar-baslik" className="flex flex-col gap-4">
        <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
          <div>
            <h2 id="kanitlar-baslik" className="font-heading text-lg font-semibold">
              Sınıflandırılmış Proje ve Çalışma Kanıtları ({visible.length})
            </h2>
            <p className="text-xs text-muted-foreground">
              İş simülasyonları ve dinamik mülakat sonuçlarınız bu listeye otomatik olarak eklenir.
            </p>
          </div>
          <Segmented<FilterKey>
            aria-label="Güvenilirlik seviyesine göre filtrele"
            value={filter}
            onChange={setFilter}
            className="sm:w-auto"
            options={[
              { value: "all", label: `Tümü (${evidence.length})` },
              { value: "3", label: `Seviye 3 (${counts[3]})` },
              { value: "2", label: `Seviye 2 (${counts[2]})` },
              { value: "1", label: `Seviye 1 (${counts[1]})` },
            ]}
          />
        </div>

        <div className="grid gap-4 md:grid-cols-2">
          {visible.map((item) => {
            const meta = LEVEL_META[item.level]
            return (
              <Widget
                key={item.id}
                className="justify-between transition-all duration-250 hover:-translate-y-0.5 hover:shadow-(--surface-shadow-raised)"
              >
                <WidgetHeader
                  title={
                    <span className="flex items-center gap-2.5">
                      <IconTile icon={meta.icon} tone={meta.tileTone} size="sm" />
                      <span className="font-heading text-base font-semibold">{item.title}</span>
                    </span>
                  }
                  action={<LevelBadge level={item.level} />}
                />
                <p className="px-(--card-spacing) text-sm leading-relaxed text-muted-foreground">
                  {item.summary}
                </p>
                <div className="flex flex-wrap items-center justify-between gap-2 border-t px-(--card-spacing) pt-3.5 text-xs text-muted-foreground">
                  <div className="flex flex-wrap items-center gap-1.5">
                    {item.skills.map((skill) => (
                      <Badge key={skill} variant="secondary">
                        {skill}
                      </Badge>
                    ))}
                  </div>
                  <span className="inline-flex items-center gap-1 font-mono">
                    <BadgeCheckIcon className="size-3.5 text-primary" aria-hidden />
                    {item.date}
                  </span>
                </div>
              </Widget>
            )
          })}
        </div>
      </section>
    </>
  )
}
