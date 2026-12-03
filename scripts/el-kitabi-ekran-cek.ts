/**
 * ============================================================================
 *  EL KİTABI — EKRAN GÖRÜNTÜLERİNİ ÇEK (K350-③, 21.10.2026)
 *      EKRAN_PAROLA=… npm run ekran:cek          (sunucu: ÖRNEK veritabanıyla açık olmalı)
 * ----------------------------------------------------------------------------
 *  Kullanıcı kararı 21.10.2026: el kitabı ekran görüntüleriyle desteklensin —
 *  «örnek veri» + «otomatik betik» + «önce ana ekranlar».
 *  · Görüntüler `scripts/ekran-ornek-veri.ts`in kurduğu UYDURMA veriden çekilir;
 *    gerçek defter fotoğraflanmaz. Betik, panelde örnek firmanın adını görmeden
 *    ÇEKMEZ (yanlış veritabanına bağlı sunucu = gerçek veri sızıntısı).
 *  · Çıktı `public/kitap-ekran/<ad>.jpg`; liste `src/lib/el-kitabi/ekranlar.ts`.
 *    Liste TEK yerde durur: hem bu betik hem kitap aynı diziden okur.
 *  ⚠ Tarayıcı otomasyonu yalnız BU iş için açıldı (08.08 kararı «projede tarayıcı
 *  otomasyonu yok» — kullanıcı 21.10'da «otomatik betik» seçti). Mobil doğrulamanın
 *  yerine GEÇMEZ; o yine kullanıcıda.
 * ============================================================================
 */
import "dotenv/config";
import { mkdirSync, statSync } from "node:fs";
import { chromium } from "playwright";
import { EKRANLAR, VITRIN_EKRANLARI, type VitrinGoruntusu } from "../src/lib/el-kitabi/ekranlar";

const ADRES = process.env.EKRAN_ADRES ?? "http://localhost:3100";
const EPOSTA = process.env.EKRAN_EPOSTA ?? "ornek@ornek.local";
const PAROLA = process.env.EKRAN_PAROLA ?? "";
const CIKTI = "public/kitap-ekran";

/**
 * ⚠ TARAYICI KODU DÜZ METİN OLARAK GÖNDERİLİR: `tsx` (esbuild keepNames) iç
 * fonksiyonlara `__name(...)` sarmalı ekliyor ve tarayıcıda o ad YOK —
 * `page.evaluate(fonksiyon)` ilk denemede «__name is not defined» ile düştü.
 */
const KIRPIM_KODU = `(({ tur, basliklar }) => {
  const ana = document.querySelector("main") || document.body;
  const yaprak = (kok, metin) => Array.from(kok.querySelectorAll("*")).filter(
    (e) => (e.textContent || "").trim() === metin && !Array.from(e.children).some((c) => (c.textContent || "").trim() === metin));
  const kartMi = (e) => {
    const st = getComputedStyle(e);
    const zemin = st.backgroundColor !== "rgba(0, 0, 0, 0)" && st.backgroundColor !== "transparent";
    return parseFloat(st.borderTopLeftRadius) >= 8 && (zemin || parseFloat(st.borderTopWidth) > 0);
  };
  for (const bas of yaprak(ana, basliklar[0])) {
    for (let e = bas.parentElement; e && e !== ana; e = e.parentElement) {
      if (!kartMi(e)) continue;
      if (!basliklar.every((m) => yaprak(e, m).length > 0)) continue;
      let hedef = e;
      if (tur === "UST") {
        const genislik = ana.getBoundingClientRect().width;
        for (let u = e; u && u !== ana; u = u.parentElement) {
          if (u.getBoundingClientRect().width >= genislik * 0.9) { hedef = u; break; }
        }
      }
      document.querySelectorAll("[data-ekran-kirp]").forEach((x) => x.removeAttribute("data-ekran-kirp"));
      hedef.setAttribute("data-ekran-kirp", "1");
      const r = hedef.getBoundingClientRect();
      return { alt: Math.ceil(r.bottom + scrollY), genislik: Math.round(r.width), yukseklik: Math.round(r.height) };
    }
  }
  return null;
})`;

/**
 * K388 — KIRPMA. Ekranın kendi başlıklarından (VERİ) kartı bulur ve işaretler.
 * KART: başlıkların hepsini içeren EN KÜÇÜK kart. UST: o kartın satırının alt
 * kenarı. Bulunamazsa `null` döner ve çekim DURUR (yanlış kırpım yayımlanmaz).
 */
