import { readdirSync, statSync } from "node:fs";
import { join } from "node:path";

import { kaynakOku } from "./kaynak-oku";
import { KAPANMA_SERISI, kopyaKapatilsinMi, seriGuncelle } from "../src/lib/havuz-onarimi";

/**
 * ============================================================================
 *  BAĞLANAMAYAN KOPYA KENDİNİ KAPATIR — BEKÇİ (K389, kullanıcı «B'yi yaz» 09.12.2026)
 * ----------------------------------------------------------------------------
 *      npm run kopya-yenileme:dogrula
 *
 *  Kural `src/lib/havuz-onarimi.ts` başlığında (vakalar 07.12 ve 08.12). Bekçi üç şeyi sınar:
 *    ① saf karar — hangi teşhis seriyi büyütür, hangisi sıfırlar, ne zaman kapanılır
 *    ② bağ — `prisma.ts` teşhisten sonra seriyi günceller, başarılı sorguda sıfırlar ve
 *       süreci YALNIZ karar kapısının içinde kapatır
 *    ③ desen yasağı — `src/` altında süreci kapatan başka satır YOK (yeni bir yol açılamaz)
 *
 *  ⚠ Saf gövde ÇAĞRILARAK sınanır; kaynak taraması yalnız bağ için ve yorumsuz kodda,
 *  kullanım bloğuna daraltılarak yapılır (anayasa: kaynak tarayan kontrol).
 * ============================================================================
 */

const PRISMA = "src/lib/prisma.ts";

const BOLUM_SAYISI = 3;
const kosanBolumler: string[] = [];

let basarisiz = 0;
let gecen = 0;
const kontrol = (ad: string, kosul: boolean, ek = "") => {
  if (kosul) {
    gecen++;
    console.log(`  OK  ${ad}`);
  } else {
    basarisiz++;
    console.log(`  ⛔  ${ad}${ek ? "\n        " + ek : ""}`);
  }
};

/** Yorumları siler — bir davranışı ANLATAN yorum, davranış silinse de deseni ayakta tutardı. */
function yorumsuz(metin: string): string {
  return metin.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
}

console.log("\nBAĞLANAMAYAN KOPYA BEKÇİSİ — K389\n");

/* ── ① SAF KARAR ───────────────────────────────────────────────────────── */
{
  const VERCEL = { VERCEL: "1" };
  kontrol("eşik 2–5 arasında (1 tek bir takılmada kapatır)", KAPANMA_SERISI >= 2 && KAPANMA_SERISI <= 5, String(KAPANMA_SERISI));
  kontrol("ZAMAN_ASIMI seriyi büyütür", seriGuncelle(1, "ZAMAN_ASIMI") === 2);
  for (const s of ["BAGLANDI", "KOTA_DOLU", "SUNUCU_DOLU", "RET", "ASILI", "DIGER", "ATLANDI"]) {
    kontrol(`${s} seriyi SIFIRLAR`, seriGuncelle(KAPANMA_SERISI - 1, s) === 0, String(seriGuncelle(KAPANMA_SERISI - 1, s)));
  }
  kontrol("eşikte Vercel'de kapanılır", kopyaKapatilsinMi(KAPANMA_SERISI, VERCEL) === true);
  kontrol("eşiğin altında kapanılmaz", kopyaKapatilsinMi(KAPANMA_SERISI - 1, VERCEL) === false);
  kontrol("Vercel DIŞINDA (bilgisayardaki betik) asla kapanılmaz", kopyaKapatilsinMi(99, {}) === false);
  kontrol("VERCEL=0 kapanmaz", kopyaKapatilsinMi(99, { VERCEL: "0" }) === false);

  /* Ölçülen vakanın şekli: 07.12 → 145 ardışık ZAMAN_ASIMI, tek adres. */
  let seri = 0;
  let kacinci = -1;
  for (let i = 1; i <= 145; i++) {
    seri = seriGuncelle(seri, "ZAMAN_ASIMI");
    if (kacinci < 0 && kopyaKapatilsinMi(seri, VERCEL)) kacinci = i;
  }
  kontrol("07.12 şekli: kopya eşikteki teşhiste kapanır", kacinci === KAPANMA_SERISI, String(kacinci));

  /* Araya giren tek başarı (teşhis bağlandı) seriyi keser — çalışan kopya kapanmaz. */
  let s2 = 0;
  let kapandi = false;
  for (const sinif of ["ZAMAN_ASIMI", "ZAMAN_ASIMI", "BAGLANDI", "ZAMAN_ASIMI", "ZAMAN_ASIMI"]) {
    s2 = seriGuncelle(s2, sinif);
    if (kopyaKapatilsinMi(s2, VERCEL)) kapandi = true;
  }
  kontrol("araya giren başarı seriyi keser", kapandi === false);
  kosanBolumler.push("saf karar");
}

