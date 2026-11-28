# Paket kamerası — tasarım (K385)

_Kullanıcı isteği 28.11.2026. Bu belge onay içindir; onaydan önce kod yazılmaz._

## 1. Amaç

Paketleme anı videoya alınsın ve video sipariş numarasıyla bilgisayara kaydedilsin. Kargo itirazında kanıt olarak kullanılır.

- Sipariş etiketi **birinci kez** okutulunca kayıt başlar.
- **İkinci kez** okutulunca kayıt biter.
- İkinci okutma unutulursa kayıt **7. dakikada** kendiliğinden kapanır.
- Video `D:\AXCALI SİPARİŞ KAYITLARI\<sipariş no>_<tarih>_<saat>.mp4` adıyla kaydedilir. Ses dahildir.

## 2. Ölçülenler (28.11.2026)

| Ne | Sonuç |
|---|---|
| Kamera | Hikvision DS-2CD1047G2H-LIUF, 4 MP, mikrofonlu, IP `192.168.1.103`, kullanıcı `admin`. Kayıt cihazı (NVR) **yok**. |
| Okuyucular | U12-W (2,4 GHz) ve Netum C750 (Bluetooth). İkisi de klavye gibi yazar. Okutma çoğunlukla bilgisayardan, **bazen telefondan** yapılır. |
| Tarayıcı | Chrome |
| Deneme | Türkiye'deki bilgisayarda `araclar/paket-kamera/deneme.cmd` koşuldu: kameradan 10 sn video, **ses var**, **1,09 MB**. |
| Yer | ~6,5 MB/dk → 7 dk'lık bir video ~46 MB. Günde 30 paket × ~2 dk ≈ 400 MB/gün, ~12 GB/ay. Rakamlar 10 sn'den hesaplandı; ilk haftanın videolarıyla yeniden ölçülecek. |

## 3. Kullanıcı kararları

| Karar | Tarih |
|---|---|
| İkinci okutma kaydı bitirir; unutulursa **7 dk** sonra kapanır. | 28.11 |
| **Sürekli kayıt yok.** Kamera yalnız okutulunca kaydeder. Sistem paket dışı görüntü tutmaz. | 28.11 |
| Silme kararı kullanıcıda. Varsayılan: sipariş videoları **hiç silinmez**. Sistem kendiliğinden hiçbir şey silmez. | 28.11 |

Reddedilen yol: «sürekli kayıt + okutma saatlerine göre kesme». Kullanıcı istemedi (paket dışı görüntü). Bu yol yeniden önerilmez.

## 4. Parçalar

### 4.1 Bilgisayardaki yardımcı program («kayıt programı»)

Paketleme bilgisayarında çalışır ve Windows açılışında kendiliğinden başlar.

- **Kayıt:** ffmpeg ile kameranın akışından (`rtsp://…/Streaming/Channels/101`, TCP) dosyaya yazar. Görüntü yeniden kodlanmaz (`-c:v copy`); ses AAC'ye çevrilir.
- **Süre tavanı ffmpeg'in kendisinde:** `-t 420`. Program çökse bile kayıt 7. dakikada biter.
- **Yarıda kesilen dosya bozulmaz:** parçalı MP4 (`frag_keyframe+empty_moov`) kullanılır. Elektrik ya da program kesilse bile o ana kadarki görüntü izlenebilir kalır.
- **Önce geçici adla yazar** (`…_.mp4.part`), bitince asıl adına çevirir. Klasörde yarım dosya «bitmiş» gibi görünmez.
- **Üzerine yazmaz:** aynı sipariş iki kez paketlenirse ikinci video saatiyle ayrı dosya olur.
- **Silmez.** Silme ayarı ileride kullanıcı açarsa eklenir. Varsayılan kapalıdır ve bu teslimde yazılmaz.
- **Disk:** boş alan kayıt başlarken ölçülür. 1 GB altındaysa kayıt BAŞLAMAZ ve sebebi ekrana gider.
- Kamera parolası yalnız o bilgisayardaki ayar dosyasında durur. Parola Bezirga'ya ve internete gitmez.

### 4.2 Komut nasıl gelir

**UYGULANAN (28.11.2026): TEK YOL, iki cihaz için de.** Okutma (telefondan da bilgisayardan da) Bezirga'ya bir
`PAKET_VIDEO_KOMUT` izi yazar; kayıt programı `GET /api/paket-kamera/komut`a **2 sn'de bir** sorar ve alır.
İlk taslaktaki «bilgisayardan `localhost` ile doğrudan» yolu YAZILMADI: ikinci bir yol, Chrome'un yerel ağ izni ve
programda bir dinleyici demekti; bekleme zaten ≤2 sn ve ekran «Kayıtta»yı programın onayıyla yazıyor.

