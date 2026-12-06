/** ProofEra tanıtım sayfası metinleri (@proofera-web/index.html kaynağından). */

export const NAV_LINKS = [
  { label: "Yaklaşım", href: "#yaklasim" },
  { label: "Özellikler", href: "#ozellikler" },
  { label: "Erken Erişim", href: "#erken-erisim" },
]

export const HERO_PREVIEW_ROWS = [
  { name: "Graf En Kısa Yol Optimizasyonu", kind: "Mini Proje", metric: "18/18 Test" },
  { name: "Dinamik Bellek ve Önbellek Tasarımı", kind: "Uygulamalı Görev", metric: "O(1) Onaylı" },
  { name: "Haftalık Algoritma Düellosu #14", kind: "Süreli Düello", metric: "Üst %10" },
]

export const COMPARISON = {
  classic: {
    title: "Geleneksel Sertifika Modeli",
    items: [
      "Video tamamlama oranına dayalı, pratiği ölçmeyen katılım belgeleri.",
      "Doğruluğu teyit edilemeyen, kolayca kopyalanabilir PDF dosyaları.",
      "İşe alım süreçlerinde özgeçmiş beyanına dayalı belirsizlik.",
      "Etkileşimsiz ve tek yönlü ilerleyen pasif içerik tüketimi.",
    ],
  },
  proofera: {
    title: "ProofEra Doğrulama Modeli",
    items: [
      "Her rozet için zorunlu problem setleri, görevler ve çalışan mini projeler.",
      "Blokzincir üzerinde zaman damgalı, değiştirilemez doğrulama kaydı.",
      "İşverenlerin adayın ürettiği somut çıktıları doğrudan inceleyebilmesi.",
      "Süreli düellolar, seviye ilerlemesi ve ödül paketleriyle aktif gelişim.",
    ],
  },
}

export const BENTO_FEATURES = [
  {
    name: "Kanıta Dayalı Görev Sistemi",
    description:
      "Rozetler yalnızca içerik tüketimini değil; kodlama görevlerinin ve mini uygulamaların başarıyla tamamlandığını temsil eder.",
    className: "lg:col-span-2",
  },
  {
    name: "Blokzincir Doğrulama Katmanı",
    description:
      "Tamamlanan projeler ve kazanılan sertifikalar değiştirilemez biçimde mühürlenir; saniyeler içinde teyit edilebilir.",
    className: "lg:col-span-1",
  },
  {
    name: "Düello ve Teşvik Mekanizması",
    description:
      "Zaman sınırlı görev düelloları ve kontrollü ödül sistemi, ezberi değil düzenli üretimi ve gelişimi destekler.",
    className: "lg:col-span-1",
  },
  {
    name: "Taşınabilir Dijital Portföy",
    description:
      "Kazanılan rozetler tek bir doğrulama kodu veya profil bağlantısıyla iş dünyasına şeffaf bir üretim geçmişi olarak sunulur.",
    className: "lg:col-span-2",
  },
]
