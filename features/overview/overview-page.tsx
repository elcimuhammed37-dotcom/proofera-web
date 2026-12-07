"use client"

import {
  ArrowRightIcon,
  AwardIcon,
  CheckCircle2Icon,
  FlameIcon,
  ShieldCheckIcon,
  SwordsIcon,
  type LucideIcon,
} from "lucide-react"
import Link from "next/link"

import { Badge } from "@/components/ui/badge"
import { buttonVariants } from "@/components/ui/button"
import { Card, CardContent, CardDescription, CardHeader, CardTitle } from "@/components/ui/card"
import { DEMO_DEFAULT_USER, useDemoSession } from "@/lib/demo-session"
import { cn } from "@/lib/utils"

const SUMMARY: { label: string; value: string; hint: string; icon: LucideIcon }[] = [
  { label: "Tamamlanan Pratik", value: "27", hint: "Görev, mini proje ve düello", icon: CheckCircle2Icon },
  { label: "Aktif Seri", value: "5 gün", hint: "Üst üste çalışılan gün", icon: FlameIcon },
  { label: "Doğrulanmış Sertifika", value: "3", hint: "Blokzincirde mühürlü kayıt", icon: AwardIcon },
]

const QUICK_ACTIONS = [
  {
    title: "Uygulamalı Quize Başla",
    description: "Gerçek mühendislik senaryolarını süreye karşı çözün, XP kazanın ve rozetinizi açın.",
    href: "/quiz",
    cta: "Quize Başla",
    icon: SwordsIcon,
    primary: true,
  },
  {
    title: "Sertifika Doğrula",
    description: "Sertifika kodunu veya QR kodunu kullanarak bir kaydın geçerliliğini kontrol edin.",
    href: "/certificates",
    cta: "Sertifikaları Aç",
    icon: ShieldCheckIcon,
    primary: false,
  },
]

const ACTIVITIES = [
  { title: "Algoritma ve Veri Yapıları quizi tamamlandı", detail: "+420 XP", time: "Bugün" },
  { title: "PRF-2026-WEB3 sertifikası doğrulandı", detail: "Doğrulandı", time: "Dün" },
  { title: "Backend ve API Mimarisi düellosu kazanıldı", detail: "Üst %15", time: "2 gün önce" },
  { title: "Graf En Kısa Yol Optimizasyonu projesi onaylandı", detail: "18/18 Test", time: "4 gün önce" },
]

export function OverviewPage() {
  const session = useDemoSession()
  const firstName = (session?.name ?? DEMO_DEFAULT_USER.name).split(/\s+/)[0]

  return (
    <>
      {/* Mavi-Beyaz Karşılama Başlığı */}
      <div className="relative isolate flex flex-col justify-between gap-6 overflow-hidden rounded-2xl bg-sidebar p-6 text-sidebar-foreground shadow-(--surface-shadow-raised) sm:flex-row sm:items-center sm:p-7">
        <div
          aria-hidden
          className="pointer-events-none absolute inset-0 -z-10 [background-image:radial-gradient(95%_90%_at_0%_0%,color-mix(in_oklch,var(--sidebar-primary)_40%,transparent),transparent_65%)]"
        />
        <div className="flex flex-col gap-1.5">
          <span className="w-fit rounded-full border border-sidebar-foreground/20 bg-sidebar-foreground/10 px-2.5 py-0.5 text-xs font-medium">
            Öğrenci Paneli · Genel Bakış
          </span>
          <h1 className="font-heading text-2xl font-bold tracking-tight sm:text-3xl">
            Hoş geldin, {firstName}.
          </h1>
          <p className="text-sm text-sidebar-foreground/80">
            Pratik ilerlemeni, aktif çalışma serini ve doğrulanmış yetkinlik sertifikalarını buradan yönetebilirsin.
          </p>
        </div>
        <Link
          href="/quiz"
          className={cn(
            buttonVariants({ size: "lg" }),
            "shrink-0 bg-card text-foreground shadow-sm hover:bg-card/90"
          )}
        >
          Yeni Quize Başla
          <ArrowRightIcon data-icon="inline-end" />
        </Link>
      </div>

      {/* 3 Özet Kartı */}
      <div className="grid gap-4 md:grid-cols-3">
        {SUMMARY.map((item) => (
          <Card key={item.label} className="shadow-(--surface-shadow)">
            <CardHeader>
              <CardDescription className="flex items-center gap-2 font-medium text-muted-foreground">
                <span className="flex size-7 items-center justify-center rounded-md bg-primary/10 text-primary">
                  <item.icon className="size-4" />
                </span>
                {item.label}
              </CardDescription>
              <CardTitle className="pt-1 text-3xl font-bold text-foreground tabular-nums">
                {item.value}
              </CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{item.hint}</CardContent>
          </Card>
        ))}
      </div>

      {/* Hızlı İşlem Kartları */}
      <div className="grid gap-4 md:grid-cols-2">
        {QUICK_ACTIONS.map((action) => (
          <Card
            key={action.href}
            className={cn(
              "shadow-(--surface-shadow)",
              action.primary && "border-primary/25 ring-1 ring-primary/15"
            )}
          >
            <CardHeader>
              <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary ring-1 ring-primary/15">
                <action.icon className="size-5" />
              </span>
              <CardTitle className="text-lg">{action.title}</CardTitle>
              <CardDescription>{action.description}</CardDescription>
            </CardHeader>
            <CardContent>
              <Link
                href={action.href}
                className={cn(buttonVariants({ variant: action.primary ? "default" : "outline" }))}
              >
                {action.cta}
              </Link>
            </CardContent>
          </Card>
        ))}
      </div>

      {/* Son Aktiviteler */}
      <Card className="shadow-(--surface-shadow)">
        <CardHeader>
          <CardTitle>Son Aktiviteler</CardTitle>
        </CardHeader>
        <CardContent>
          <ul className="divide-y">
            {ACTIVITIES.map((activity) => (
              <li key={activity.title} className="flex items-center justify-between gap-4 py-3 text-sm">
                <div className="flex min-w-0 flex-col">
                  <span className="truncate font-medium">{activity.title}</span>
                  <span className="text-xs text-muted-foreground">{activity.time}</span>
                </div>
                <Badge variant="outline" className="border-primary/25 bg-primary/8 text-primary">
                  {activity.detail}
                </Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
