import { NextRequest } from "next/server";

import { kaynakOku } from "./kaynak-oku";
import {
  KAYIT_TAVANI_SN,
  YANIT_BEKLEME_MS,
  durumOku,
  ekranDurumu,
  komutOku,
  okutmaKarari,
  siparisVideolari,
  type Iz,
} from "../src/lib/paket-kamera/kayit-durumu";
import { kameraSirriGecerli, SIR_DEGISKENI } from "../src/lib/paket-kamera/sir";

/**
 * ============================================================================
 *  PAKET KAMERASI BEKÇİSİ (K385, 28.11.2026)
 * ----------------------------------------------------------------------------
 *      npm run paket-kamera:dogrula
 *
 *  BETIK SINIFI: SUREKLI — kapıdan geçmeli. Hiçbir şey YAZMAZ.
 *
 *  Kural saf gövdede (`lib/paket-kamera/kayit-durumu.ts`) — DEĞERİYLE sınanır,
 *  kaynak taranmaz. Kaynak yalnız gövdeye taşınamayan üç bağ için okunur:
 *  açık yol listesi · uçların sır kapısı · ekranın okutmayı komuta bağlaması.
 * ============================================================================
 */

const BOLUM_SAYISI = 8;
const kosanBolumler: string[] = [];
let gecen = 0;
let kalan = 0;

function kontrol(ad: string, sonuc: boolean, gorulen?: unknown) {
  if (sonuc) {
    gecen += 1;
    console.log(`  OK    ${ad}`);
  } else {
    kalan += 1;
    console.log(`  HATA  ${ad}`);
    if (gorulen !== undefined) console.log("        ", gorulen);
  }
}

const T0 = new Date("2026-11-28T10:00:00Z");
const sn = (n: number) => new Date(T0.getTime() + n * 1000);
let sira = 0;
const komut = (an: Date, d: object): Iz => ({ id: `k${++sira}`, action: "PAKET_VIDEO_KOMUT", detail: JSON.stringify(d), createdAt: an });
const durum = (an: Date, d: object): Iz => ({ id: `d${++sira}`, action: "PAKET_VIDEO_DURUM", detail: JSON.stringify(d), createdAt: an });

// ── 1. Okutma kararı ──────────────────────────────────────────────────────────
{
  console.log("\n1) Okutma kararı — başlat mı, bitir mi");
  kontrol("hiç komut yoksa BAŞLAT", okutmaKarari([], [], T0).komut === "BASLA");

  const b = komut(T0, { komut: "BASLA", siparisKodu: "123" });
  const acik = okutmaKarari([b], [durum(sn(2), { komutId: b.id, durum: "BASLADI" })], sn(60));
  kontrol("açık kayıt varken ikinci okutma BİTİRİR ve doğru kaydı gösterir",
    acik.komut === "BITIR" && acik.baslaKomutId === b.id, acik);

  kontrol("program henüz «başladı» demediyse de ikinci okutma BİTİRİR",
    okutmaKarari([b], [], sn(5)).komut === "BITIR");

  const bitir = komut(sn(90), { komut: "BITIR", siparisKodu: "123", baslaKomutId: b.id });
  kontrol("bitirilmiş kayıttan sonra okutma yeni kayıt BAŞLATIR",
    okutmaKarari([bitir, b], [], sn(100)).komut === "BASLA");

  kontrol("«kaydedildi» izi olan kayıttan sonra BAŞLATIR",
    okutmaKarari([b], [durum(sn(420), { komutId: b.id, durum: "KAYDEDILDI" })], sn(430)).komut === "BASLA");
  kontrol("«hata» izi olan kayıttan sonra BAŞLATIR",
    okutmaKarari([b], [durum(sn(3), { komutId: b.id, durum: "HATA", sebep: "x" })], sn(10)).komut === "BASLA");

  /* İki yaka: tavanın HEMEN içi bitirir, hemen dışı başlatır. */
  kontrol("tavan + 60 sn dolmadan (iz yokken) hâlâ BİTİRİR",
    okutmaKarari([b], [], sn(KAYIT_TAVANI_SN + 59)).komut === "BITIR");
  kontrol("tavan + 60 sn geçince (program sustuysa) yeni kayıt BAŞLATIR",
    okutmaKarari([b], [], sn(KAYIT_TAVANI_SN + 61)).komut === "BASLA");

  /* Başka kaydın izi bu kaydı kapatmaz. */
  const eski = komut(sn(-600), { komut: "BASLA", siparisKodu: "123" });
  kontrol("ESKİ bir kaydın «kaydedildi» izi yeni açık kaydı kapatmaz",
    okutmaKarari([b, eski], [durum(sn(-200), { komutId: eski.id, durum: "KAYDEDILDI" })], sn(30)).komut === "BITIR");
  kontrol("BAŞKA kayda ait bitir komutu bu kaydı kapatmaz",
    okutmaKarari([komut(sn(20), { komut: "BITIR", siparisKodu: "123", baslaKomutId: eski.id }), b], [], sn(30)).komut === "BITIR");
  kontrol("sıra verilişinden bağımsız: en YENİ başlat esas alınır",
    (() => { const r = okutmaKarari([eski, b], [], sn(30)); return r.komut === "BITIR" && r.baslaKomutId === b.id; })());
  kosanBolumler.push("okutma kararı");
}

