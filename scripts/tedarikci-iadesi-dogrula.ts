import { existsSync } from "node:fs";

import { kaynakOku } from "./kaynak-oku";
import { pencereOlustur } from "../src/lib/donem";
import { ekstreSatirAdresi } from "../src/lib/kart-borcu";
import { alimIadeleriniBorcaCevir, type KartIadesi } from "../src/lib/kart-iadesi";
import { MENU_ADRESLERI } from "../src/lib/menu/katalog";
import { raporHesapla, type RaporTazminat } from "../src/lib/rapor";
import {
  donenTutar,
  iadeAcilisiniDogrula,
  iadeFarki,
  kapanabilirMi,
  partiKapisi,
  partininAlimKalemi,
  TAZMINAT_KOSULU,
  TEDARIKCI_IADESI_KOSULU,
} from "../src/lib/tedarikci-iadesi";

/**
 * ============================================================================
 *  TEDARİKÇİYE İADE BEKÇİSİ (K386) — `npm run tedarikci-iadesi:dogrula`
 * ----------------------------------------------------------------------------
 *  ① KURAL — saf gövdeler DEĞERLE: parti kapısı (taşma yok), alım kalemi
 *     çözümü, dönen tutar, iade farkı, rapor (fark GERÇEK NET'e; gelir/alım
 *     iadesi DEĞİL), kart borcu (dönen tutar, kendi ekranına bağlantı).
 *  ② YAZIM — eylem YALNIZ seçilen partiden düşer, kilitli okur, kapanış
 *     koşullu (çift tıklama iki kez stoğa sokamaz).
 *  ③ AYRIM — tazminat ekranı/özeti tedarikçi iadelerini göstermez ve
 *     yönetemez; ölçüt tek yerden (bağlı stok hareketi).
 *  ④ BAĞ — ekran gerçekten çiziliyor: stok sayfası formu, menü, liste.
 *
 *  BETIK SINIFI: SUREKLI — BEKCI. Hiçbir şey yazmaz, veritabanına gitmez.
 *  SAYIM KORUMASI YOK: stok yazmaz; geçen `stockMovement.create` yalnız
 *  eylem kaynağında ARANAN desendir.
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
/** Fonksiyon gövdesini kes: `export async function ad(` → bir sonraki `export ` ya da dosya sonu. */
function govde(metin: string, ad: string): string {
  const bas = metin.indexOf(`export async function ${ad}(`);
  if (bas < 0) return "";
  const son = metin.indexOf("\nexport ", bas + 10);
  return metin.slice(bas, son < 0 ? undefined : son);
}

console.log("=".repeat(70));
console.log("TEDARİKÇİYE İADE (K386)");
console.log("=".repeat(70));