async function kirpimBul(sayfa: import("playwright").Page, kirp: VitrinGoruntusu["kirp"]) {
  const arg = JSON.stringify({ tur: kirp.tur, basliklar: [...kirp.basliklar] });
  return (await sayfa.evaluate(`${KIRPIM_KODU}(${arg})`)) as { alt: number; genislik: number; yukseklik: number } | null;
}

const VITRIN_BOYUTU = { width: 1440, height: 900 };
/**
 * KART görselleri aynı genişlikte ama 2× çözünürlükte: vitrinde küçültülünce
 * yazı keskin kalır. ⚠ DAR PENCERE DENENDİ VE BIRAKILDI (04.12): 1100'de
 * programın dar düzeni devreye giriyor — rehber tablosunda düğmeler kesik,
 * buybox kutusunda «Kaybe…» kısaltması. Vitrine kırpılmış arayüz konmaz.
 */
const VITRIN_KART_BOYUTU = VITRIN_BOYUTU;

const BOYUT = {
  MASAUSTU: { width: 1366, height: 820, deviceScaleFactor: 1, isMobile: false },
  TELEFON: { width: 390, height: 844, deviceScaleFactor: 2, isMobile: true },
} as const;

/**
 * K388 — paket kamerası görseli videolu bir örnek satışın detayından çekilir.
 * Satış kimliği veritabanından OKUNUR (yazılmaz); adres yerel `axcali_ekran`
 * değilse hiç bağlanılmaz — örnek veri betiğiyle aynı kapı.
 */
let VIDEOLU_SATIS: string | null = null;
async function videoluSatis(): Promise<string | null> {
  const adres = process.env.DATABASE_URL ?? "";
  if (!/@(localhost|127\.0\.0\.1)[:/]/.test(adres) || !/\/axcali_ekran(\?|$)/.test(adres)) return null;
  const { prisma } = await import("../src/lib/prisma");
  const { DURUM_EYLEMI } = await import("../src/lib/paket-kamera/kayit-durumu");
  try {
    const iz = await prisma.auditLog.findFirst({ where: { action: DURUM_EYLEMI, detail: { contains: "KAYDEDILDI" } }, orderBy: { createdAt: "desc" }, select: { targetId: true } });
    return iz?.targetId ?? null;
  } finally {
    await prisma.$disconnect();
  }
}

