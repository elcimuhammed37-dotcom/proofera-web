"use client"

import {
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
import { PageHeader } from "@/kit/ui-patterns/page-header"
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
      <PageHeader
        title="Genel Bakış"
        description={`Hoş geldin ${firstName}. Pratik ilerlemeni ve sertifikalarını buradan takip et.`}
      />

      <div className="grid gap-4 md:grid-cols-3">
        {SUMMARY.map((item) => (
          <Card key={item.label}>
            <CardHeader>
              <CardDescription className="flex items-center gap-2">
                <item.icon className="size-4 text-primary" />
                {item.label}
              </CardDescription>
              <CardTitle className="text-3xl font-semibold tabular-nums">{item.value}</CardTitle>
            </CardHeader>
            <CardContent className="text-sm text-muted-foreground">{item.hint}</CardContent>
          </Card>
        ))}
      </div>

      <div className="grid gap-4 md:grid-cols-2">
        {QUICK_ACTIONS.map((action) => (
          <Card key={action.href}>
            <CardHeader>
              <span className="mb-2 flex size-10 items-center justify-center rounded-lg bg-primary/10 text-primary">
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

      <Card>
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
                <Badge variant="outline">{activity.detail}</Badge>
              </li>
            ))}
          </ul>
        </CardContent>
      </Card>
    </>
  )
}
