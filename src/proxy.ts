import { NextResponse, type NextRequest } from "next/server";

import { vitrinIsaretiKoy } from "@/lib/vitrin-kabugu";

import {
  jetonuCoz,
  jetonUret,
  OTURUM_CEREZI,
  oturumCereziAyarlari,
  yenilenecekGovde,
} from "@/lib/oturum-imza";

/**
 * ============================================================================
 *  KAPI — HER İSTEK BURADAN GEÇER
 * ----------------------------------------------------------------------------
 *  Next 16'da bu dosyanın adı `proxy.ts`; `middleware.ts` adı KULLANIMDAN
 *  KALDIRILDI (node_modules/next/dist/docs → middleware.md).
 *
 *  NEDEN KORUMA BURADA, HER SAYFAYA TEK TEK DEĞİL:
 *  Sayfa sayfa kontrol eklemek, bir gün birinin unutulması demektir — ve
 *  unutulan sayfa sessizce herkese açık kalır. Burada varsayılan KAPALI:
 *  açıkça serbest bırakılmayan her yol giriş ister. Yeni bir ekran ya da
 *  API ucu eklendiğinde ekstra bir şey yapmak GEREKMEZ; korumalı doğar.
 *
 *  API uçları da buraya dahildir. `/api/yedek` ve `/api/disa-aktarma` tüm
 *  veriyi döküyor; onların korumasız kalması en pahalı sızıntı olurdu.
 *
 *  Jeton kendi içinde doğrulanır (HMAC + süre), veritabanına gidilmez —
 *  bu katman her istekte çalıştığı için sorgu yapmamalı.
 * ============================================================================
 */

