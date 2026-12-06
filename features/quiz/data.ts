export type QuizDifficulty = "Başlangıç" | "Orta" | "İleri"

export type QuizQuestion = {
  id: string
  category: string
  difficulty: QuizDifficulty
  xp: number
  scenario: string
  code: string
  codeLang: string
  question: string
  options: { id: string; label: string; detail?: string }[]
  correctOptionId: string
  hint: string
  explanation: string
}

export type QuizTrack = {
  id: string
  title: string
  subtitle: string
  certificateCode: string
  badgeName: string
  lootboxReward: string
  estimatedMinutes: number
  questions: QuizQuestion[]
}

export const QUIZ_TRACKS: QuizTrack[] = [
  {
    id: "algoritma",
    title: "Algoritma ve Veri Yapıları Düellosu",
    subtitle: "Zaman karmaşıklığı, önbellek tasarımı ve graf optimizasyonu senaryoları",
    certificateCode: "PRF-2026-ALG01",
    badgeName: "Algoritma ve Veri Yapıları Yetkinlik Rozeti",
    lootboxReward: "Efsanevi Algoritma Kasası + 250 Bonus XP",
    estimatedMinutes: 4,
    questions: [
      {
        id: "alg-1",
        category: "Önbellek Tasarımı",
        difficulty: "Orta",
        xp: 120,
        scenario:
          "Yüksek trafikli bir mikroserviste O(1) erişim ve O(1) çıkarma (eviction) garantili bir LRU Cache tasarlıyorsunuz.",
        codeLang: "typescript",
        code: `class LRUCache<K, V> {
  // get(key) -> O(1)
  // put(key, value) -> O(1), kapasite dolunca en eski erişileni siler
}`,
        question: "Hem get hem put işlemlerini kesin O(1) zamanda çalıştırmak için hangi veri yapısı ikilisi kullanılmalıdır?",
        options: [
          { id: "a", label: "Hash Map + Çift Yönlü Bağlı Liste (Doubly Linked List)", detail: "Anahtar üzerinden düğüme doğrudan erişim ve O(1) uç güncelleme" },
          { id: "b", label: "Hash Map + Tek Yönlü Bağlı Liste (Singly Linked List)", detail: "Düğüm silerken önceki elemanı bulma maliyeti" },
          { id: "c", label: "Min-Heap (Öncelik Kuyruğu) + Dinamik Dizi", detail: "Zaman damgasına göre yığın sıralaması" },
          { id: "d", label: "Dengeli İkili Arama Ağacı (Red-Black Tree)", detail: "Anahtarları sıralı tutarak arama" },
        ],
        correctOptionId: "a",
        hint: "Ortadaki bir elemanı en başa taşırken önceki ve sonraki komşularını arama yapmadan güncelleyebilmeniz gerekir.",
        explanation:
          "Hash Map anahtardan düğüm referansını O(1) sürede bulur; Çift Yönlü Bağlı Liste ise o düğümü listeden çıkarıp en başa taşımayı O(1) sürede tamamlar.",
      },
      {
        id: "alg-2",
        category: "Kod Analizi",
        difficulty: "Başlangıç",
        xp: 100,
        scenario: "Aşağıdaki fonksiyon sıralı bir dizide hedef toplamı veren iki elemanın indeksini aramaktadır.",
        codeLang: "typescript",
        code: `function pairSum(nums: number[], target: number): [number, number] | null {
  let left = 0, right = nums.length - 1
  while (left < right) {
    const sum = nums[left] + nums[right]
    if (sum === target) return [left, right]
    if (sum < target) left++
    else right--
  }
  return null
}`,
        question: "Girdi dizisi n elemanlı ve sıralı olduğunda bu fonksiyonun zaman ve ek bellek karmaşıklığı nedir?",
        options: [
          { id: "a", label: "Zaman: O(n log n) · Bellek: O(1)" },
          { id: "b", label: "Zaman: O(n) · Bellek: O(1)" },
          { id: "c", label: "Zaman: O(n) · Bellek: O(n)" },
          { id: "d", label: "Zaman: O(log n) · Bellek: O(1)" },
        ],
        correctOptionId: "b",
        hint: "Her adımda left veya right işaretçisinden biri birbirine yaklaşır ve ek tablo oluşturulmaz.",
        explanation:
          "İki işaretçi (two-pointer) en fazla n adımda karşılaşır (O(n) zaman) ve yalnızca sabit sayıda değişken kullanır (O(1) ek bellek).",
      },
      {
        id: "alg-3",
        category: "Graf Optimizasyonu",
        difficulty: "İleri",
        xp: 150,
        scenario:
          "Negatif ağırlıklı kenarlar içermeyen 50.000 düğümlü seyrek bir rota ağında tek kaynaktan en kısa yolları hesaplıyorsunuz.",
        codeLang: "python",
        code: `dist = {node: float("inf") for node in graph}
dist[source] = 0
pq = [(0, source)]  # (mesafe, düğüm)

while pq:
    d, u = heapq.heappop(pq)
    if d > dist[u]:
        continue  # <-- Bu satır neden kritik?`,
        question: "İşaretli `if d > dist[u]: continue` kontrolü kaldırılırsa ne olur?",
        options: [
          { id: "a", label: "Yanlış en kısa yol sonucu üretilir", detail: "Daha uzun yollar kısa yolların üzerine yazar" },
          { id: "b", label: "Sonuç doğru kalır ancak eski/güncelliğini yitirmiş kuyruk kayıtları gereksiz yere tekrar işlenir", detail: "Performans ciddi biçimde düşer" },
          { id: "c", label: "Sonsuz döngü oluşur ve program sonlanmaz", detail: "Ziyaret edilen düğümler sürekli kuyruğa girer" },
          { id: "d", label: "Derleme zamanı tip hatası fırlatılır", detail: "Tuple karşılaştırması başarısız olur" },
        ],
        correctOptionId: "b",
        hint: "Kuyruğa aynı düğüm için daha kısa bir yol bulunduğunda eski kayıt silinmez, yeni kayıt eklenir.",
        explanation:
          "Lazy deletion kullanan Dijkstra uygulamasında kuyruktaki eski (daha büyük mesafeli) kayıtları atlamak komşu kenarların gereksiz yere tekrar taranmasını önler.",
      },
      {
        id: "alg-4",
        category: "Akış İşleme",
        difficulty: "Orta",
        xp: 130,
        scenario:
          "Canlı düello skor tablosunda milyonlarca skor akarken yalnızca en yüksek K skoru (ör. K = 10) anlık tutmak istiyorsunuz.",
        codeLang: "typescript",
        code: `// Milyonlarca skor geliyor (N >> K), K = 10
function onNewScore(score: number) {
  // En yüksek 10 skoru minimum bellek ve işlemle koru
}`,
        question: "Her yeni skoru en verimli şekilde değerlendirmek için hangi yapı tercih edilmelidir?",
        options: [
          { id: "a", label: "K boyutlu Min-Heap — her eleman O(log K) sürede değerlendirilir" },
          { id: "b", label: "N boyutlu Max-Heap — tüm skorlar saklanır" },
          { id: "c", label: "Her skor geldiğinde diziyi yeniden QuickSort ile sıralamak" },
          { id: "d", label: "FIFO Kuyruk (Queue) — ilk giren skoru çıkarmak" },
        ],
        correctOptionId: "a",
        hint: "İlk 10 içindeki en zayıf skoru O(1)'de görüp yeni skor ondan büyükse O(log K)'da değiştirmek yeterlidir.",
        explanation:
          "K elemanlı bir Min-Heap kökünde en yüksek K elemanın en küçüğünü tutar; yeni skor kökten büyükse kök çıkarılıp yeni skor O(log K) sürede eklenir.",
      },
    ],
  },
  {
    id: "backend",
    title: "Backend ve API Mimarisi Görevi",
    subtitle: "Rate limiting, idempotency, veritabanı indeksleme ve güvenli oturum yönetimi",
    certificateCode: "PRF-2026-BACKEND",
    badgeName: "Backend ve API Mimarisi Yetkinlik Rozeti",
    lootboxReward: "Sistem Mimarı Ödül Paketi + 250 Bonus XP",
    estimatedMinutes: 4,
    questions: [
      {
        id: "be-1",
        category: "Dağıtık Sistemler",
        difficulty: "Orta",
        xp: 130,
        scenario: "Ödeme servisinde mobil istemci ağ kopması nedeniyle aynı POST isteğini iki kez gönderiyor.",
        codeLang: "http",
        code: `POST /v1/payouts HTTP/1.1
Authorization: Bearer eyJhbGci...
Idempotency-Key: 9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d
Content-Type: application/json

{"candidateId": "usr_42", "amount": 500}`,
        question: "Sunucu aynı `Idempotency-Key` ile gelen ikinci isteğe nasıl yanıt vermelidir?",
        options: [
          { id: "a", label: "İkinci kez ödeme oluşturmadan ilk işlemin kaydedilmiş yanıtını döndürmeli" },
          { id: "b", label: "500 Internal Server Error döndürüp oturumu kapatmalı" },
          { id: "c", label: "Ödemeyi tekrar çalıştırıp tutarı ikiye katlamalı" },
          { id: "d", label: "Anahtarı yok sayıp yalnızca IP adresine göre engelleme yapmalı" },
        ],
        correctOptionId: "a",
        hint: "İstemci ilk yanıtı alamadığı için tekrar deniyor; beklediği şey işlemin tek sefer uygulanması ve sonucunu öğrenmektir.",
        explanation:
          "Idempotency-Key deseni, ağ tekrarlarında yan etkinin (ödeme/kayıt) yalnızca bir kez gerçekleşmesini ve aynı sonucun güvenle istemciye iletilmesini sağlar.",
      },
      {
        id: "be-2",
        category: "Veritabanı Optimizasyonu",
        difficulty: "Orta",
        xp: 120,
        scenario: "Sertifika doğrulama tablosunda aşağıdaki sorgu 8 milyon satırda yavaş çalışmaktadır.",
        codeLang: "sql",
        code: `SELECT id, code, issued_at
FROM certificates
WHERE status = 'VERIFIED'
  AND candidate_id = $1
ORDER BY issued_at DESC
LIMIT 20;`,
        question: "Bu sorguyu tek taramada (index-only / sıralı okuma) hızlandıracak en uygun bileşik indeks hangisidir?",
        options: [
          { id: "a", label: "CREATE INDEX ON certificates (issued_at)" },
          { id: "b", label: "CREATE INDEX ON certificates (candidate_id, status, issued_at DESC)" },
          { id: "c", label: "CREATE INDEX ON certificates (id, code)" },
          { id: "d", label: "Yalnızca status sütunu üzerinde tekli indeks" },
        ],
        correctOptionId: "b",
        hint: "Önce eşitlik filtreleri (candidate_id, status), en sonda sıralama (issued_at DESC) sütunu yer almalıdır.",
        explanation:
          "Eşitlik koşullarıyla daraltıp son sütunda sıralama yönüyle eşleşen bileşik B-Tree indeksi ek sıralama (filesort) maliyetini ortadan kaldırır.",
      },
      {
        id: "be-3",
        category: "Rate Limiting",
        difficulty: "İleri",
        xp: 150,
        scenario: "Dakikada 60 istek sınırı koyduğunuz API'de kullanıcı 00:59'da 60 istek ve 01:01'de 60 istek atarak 2 saniyede 120 istek geçiriyor.",
        codeLang: "txt",
        code: `Pencere 1 [00:00 - 01:00]: 00:59'da 60 istek -> İZİN VERİLDİ
Pencere 2 [01:00 - 02:00]: 01:01'de 60 istek -> İZİN VERİLDİ
Sonuç: 2 saniyede 120 istek (2x sınır aşımı!)`,
        question: "Bu sınır kenarı patlamasını (boundary burst) önlemek için hangi algoritma kullanılmalıdır?",
        options: [
          { id: "a", label: "Sabit Pencere Sayacı (Fixed Window Counter)" },
          { id: "b", label: "Kayan Pencere Günlüğü / Sayacı (Sliding Window)" },
          { id: "c", label: "Sınırsız Bağlantı Havuzu (Connection Pooling)" },
          { id: "d", label: "Round-Robin Yük Dengeleme" },
        ],
        correctOptionId: "b",
        hint: "Sabit dakika sınırları yerine geriye dönük son 60 saniyeyi ağırlıklı olarak hesaplamanız gerekir.",
        explanation:
          "Sliding Window yaklaşımı zamanı sabit bloklara bölmek yerine hareketli zaman aralığını değerlendirerek pencere geçişlerindeki iki katlık ani yükü engeller.",
      },
    ],
  },
  {
    id: "web3",
    title: "Akıllı Sözleşme ve Doğrulama Altyapısı",
    subtitle: "Değiştirilemez sertifika mühürleme, Merkle kanıtı ve güvenlik denetimi",
    certificateCode: "PRF-2026-WEB3",
    badgeName: "Akıllı Sözleşme ve Doğrulama Altyapısı Rozeti",
    lootboxReward: "Kriptografik Mühür Kasası + 300 Bonus XP",
    estimatedMinutes: 3,
    questions: [
      {
        id: "w3-1",
        category: "Maliyet & Mimari",
        difficulty: "Orta",
        xp: 140,
        scenario: "10.000 mezunun sertifika kaydını zincir üzerinde tek işlemle düşük maliyetle doğrulamak istiyorsunuz.",
        codeLang: "solidity",
        code: `bytes32 public batchMerkleRoot;

function verifyCertificate(bytes32 leaf, bytes32[] calldata proof)
  external view returns (bool) {
  // Kanıt doğrulaması
}`,
        question: "Tek bir sertifikanın bu gruba ait olduğunu doğrulamak için zincire kaç adet hash kanıtı sunulması gerekir?",
        options: [
          { id: "a", label: "Yaklaşık log₂(10.000) ≈ 14 kardeş hash düğümü" },
          { id: "b", label: "10.000 sertifikanın tamamının hash listesi" },
          { id: "c", label: "Adayın tüm PDF dosyasının ham bayt verisi" },
          { id: "d", label: "Hiçbir kanıt gerekmez, rastgele sayı üretilir" },
        ],
        correctOptionId: "a",
        hint: "Merkle ağacının yüksekliği yaprak sayısının 2 tabanında logaritması kadardır.",
        explanation:
          "Merkle ağacı sayesinde zincirde yalnızca 32 baytlık kök saklanır; herhangi bir kaydın üyeliği O(log N) uzunluğundaki kanıt dizisiyle doğrulanır.",
      },
      {
        id: "w3-2",
        category: "Güvenlik Denetimi",
        difficulty: "İleri",
        xp: 160,
        scenario: "Ödül havuzu sözleşmesinde aşağıdaki çekim fonksiyonunu denetliyorsunuz.",
        codeLang: "solidity",
        code: `function claimReward() external {
  uint256 amount = rewards[msg.sender];
  require(amount > 0, "Odul yok");
  (bool ok, ) = msg.sender.call{value: amount}("");
  require(ok, "Transfer basarisiz");
  rewards[msg.sender] = 0; // <-- Durum güncellemesi sonda!
}`,
        question: "Bu fonksiyondaki kritik güvenlik zafiyeti ve doğru çözümü nedir?",
        options: [
          { id: "a", label: "Reentrancy zafiyeti — dış çağrıdan önce `rewards[msg.sender] = 0` yapılmalı (Checks-Effects-Interactions)" },
          { id: "b", label: "Tam sayı taşması — `uint256` yerine `uint8` kullanılmalı" },
          { id: "c", label: "`require` satırları kaldırılarak gas tasarrufu sağlanmalı" },
          { id: "d", label: "Herhangi bir güvenlik riski yoktur" },
        ],
        correctOptionId: "a",
        hint: "Alıcı bir akıllı sözleşmeyse ETH aldığında `receive()` tetiklenir ve bakiye sıfırlanmadan fonksiyonu tekrar çağırabilir.",
        explanation:
          "Checks-Effects-Interactions desenine göre önce koşullar kontrol edilmeli, ardından sözleşme durumu güncellenmeli (`rewards[msg.sender] = 0`), en son dış çağrı yapılmalıdır.",
      },
      {
        id: "w3-3",
        category: "Gizlilik & Doğrulama",
        difficulty: "Başlangıç",
        xp: 110,
        scenario: "KVKK/GDPR uyumu için adayın kişisel verilerini halka açık zincire yazmadan sertifikayı mühürlemek istiyorsunuz.",
        codeLang: "typescript",
        code: `const commitment = keccak256(
  encodePacked(["string", "bytes32", "bytes32"], [certCode, deliverablesHash, salt])
)`,
        question: "Bu yaklaşımda açık zincire kaydedilmesi gereken veri hangisidir?",
        options: [
          { id: "a", label: "Adayın açık adı, e-postası ve telefon numarası" },
          { id: "b", label: "Yalnızca tuzlanmış kriptografik özet (`commitment`) ve zaman damgası" },
          { id: "c", label: "Adayın giriş parolasının düz metin hali" },
          { id: "d", label: "Veritabanı bağlantı dizesi" },
        ],
        correctOptionId: "b",
        hint: "Kişisel veri zincir dışında tutulur; zincirdeki özet ise verinin sonradan değiştirilmediğini kanıtlar.",
        explanation:
          "Tuzlanmış hash taahhüdü (salted commitment) kişisel veriyi ifşa etmeden belgenin bütünlüğünü ve oluşturulma zamanını matematiksel olarak kanıtlar.",
      },
    ],
  },
]
