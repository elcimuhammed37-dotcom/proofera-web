import type { CareerState } from "@/lib/career-store"
import { INTERVIEW_TARGETS } from "@/features/interview/data"
import { SIMULATIONS } from "@/features/simulations/data"

export type EvidenceLevel = 1 | 2 | 3

export const LEVELS: Record<EvidenceLevel, { label: string; description: string }> = {
  1: { label: "Proje İncelemesi", description: "Proje çıktısı ve kaynak çalışması incelenmiştir." },
  2: { label: "İş Simülasyonu Onaylı", description: "Gerçekçi iş simülasyonunda uygulama becerisi gösterilmiştir." },
  3: { label: "Dinamik Mülakat Doğrulamalı", description: "Projeye özel dinamik mülakatta bilgi derinliği doğrulanmıştır." },
}

export interface Evidence {
  id: string
  title: string
  summary: string
  level: EvidenceLevel
  skills: string[]
  date: string
  source: "profil" | "simülasyon" | "mülakat"
}

/** Profilde başlangıçtan beri bulunan demo kanıtlar. */
export const BASE_EVIDENCE: Evidence[] = [
  {
    id: "rest-api",
    title: "Kimlik Doğrulamalı REST API Servisi",
    summary: "Rol tabanlı yetkilendirme, token yönetimi ve kapsamlı testlerle geliştirilmiş servis.",
    level: 3,
    skills: ["Node.js", "API Tasarımı", "Güvenlik"],
    date: "Kasım 2026",
    source: "profil",
  },
  {
    id: "db-sorgu",
    title: "Veritabanı Sorgu Optimizasyonu Çalışması",
    summary: "Yavaş sorguların plan analiziyle iyileştirilmesi ve önce/sonra ölçümleri.",
    level: 2,
    skills: ["SQL", "Performans", "İndeksleme"],
    date: "Ekim 2026",
    source: "profil",
  },
  {
    id: "gorev-takip",
    title: "Kişisel Görev Takip Uygulaması",
    summary: "Kullanıcı arayüzü ve yerel veri saklama içeren bireysel proje.",
    level: 1,
    skills: ["React", "Arayüz Tasarımı"],
    date: "Eylül 2026",
    source: "profil",
  },
  {
    id: "veri-yapilari",
    title: "Algoritma ve Veri Yapıları Çalışma Seti",
    summary: "Temel veri yapıları ve algoritmaların testli uygulamaları.",
    level: 2,
    skills: ["Algoritmalar", "Test"],
    date: "Ağustos 2026",
    source: "profil",
  },
]

/** Demo başlangıç değerleri: panelde tamamlanmış kabul edilen iş simülasyonu sayısı. */
export const BASE_SIMULATIONS_COMPLETED = 2

export function buildEvidence(career: CareerState): Evidence[] {
  const fromSimulations: Evidence[] = career.simulations.flatMap((record) => {
    const simulation = SIMULATIONS.find((item) => item.id === record.id)
    return simulation
      ? [
          {
            id: `sim-${record.id}`,
            title: simulation.title,
            summary: `İş simülasyonu çıktısı. Genel değerlendirme puanı: ${record.score}/100.`,
            level: 2 as const,
            skills: [simulation.category],
            date: new Date(record.at).toLocaleDateString("tr-TR", { month: "long", year: "numeric" }),
            source: "simülasyon" as const,
          },
        ]
      : []
  })
  const fromInterviews: Evidence[] = career.interviews.flatMap((record) => {
    const target = INTERVIEW_TARGETS.find((item) => item.id === record.id)
    return target
      ? [
          {
            id: `mulakat-${record.id}`,
            title: `Dinamik Mülakat: ${target.title}`,
            summary: `Hedefe özel dinamik mülakat. Genel değerlendirme puanı: ${record.score}/100.`,
            level: 3 as const,
            skills: [target.kind],
            date: new Date(record.at).toLocaleDateString("tr-TR", { month: "long", year: "numeric" }),
            source: "mülakat" as const,
          },
        ]
      : []
  })
  return [...fromInterviews, ...fromSimulations, ...BASE_EVIDENCE]
}

export function averageLevel(evidence: Evidence[]): number {
  if (!evidence.length) {
    return 0
  }
  return Math.round((evidence.reduce((sum, item) => sum + item.level, 0) / evidence.length) * 10) / 10
}

export function profileSlug(name: string): string {
  return (
    name
      .toLocaleLowerCase("tr")
      .replace(/ç/g, "c")
      .replace(/ğ/g, "g")
      .replace(/ı/g, "i")
      .replace(/ö/g, "o")
      .replace(/ş/g, "s")
      .replace(/ü/g, "u")
      .replace(/[^a-z0-9]+/g, "-")
      .replace(/^-|-$/g, "") || "ogrenci"
  )
}