// ── 2. Ekran durumu ──────────────────────────────────────────────────────────
{
  console.log("\n2) Ekran durumu");
  const b = komut(T0, { komut: "BASLA", siparisKodu: "9" });
  kontrol("program susarken bekleme süresi içinde BEKLIYOR",
    ekranDurumu(b, [], new Date(T0.getTime() + YANIT_BEKLEME_MS - 1)).tur === "BEKLIYOR");
  kontrol("bekleme süresi dolunca YANITSIZ (sessiz kalmaz)",
    ekranDurumu(b, [], new Date(T0.getTime() + YANIT_BEKLEME_MS + 1)).tur === "YANITSIZ");
  const kayitta = ekranDurumu(b, [durum(sn(2), { komutId: b.id, durum: "BASLADI" })], sn(30));
  kontrol("«başladı» izi → KAYITTA, başlangıç anı programın izinden",
    kayitta.tur === "KAYITTA" && kayitta.basladiAt.getTime() === sn(2).getTime(), kayitta);
  kontrol("«başladı»dan sonra bekleme süresi geçse de KAYITTA kalır (YANITSIZ'a düşmez)",
    ekranDurumu(b, [durum(sn(2), { komutId: b.id, durum: "BASLADI" })], sn(200)).tur === "KAYITTA");
  kontrol("tavan + pay geçip «kaydedildi» gelmediyse YANITSIZ",
    ekranDurumu(b, [durum(sn(2), { komutId: b.id, durum: "BASLADI" })], sn(2 + KAYIT_TAVANI_SN + 61)).tur === "YANITSIZ");
  const kay = ekranDurumu(b, [
    durum(sn(2), { komutId: b.id, durum: "BASLADI" }),
    durum(sn(130), { komutId: b.id, durum: "KAYDEDILDI", dosya: "9_x.mp4", sureSn: 128, boyutBayt: 800, otomatik: true }),
  ], sn(131));
  kontrol("«kaydedildi» en yeni iz olarak kazanır ve ayrıntıyı taşır",
    kay.tur === "KAYDEDILDI" && kay.dosya === "9_x.mp4" && kay.sureSn === 128 && kay.boyutBayt === 800 && kay.otomatik, kay);
  const h = ekranDurumu(b, [durum(sn(3), { komutId: b.id, durum: "HATA", sebep: "Kameraya bağlanılamadı" })], sn(4));
  kontrol("HATA sebebiyle gelir", h.tur === "HATA" && h.sebep === "Kameraya bağlanılamadı", h);
  kontrol("başka kaydın izi bu kaydın durumunu değiştirmez",
    ekranDurumu(b, [durum(sn(3), { komutId: "baska", durum: "KAYDEDILDI" })], sn(4)).tur === "BEKLIYOR");
  kosanBolumler.push("ekran durumu");
}

