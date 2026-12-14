export type SimulationLevel = "Başlangıç" | "Orta" | "İleri"

export interface SimulationCriterion {
  id: string
  label: string
  description: string
  keywords: string[]
  suggestion: string
}

export interface Simulation {
  id: string
  title: string
  category: string
  level: SimulationLevel
  duration: string
  context: string
  task: string
  snippet?: { name: string; code: string }
  criteria: SimulationCriterion[]
}

export const SIMULATIONS: Simulation[] = [
  {
    id: "api-hata-ayiklama",
    title: "API Hata Ayıklama: Sipariş Servisi",
    category: "Backend",
    level: "Orta",
    duration: "~15 dk",
    context:
      "Bir e-ticaret şirketinde çalışıyorsunuz. Canlı ortamda sipariş oluşturma uç noktası zaman zaman 500 hatası veriyor ve müşteriler siparişlerini tamamlayamıyor.",
    task: "Aşağıdaki kodu inceleyin. Hatanın kök nedenini açıklayın, çözümünüzü anlatın, nasıl test edeceğinizi ve ekibe nasıl raporlayacağınızı yazın.",
    snippet: {
      name: "orders.controller.ts",
      code: `app.post("/orders", async (req, res) => {
  const user = users.findById(req.body.userId)
  const total = req.body.items.reduce((sum, item) => sum + item.price * item.qty, 0)
  const order = await db.orders.create({ userId: user.id, total })
  res.status(201).json(order)
})`,
    },
    criteria: [
      {
        id: "kok-neden",
        label: "Kök neden tespiti",
        description: "Hatanın gerçek nedeninin doğru ve açık biçimde belirlenmesi.",
        keywords: ["await", "asenkron", "promise", "undefined", "null", "kök neden", "kullanıcı bulunamadı", "items"],
        suggestion: "users.findById çağrısının asenkron olup olmadığını ve kullanıcının bulunamaması (null/undefined) durumunu kök neden olarak ele alın.",
      },
      {
        id: "cozum",
        label: "Çözüm yaklaşımı",
        description: "Önerilen düzeltmenin kalıcı, güvenli ve sürdürülebilir olması.",
        keywords: ["try", "catch", "doğrula", "validasyon", "kontrol", "hata yönetimi", "middleware", "404", "400"],
        suggestion: "Girdi doğrulaması, kullanıcı yoksa anlamlı bir 4xx yanıtı ve merkezi hata yönetimi (try/catch veya middleware) ekleyin.",
      },
      {
        id: "test",
        label: "Test ve doğrulama",
        description: "Düzeltmenin nasıl sınanacağının ve tekrarının nasıl önleneceğinin anlatılması.",
        keywords: ["test", "birim", "entegrasyon", "regresyon", "senaryo", "otomatik"],
        suggestion: "Hatayı yeniden üreten bir regresyon testi ve uç durumlar için birim/entegrasyon testleri tanımlayın.",
      },
      {
        id: "raporlama",
        label: "İzleme ve raporlama",
        description: "Sorunun kayıt altına alınması ve ekibe net biçimde aktarılması.",
        keywords: ["log", "izleme", "monitoring", "rapor", "belgele", "açıkla", "uyarı", "alarm"],
        suggestion: "Hata günlüklerini, izleme/alarm kurulumunu ve olayı ekibe nasıl aktaracağınızı belirtin.",
      },
    ],
  },
  {
    id: "veritabani-optimizasyonu",
    title: "Veritabanı Optimizasyonu: Yavaş Sipariş Listesi",
    category: "Veritabanı",
    level: "İleri",
    duration: "~20 dk",
    context:
      "Sipariş tablosu 8 milyon satıra ulaştı. Yönetim panelindeki 'son siparişlerim' sorgusu 6 saniyede dönüyor ve sayfa zaman aşımına uğruyor.",
    task: "Sorgunun neden yavaş olduğunu analiz edin, önerdiğiniz indeks stratejisini yazın, iyileştirmeyi nasıl ölçeceğinizi ve olası yan etkileri açıklayın.",
    snippet: {
      name: "son-siparisler.sql",
      code: `SELECT id, total, created_at
FROM orders
WHERE customer_id = $1
  AND status = 'PAID'
ORDER BY created_at DESC
LIMIT 20;`,
    },
    criteria: [
      {
        id: "darbogaz",
        label: "Darboğaz analizi",
        description: "Sorgu planının ve yavaşlığın nedeninin doğru yorumlanması.",
        keywords: ["explain", "plan", "tarama", "seq", "sıralama", "indeks yok", "full scan", "filtre"],
        suggestion: "EXPLAIN planına bakarak tam tablo taraması ve ek sıralama maliyetini darboğaz olarak belirtin.",
      },
      {
        id: "indeks",
        label: "İndeks stratejisi",
        description: "Sorguya uygun, doğru sütun sırasına sahip indeks önerisi.",
        keywords: ["indeks", "bileşik", "customer_id", "status", "created_at", "sütun sırası", "desc"],
        suggestion: "customer_id ve status eşitlik sütunlarını, created_at sıralama sütununu izleyen bileşik bir indeks önerin.",
      },
      {
        id: "olcum",
        label: "Ölçüm ve doğrulama",
        description: "İyileştirmenin önce/sonra ölçülerek kanıtlanması.",
        keywords: ["önce", "sonra", "ölçüm", "süre", "benchmark", "explain analyze", "milisaniye", "karşılaştır"],
        suggestion: "İndeksten önce ve sonra EXPLAIN ANALYZE ile süreleri karşılaştırarak kazancı ölçün.",
      },
      {
        id: "yan-etki",
        label: "Yan etkiler ve bakım",
        description: "Yazma maliyeti ve depolama gibi ödünleşimlerin değerlendirilmesi.",
        keywords: ["yazma", "maliyet", "depolama", "bakım", "ödünleşim", "ekleme", "güncelleme", "boyut"],
        suggestion: "İndeksin yazma performansına, depolamaya ve bakıma etkisini kısaca değerlendirin.",
      },
    ],
  },
  {
    id: "sistem-tasarimi",
    title: "Sistem Tasarımı: Bildirim Servisi",
    category: "Sistem Tasarımı",
    level: "İleri",
    duration: "~25 dk",
    context:
      "Şirketiniz e-posta, SMS ve mobil bildirimleri tek bir servisten göndermek istiyor. Günlük 5 milyon bildirim hedefleniyor ve kampanya anlarında trafik aniden artıyor.",
    task: "Servisin mimarisini tasarlayın: gereksinimleri, ana bileşenleri, hata durumlarında davranışı ve seçtiğiniz yaklaşımın ödünleşimlerini anlatın.",
    criteria: [
      {
        id: "gereksinim",
        label: "Gereksinim analizi",
        description: "Ölçek, gecikme ve işlevsel beklentilerin netleştirilmesi.",
        keywords: ["gereksinim", "ölçek", "trafik", "gecikme", "kullanıcı", "kanal", "saniyede", "yük"],
        suggestion: "Beklenen yük, gecikme hedefi ve desteklenecek kanalları gereksinim olarak açıkça yazın.",
      },
      {
        id: "mimari",
        label: "Mimari bileşenler",
        description: "Uygun bileşenlerin seçilmesi ve birbirleriyle ilişkisi.",
        keywords: ["kuyruk", "api", "veritabanı", "önbellek", "servis", "worker", "tüketici", "yayın"],
        suggestion: "API katmanı, mesaj kuyruğu, kanal bazlı işçi servisleri ve veri depolama bileşenlerini tanımlayın.",
      },
      {
        id: "dayaniklilik",
        label: "Dayanıklılık",
        description: "Hata, tekrar deneme ve ani yük durumlarının ele alınması.",
        keywords: ["yeniden dene", "retry", "idempotent", "hata", "yedek", "ölçekle", "backoff", "dead letter"],
        suggestion: "Yeniden deneme, tekrarlanan gönderimi önleyen idempotent yapı ve ani yükte yatay ölçekleme ekleyin.",
      },
      {
        id: "odunlesim",
        label: "Ödünleşimler",
        description: "Seçimlerin maliyet ve risklerinin değerlendirilmesi.",
        keywords: ["ödünleşim", "maliyet", "tutarlılık", "alternatif", "risk", "karmaşıklık", "avantaj", "dezavantaj"],
        suggestion: "Seçtiğiniz yaklaşımın maliyetini, riskini ve değerlendirdiğiniz alternatifleri belirtin.",
      },
    ],
  },
]