/* ── ② BAĞ: prisma.ts ──────────────────────────────────────────────────── */
{
  const kod = yorumsuz(kaynakOku(PRISMA));
  const yenileBas = kod.indexOf("async function istemciyiYenile(");
  const yenileSon = kod.indexOf("function istemciyiAl(");
  kontrol("istemciyiYenile gövdesi bulundu", yenileBas >= 0 && yenileSon > yenileBas);
  const yenile = yenileBas >= 0 && yenileSon > yenileBas ? kod.slice(yenileBas, yenileSon) : "";

  const iTeshis = yenile.indexOf("await tekBaglantiTeshisi(");
  const iSeri = yenile.indexOf("teshisSerisi = seriGuncelle(teshisSerisi, teshis.sinif);");
  const iKapi = yenile.indexOf("if (kopyaKapatilsinMi(teshisSerisi, { VERCEL: process.env.VERCEL })) {");
  kontrol("teşhis çağrısı var", iTeshis >= 0);
  kontrol("seri teşhisin SONUCUYLA güncelleniyor", iSeri >= 0);
  kontrol("karar kapısı var", iKapi >= 0);
  kontrol("sıra: teşhis → seri → kapı", iTeshis >= 0 && iSeri > iTeshis && iKapi > iSeri);

  /* Kapının bloğu: ilk `}` kapanışına kadar. Süreç kapanması YALNIZ burada. */
  const kapiBlok = iKapi >= 0 ? yenile.slice(iKapi, yenile.indexOf("\n  }", iKapi) + 4) : "";
  kontrol("kapı bloğunda süreç kapanıyor", /setTimeout\(\(\) => process\.exit\(1\), KAPANMA_GECIKMESI_MS\);/.test(kapiBlok));
  kontrol("kapı bloğu kapanmayı günlüğe yazıyor", kapiBlok.includes('console.error("[prisma] kopya kendini kapatıyor:"'));
  const exitSayisi = (kod.match(/process\.exit\(/g) ?? []).length;
  kontrol("prisma.ts'te süreç kapanması TEK yerde", exitSayisi === 1, String(exitSayisi));

  /* Başarılı sorgu seriyi sıfırlar — hâlâ çalışan kopya kapanmasın. */
  kontrol(
    "başarılı sorgu seriyi sıfırlıyor",
    /const sonuc = await query\(args\);\s*teshisSerisi = 0;\s*return sonuc;/.test(kod),
  );
  const atamalar = (kod.match(/teshisSerisi\s*=[^=]/g) ?? []).length;
  kontrol("seriye yalnız üç yerde yazılıyor (tanım · sıfırlama · güncelleme)", atamalar === 3, String(atamalar));
  kosanBolumler.push("bağ");
}

/* ── ③ DESEN YASAĞI: src/ altında başka süreç kapanması yok ───────────── */
{
  const dosyalar: string[] = [];
  const gez = (k: string) => {
    for (const ad of readdirSync(k)) {
      const yol = join(k, ad);
      if (statSync(yol).isDirectory()) {
        if (ad !== "generated") gez(yol);
      } else if (/\.(ts|tsx)$/.test(ad)) dosyalar.push(yol);
    }
  };
  gez("src");
  kontrol("taranan kaynak dosyası >= 300", dosyalar.length >= 300, String(dosyalar.length));
  const ihlal = dosyalar.filter(
    (d) => d.replace(/\\/g, "/") !== PRISMA && /process\.exit\(/.test(yorumsuz(kaynakOku(d))),
  );
  kontrol("src/ altında süreci kapatan başka dosya YOK", ihlal.length === 0, ihlal.join(", "));
  kosanBolumler.push("desen yasağı");
}

/* ── ÖZET ───────────────────────────────────────────────────────────────── */
if (kosanBolumler.length !== BOLUM_SAYISI) {
  console.log(
    "\n⛔ KOŞUM YARIM KALDI — sonuç GEÇERSİZ. Koşan bölüm: " +
      kosanBolumler.length + "/" + BOLUM_SAYISI + " (" + kosanBolumler.join(" · ") + ")",
  );
  process.exit(1);
}

console.log("");
if (basarisiz === 0) {
  console.log(`TÜM KONTROLLER GEÇTİ (${gecen})`);
} else {
  console.log(`${basarisiz} KONTROL BAŞARISIZ (${gecen + basarisiz} kontrolden)`);
  process.exitCode = 1;
}