async function main() {
  VIDEOLU_SATIS = await videoluSatis();
  if (!PAROLA) {
    console.error("⛔ EKRAN_PAROLA verilmedi.");
    process.exitCode = 1;
    return;
  }
  mkdirSync(CIKTI, { recursive: true });
  const tarayici = await chromium.launch();
  let hata = 0;
  try {
    for (const tur of ["MASAUSTU", "TELEFON"] as const) {
      const liste = EKRANLAR.filter((e) => e.boyut === tur);
      if (!liste.length) continue;
      const b = BOYUT[tur];
      const baglam = await tarayici.newContext({
        viewport: { width: b.width, height: b.height },
        deviceScaleFactor: b.deviceScaleFactor,
        isMobile: b.isMobile,
        hasTouch: b.isMobile,
        locale: "tr-TR",
        timezoneId: "Europe/Istanbul",
        colorScheme: "light",
      });
      const sayfa = await baglam.newPage();
      await sayfa.goto(`${ADRES}/giris`, { waitUntil: "networkidle", timeout: 180_000 });
      await sayfa.fill('input[name="email"]', EPOSTA);
      await sayfa.fill('input[name="password"]', PAROLA);
      await Promise.all([sayfa.waitForURL((u) => !u.pathname.startsWith("/giris"), { timeout: 180_000 }), sayfa.press('input[name="password"]', "Enter")]);

      /* ⛔ SIZINTI KAPISI: örnek veritabanı değilse hiçbir görüntü çekilmez. */
      await sayfa.goto(`${ADRES}/urunler`, { waitUntil: "networkidle", timeout: 180_000 });
      const govde = await sayfa.textContent("body");
      if (!govde?.includes("ORN-001") && !govde?.includes("Çelik Tencere Seti")) {
        throw new Error("örnek veri görünmüyor — sunucu ÖRNEK veritabanına bağlı değil, çekim DURDU");
      }

      for (const e of liste) {
        try {
          await sayfa.goto(`${ADRES}${e.yol}`, { waitUntil: "networkidle", timeout: 180_000 });
          await sayfa.addStyleTag({ content: "nextjs-portal,[data-nextjs-toast]{display:none!important} *{caret-color:transparent!important}" });
          /* Geliştirme sunucusunda istemci bileşenleri ağ sustuktan SONRA canlanır (süzgeç kutuları boş görünüyordu). */
          await sayfa.waitForLoadState("load");
          await sayfa.waitForTimeout(3000);
          const dosya = `${CIKTI}/${e.ad}.jpg`;
          await sayfa.screenshot({ path: dosya, type: "jpeg", quality: 72, fullPage: false });
          console.log(`  ✓ ${e.ad.padEnd(22)} ${e.yol.padEnd(18)} ${Math.round(statSync(dosya).size / 1024)} KB`);
        } catch (h) {
          hata++;
          console.log(`  ⛔ ${e.ad} ${e.yol} — ${String(h).replace(/\s+/g, " ")}`);
        }
      }
      /* ── K388 — tanıtım sayfasının kırpılmış görselleri (yalnız masaüstü) ── */
      if (tur === "MASAUSTU") {
        /**
         * Tanıtım görselleri 1440 genişlikte: 1366'da büyük para rakamları kutuya
         * sığmıyor (NET-2 kesik, hakediş «₺15.136, / 75» iki satır — programın
         * kendi kusuru, ayrı kalemde). El kitabı görüntüleri 1366'da kalır.
         */
        const kartBaglami = await tarayici.newContext({
          viewport: VITRIN_KART_BOYUTU,
          deviceScaleFactor: 2,
          locale: "tr-TR",
          timezoneId: "Europe/Istanbul",
          colorScheme: "light",
          storageState: await baglam.storageState(),
        });
        const kartSayfasi = await kartBaglami.newPage();
        await sayfa.setViewportSize(VITRIN_BOYUTU);
        const genisSayfa = sayfa;
        for (const v of VITRIN_EKRANLARI) {
          /* Blok içi ad: aşağıdaki gövde hangi pencereyle çekileceğini bilmez. */
          const sayfa = v.kirp.tur === "KART" ? kartSayfasi : genisSayfa;
          try {
            const yol = v.yol.replace("{VIDEOLU_SATIS}", VIDEOLU_SATIS ?? "YOK");
            if (yol.includes("/YOK")) throw new Error("paket videolu örnek satış bulunamadı (npm run ekran:veri)");
            await sayfa.goto(`${ADRES}${yol}`, { waitUntil: "networkidle", timeout: 180_000 });
            /* Yapışkan üst çubuk sabitlenir: kart tek başına çekilirken üstüne binmesin. */
            await sayfa.addStyleTag({ content: "nextjs-portal,[data-nextjs-toast]{display:none!important} *{caret-color:transparent!important} header{position:static!important}" });
            await sayfa.waitForLoadState("load");
            await sayfa.waitForTimeout(3000);
            const k = await kirpimBul(sayfa, v.kirp);
            if (!k) throw new Error(`kırpım bulunamadı — başlık(lar) ekranda yok: ${v.kirp.basliklar.join(" + ")}`);
            const dosya = `${CIKTI}/${v.ad}.jpg`;
            if (v.kirp.tur === "KART") {
              await sayfa.locator("[data-ekran-kirp]").screenshot({ path: dosya, type: "jpeg", quality: 80 });
            } else {
              await sayfa.screenshot({ path: dosya, type: "jpeg", quality: 80, fullPage: true, clip: { x: 0, y: 0, width: VITRIN_BOYUTU.width, height: k.alt + 16 } });
            }
            console.log(`  ✓ ${v.ad.padEnd(22)} ${v.kirp.tur.padEnd(4)} ${k.genislik}×${k.yukseklik}  ${Math.round(statSync(dosya).size / 1024)} KB`);
          } catch (h) {
            hata++;
            console.log(`  ⛔ ${v.ad} — ${String(h).replace(/\s+/g, " ")}`);
          }
        }
        await kartBaglami.close();
      }
      await baglam.close();
    }
  } finally {
    await tarayici.close();
  }
  if (hata) {
    console.error(`⛔ ${hata} görüntü çekilemedi`);
    process.exitCode = 1;
  }
}

main().catch((e) => {
  console.error("⛔", e);
  process.exitCode = 1;
});
