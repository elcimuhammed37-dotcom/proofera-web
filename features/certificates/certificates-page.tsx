"use client"

import {
  AlertTriangleIcon,
  CheckCircle2Icon,
  CheckIcon,
  ClockIcon,
  CopyIcon,
  DownloadIcon,
  ExternalLinkIcon,
  QrCodeIcon,
  SearchIcon,
  ShieldAlertIcon,
  ShieldCheckIcon,
  SwordsIcon,
  XIcon,
} from "lucide-react"
import Link from "next/link"
import { useSearchParams } from "next/navigation"
import { QRCodeCanvas, QRCodeSVG } from "qrcode.react"
import { useRef, useState } from "react"

import { Badge } from "@/components/ui/badge"
import { Button, buttonVariants } from "@/components/ui/button"
import { Card, CardAction, CardContent, CardDescription, CardFooter, CardHeader, CardTitle } from "@/components/ui/card"
import { InputGroup, InputGroupAddon, InputGroupButton, InputGroupInput } from "@/components/ui/input-group"
import { Separator } from "@/components/ui/separator"
import { PageHeader } from "@/kit/ui-patterns/page-header"
import { cn } from "@/lib/utils"

import { CERTIFICATES, STATUS_META, type CertificateItem, type VerificationStatus } from "./data"

function VerificationBadge({ status, className }: { status: VerificationStatus; className?: string }) {
  if (status === "verified") {
    return (
      <Badge
        variant="outline"
        className={cn(
          "gap-1.5 border-emerald-500/35 bg-emerald-500/10 text-emerald-700 dark:text-emerald-400",
          className
        )}
      >
        <CheckCircle2Icon className="size-3" />
        {STATUS_META.verified.label}
      </Badge>
    )
  }

  if (status === "pending") {
    return (
      <Badge
        variant="outline"
        className={cn(
          "gap-1.5 border-amber-500/35 bg-amber-500/10 text-amber-700 dark:text-amber-400",
          className
        )}
      >
        <ClockIcon className="size-3" />
        {STATUS_META.pending.label}
      </Badge>
    )
  }

  return (
    <Badge
      variant="outline"
      className={cn("gap-1.5 border-destructive/35 bg-destructive/10 text-destructive", className)}
    >
      <AlertTriangleIcon className="size-3" />
      {STATUS_META.expired.label}
    </Badge>
  )
}

export function CertificatesPage() {
  const searchParams = useSearchParams()
  const urlCode = (searchParams.get("code") ?? "").trim().toUpperCase()
  return <CertificatesView key={urlCode || "default"} initialCode={urlCode} />
}