**Ekrandaki «● Kayıtta»** yazısı, program kameranın gerçekten yazmaya başladığını (dosya büyümeye başladı)
bildirdiği anda çıkar; komut gönderildiğinde değil. Program 15 sn içinde cevap vermezse kırmızı «Kayıt BAŞLAMADI —
kayıt programı yanıt vermiyor».

**ÖLÇÜLDÜ — maliyet (28.11.2026, Vercel faturalama kaydı, 25→26.11 günü):** hesap ücretli planda; o gün fonksiyon
çağrılarının bedeli $0,018, günün toplamı $0,59. 2 sn'de bir sorma = 43.200 çağrı/gün ≈ $0,026/gün (çağrı ücreti;
bellek/işlemci payı küçük, ilk hafta faturadan yeniden ölçülecek). Her sorma tek indeksli okuma (`action` +
`createdAt`), hiçbir şey yazmaz; sıcak tutulan bağlantıyı kullanır, yeni bağlantı açmaz.
⚠ Seçenekler (b) uzun bekleyen istek ve (c) veritabanısız kutu DENENMEDİ — (a) bu maliyetle yeterli görüldü.
İlk haftada `[sicak] bağlantı N/25` günlüğü izlenir; bağlantı sayısı artarsa (b)'ye geçilir.

### 4.3 Bezirga tarafı

- **/paketle:** kargo etiketi okutulunca, kayıt programı bağlıysa kayıt başlar. Aynı etiket yeniden okutulunca biter. Kayıt sürerken başka bir sipariş okutulursa önceki video kapanır ve kaydedilir, yenisi başlar (kullanıcı onayı 28.11).
- **Ekran:** kayıt sürerken büyük kırmızı «● Kayıtta — <sipariş no> — 01:12» sayacı. Bittiğinde yeşil «Video kaydedildi — <dosya adı> · 2 dk 10 sn · 14 MB».
- **İz:** başlama, bitiş ve kaydedilen dosya `AuditLog`a yazılır (`PAKET_VIDEO_*`). Yeni tablo ya da migration YOK (şema merdiveni: mevcut iz yapısı taşıyor). Siparişin sayfasında «Paketleme videosu» satırı bu izden okunur (28.11): her video ayrı, en yenisi önce, dosya adı tık-kopyala; video yoksa «denendi, başlamadı: sebep» ile «yok» ayrı yazılır; iz 28.11.2026'da açıldı, öncesi için «yok» hüküm değildir.
- **Kimlik:** program Bezirga'ya bir kullanıcı oturumuyla değil, bir cihaz sırrıyla bağlanır. Yanlış sır 404 alır; deseni mevcut çekim uçlarıyla aynı.
- **Yetki:** ekran mevcut `stok.gor` iznini kullanır. Yeni izin açılmaz.
- i18n: bütün yeni metin sözlükten gelir.

### 4.4 Bilerek YAPILMAYANLAR

- Video internete ya da Bezirga'ya yüklenmez; yalnız bilgisayarda durur. Bezirga yalnız dosya adını ve süreyi bilir.
- iVMS-4200'e dokunulmaz; canlı izlemek için açık kalabilir.
- Program bilgisayardan Bezirga'ya kamera görüntüsü göndermez.

## 5. Sıra

1. ✓ Deneme: kameradan 10 sn video (28.11).
2. ✓ Komut yolunun maliyet ölçümü (4.2) — tek yol, 2 sn sorma (28.11).
3. ✓ YAZILDI (28.11), Türkiye denemesi bekliyor — kayıt programı: başlat / bitir / 7 dk / yarım dosya korumasının Türkiye'deki bilgisayarda denenmesi (Bezirga'sız, elle komutla).
4. ✓ YAZILDI (28.11, `gelistirme`) — Bezirga: /paketle bağlantısı + iz + ekran satırları (`gelistirme` dalında; canlıya «yayınla» ile).
5. Halil testi.

## 6. Halil testi (taslak; 4. adımda tıklama düzeyinde yazılacak)

- Bilgisayardan okut → «● Kayıt başladı» 1 sn içinde çıkar. İkinci okutma → «Video kaydedildi». Klasörde dosya var, açılıyor, ses var.
- Telefondan okut → yazı birkaç saniye içinde çıkar. Aynı sonuç.
- Okut, ikinciyi okutma → 7. dakikada kayıt kendiliğinden kapanır, video 7:00 uzunlukta.
- Kayıt programını kapat, okut → kırmızı «Kayıt BAŞLAMADI».
- Kayıt sürerken programı/görev yöneticisinden kapat → yarım video yine izlenebilir.
