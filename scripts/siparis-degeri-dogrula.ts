import { existsSync } from "node:fs";

import { kaynakOku } from "./kaynak-oku";
import { MENU_ADRESLERI } from "../src/lib/menu/katalog";
import {
  kirilimCoz,
  kovaAnahtari,
  kovaBaslari,
  kovaBasi,
  kovaSonGunu,
  KOVA_SAYISI,
  seriToplami,
  SIPARIS_DEGERI_YOLU,
  siparisDegeriSerisi,
  type SiparisGirdisi,
} from "../src/lib/siparis-degeri";

/**
 * ============================================================================
 *  SİPARİŞ DEĞERİ BEKÇİSİ (K387) — `npm run siparis-degeri:dogrula`
 * ----------------------------------------------------------------------------
 *  ① KOVA — gün/hafta/ay kovaları: hafta PAZARTESİ başlar, ay yıl sınırını
 *     geçer, kova sayısı sabit, bugünü içeren kova son sırada, kovanın son
 *     günü (liste bağlantısının bitişi) doğru.
 *  ② HESAP — değerle: ortalama = ciro ÷ sipariş, sepet = adet ÷ sipariş;
 *     boş kova `null` (sıfır DEĞİL); para biriminde kalemi olmayan sipariş
 *     paydaya girmez; toplam pay/payda toplar (ortalamaların ortalaması değil);
 *     pencere dışındaki satış kovaya itilmez.
 *  ③ KÜME — sayfa panelle aynı kümeyi okur (iptal süzgeci, geçerli kalem,
 *     para birimi, kanal).
 *  ④ BAĞ — panel rakamı sayfaya götürür, menüde kayıtlı, sayfa iki grafiği
 *     ve toplam satırını çizer, sipariş sayısı Satışlar listesini açar.
 *
 *  BETIK SINIFI: SUREKLI — BEKCI. Hiçbir şey yazmaz, veritabanına gitmez.
 * ============================================================================
 */

let gecen = 0;
let kalan = 0;
const kosanBolumler: string[] = [];
const BOLUM_SAYISI = 4;
function kontrol(ad: string, sonuc: boolean, gorulen?: unknown) {
  if (sonuc) {
    gecen++;
    console.log(`  OK    ${ad}`);
  } else {
    kalan++;
    console.log(`  HATA  ${ad}`);
    if (gorulen !== undefined) console.log("        ", JSON.stringify(gorulen));
  }
}
const yorumsuz = (m: string) => m.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
const esit = (a: unknown, b: unknown) => JSON.stringify(a) === JSON.stringify(b);
const yakin = (a: number | null, b: number) => a !== null && Math.abs(a - b) < 1e-9;

console.log("=".repeat(70));
console.log("SİPARİŞ DEĞERİ (K387)");
console.log("=".repeat(70));

/** 03.12.2026 bir PERŞEMBE. */
const BUGUN = { yil: 2026, ay: 12, gun: 3 };

// ── 1) KOVA ──────────────────────────────────────────────────────────────
console.log("\n1) kova");
{
  kontrol("hafta pazartesi başlar (Per 03.12 → Pzt 30.11)", esit(kovaBasi("HAFTA", BUGUN), { yil: 2026, ay: 11, gun: 30 }), kovaBasi("HAFTA", BUGUN));
  kontrol("pazartesi kendi haftasının başı", esit(kovaBasi("HAFTA", { yil: 2026, ay: 11, gun: 30 }), { yil: 2026, ay: 11, gun: 30 }));
  kontrol("pazar önceki pazartesiye bağlanır (Paz 06.12 → 30.11)", esit(kovaBasi("HAFTA", { yil: 2026, ay: 12, gun: 6 }), { yil: 2026, ay: 11, gun: 30 }));
  kontrol("ay kovası ayın 1'i", esit(kovaBasi("AY", BUGUN), { yil: 2026, ay: 12, gun: 1 }));
  kontrol("gün kovası günün kendisi", esit(kovaBasi("GUN", BUGUN), BUGUN));

  for (const k of ["GUN", "HAFTA", "AY"] as const) {
    const b = kovaBaslari(k, BUGUN);
    kontrol(`${k}: kova sayısı ${KOVA_SAYISI[k]}`, b.length === KOVA_SAYISI[k], b.length);
    kontrol(`${k}: son kova bugünü içerir`, esit(b[b.length - 1], kovaBasi(k, BUGUN)));
    const anahtarlar = b.map((g) => kovaAnahtari(k, g));
    kontrol(`${k}: kovalar eskiden yeniye ve tekil`, new Set(anahtarlar).size === anahtarlar.length && anahtarlar.every((a, i) => i === 0 || a > anahtarlar[i - 1]!));
  }
  const aylar = kovaBaslari("AY", BUGUN);
  kontrol("ay kovaları yıl sınırını geçer (ilk Ocak 2026)", esit(aylar[0], { yil: 2026, ay: 1, gun: 1 }), aylar[0]);
  const ocakAylari = kovaBaslari("AY", { yil: 2027, ay: 1, gun: 15 });
  kontrol("Ocak 2027'den 12 ay geri → Şubat 2026", esit(ocakAylari[0], { yil: 2026, ay: 2, gun: 1 }) && esit(ocakAylari[11], { yil: 2027, ay: 1, gun: 1 }), ocakAylari[0]);
  const gunler = kovaBaslari("GUN", BUGUN);
  kontrol("30 gün kovası ay sınırını geçer (ilk 04.11)", esit(gunler[0], { yil: 2026, ay: 11, gun: 4 }), gunler[0]);

  kontrol("kova sonu — gün: kendisi", esit(kovaSonGunu("GUN", BUGUN), BUGUN));
  kontrol("kova sonu — hafta: pazar (30.11 → 06.12)", esit(kovaSonGunu("HAFTA", { yil: 2026, ay: 11, gun: 30 }), { yil: 2026, ay: 12, gun: 6 }));
  kontrol("kova sonu — şubat 2028 artık yıl: 29", esit(kovaSonGunu("AY", { yil: 2028, ay: 2, gun: 1 }), { yil: 2028, ay: 2, gun: 29 }));
  kontrol("kova sonu — aralık: 31 (yıl geçişi)", esit(kovaSonGunu("AY", { yil: 2026, ay: 12, gun: 1 }), { yil: 2026, ay: 12, gun: 31 }));

  kontrol("bilinmeyen kırılım → GUN", kirilimCoz("YIL") === "GUN" && kirilimCoz(undefined) === "GUN" && kirilimCoz("HAFTA") === "HAFTA");
}
kosanBolumler.push("kova");

