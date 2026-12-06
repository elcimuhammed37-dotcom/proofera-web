export type VerificationStatus = "verified" | "pending" | "expired"

export type CertificateDeliverable = {
  name: string
  kind: "Mini Proje" | "Uygulamalı Görev" | "Süreli Düello"
  proof: string
}

export type CertificateItem = {
  code: string
  title: string
  track: string
  holderName: string
  holderRole: string
  status: VerificationStatus
  issuedAt: string
  validUntil: string
  completedTasks: string
  duelRank: string
  txHash: string
  blockNumber: string
  network: string
  verifyUrl: string
  deliverables: CertificateDeliverable[]
}

export const CERTIFICATES: CertificateItem[] = [
  {
    code: "PRF-2026-ALG01",
    title: "Algoritma ve Veri Yapıları Yetkinlik Rozeti",
    track: "Bilgisayar Mühendisliği · Uygulamalı Üretim Kaydı",
    holderName: "Taha Elçi",
    holderRole: "Yazılım Mühendisi Adayı",
    status: "verified",
    issuedAt: "18 Kasım 2026",
    validUntil: "Süresiz (Zincir Üstü Mühürlü)",
    completedTasks: "12 Görev, 3 Mini Proje",
    duelRank: "Üst %10 Dilim (4 Galibiyet)",
    txHash: "0x8f4c29b0a1d4...92e1b7",
    blockNumber: "#21,482,910",
    network: "ProofEra L2 Rollup",
    verifyUrl: "https://proofera.io/verify/PRF-2026-ALG01",
    deliverables: [
      { name: "Graf En Kısa Yol Optimizasyonu", kind: "Mini Proje", proof: "18/18 Test Başarılı" },
      { name: "Önbellek (LRU Cache) Veri Yapısı Tasarımı", kind: "Uygulamalı Görev", proof: "O(1) Karmaşıklık Onaylı" },
      { name: "Arama ve Sıralama Performans Analizi", kind: "Süreli Düello", proof: "Üst %10 Dilim" },
    ],
  },
  {
    code: "PRF-2026-BACKEND",
    title: "Backend ve API Mimarisi Yetkinlik Rozeti",
    track: "Yazılım Geliştirme · Uygulamalı Üretim Kaydı",
    holderName: "Taha Elçi",
    holderRole: "Backend Geliştirici",
    status: "verified",
    issuedAt: "01 Aralık 2026",
    validUntil: "Süresiz (Zincir Üstü Mühürlü)",
    completedTasks: "9 Görev, 2 Mini Proje",
    duelRank: "Üst %15 Dilim (3 Galibiyet)",
    txHash: "0x3a91f70c82e1...4d08c2",
    blockNumber: "#21,519,304",
    network: "ProofEra L2 Rollup",
    verifyUrl: "https://proofera.io/verify/PRF-2026-BACKEND",
    deliverables: [
      { name: "Kimlik Doğrulamalı REST API Servisi", kind: "Mini Proje", proof: "24/24 Test Başarılı" },
      { name: "İstek Sınırlandırma (Rate Limiter) Katmanı", kind: "Uygulamalı Görev", proof: "Yük Testi Onaylı" },
      { name: "Veritabanı Sorgu Optimizasyonu Senaryosu", kind: "Süreli Düello", proof: "Üst %15 Dilim" },
    ],
  },
  {
    code: "PRF-2026-WEB3",
    title: "Akıllı Sözleşme ve Doğrulama Altyapısı Rozeti",
    track: "Blokzincir Geliştirme · Uygulamalı Üretim Kaydı",
    holderName: "Taha Elçi",
    holderRole: "Protokol Geliştirici",
    status: "verified",
    issuedAt: "02 Aralık 2026",
    validUntil: "Süresiz (Zincir Üstü Mühürlü)",
    completedTasks: "8 Görev, 2 Mini Proje",
    duelRank: "Üst %5 Dilim (5 Galibiyet)",
    txHash: "0x7c12d84a09b3...e519fa",
    blockNumber: "#21,524,881",
    network: "ProofEra L2 Rollup",
    verifyUrl: "https://proofera.io/verify/PRF-2026-WEB3",
    deliverables: [
      { name: "Değiştirilemez Sertifika Kayıt Sözleşmesi", kind: "Mini Proje", proof: "Birim Testleri Geçti" },
      { name: "Yetki ve İmza Doğrulama Güvenlik Denetimi", kind: "Uygulamalı Görev", proof: "Zafiyet Saptanmadı" },
      { name: "Düşük Maliyetli Rozet Basım Modülü", kind: "Süreli Düello", proof: "Üst %5 Dilim" },
    ],
  },
  {
    code: "PRF-2026-SYS04",
    title: "Dağıtık Sistemler ve Gözlemlenebilirlik Rozeti",
    track: "Bulut Altyapı · Uygulamalı Üretim Kaydı",
    holderName: "Taha Elçi",
    holderRole: "Altyapı Mühendisi",
    status: "pending",
    issuedAt: "02 Aralık 2026 (Denetimde)",
    validUntil: "Blok Onayı Bekleniyor",
    completedTasks: "6 Görev, 1 Mini Proje",
    duelRank: "Üst %20 Dilim (2 Galibiyet)",
    txHash: "0x9e04a12f55c8...beklemede",
    blockNumber: "Havuzda (Mempool)",
    network: "ProofEra L2 Rollup",
    verifyUrl: "https://proofera.io/verify/PRF-2026-SYS04",
    deliverables: [
      { name: "OpenTelemetry Dağıtık İzleme Boru Hattı", kind: "Mini Proje", proof: "14/14 Test Başarılı" },
      { name: "Kuyruk Geri Basınç (Backpressure) Senaryosu", kind: "Uygulamalı Görev", proof: "Otomatik Test Onayında" },
    ],
  },
  {
    code: "PRF-2025-SEC02",
    title: "Uygulama Güvenliği ve Sızma Testi Temelleri",
    track: "Siber Güvenlik · Periyodik Yetkinlik Kaydı",
    holderName: "Taha Elçi",
    holderRole: "Güvenlik Araştırmacısı",
    status: "expired",
    issuedAt: "10 Ekim 2025",
    validUntil: "10 Ekim 2026 (Yenileme Gerekli)",
    completedTasks: "7 Görev, 2 Mini Proje",
    duelRank: "Üst %12 Dilim (3 Galibiyet)",
    txHash: "0x1b65e92c40f1...8a33d0",
    blockNumber: "#18,104,229",
    network: "ProofEra L2 Rollup",
    verifyUrl: "https://proofera.io/verify/PRF-2025-SEC02",
    deliverables: [
      { name: "OWASP API Güvenlik Denetimi", kind: "Mini Proje", proof: "16/16 Senaryo Geçti" },
      { name: "JWT İmza Doğrulama Zafiyet Analizi", kind: "Uygulamalı Görev", proof: "Yamalandı (2025)" },
    ],
  },
]

export const STATUS_META: Record<
  VerificationStatus,
  { label: string; shortLabel: string; description: string }
> = {
  verified: {
    label: "Doğrulandı",
    shortLabel: "Doğrulandı",
    description: "Blokzincir üzerinde zaman damgalı ve kriptografik olarak geçerli üretim kaydı.",
  },
  pending: {
    label: "Doğrulama Bekliyor",
    shortLabel: "Beklemede",
    description: "Otomatik test paketi tamamlandı; toplu Merkle kökü mühürlemesi bekleniyor.",
  },
  expired: {
    label: "Yenileme Gerekli",
    shortLabel: "Yenileme Gerekli",
    description: "Yetkinlik kaydının yıllık güncel kalma süresi doldu; ek düello ile yenilenebilir.",
  },
}
