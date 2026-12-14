export interface InterviewQuestion {
  id: string
  competency: string
  question: string
  keywords: string[]
  tip: string
}

export interface InterviewTarget {
  id: string
  kind: "Proje" | "Pozisyon"
  title: string
  summary: string
  questions: InterviewQuestion[]
}

export const INTERVIEW_TARGETS: InterviewTarget[] = [
  {
    id: "rest-api-projesi",
    kind: "Proje",
    title: "Kimlik Doğrulamalı REST API Servisi",
    summary: "Projenizdeki mimari kararlar, güvenlik ve test yaklaşımınız üzerine odaklanır.",
    questions: [
      {
        id: "q1",
        competency: "Mimari Tasarım",
        question: "Bu projede katmanları (rota, servis, veri erişimi) nasıl ayırdınız ve neden?",
        keywords: ["katman", "servis", "rota", "controller", "ayır", "sorumluluk", "bağımlılık", "test edilebilir"],
        tip: "Sorumlulukların ayrılmasının bakım ve test kolaylığına etkisini anlatın.",
      },
      {
        id: "q2",
        competency: "Güvenlik",
        question: "Kimlik doğrulamayı nasıl uyguladınız? Token yönetimi ve olası saldırılara karşı hangi önlemleri aldınız?",
        keywords: ["jwt", "token", "hash", "parola", "süre", "yenile", "https", "saldırı", "yetkilendirme", "rate limit"],
        tip: "Parola saklama, token süresi ve yetkilendirme kontrollerini somut örneklerle belirtin.",
      },
      {
        id: "q3",
        competency: "Kalite ve Test",
        question: "Projenizi nasıl test ettiniz? Hangi senaryolar sizi en çok zorladı?",
        keywords: ["test", "birim", "entegrasyon", "senaryo", "kapsam", "mock", "hata", "uç durum"],
        tip: "Test türlerini ve karşılaştığınız bir uç durumu örnekleyin.",
      },
    ],
  },
  {
    id: "veritabani-projesi",
    kind: "Proje",
    title: "Veritabanı Sorgu Optimizasyonu Çalışması",
    summary: "Performans analizi, indeksleme ve ölçüm yaklaşımınızı derinlemesine sorgular.",
    questions: [
      {
        id: "q1",
        competency: "Analiz",
        question: "Yavaş sorguyu nasıl tespit ettiniz ve darboğazın nedenini hangi araçlarla buldunuz?",
        keywords: ["explain", "plan", "yavaş", "log", "profil", "tarama", "ölç", "araç"],
        tip: "Kullandığınız aracı ve neyi gözlemlediğinizi açıkça yazın.",
      },
      {
        id: "q2",
        competency: "Çözüm Tasarımı",
        question: "İndeks seçimini nasıl yaptınız? Alternatif çözümleri değerlendirdiniz mi?",
        keywords: ["indeks", "bileşik", "alternatif", "önbellek", "sorgu", "yeniden yaz", "sütun", "maliyet"],
        tip: "Seçtiğiniz çözümün yanında en az bir alternatifi ve neden elediğinizi anlatın.",
      },
      {
        id: "q3",
        competency: "Etki Değerlendirme",
        question: "İyileştirmenin etkisini nasıl ölçtünüz ve üretimde hangi riskleri öngördünüz?",
        keywords: ["önce", "sonra", "ölçüm", "süre", "risk", "yazma", "geri al", "izle"],
        tip: "Önce/sonra ölçümlerinizi ve üretime alma planınızı belirtin.",
      },
    ],
  },
  {
    id: "backend-pozisyonu",
    kind: "Pozisyon",
    title: "Junior Backend Geliştirici",
    summary: "Hedeflediğiniz role uygun temel mühendislik yetkinliklerini yoklar.",
    questions: [
      {
        id: "q1",
        competency: "Temel Bilgi",
        question: "REST API tasarlarken hangi ilkelere dikkat edersiniz? Durum kodlarını nasıl seçersiniz?",
        keywords: ["rest", "kaynak", "http", "durum kodu", "get", "post", "tutarlı", "sürüm", "hata"],
        tip: "Kaynak odaklı adlandırma, doğru HTTP yöntemleri ve anlamlı durum kodlarını örnekleyin.",
      },
      {
        id: "q2",
        competency: "Problem Çözme",
        question: "Canlıda beklenmedik bir hata aldığınızda ilk adımlarınız ne olur?",
        keywords: ["log", "yeniden üret", "izole", "kök neden", "geri al", "iletişim", "izleme", "düzelt"],
        tip: "Sorunu yeniden üretme, günlükleri inceleme ve ekibi bilgilendirme adımlarını sıralayın.",
      },
      {
        id: "q3",
        competency: "Takım Çalışması",
        question: "Bir ekip içinde kod incelemesi ve sürüm yönetimini nasıl yürütürsünüz?",
        keywords: ["git", "dal", "pull request", "inceleme", "geri bildirim", "commit", "ekip", "birleştir"],
        tip: "Dal stratejiniz ve geri bildirim verme/alma yaklaşımınızı belirtin.",
      },
    ],
  },
]