/** Giriş istemeyen yollar. Listeye ekleme YAPMADAN önce iki kez düşün. */
const ACIK_YOLLAR = [
  "/giris",
  // Çerez temizleme yolu — geçersiz oturumla gelen tarayıcı buraya
  // yönlendirilir. Kapalı olsaydı sonsuz yönlendirme oluşurdu.
  "/cikis",
  // Vercel Cron'un çağırdığı uç: kendi CRON_SECRET koruması var ve
  // tarayıcı oturumu taşıyamaz. Korumasız DEĞİL, farklı korumalı.
  "/api/yedek/otomatik",
  // K166 — dış zamanlayıcının çağırdığı TY çekim ucu: aynı sınıf, kendi
  // CRON_SECRET kapısı var (yanlış/boş sır 404, `ice-aktarma:dogrula`
  // kapıyı mutasyonla sınıyor). İlk canlı test bu satır OLMADAN yapıldı
  // ve oturum kapısı 401 verdi — rota kendi kapısına hiç ulaşamamıştı.
  "/api/cron/ty-cekim",
  // K167-③ — N11 çekim ucu: K166'nın birebir kopyası, aynı sır kapısı.
  "/api/cron/n11-cekim",
  // K-HB-CRON — HB çekim ucu: aynı sınıf, aynı sır kapısı.
  // ⛔ BU SATIR 08.09.2026'DA HB UCU EKLENİRKEN UNUTULMUŞTU — K166'nın
  // kendi yaşadığı hatanın AYNISI, ikinci kez. 10.09.2026'da ölçüldü:
  // GitHub Actions'ın HB adımı 8 Eylül'den beri HER koşumda 401
  // `{"durum":"YETKISIZ"}` alıyordu — rota kendi CRON_SECRET kapısına
  // HİÇ ulaşamıyordu, oturum duvarında düşüyordu. K166'nın dersi
  // ("ilk canlı test bu satır olmadan yapıldı ve oturum kapısı 401
  // verdi") o zaman bir bekçiye ÇEVRİLMEMİŞTİ — bu yüzden aynı hata
  // ikinci kanalda sessizce tekrarlandı. Şimdi `cron-yollari:dogrula`
  // her cron rotasını TARAYIP bu listede olduğunu doğruluyor.
  "/api/cron/hb-cekim",
  // K-OZET — günlük özet üretim ucu: aynı sınıf, aynı CRON_SECRET kapısı.
  // K166/K-HB-CRON'un ikisinin de öğrettiği ders bu satırla baştan
  // uygulandı: yeni bir cron rotası, ACIK_YOLLAR'a EKLENMEDEN canlıya
  // gitmez — `cron-yollari:dogrula` bunu her cron rotasını TARAYARAK sınar.
  "/api/cron/ozet-uret",
  // K220 — TY hakediş + gerçek kargo çekim ucu: aynı sınıf, aynı
  // CRON_SECRET kapısı. K166/K-HB-CRON/K-OZET'in üçünün de öğrettiği ders
  // (yeni cron rotası ACIK_YOLLAR'a eklenmeden 401'e düşer) bu satırla
  // baştan uygulandı, üçüncü kez tekrarlanmadı.
  "/api/cron/ty-hakedis-cekim",
  // K221 — HB hakediş çekim ucu: aynı sınıf, aynı CRON_SECRET kapısı.
  "/api/cron/hb-hakedis-cekim",
  // K225 — kanal listeleme durumu çekim ucu (TY + HB tek uçta): aynı sınıf,
  // aynı CRON_SECRET kapısı. Dördüncü kez öğretilmesine gerek kalmadı —
  // `cron-yollari:dogrula` bu satır eklenmeden push'u DURDURDU.
  "/api/cron/listeleme-cekim",
  // K332 (12.10.2026) — sıcak tutma ucu: aynı sınıf, aynı CRON_SECRET kapısı;
  // sayfa sunucusunu ve veritabanı bağlantısını uyanık tutar.
  "/api/cron/sicak",
  // 15.10.2026 — gece turu sonucu: tur GitHub'ın sunucusunda koşar ve sonucu
  // buraya POST eder (canlı DB'ye doğrudan bağlanamaz). Aynı sınıf, aynı
  // CRON_SECRET kapısı; gövde ayrıca denetlenir (`gece-turu-sonuc.ts`).
  "/api/cron/gece-turu-sonuc",
  // K363 Faz 3-b (25.10.2026) — saatlik Buybox ölçümü: aynı sınıf, aynı
  // CRON_SECRET kapısı; yalnız okur (kanala yazmaz), deftere sayı yazar.
  "/api/cron/buybox-olcum",
  // K366 adım 3 (27.10.2026) — Buybox otomatik fiyat ucu (15 dk): aynı sınıf,
  // aynı CRON_SECRET kapısı. ⚠ Bu uç kanala FİYAT YAZAR — yalnız modu
  // OTOMATİK seçilmiş ürünlere, kural kapısından geçen fiyatı.
  "/api/cron/buybox-otomatik",
  // A3/K50-a — canlı ölçüm ucu: yerel makineden canlı DB'ye TCP seviyesinde
  // erişilemediği için Vercel'in kendi havuzundan koşuyor; aynı sınıf, aynı
  // sır kapısı. ⛔ BU SATIR DA EKSİKTİ (10.09.2026'da HB ile birlikte
  // ölçüldü) — dış çağrı yapan biri aynı sessiz 401'e çarpardı.
  "/api/olcum",
  // K385 (28.11.2026) — PAKET KAMERASI. Paketleme bilgisayarındaki kayıt
  // programı oturumsuz çağırır; kapısı kendi sırrı (`PAKET_KAMERA_SIRRI`,
  // `lib/paket-kamera/sir.ts`), yanlış sır 404. `CRON_SECRET` DEĞİL: o sır
  // fiyat yazan uçları da açıyor ve paketleme bilgisayarına konmaz.
  "/api/paket-kamera",

  // ── PWA: TARAYICI BUNLARI ÇEREZSİZ İSTER ──────────────────────────────
  //
  // ⚠ BU SATIRLAR OLMADAN KURULUM SESSİZCE ÇALIŞMAZ. Tarayıcı manifest'i
  // ve simgeleri OTURUM ÇEREZİ GÖNDERMEDEN çeker (şartname böyle). Kapı
  // onları `/giris`e yönlendirir, tarayıcı JSON yerine HTML alır ve
  // "uygulamayı kur" teklifi HİÇ ÇIKMAZ. Ekranda hata da görünmez —
  // kullanıcı yalnız "olmuyor" der.
  //
  // İçerikleri hassas değil: uygulama adı, sloganı ve marka simgesi.
  // Zaten giriş ekranında da görünüyorlar.
  "/robots.txt",
  "/manifest.webmanifest",
  "/ikon",
  "/icon",
  "/apple-icon",
  // Servis çalışanı dosyası: kayıt sırasında çerezsiz istenebilir ve
  // JavaScript olarak sunulmak ZORUNDA (HTML dönerse kayıt reddedilir).
  "/sw.js",
  // Ağ yokken gösterilen sayfa. Servis çalışanı bunu ÇEREZSİZ önbelleğe
  // alıyor (bkz. public/sw.js) — kapalı olsaydı yedek hiç oluşmazdı.
  "/cevrimdisi",
  // K374 (08.11.2026) — TANITIM VİTRİNİ. Dışarıya kendimizi anlatan sayfa;
  // herkese açık olması işin KENDİSİDİR, bir kaçak değil. Kullanıcı kararı:
  // ayrı alan adı yerine uygulamanın içinde bir yol («www.bezirga/info»).
  // ⛔ HİÇBİR VERİ OKUMAZ: sayfa statik metin + sözlük; veritabanına
  // gitmez, oturum bilgisi göstermez, form taşımaz.
  "/info",
  // K374 — vitrinin ekran görüntüleri. İçerikleri ÖRNEK VERİDİR: klasörü
  // dolduran tek şey `npm run ekran:cek` ve o betik örnek veritabanına
  // bağlı değilse çekim yapmayı REDDEDER. Gerçek defterin fotoğrafı buraya
  // konmaz. Kapalı olsaydı vitrin görselleri giriş ekranına yönlenirdi.
  "/kitap-ekran",
];

