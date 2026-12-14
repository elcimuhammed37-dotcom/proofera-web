/**
 * Demo değerlendirme yardımcıları: yanıtlar, kriterlere ait anahtar kavramların
 * geçişine ve ayrıntı düzeyine göre standart biçimde puanlanır. Gerçek bir
 * yapay zekâ servisine bağlanırken yalnızca bu dosya değiştirilir.
 */

export function normalize(text: string): string {
  return text.toLocaleLowerCase("tr")
}

/** 0-100 arası puan: anahtar kavram kapsamı ve yanıtın ayrıntı düzeyi. */
export function scoreAnswer(text: string, keywords: string[]): number {
  const clean = normalize(text).trim()
  if (!clean) {
    return 0
  }
  const matched = keywords.filter((keyword) => clean.includes(normalize(keyword))).length
  const target = Math.max(2, Math.ceil(keywords.length * 0.4))
  const coverage = Math.min(1, matched / target)
  const words = clean.split(/\s+/).length
  const detail = words >= 40 ? 1 : words >= 20 ? 0.8 : words >= 10 ? 0.55 : 0.3
  return Math.round(Math.min(1, coverage * 0.75 + detail * 0.25) * 100 * (coverage === 0 ? 0.4 : 1))
}

export type Rating = { label: string; tone: "strong" | "fair" | "weak" }

export function rate(score: number): Rating {
  if (score >= 75) {
    return { label: "Güçlü", tone: "strong" }
  }
  if (score >= 45) {
    return { label: "Geliştirilebilir", tone: "fair" }
  }
  return { label: "Eksik", tone: "weak" }
}

export function average(values: number[]): number {
  return values.length ? Math.round(values.reduce((sum, value) => sum + value, 0) / values.length) : 0
}