// ── 1) KURAL ─────────────────────────────────────────────────────────────
console.log("\n1) kural — değerle");
{
  kontrol("geçerli açılış hatasız", iadeAcilisiniDogrula({ adet: 2, sebep: "ARIZA", aciklama: "", tutar: 100 }).length === 0);
  kontrol("adet 0 / kesirli reddedilir", iadeAcilisiniDogrula({ adet: 0, sebep: "ARIZA", aciklama: "", tutar: 1 }).includes("ADET_GECERSIZ") && iadeAcilisiniDogrula({ adet: 1.5, sebep: "ARIZA", aciklama: "", tutar: 1 }).includes("ADET_GECERSIZ"));
  kontrol("bilinmeyen sebep reddedilir", iadeAcilisiniDogrula({ adet: 1, sebep: "SATIS_IADESI", aciklama: "", tutar: 1 }).includes("SEBEP_GECERSIZ"));
  kontrol("«Diğer» açıklamasız reddedilir", iadeAcilisiniDogrula({ adet: 1, sebep: "DIGER", aciklama: "  ", tutar: 1 }).includes("ACIKLAMA_ZORUNLU"));
  kontrol("«Diğer» açıklamalı geçer", iadeAcilisiniDogrula({ adet: 1, sebep: "DIGER", aciklama: "kutu ezik", tutar: 1 }).length === 0);
  kontrol("eksi / sayı olmayan tutar reddedilir", iadeAcilisiniDogrula({ adet: 1, sebep: "ARIZA", aciklama: "", tutar: -1 }).includes("TUTAR_GECERSIZ") && iadeAcilisiniDogrula({ adet: 1, sebep: "ARIZA", aciklama: "", tutar: Number.NaN }).includes("TUTAR_GECERSIZ"));

  /* ⑤ parti kapısı — taşma yok, kalan söylenir */
  kontrol("partide yeter → UYGUN", partiKapisi(5, 5).sonuc === "UYGUN");
  const yetmez = partiKapisi(2, 3);
  kontrol("partide yetmez → YETMIYOR ve kalanı söyler (başka partiye taşmaz)", yetmez.sonuc === "YETMIYOR" && yetmez.kalan === 2, yetmez);
  kontrol("parti bulunamadı / tükendi → PARTI_YOK", partiKapisi(null, 1).sonuc === "PARTI_YOK" && partiKapisi(0, 1).sonuc === "PARTI_YOK");

  /* alım kalemi çözümü — yalnız alıma bağlı partiler iade edilebilir */
  const h = (type: string, quantityDelta: number, purchaseItemId: string | null, iadeninAlimKalemi: string | null = null) =>
    partininAlimKalemi({ type, quantityDelta, purchaseItemId, iadeninAlimKalemi });
  kontrol("alımdan giriş partisi kendi kalemini verir", h("PURCHASE_IN", 3, "PI1") === "PI1");
  kontrol("tedarikçiden geri gelen parti iade kaydının kalemini verir", h("SUPPLIER_RETURN", 2, null, "PI1") === "PI1");
  kontrol("eksi hareket parti değildir", h("SUPPLIER_RETURN", -2, null, "PI1") === null && h("PURCHASE_IN", -1, "PI1") === null);
  kontrol("açılış / sayım / müşteri iadesi partisi iade EDİLEMEZ", ["INITIAL", "ADJUSTMENT", "COUNT_CORRECTION", "RETURN_IN", "SALE_CANCEL_IN"].every((tip) => h(tip, 1, "PI1", "PI1") === null));

  kontrol("dönen tutar boşsa talep kadar (eski kayıtlar)", donenTutar({ amount: 500, settledAmount: null }) === 500);
  kontrol("dönen tutar yazılıysa o (eksik ödeme)", donenTutar({ amount: 500, settledAmount: 420 }) === 420);
  kontrol("dönen tutar 0 ise 0 (garantiden ürün geldi)", donenTutar({ amount: 500, settledAmount: 0 }) === 0);

  kontrol("tam dönüş → fark 0", iadeFarki(1000, [{ miktar: -2, birimMaliyet: 500 }]) === 0);
  kontrol("eksik dönüş → fark EKSİ (zarar)", iadeFarki(900, [{ miktar: -2, birimMaliyet: 500 }]) === -100);
  kontrol("geri gelen mal maliyetten düşer (mal döndüyse kayıp yok)", iadeFarki(0, [{ miktar: -2, birimMaliyet: 500 }, { miktar: 2, birimMaliyet: 500 }]) === 0);
  kontrol("maliyeti bilinmeyen hareket → fark hesaplanmaz (sıfır varsayılmaz)", iadeFarki(900, [{ miktar: -1, birimMaliyet: null }]) === null);
  kontrol("açık durumlar kapanabilir; kapanmış kapanamaz", ["OPEN", "CLAIMED", "ACCEPTED"].every(kapanabilirMi) && !kapanabilirMi("SETTLED") && !kapanabilirMi("REJECTED"));

  /* RAPOR — fark GERÇEK NET'e; gelir ve alım iadesi DEĞİL; tazminat kutusuna girmez */
  const pencere = pencereOlustur("BU_AY", new Date("2026-12-15T09:00:00Z"));
  const tz = (o: Partial<RaporTazminat>): RaporTazminat => ({ id: "x", tarih: new Date("2026-12-10T00:00:00Z"), tutar: 900, paraBirimi: "TRY", karsiTaraf: "T", urunAdi: "U", alimIadesi: true, ...o });
  const r = raporHesapla(pencere, { satislar: [], iadeler: [], giderler: [], tazminatlar: [tz({ id: "ti1", tedarikciIadesi: { fark: -100 } }), tz({ id: "ti2", tedarikciIadesi: { fark: null } })] }).paraBirimleri[0];
  kontrol("tedarikçi iadesi: GERÇEK NET'e yalnız FARK girer (−100)", r?.gercekNet === -100, r?.gercekNet);
  kontrol("tedarikçi iadesi gelir sayılmaz", r?.tazminatGeliri === 0 && r?.tazminatAdedi === 0, r);
  kontrol("tedarikçi iadesi alım iadesi sayılmaz", r?.alimIadesiAdedi === 0 && r?.alimIadesiTutari === 0);
  kontrol("iade adedi, dönen para ve fark ayrı sayılır", r?.tedarikciIadesiAdedi === 2 && r?.tedarikciIadesiTutari === 1800 && r?.tedarikciIadeFarki === -100);
  kontrol("maliyeti bilinmeyen iade ayrı sayılır", r?.tedarikciIadeFarkiBilinmeyen === 1);
  kontrol("tazminat kutusunun listesine girmez (o kutu /tazminat'a götürür)", r?.tazminatKalemleri.length === 0, r?.tazminatKalemleri);
  const klasik = raporHesapla(pencere, { satislar: [], iadeler: [], giderler: [], tazminatlar: [tz({ id: "a1" })] }).paraBirimleri[0];
  kontrol("klasik alım iadesi davranışı DEĞİŞMEDİ (K305)", klasik?.alimIadesiAdedi === 1 && klasik?.gercekNet === 0 && klasik?.tedarikciIadesiAdedi === 0);

  /* KART BORCU — dönen tutar düşer, satır kendi ekranına gider */
  const iade = (o: Partial<KartIadesi>): KartIadesi => ({ id: "c1", kartId: "K1", alimKodu: "ALM-9", tutar: 420, paraBirimi: "TRY", tarih: new Date("2026-12-10T00:00:00Z"), taksitSayisi: 1, ...o });
  const borc = alimIadeleriniBorcaCevir([iade({ tedarikciIadesi: true }), iade({ id: "c2" })], "K1", "TRY");
  kontrol("tedarikçi iadesi ekstrede `tiade-` önekiyle", borc.some((b) => b.id === "tiade-c1" && b.tutar === -420), borc);
  kontrol("klasik iade önek DEĞİŞMEDİ", borc.some((b) => b.id === "iade-c2"));
  kontrol("`tiade-` satırı Tedarikçiye iadeler ekranına gider", ekstreSatirAdresi("tiade-c1") === "/tedarikci-iadeleri");
  kontrol("`iade-` satırı hâlâ Tazminat'a gider", ekstreSatirAdresi("iade-c2") === "/tazminat");
  kontrol("ayrım ölçütü: bağlı stok hareketi (iki koşul tersi)", JSON.stringify(TEDARIKCI_IADESI_KOSULU) === '{"stokHareketleri":{"some":{}}}' && JSON.stringify(TAZMINAT_KOSULU) === '{"stokHareketleri":{"none":{}}}');
}
kosanBolumler.push("kural");