function acikMi(yol: string): boolean {
  return ACIK_YOLLAR.some((a) => yol === a || yol.startsWith(`${a}/`));
}

export async function proxy(istek: NextRequest) {
  const yol = istek.nextUrl.pathname;
  /**
   * K388 — vitrin işareti. Dışarıdan gelen aynı adlı başlık burada SİLİNİR ve
   * yalnız `/info`da yeniden konur; kök yerleşim bu işaretle menüyü çizmez.
   * Aşağıdaki iki `next` çağrısı da bu temizlenmiş başlıklarla geçer.
   */
  const istekBasliklari = vitrinIsaretiKoy(yol, istek.headers);

  if (acikMi(yol)) return NextResponse.next({ request: { headers: istekBasliklari } });

  const sir = process.env.OTURUM_SIRRI;
  if (!sir) {
    // Sır tanımlı değilse KAPALI kal. Açık bırakmak, kurulum eksikken
    // sistemi herkese açmak olurdu.
    return kapiyiKapat(istek, "kurulum");
  }

  const jeton = istek.cookies.get(OTURUM_CEREZI)?.value;
  if (!jeton) return kapiyiKapat(istek, "giris");

  const an = Date.now();
  const govde = await jetonuCoz(jeton, sir, an);
  if (!govde) return kapiyiKapat(istek, "giris");

  /*
   * KAYAN OTURUM — yalnız SAYFA AÇILIŞINDA (`sec-fetch-dest: document`).
   * Arka plan istekleri (önceden yükleme · sunucu eylemi · sayfa içi gezinme)
   * yenilemez: çıkış anında yolda olan böyle bir istek, eski çerezle gelip
   * silinen oturumu geri YAZABİLİRDİ. Programı açmak ya da sayfayı yenilemek
   * belge isteğidir; günlük kullanım süreyi uzatmaya yeter.
   */
  const cevap = NextResponse.next({ request: { headers: istekBasliklari } });
  const yeni = istek.headers.get("sec-fetch-dest") === "document" ? yenilenecekGovde(govde, an) : null;
  if (yeni) {
    cevap.cookies.set(OTURUM_CEREZI, await jetonUret(yeni, sir), oturumCereziAyarlari(yeni.sonGecerlilik));
  }
  return cevap;
}

function kapiyiKapat(istek: NextRequest, sebep: "giris" | "kurulum") {
  const yol = istek.nextUrl.pathname;

  // API uçları yönlendirilmez; makine okunur cevap döner.
  if (yol.startsWith("/api/")) {
    return NextResponse.json(
      { durum: sebep === "kurulum" ? "KURULUM_EKSIK" : "YETKISIZ" },
      { status: 401 },
    );
  }

  const adres = new URL("/giris", istek.url);
  // Girişten sonra kullanıcı gitmek istediği yere dönsün.
  if (yol !== "/") adres.searchParams.set("devam", yol + istek.nextUrl.search);
  if (sebep === "kurulum") adres.searchParams.set("kurulum", "1");
  return NextResponse.redirect(adres);
}

export const config = {
  /**
   * Statik dosyalar ve görsel eniyileme dışarıda: aksi hâlde giriş
   * ekranının kendi CSS'i de engellenir ve sayfa çıplak görünür.
   */
  matcher: ["/((?!_next/static|_next/image|favicon.ico|.*\\.wasm$).*)"],
};