// ── 3. İz okuma — bozuk iz «boş» sayılmaz ─────────────────────────────────────
{
  console.log("\n3) İz okuma");
  kontrol("bozuk JSON komut → null", komutOku("{bozuk") === null);
  kontrol("bilinmeyen komut türü → null", komutOku(JSON.stringify({ komut: "SIL", siparisKodu: "1" })) === null);
  kontrol("sipariş kodu yoksa → null", komutOku(JSON.stringify({ komut: "BASLA" })) === null);
  kontrol("geçerli BİTİR, başlat kimliğini taşır",
    komutOku(JSON.stringify({ komut: "BITIR", siparisKodu: "1", baslaKomutId: "k" }))?.baslaKomutId === "k");
  kontrol("bilinmeyen durum → null", durumOku(JSON.stringify({ komutId: "k", durum: "SILINDI" })) === null);
  kontrol("boş detay → null", durumOku(null) === null && komutOku(null) === null);
  kosanBolumler.push("iz okuma");
}

// ── 4. Sır kapısı (değer) ────────────────────────────────────────────────────
{
  console.log("\n4) Sır kapısı");
  const istek = (h?: string) => new NextRequest("https://ornek.test/api/paket-kamera/komut", { headers: h ? { authorization: h } : {} });
  const onceki = process.env[SIR_DEGISKENI];
  delete process.env[SIR_DEGISKENI];
  /* ⚠ `NextRequest` başlık sonundaki boşluğu KIRPAR («Bearer » → «Bearer»): o yolla
     sınanan ölçüt kördü (mutasyon 28.11 yakaladı). Başlığı OLDUĞU GİBİ taşıyan sahte
     istekle sınanır — kapı, çağıran katman kırpmasa da boş sırla açılmamalı. */
  const hamIstek = (h: string) => ({ headers: { get: () => h } }) as unknown as NextRequest;
  kontrol("sır tanımlı DEĞİLSE «Bearer » bile kapıyı açmaz", !kameraSirriGecerli(hamIstek("Bearer ")));
  process.env[SIR_DEGISKENI] = "dogru-sir";
  kontrol("doğru sır geçer", kameraSirriGecerli(istek("Bearer dogru-sir")));
  kontrol("yanlış sır geçmez", !kameraSirriGecerli(istek("Bearer yanlis")));
  kontrol("başlıksız geçmez", !kameraSirriGecerli(istek()));
  process.env.CRON_SECRET = "cron-sirri";
  kontrol("CRON_SECRET kamera kapısını AÇMAZ", !kameraSirriGecerli(istek("Bearer cron-sirri")));
  if (onceki === undefined) delete process.env[SIR_DEGISKENI]; else process.env[SIR_DEGISKENI] = onceki;
  kosanBolumler.push("sır kapısı");
}