// ── 2) HESAP ─────────────────────────────────────────────────────────────
console.log("\n2) hesap — değerle");
{
  const g = (gun: number, ay = 12) => ({ yil: 2026, ay, gun });
  const girdi: SiparisGirdisi[] = [
    /* 03.12: iki sipariş — biri 2 kalemli (3 adet) */
    { gun: g(3), kalemler: [{ adet: 1, tutar: 100 }, { adet: 2, tutar: 300 }] },
    { gun: g(3), kalemler: [{ adet: 1, tutar: 200 }] },
    /* 02.12: tek sipariş */
    { gun: g(2), kalemler: [{ adet: 4, tutar: 1000 }] },
    /* 02.12: para biriminde kalemi YOK — paydaya girmemeli */
    { gun: g(2), kalemler: [] },
    /* pencere dışı (60 gün önce) — hiçbir kovaya itilmemeli */
    { gun: { yil: 2026, ay: 10, gun: 1 }, kalemler: [{ adet: 9, tutar: 9999 }] },
  ];
  const seri = siparisDegeriSerisi("GUN", BUGUN, girdi);
  const bugunKova = seri[seri.length - 1]!;
  const dunKova = seri[seri.length - 2]!;
  kontrol("bugün: 2 sipariş · ciro 600 · adet 4", bugunKova.siparis === 2 && bugunKova.ciro === 600 && bugunKova.adet === 4, bugunKova);
  kontrol("bugün: ortalama = ciro ÷ sipariş = 300", yakin(bugunKova.ortalamaTutar, 300), bugunKova.ortalamaTutar);
  kontrol("bugün: sepet = adet ÷ sipariş = 2", yakin(bugunKova.sepet, 2), bugunKova.sepet);
  kontrol("dün: kalemsiz sipariş paydaya girmez (1 sipariş, ortalama 1000)", dunKova.siparis === 1 && yakin(dunKova.ortalamaTutar, 1000) && yakin(dunKova.sepet, 4), dunKova);
  const bosKova = seri[0]!;
  kontrol("siparişsiz kova: ortalama ve sepet null (sıfır değil)", bosKova.siparis === 0 && bosKova.ortalamaTutar === null && bosKova.sepet === null, bosKova);
  const toplam = seriToplami(seri);
  kontrol("pencere dışı satış hiçbir kovaya itilmez (toplam ciro 1600)", toplam.ciro === 1600 && toplam.siparis === 3, toplam);
  /* ortalamaların ortalaması (300 + 1000)/2 = 650 olurdu; doğrusu 1600/3 */
  kontrol("toplam ortalama pay/payda toplar (1600 ÷ 3, 650 değil)", yakin(toplam.ortalamaTutar, 1600 / 3), toplam.ortalamaTutar);
  kontrol("toplam sepet 8 ÷ 3", yakin(toplam.sepet, 8 / 3), toplam.sepet);
  kontrol("boş seri toplamı null", seriToplami([]).ortalamaTutar === null && seriToplami([]).sepet === null);

  const hafta = siparisDegeriSerisi("HAFTA", BUGUN, girdi);
  const buHafta = hafta[hafta.length - 1]!;
  kontrol("hafta: 02.12 ve 03.12 aynı kovada (3 sipariş)", buHafta.siparis === 3 && buHafta.ciro === 1600, buHafta);
  const pazar = siparisDegeriSerisi("HAFTA", BUGUN, [{ gun: g(29, 11), kalemler: [{ adet: 1, tutar: 50 }] }]);
  kontrol("hafta: pazar 29.11 ÖNCEKİ haftaya düşer", pazar[pazar.length - 1]!.siparis === 0 && pazar[pazar.length - 2]!.siparis === 1);
}
kosanBolumler.push("hesap");