function CertificatesView({ initialCode }: { initialCode: string }) {
  const initialMatch = CERTIFICATES.find((c) => c.code === initialCode)
  const [selectedCode, setSelectedCode] = useState<string>(initialMatch?.code ?? CERTIFICATES[0].code)
  const [verifyInput, setVerifyInput] = useState<string>(initialCode || CERTIFICATES[0].code)
  const [queriedCode, setQueriedCode] = useState<string | null>(initialCode ? initialCode : null)
  const [statusFilter, setStatusFilter] = useState<VerificationStatus | "all">("all")
  const [copiedField, setCopiedField] = useState<string | null>(null)

  const qrCanvasRef = useRef<HTMLCanvasElement | null>(null)

  const selectedCert: CertificateItem =
    CERTIFICATES.find((item) => item.code === selectedCode) ?? CERTIFICATES[0]

  const queriedMatch: CertificateItem | undefined = queriedCode
    ? CERTIFICATES.find((item) => item.code === queriedCode.trim().toUpperCase())
    : undefined

  const filteredCertificates = CERTIFICATES.filter((cert) =>
    statusFilter === "all" ? true : cert.status === statusFilter
  )

  const verifiedCount = CERTIFICATES.filter((c) => c.status === "verified").length
  const pendingCount = CERTIFICATES.filter((c) => c.status === "pending").length
  const expiredCount = CERTIFICATES.filter((c) => c.status === "expired").length

  function handleVerifySubmit(event: React.FormEvent) {
    event.preventDefault()
    const normalized = verifyInput.trim().toUpperCase()
    if (!normalized) {
      setQueriedCode(null)
      return
    }
    setQueriedCode(normalized)
    const match = CERTIFICATES.find((c) => c.code === normalized)
    if (match) {
      setSelectedCode(match.code)
    }
  }

  function selectCertificate(cert: CertificateItem) {
    setSelectedCode(cert.code)
    setVerifyInput(cert.code)
    setQueriedCode(cert.code)
  }

  async function copyValue(key: string, text: string) {
    try {
      await navigator.clipboard.writeText(text)
      setCopiedField(key)
      window.setTimeout(() => {
        setCopiedField((current) => (current === key ? null : current))
      }, 1800)
    } catch {
      // Clipboard izni yoksa sessiz geç
    }
  }

  function downloadQrPng(code: string) {
    const canvas = qrCanvasRef.current
    if (!canvas) return
    const dataUrl = canvas.toDataURL("image/png")
    const anchor = document.createElement("a")
    anchor.href = dataUrl
    anchor.download = `${code}-qr.png`
    anchor.click()
  }

  return (
    <>
      <PageHeader
        title="Sertifika Görüntüleme ve Doğrulama"
        description="Her yetkinlik sertifikasının QR kodunu, PRF-2026 sertifika kodunu ve blokzincir doğrulama durumunu inceleyin veya sorgulayın."
        meta={
          <Badge variant="outline" className="gap-1 border-primary/30 bg-primary/5 font-mono text-primary">
            <QrCodeIcon className="size-3" />
            {verifiedCount}/{CERTIFICATES.length} Doğrulanmış
          </Badge>
        }
        actions={
          <Link href="/quiz" className={buttonVariants()}>
            <SwordsIcon data-icon="inline-start" />
            Yeni Yetkinlik Quizi Çöz
          </Link>
        }
      />

      {/* Hızlı Doğrulama Sorgulama Çubuğu */}
      <Card>
        <CardHeader>
          <CardTitle className="flex items-center gap-2 text-base">
            <ShieldCheckIcon className="size-4 text-primary" />
            Anlık Sertifika Kodu Doğrulama
          </CardTitle>
          <CardDescription>
            Sertifika kodunu (ör. <code className="font-mono text-foreground">PRF-2026-ALG01</code>) girerek kaydın geçerlilik durumunu ve üretim kanıtlarını doğrulayın.
          </CardDescription>
        </CardHeader>

        <CardContent className="flex flex-col gap-4">
          <form onSubmit={handleVerifySubmit} className="flex flex-col gap-2 sm:flex-row">
            <InputGroup className="h-10 flex-1 bg-background">
              <InputGroupAddon>
                <SearchIcon />
              </InputGroupAddon>
              <InputGroupInput
                aria-label="Sertifika doğrulama kodu"
                placeholder="Sertifika kodu girin (Örn: PRF-2026-ALG01)"
                value={verifyInput}
                onChange={(e) => setVerifyInput(e.target.value)}
                spellCheck={false}
                autoComplete="off"
                className="font-mono uppercase"
              />
              {verifyInput && (
                <InputGroupAddon align="inline-end">
                  <InputGroupButton
                    size="icon-xs"
                    aria-label="Kodu temizle"
                    onClick={() => {
                      setVerifyInput("")
                      setQueriedCode(null)
                    }}
                  >
                    <XIcon />
                  </InputGroupButton>
                </InputGroupAddon>
              )}
            </InputGroup>
            <Button type="submit" className="h-10 px-5">
              <ShieldCheckIcon data-icon="inline-start" />
              Sertifikayı Doğrula
            </Button>
          </form>

          <div className="flex flex-wrap items-center gap-1.5 text-xs">
            <span className="me-1 text-muted-foreground">Hızlı sorgula:</span>
            {CERTIFICATES.map((cert) => (
              <button
                key={cert.code}
                type="button"
                onClick={() => selectCertificate(cert)}
                className={cn(
                  "rounded-full border px-2.5 py-1 font-mono text-[11px] transition-colors hover:bg-muted",
                  selectedCert.code === cert.code && queriedCode?.toUpperCase() === cert.code
                    ? "border-primary/40 bg-primary/10 font-medium text-primary"
                    : "text-muted-foreground"
                )}
              >
                {cert.code}
              </button>
            ))}
          </div>

          {/* Sorgulama Sonuç Bildirimi */}
          {queriedCode && !queriedMatch && (
            <div
              role="alert"
              className="flex flex-col gap-2 rounded-xl border border-destructive/40 bg-destructive/10 p-4 text-sm sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <ShieldAlertIcon className="mt-0.5 size-5 shrink-0 text-destructive" />
                <div>
                  <p className="font-semibold text-destructive">
                    Doğrulama Başarısız: &ldquo;{queriedCode}&rdquo; kaydı bulunamadı
                  </p>
                  <p className="mt-0.5 text-xs text-muted-foreground">
                    Bu koda sahip geçerli veya zincir üstü mühürlü bir ProofEra sertifikası yer almıyor.
                  </p>
                </div>
              </div>
              <Button
                variant="outline"
                size="sm"
                onClick={() => selectCertificate(CERTIFICATES[0])}
              >
                Örnek Kayda Dön
              </Button>
            </div>
          )}

          {queriedCode && queriedMatch && (
            <div
              role="status"
              className={cn(
                "flex flex-wrap items-center justify-between gap-3 rounded-xl border p-3.5 text-xs",
                queriedMatch.status === "verified" && "border-emerald-500/35 bg-emerald-500/10",
                queriedMatch.status === "pending" && "border-amber-500/35 bg-amber-500/10",
                queriedMatch.status === "expired" && "border-destructive/35 bg-destructive/10"
              )}
            >
              <div className="flex items-center gap-2.5">
                <VerificationBadge status={queriedMatch.status} />
                <span className="font-mono font-semibold text-foreground">{queriedMatch.code}</span>
                <span className="text-muted-foreground">— { STATUS_META[queriedMatch.status].description }</span>
              </div>
              <span className="font-mono text-[11px] text-muted-foreground">Ağ: {queriedMatch.network}</span>
            </div>
          )}
        </CardContent>
      </Card>

      {/* Seçili Sertifika Detay ve QR Kanıt Paneli */}
      <Card className="overflow-hidden">
        <CardHeader className="border-b bg-muted/30">
          <div className="flex flex-wrap items-center gap-2">
            <Badge variant="secondary" className="font-mono text-xs">
              {selectedCert.code}
            </Badge>
            <VerificationBadge status={selectedCert.status} />
          </div>
          <CardTitle className="mt-1 text-xl font-bold sm:text-2xl">{selectedCert.title}</CardTitle>
          <CardDescription>
            {selectedCert.holderName} ({selectedCert.holderRole}) · {selectedCert.track}
          </CardDescription>
          <CardAction className="flex flex-wrap gap-2">
            <Button
              variant="outline"
              size="sm"
              onClick={() => void copyValue("selected-code", selectedCert.code)}
            >
              {copiedField === "selected-code" ? (
                <CheckIcon data-icon="inline-start" />
              ) : (
                <CopyIcon data-icon="inline-start" />
              )}
              {copiedField === "selected-code" ? "Kopyalandı" : "Kodu Kopyala"}
            </Button>
            <Button variant="outline" size="sm" onClick={() => downloadQrPng(selectedCert.code)}>
              <DownloadIcon data-icon="inline-start" />
              QR İndir (PNG)
            </Button>
          </CardAction>
        </CardHeader>

        <CardContent className="grid gap-6 pt-4 lg:grid-cols-[15.5rem_minmax(0,1fr)]">
          {/* Sol: Yüksek Çözünürlüklü QR Kod Kutusu */}
          <div className="flex flex-col items-center justify-between gap-3 rounded-2xl border bg-muted/25 p-4 text-center">
            <div className="rounded-xl border bg-white p-3 shadow-xs">
              <QRCodeSVG
                value={selectedCert.verifyUrl}
                size={164}
                level="H"
                marginSize={2}
                title={`${selectedCert.code} Doğrulama QR Kodu`}
              />
              {/* Yüksek çözünürlüklü PNG çıktısı için gizli kanvas */}
              <QRCodeCanvas
                ref={qrCanvasRef}
                value={selectedCert.verifyUrl}
                size={512}
                level="H"
                marginSize={4}
                className="hidden"
              />
            </div>

            <div className="flex flex-col gap-1">
              <span className="font-mono text-xs font-semibold tracking-tight text-foreground">
                {selectedCert.code}
              </span>
              <span className="text-[11px] text-muted-foreground">
                Mobil kamerayla okutarak zincir kaydını doğrulayın
              </span>
            </div>

            <Button
              variant="ghost"
              size="sm"
              className="w-full text-xs"
              onClick={() => void copyValue("selected-url", selectedCert.verifyUrl)}
            >
              {copiedField === "selected-url" ? (
                <CheckIcon data-icon="inline-start" />
              ) : (
                <ExternalLinkIcon data-icon="inline-start" />
              )}
              {copiedField === "selected-url" ? "Bağlantı Kopyalandı" : "Doğrulama URL Kopyala"}
            </Button>
          </div>

          {/* Sağ: Üretim Kanıtları ve Blokzincir Kayıt Detayları */}
          <div className="flex min-w-0 flex-col gap-5">
            <dl className="grid gap-3 sm:grid-cols-2 xl:grid-cols-4">
              <div className="rounded-xl border bg-background p-3">
                <dt className="text-xs text-muted-foreground">Sertifika Kodu</dt>
                <dd className="mt-1 font-mono text-sm font-semibold">{selectedCert.code}</dd>
              </div>
              <div className="rounded-xl border bg-background p-3">
                <dt className="text-xs text-muted-foreground">Tamamlanan Çıktı</dt>
                <dd className="mt-1 text-sm font-semibold">{selectedCert.completedTasks}</dd>
              </div>
              <div className="rounded-xl border bg-background p-3">
                <dt className="text-xs text-muted-foreground">Düello Derecesi</dt>
                <dd className="mt-1 text-sm font-semibold">{selectedCert.duelRank}</dd>
              </div>
              <div className="rounded-xl border bg-background p-3">
                <dt className="text-xs text-muted-foreground">Düzenlenme Tarihi</dt>
                <dd className="mt-1 text-sm font-semibold">{selectedCert.issuedAt}</dd>
              </div>
            </dl>

            <div>
              <h3 className="text-xs font-semibold tracking-wider text-muted-foreground uppercase">
                Doğrulanan Görev ve Proje Kanıtları
              </h3>
              <ul className="mt-2.5 divide-y rounded-xl border bg-background">
                {selectedCert.deliverables.map((item) => (
                  <li
                    key={item.name}
                    className="flex flex-col gap-1 px-4 py-3 sm:flex-row sm:items-center sm:justify-between"
                  >
                    <span className="text-sm font-medium">{item.name}</span>
                    <div className="flex items-center gap-2.5 text-xs">
                      <span className="text-muted-foreground">{item.kind}</span>
                      <span className="rounded-md bg-emerald-500/10 px-2 py-0.5 font-mono font-medium text-emerald-700 dark:text-emerald-400">
                        {item.proof}
                      </span>
                    </div>
                  </li>
                ))}
              </ul>
            </div>

            <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl border bg-muted/40 px-4 py-2.5 font-mono text-xs text-muted-foreground">
              <span>Blok: {selectedCert.blockNumber}</span>
              <span className="truncate">Kayıt Özeti (Tx): {selectedCert.txHash}</span>
              <span>Geçerlilik: {selectedCert.validUntil}</span>
            </div>
          </div>
        </CardContent>
      </Card>

      <Separator />

      {/* Tüm Sertifikalar Listesi (Her Kartta QR Kod + Sertifika Kodu + Doğrulama Durumu) */}
      <div className="flex flex-col gap-4">
        <div className="flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="font-heading text-lg font-semibold">Kayıtlı Sertifikalar ({filteredCertificates.length})</h2>
            <p className="text-xs text-muted-foreground">
              Her kartta sertifikaya özel QR kod, PRF-2026 sertifika kodu ve güncel doğrulama durumu yer alır.
            </p>
          </div>

          <div className="flex flex-wrap gap-1.5" role="group" aria-label="Doğrulama durumuna göre filtrele">
            {(
              [
                { id: "all", label: `Tümü (${CERTIFICATES.length})` },
                { id: "verified", label: `Doğrulandı (${verifiedCount})` },
                { id: "pending", label: `Beklemede (${pendingCount})` },
                { id: "expired", label: `Yenileme (${expiredCount})` },
              ] as const
            ).map((tab) => (
              <Button
                key={tab.id}
                size="sm"
                variant={statusFilter === tab.id ? "default" : "outline"}
                onClick={() => setStatusFilter(tab.id)}
              >
                {tab.label}
              </Button>
            ))}
          </div>
        </div>

        <div className="grid gap-4 md:grid-cols-2 xl:grid-cols-3">
          {filteredCertificates.map((cert) => {
            const isSelected = cert.code === selectedCert.code
            return (
              <Card
                key={cert.code}
                className={cn(
                  "justify-between transition-all",
                  isSelected && "ring-2 ring-primary"
                )}
              >
                <CardHeader>
                  <div className="flex items-start justify-between gap-3">
                    <div className="flex min-w-0 flex-col gap-1.5">
                      <div className="flex flex-wrap items-center gap-1.5">
                        <span className="rounded-md bg-primary/10 px-2 py-0.5 font-mono text-xs font-semibold text-primary">
                          {cert.code}
                        </span>
                        <VerificationBadge status={cert.status} />
                      </div>
                      <CardTitle className="mt-1 text-base leading-snug">{cert.title}</CardTitle>
                      <CardDescription className="text-xs">{cert.issuedAt}</CardDescription>
                    </div>

                    {/* Her Sertifika Kartına Özel QR Kod */}
                    <button
                      type="button"
                      onClick={() => selectCertificate(cert)}
                      aria-label={`${cert.code} sertifikasını incele`}
                      className="shrink-0 rounded-lg border bg-white p-1.5 shadow-xs transition-transform hover:scale-105 focus-visible:ring-3 focus-visible:ring-ring/50 focus-visible:outline-none"
                    >
                      <QRCodeSVG
                        value={cert.verifyUrl}
                        size={72}
                        level="M"
                        marginSize={1}
                        title={`${cert.code} QR Kodu`}
                      />
                    </button>
                  </div>
                </CardHeader>

                <CardContent className="flex flex-col gap-2 text-xs text-muted-foreground">
                  <div className="flex items-center justify-between rounded-lg bg-muted/50 px-3 py-2">
                    <span>Üretim Kanıtı</span>
                    <span className="font-medium text-foreground">{cert.completedTasks}</span>
                  </div>
                  <div className="flex items-center justify-between px-1 font-mono text-[11px]">
                    <span>Tx: {cert.txHash}</span>
                    <span>{cert.duelRank.split(" ")[0]} {cert.duelRank.split(" ")[1]}</span>
                  </div>
                </CardContent>

                <CardFooter className="justify-between gap-2">
                  <Button
                    variant="ghost"
                    size="sm"
                    onClick={() => void copyValue(`card-${cert.code}`, cert.code)}
                  >
                    {copiedField === `card-${cert.code}` ? (
                      <CheckIcon data-icon="inline-start" />
                    ) : (
                      <CopyIcon data-icon="inline-start" />
                    )}
                    {copiedField === `card-${cert.code}` ? "Kopyalandı" : cert.code}
                  </Button>

                  <Button
                    size="sm"
                    variant={isSelected ? "secondary" : "outline"}
                    onClick={() => selectCertificate(cert)}
                  >
                    {isSelected ? "İnceleniyor" : "Detay & Doğrula"}
                  </Button>
                </CardFooter>
              </Card>
            )
          })}
        </div>
      </div>
    </>
  )
}