// ── 5. Uçlar: kapı ilk iş, yol açık listede ──────────────────────────────────
{
  console.log("\n5) Uçların kapısı");
  for (const yol of ["src/app/api/paket-kamera/komut/route.ts", "src/app/api/paket-kamera/durum/route.ts"]) {
    const m = kaynakOku(yol).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
    const fonk = m.indexOf("export async function");
    const kapi = m.indexOf("if (!kameraSirriGecerli(istek)) return new NextResponse(null, { status: 404 });");
    const ilkVeri = m.search(/prisma\.|istek\.json\(|izYaz\(/);
    kontrol(`${yol}: sır kapısı var, 404 döner`, fonk >= 0 && kapi > fonk, { fonk, kapi });
    kontrol(`${yol}: kapı her veri işinden ÖNCE`, kapi >= 0 && ilkVeri > kapi, { kapi, ilkVeri });
  }
  const proxy = kaynakOku("src/proxy.ts").replace(/\/\/.*$/gm, "");
  const liste = proxy.slice(proxy.indexOf("const ACIK_YOLLAR"), proxy.indexOf("];", proxy.indexOf("const ACIK_YOLLAR")));
  kontrol("/api/paket-kamera oturum kapısının açık listesinde (yoksa program 401'e düşer)",
    /"\/api\/paket-kamera",/.test(liste));
  kosanBolumler.push("uçlar");
}

// ── 6. Ekran: okutma komuta bağlı, şerit çiziliyor ───────────────────────────
{
  console.log("\n6) /paketle bağı");
  const ekran = kaynakOku("src/app/paketle/paketleyici.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  /* Kullanıcı akışı 29.11.2026: 1. okutma YALNIZ bilgi · 2. okutma kaydı BAŞLATIR · 3. okutma bitirir. */
  const araBas = ekran.indexOf("const siparisAra");
  const ara = araBas >= 0 ? ekran.slice(araBas, ekran.indexOf("const urunTeyitEt", araBas)) : "";
  kontrol("1. okutma (sipariş araması) kayıt BAŞLATMAZ", ara.length > 0 && !/kameraOkutma\(/.test(ara));
  kontrol("açık siparişin etiketi üst kutuda okutulursa da etiket adımına gider (arama yapmadan)",
    /if \(siparis && \(aranacak === siparis\.gonderiKodu \|\| aranacak === siparis\.siparisKodu\)\) \{\s*etiketOkundu\(\);\s*return;\s*\}/.test(ara));
  const etBas = ekran.indexOf("const etiketOkundu");
  const et = etBas >= 0 ? ekran.slice(etBas, ekran.indexOf("const siparisAra", etBas)) : "";
  kontrol("2. okutma (kayıt açık değilken) kaydı BAŞLATIR",
    /if \(!kayitAcik\) \{[\s\S]{0,300}const k = await kameraOkutma\(bu\.saleId\);/.test(et));
  kontrol("komut yazılamazsa ekran YAZILAMADI'ya düşer (sessiz geçmez)",
    /setKamera\(\s*"ok" in k[\s\S]*?: \{ tur: "YAZILAMADI" \}/.test(et));
  kontrol("başlatılamayan kayıt «açık» sayılmaz (sonraki okutma yeniden başlatır)",
    /kamera\.baslaKomutId !== basarisizKomut/.test(et) && /onBasarisiz=\{setBasarisizKomut\}/.test(ekran));
  kontrol("şerit çiziliyor", /\{kamera \? \(\s*<KameraSeridi\s+key=\{[^\n]+\}\s+istek=\{kamera\}\s+onBasarisiz=\{setBasarisizKomut\}\s*\/>/.test(ekran));
  kontrol("1. okutmadan sonra kaydın nasıl başlayacağı yazar", /\) : siparis \? \([\s\S]{0,300}t\("kameraBaslatIpucu"\)/.test(ekran));
  /* Türkiye denemesi 29.11: imleç inmiyordu (kutu çizilmemiş + bekleyişte kilitli) ve üstte kalan
     koda ikinci okutma EKLENİYORDU. Odak hedefe yazılır, kutular açılınca verilir. */
  kontrol("sipariş bulununca üst kutu BOŞALIR ve hedef ürün kutusu olur",
    /if \(cevap\.durum === "BULUNDU"\) \{\s*setKargoKodu\(""\);\s*odakHedefi\.current = "urun";\s*\}/.test(ara));
  kontrol("odak, sunucu işi bitince (kutular açıkken) verilir",
    /useEffect\(\(\) => \{\s*if \(bekliyor \|\| odakHedefi\.current === null\) return;\s*\(odakHedefi\.current === "urun" \? urunOdagi : kargoOdagi\)\.current\?\.focus\(\);/.test(ekran));
  kontrol("2. okutma sonrası hedef ürün kutusu", /odakHedefi\.current = "urun";\s*urunOdagi\.current\?\.focus\(\);\s*return;/.test(et));
  const bitirBas = ekran.indexOf("const kaydiBitirVeSiradakine");
  kontrol("kayıt bitince hedef etiket kutusu",
    bitirBas >= 0 && /setKargoKodu\(""\);\s*odakHedefi\.current = "kargo";/.test(ekran.slice(bitirBas, ekran.indexOf("};", bitirBas))));
  const serit = kaynakOku("src/app/paketle/kamera-seridi.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  kontrol("şerit YANITSIZ'ı kırmızı yazar", /\} else \{\s*renk = DURUM_KUTUSU\.olumsuz;\s*yazi = t\("kameraYanitsiz"\);/.test(serit));
  kontrol("şerit «kayıtta» yazısını yalnız KAYITTA durumunda yazar",
    /durum\.tur === "KAYITTA"\) \{[\s\S]{0,300}t\("kameraKayitta"/.test(serit));
  kosanBolumler.push("ekran bağı");
}

// ── 7. Sipariş sayfası: videolar ─────────────────────────────────────────────
{
  console.log("\n7) Sipariş sayfasındaki video satırı");
  const v = siparisVideolari([
    durum(sn(10), { komutId: "a", durum: "BASLADI" }),
    durum(sn(100), { komutId: "a", durum: "KAYDEDILDI", dosya: "eski.mp4", sureSn: 90, boyutBayt: 5 }),
    durum(sn(500), { komutId: "b", durum: "KAYDEDILDI", dosya: "yeni.mp4", sureSn: 420, boyutBayt: 9, otomatik: true }),
  ]);
  kontrol("her kaydedilen video ayrı, en yenisi önce",
    v.videolar.length === 2 && v.videolar[0].dosya === "yeni.mp4" && v.videolar[1].dosya === "eski.mp4", v);
  kontrol("7 dk ile kapanan işaretli taşınır", v.videolar[0].otomatik && !v.videolar[1].otomatik);
  kontrol("video varken son hata yok", v.sonHata === null);
  kontrol("yalnız «başladı» izi video SAYILMAZ",
    siparisVideolari([durum(sn(1), { komutId: "a", durum: "BASLADI" })]).videolar.length === 0);
  const h = siparisVideolari([
    durum(sn(1), { komutId: "a", durum: "KAYDEDILDI", dosya: "x.mp4" }),
    durum(sn(50), { komutId: "c", durum: "HATA", sebep: "Kameraya bağlanılamadı" }),
  ]);
  kontrol("EN SON deneme hatalıysa sebebi döner (video olsa da)", h.sonHata === "Kameraya bağlanılamadı", h);
  const eskiHata = siparisVideolari([
    durum(sn(1), { komutId: "c", durum: "HATA", sebep: "eski" }),
    durum(sn(50), { komutId: "a", durum: "KAYDEDILDI", dosya: "x.mp4" }),
  ]);
  kontrol("ESKİ bir hata, sonradan kaydedilen videonun üstüne yazılmaz", eskiHata.sonHata === null, eskiHata);
  kontrol("hiç iz yoksa video yok, hata yok",
    (() => { const b = siparisVideolari([]); return b.videolar.length === 0 && b.sonHata === null; })());

  const sayfa = kaynakOku("src/app/satislar/[id]/page.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  kontrol("sayfa izleri DURUM eylemiyle, BU satış için okuyor",
    /where: \{ action: DURUM_EYLEMI, targetType: "Sale", targetId: satis\.id \}/.test(sayfa));
  /* `indexOf` −1 sessiz varsayılan üretir (anayasa): varlık ayrıca kapılanır. */
  const satirBasi = sayfa.indexOf('etiket: t("paketVideosu")');
  const satir = satirBasi >= 0 ? sayfa.slice(satirBasi, satirBasi + 2200) : "";
  kontrol("satır bilgiler listesinde ve üç hâli de çiziyor (video · hata · yok)",
    satirBasi >= 0 &&
      /video\.videolar\.length > 0 \?/.test(satir) &&
      /video\.sonHata !== null \?/.test(satir) &&
      /t\("paketVideosuYok"/.test(satir));
  kontrol("dosya adı tık-kopyala ile (İlke #4)", /<KopyalanabilirKod deger=\{v\.dosya\}/.test(satir));
  kosanBolumler.push("sipariş sayfası");
}

// ── 8. Kaydı bitirmenin kısa yolları (kullanıcı isteği 29.11.2026) ───────────
{
  console.log("\n8) Paketlendi ve ürün kutusundaki etiket kaydı bitirir");
  const eylem = kaynakOku("src/app/paketle/kamera-actions.ts").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  const kapi = eylem.indexOf('if (yalnizBitir && karar.komut !== "BITIR") return { yok: true };');
  const yazim = eylem.indexOf("await izYaz({");
  kontrol("yalnız-bitir yolunda açık kayıt yoksa hiçbir şey YAZILMAZ (kapı yazımdan önce)",
    kapi >= 0 && yazim >= 0 && kapi < yazim, { kapi, yazim });
  kontrol("kameraBitir yalnız-bitir kipini çağırır", /export async function kameraBitir[\s\S]{0,200}return komutYaz\(saleId, true\);/.test(eylem));

  const ekran = kaynakOku("src/app/paketle/paketleyici.tsx").replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  const yardimciBas = ekran.indexOf("const kaydiBitirVeSiradakine");
  const yardimci = yardimciBas >= 0 ? ekran.slice(yardimciBas, ekran.indexOf("};", yardimciBas)) : "";
  kontrol("bitirme yardımcısı kameraBitir'i çağırır — kameraOkutma'yı DEĞİL (Paketlendi asla kayıt başlatmaz)",
    /await kameraBitir\(s\.saleId\)/.test(yardimci) && !/kameraOkutma/.test(yardimci));
  kontrol("bitirince etiket kutusu boşalır ve imleç oraya döner",
    /setKargoKodu\(""\);\s*odakHedefi\.current = "kargo";\s*kargoOdagi\.current\?\.focus\(\);/.test(yardimci));

  const paket = ekran.slice(ekran.indexOf("const paketlendi = "), ekran.indexOf("const urunTeyitEt"));
  kontrol("Paketlendi başarılıysa kaydı bitirir",
    /if \("ok" in cevap\) \{[\s\S]{0,200}await kaydiBitirVeSiradakine\(siparis\);/.test(paket));

  const teyit = ekran.slice(ekran.indexOf("const urunTeyitEt"), ekran.indexOf("const geriAl"));
  const etiketDali = teyit.indexOf("if (aranacak === siparis.gonderiKodu || aranacak === siparis.siparisKodu) {");
  const urunArama = teyit.indexOf("kalemBul(");
  kontrol("ürün kutusunda okutulan kargo etiketi ürün aranmadan ÖNCE yakalanır",
    etiketDali >= 0 && urunArama >= 0 && etiketDali < urunArama, { etiketDali, urunArama });
  const urunDali = etiketDali >= 0 ? teyit.slice(etiketDali, urunArama) : "";
  kontrol("ürün kutusundaki etiket, etiket adımına gider ve ürün sayımına düşmeden DÖNER",
    /\{\s*etiketOkundu\(\);\s*return;\s*\}/.test(urunDali));
  const etBas8 = ekran.indexOf("const etiketOkundu");
  const etiket = etBas8 >= 0 ? ekran.slice(etBas8, ekran.indexOf("const siparisAra", etBas8)) : "";
  const acikDal = etiket.indexOf("if (!kayitAcik) {");
  const dal = acikDal >= 0 ? etiket.slice(etiket.indexOf("return;", acikDal)) : "";
  kontrol("3. okutma (kayıt açık, sipariş paketlenmiş) kaydı bitirir",
    /await kaydiBitirVeSiradakine\(bu\);/.test(dal));
  /* Kullanıcı tarifi 29.11: ikinci etiket = Paketlendi. Ürünler eksikse paketlendi SAYILMAZ, kayıt BİTMEZ. */
  const eksikKapisi = dal.indexOf("if (!siparis.hazirlaniyor && !paketlenebilirMi(siparis)) {");
  const paketCagrisi = dal.indexOf("paketlendi();");
  kontrol("etiket, paketlenmemiş siparişte Paketlendi'yi çağırır (işaretle + kaydı bitir)", paketCagrisi >= 0);
  kontrol("ürünler eksikse kapı Paketlendi'den ÖNCE durdurur ve uyarır",
    eksikKapisi >= 0 && paketCagrisi > eksikKapisi &&
      /if \(!siparis\.hazirlaniyor && !paketlenebilirMi\(siparis\)\) \{\s*setEtiketUyarisi\(true\);\s*tonCal\(false\);[\s\S]{0,80}return;/.test(dal),
    { eksikKapisi, paketCagrisi });
  kontrol("eksik ürün uyarısı ekranda çiziliyor",
    /\{etiketUyarisi \? \([\s\S]{0,200}t\("etiketEksikUrun"\)/.test(ekran));
  kosanBolumler.push("kısa yollar");
}

console.log("");
if (kosanBolumler.length !== BOLUM_SAYISI) {
  console.log(`KOŞUM YARIM KALDI — ${kosanBolumler.length}/${BOLUM_SAYISI} bölüm — sonuç GEÇERSİZ`);
  process.exit(1);
}
console.log(`${gecen} geçti · ${kalan} kaldı`);
if (kalan > 0) process.exit(1);
console.log("TÜM KONTROLLER GEÇTİ");