// ── 3) KÜME ──────────────────────────────────────────────────────────────
console.log("\n3) küme — panelle aynı");
const SAYFA = "src/app/rapor/siparis-degeri/page.tsx";
{
  const s = yorumsuz(kaynakOku(SAYFA));
  const sorgu = s.slice(s.indexOf("prisma.sale.findMany("), s.indexOf("prisma.sale.findMany(") + 700);
  kontrol("sorgu iptal edilmemiş satışı okur", sorgu.length > 0 && /where: \{ soldAt: \{ gte: okuma\.baslangic, lt: okuma\.bitisHaric \}, iptalTarihi: null \}/.test(sorgu), sorgu.slice(0, 120));
  kontrol("kalemler geçerli kalem süzgecinden", /items: \{\s*where: \{ \.\.\.KALEM_GECERLI \}/.test(sorgu));
  kontrol("okuma aralığı Satışlar listesinin özel penceresinden", /const okuma = pencereOlustur\("OZEL"/.test(s));
  kontrol("yalnız seçili para biriminin kalemleri", /\.filter\(\(k\) => k\.unitPriceCurrency === para\)/.test(s));
  kontrol("kanal süzgeci uygulanır", /\.filter\(\(s\) => kanal === null \|\| s\.channelAccount\.channel\.code === kanal\)/.test(s));
  kontrol("satış günü İstanbul gününden", /gun: isTakvimGunu\(s\.soldAt\)/.test(s));
  kontrol("tutar birim fiyat × adet", /tutar: Number\(k\.unitPriceAmount\) \* k\.quantity/.test(s));
}
kosanBolumler.push("küme");

// ── 4) BAĞ ───────────────────────────────────────────────────────────────
console.log("\n4) bağ — ekran kullanıcıya ulaşıyor");
{
  kontrol("sayfa dosyası var", existsSync(SAYFA));
  kontrol("menüde adres kayıtlı ve sabitle aynı", MENU_ADRESLERI.siparisDegeri === SIPARIS_DEGERI_YOLU);
  const s = yorumsuz(kaynakOku(SAYFA));
  kontrol("izin `rapor.gor`", /await sayfaIzni\("rapor\.gor"\);/.test(s));
  kontrol("tutar grafiği ortalamayı çizer", /deger: k\.ortalamaTutar \}/.test(s) && /noktalar=\{tutarNoktalari\}/.test(s));
  kontrol("sepet grafiği sepeti çizer", /deger: k\.sepet \}/.test(s) && /noktalar=\{sepetNoktalari\}/.test(s));
  kontrol("toplam satırı seri toplamından", /const toplam = seriToplami\(seri\);/.test(s) && /<TableCell>\{t\("toplam"\)\}<\/TableCell>/.test(s));
  kontrol("sipariş sayısı o kovanın Satışlar listesini açar", /<Baglanti href=\{satisListesi\(k\.bas\)\}>/.test(s) && /bitis: gunYazisi\(kovaSonGunu\(kirilim, bas\)\)/.test(s));
  const p = yorumsuz(kaynakOku("src/app/panel-bi.tsx"));
  kontrol("panel adresi sabitten kurulur", /suzgecAdresi\(SIPARIS_DEGERI_YOLU, \{\}, \{ kanal: kanal \?\? undefined/.test(p));
  const kutu = p.slice(p.indexOf('etiket={t("aov")}'), p.indexOf('etiket={t("aov")}') + 900);
  kontrol("panelde ortalama rakamı sayfaya bağlantı", kutu.length > 0 && /<Baglanti href=\{siparisDegeriAdresi\}>\{tl\(aov\)\}<\/Baglanti>/.test(kutu), kutu.slice(0, 200));
  kontrol(
    "panelde sepet satırı sepet varken çizilir (koşul + sonuç tek desende)",
    /\{sepet === null \? null : \(\s*<Link href=\{siparisDegeriAdresi\}[^>]*>\{t\("sepetNotu", \{ adet: bicim\.sayi\(sepet, 2\) \}\)\}<\/Link>/.test(kutu),
  );
  kontrol("panel sepeti bütün siparişlerin adedinden", /siparisAdedi \+= kalemler\.reduce\(\(a, k\) => a \+ k\.quantity, 0\);/.test(p) && /const sepet = oranVeyaBos\(siparisAdedi, siparis\);/.test(p));
}
kosanBolumler.push("bağ");

console.log("\n" + "=".repeat(70));
if (kosanBolumler.length !== BOLUM_SAYISI) {
  console.log(`KOŞUM YARIM KALDI (${kosanBolumler.length}/${BOLUM_SAYISI}) — sonuç GEÇERSİZ`);
  process.exit(1);
}
if (kalan === 0) console.log(`TÜM KONTROLLER GEÇTİ (${gecen})`);
else {
  console.log(`${kalan} KONTROL BAŞARISIZ (${gecen + kalan} kontrolden)`);
  process.exit(1);
}