// ── 2) YAZIM ─────────────────────────────────────────────────────────────
console.log("\n2) yazım — yalnız seçilen parti, kilitli okuma, koşullu kapanış");
{
  const a = yorumsuz(kaynakOku("src/app/tedarikci-iadeleri/actions.ts"));
  const ac = govde(a, "tedarikciIadesiAc");
  const kapat = govde(a, "tedarikciIadesiKapat");
  kontrol("iki eylem de bulundu", ac.length > 0 && kapat.length > 0);
  kontrol("açılış izin ister", /^[\s\S]{0,400}await yetkiIste\("tazminat\.yaz"\);/.test(ac) && /^[\s\S]{0,400}await yetkiIste\("tazminat\.yaz"\);/.test(kapat));
  kontrol("partiler işlem içinde KİLİTLİ okunur", /await tuketilecekPartiler\(tx, variantId, gunSonu\(tarih\)\)/.test(ac));
  kontrol("YALNIZ seçilen parti bulunur", /const secilen = partiler\.find\(\(p\) => p\.hareketId === partiId\) \?\? null;/.test(ac));
  kontrol("kapı seçilen partinin kalanıyla kurulur", /partiKapisi\(secilen\?\.kalanAdet \?\? null, adet\)/.test(ac));
  kontrol("FIFO dağıtımı YOK (başka partiye taşma imkânsız)", !/fifoDagit|partileriOncele/.test(a));
  const hareket = ac.slice(ac.indexOf("tx.stockMovement.create("), ac.indexOf("tx.stockMovement.create(") + 700);
  kontrol("çıkış hareketi: SUPPLIER_RETURN, eksi adet, seçilen partiye ve iade kaydına bağlı",
    /type: "SUPPLIER_RETURN"/.test(hareket) && /quantityDelta: -adet,/.test(hareket) && /sourceMovementId: secilen\.hareketId,/.test(hareket) && /compensationId: iade\.id,/.test(hareket), hareket);
  kontrol("maliyet PARTİDEN yazılır", /unitCostAmount: secilen\.birimMaliyet,/.test(hareket));
  kontrol("sayım ve dönem kapıları açılışta koşar", /sayimKorumasi\(\{/.test(ac) && /await donemKapisi\(prisma, tarih,/.test(ac));
  kontrol("sayım kapısı yanarsa ısrarsız DURUR (sunucu ölçer)", /if \(kapi\.sonuc === "DURAKSA" && !israrGecerliMi\(israr\)\.gecerli\) return \{ hatalar:/.test(ac));
  kontrol("ısrarla geçilirse sayım geçersizleşir + iz", /if \(kapi\.sonuc === "DURAKSA"\) await sayimIstisnasiniYaz\(/.test(ac) && /if \(duraksayan\.length > 0\) await sayimIstisnasiniYaz\(/.test(kapat));
  kontrol("mal dönüşünde de kapı ısrarsız durur", /if \(duraksayan\.length > 0 && !israrGecerliMi\(israr\)\.gecerli\) return \{ hatalar:/.test(kapat));
  kontrol("alıma bağlı olmayan parti reddedilir", /if \(!giris \|\| giris\.variantId !== variantId \|\| !kalemId\) return \{ hatalar:/.test(ac));
  kontrol("tedarikçisiz alımda iade açılmaz", /if \(!kalem\.purchase\.supplierId\) return \{ hatalar:/.test(ac));
  /* Kapanış koşullu: durum açık değilse güncelleme 0 satır döner ve HİÇBİR ŞEY yazılmaz. */
  kontrol("kapanış yalnız AÇIK kayıtta (koşullu güncelleme, iki yol)", (kapat.match(/updateMany\(\{\s*where: acik,/g) ?? []).length === 2 && (kapat.match(/if \(s\.count !== 1\) return false;/g) ?? []).length === 2);
  kontrol("«para döndü» tahsil izini günüyle yazar (kart borcu ve rapor okur)", /action: TAZMINAT_TAHSIL_EDILDI_EYLEMI,[\s\S]{0,200}\[TAHSIL_GUNU_ALANI\]: gunMetni\(gun\)/.test(kapat));
  kontrol("«para döndü» dönen tutarı yazar", /status: "SETTLED", settledAmount: String\(donen\)/.test(kapat));
  kontrol("dönen tutar sıfır/eksi olamaz", /if \(!Number\.isFinite\(donen\) \|\| donen <= 0\) return/.test(kapat));
  kontrol("geri gelişte her eksi hareketin aynası yazılır (aynı maliyet)", /quantityDelta: -h\.quantityDelta,/.test(kapat) && /unitCostAmount: h\.unitCostAmount,/.test(kapat) && /compensationId: id,/.test(kapat));
  kontrol("geri gelen hareket parti tüketimi SAYILMAZ (sourceMovementId yok — hayalet adet olmaz)", !/sourceMovementId/.test(kapat));
  kontrol("ürün geri geldi → kapandı, para 0 · reddedildi → REJECTED", /tur === "URUN_GERI_GELDI" \? \{ status: "SETTLED", settledAmount: "0" \} : \{ status: "REJECTED" \}/.test(kapat));
}
kosanBolumler.push("yazım");

// ── 3) AYRIM ─────────────────────────────────────────────────────────────
console.log("\n3) ayrım — tazminat ekranı tedarikçi iadesini göstermez/yönetmez");
{
  const tp = yorumsuz(kaynakOku("src/app/tazminat/page.tsx"));
  kontrol("tazminat listesi TAZMINAT_KOSULU ile süzülür", /prisma\.compensation\.findMany\(\{\s*where: TAZMINAT_KOSULU,/.test(tp));
  const oz = yorumsuz(kaynakOku("src/lib/panel/tazminat-ozeti.ts"));
  kontrol("açık alacak özeti aynı küme (sayı = liste)", /prisma\.compensation\.findMany\(\{\s*where: TAZMINAT_KOSULU,/.test(oz));
  const ta = yorumsuz(kaynakOku("src/app/tazminat/actions.ts"));
  for (const ad of ["tazminatDurumDegistir", "tazminatTahsilGunuKaydet"]) {
    kontrol(`${ad} tedarikçi iadesini reddeder`, /if \(await tedarikciIadesiMi\(id\)\) return \{ hatalar: \[t\("tedarikciIadesiBuradaDegil"\)\] \};/.test(govde(ta, ad)));
  }
  kontrol("yardımcı ölçütü ortak koşuldan alır", /where: \{ id, \.\.\.TEDARIKCI_IADESI_KOSULU \}/.test(ta));
  const lp = yorumsuz(kaynakOku("src/app/tedarikci-iadeleri/page.tsx"));
  kontrol("liste TEDARIKCI_IADESI_KOSULU ile süzülür", /prisma\.compensation\.findMany\(\{\s*where: TEDARIKCI_IADESI_KOSULU,/.test(lp));
  const kv = yorumsuz(kaynakOku("src/lib/kart-iadesi-veri.ts"));
  kontrol("kart borcu dönen tutarı okur (settledAmount ?? amount)", /const tutar = donenTutar\(\{/.test(kv) && /settledAmount: t\.settledAmount === null \? null :/.test(kv));
  kontrol("sıfır dönen iade karta da «tarihsiz» listesine de girmez", /if \(tutar <= 0\) continue;\s*const tedarikciIadesi/.test(kv));
  const rp = yorumsuz(kaynakOku("src/app/rapor/page.tsx"));
  kontrol("rapor tedarikçi iadesini bağlı harekete göre işaretler", /k\.stokHareketleri\.length > 0\s*\?\s*\{\s*fark: iadeFarki\(/.test(rp));
  kontrol("rapor dönen tutarı okur", /tutar: donenTutar\(\{ amount: Number\(k\.amount\.toString\(\)\), settledAmount: sayi\(k\.settledAmount\) \}\),/.test(rp));
}
kosanBolumler.push("ayrım");

// ── 4) BAĞ ───────────────────────────────────────────────────────────────
console.log("\n4) bağ — ekran kullanıcıya ulaşıyor");
{
  kontrol("liste sayfası dosyası var", existsSync("src/app/tedarikci-iadeleri/page.tsx"));
  kontrol("menüde adres kayıtlı", MENU_ADRESLERI.tedarikciIadeleri === "/tedarikci-iadeleri");
  const sp = yorumsuz(kaynakOku("src/app/stok/[variantId]/page.tsx"));
  const bolum = sp.slice(sp.indexOf("{iadeYazar ? ("), sp.indexOf("{iadeYazar ? (") + 3500);
  kontrol("stok sayfası formu izinli kullanıcıya çiziyor", sp.includes("{iadeYazar ? (") && /<TedarikciIadesiFormu\s/.test(bolum), bolum.length);
  kontrol("izin `tazminat.yaz` (eylemle aynı)", /const iadeYazar = await izinVarMi\("tazminat\.yaz"\);/.test(sp));
  kontrol("partiler iade edilebilir küme gövdesinden", /iadeYazar \? await iadeEdilebilirPartiler\(variantId\) : \[\]/.test(sp));
  const f = yorumsuz(kaynakOku("src/app/stok/[variantId]/tedarikci-iadesi-formu.tsx"));
  kontrol("form seçilen partiyi gönderir", /name="partiId" value=\{parti\.hareketId\}/.test(f) && /name="variantId" value=\{variantId\}/.test(f));
  kontrol("form açılış eylemine bağlı", /useActionState<TedarikciIadesiDurumu, FormData>\(tedarikciIadesiAc, \{\}\)/.test(f));
  const lp = yorumsuz(kaynakOku("src/app/tedarikci-iadeleri/page.tsx"));
  kontrol("kapanış düğmeleri yalnız açık iadede çizilir", /kapanabilirMi\(k\.status\) \? \(/.test(lp) && /KAPANIS_TURLERI\.map\(\(tur\) => \(\s*<KapanisFormu/.test(lp));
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
