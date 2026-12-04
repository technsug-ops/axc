import { existsSync, readdirSync } from "node:fs";

import { kaynakOku } from "./kaynak-oku";
import { VITRIN_BASLIGI, VITRIN_DEGERI, VITRIN_YOLU, vitrinIsaretiKoy, vitrinMi } from "../src/lib/vitrin-kabugu";

/**
 * ============================================================================
 *  TANITIM VİTRİNİ BEKÇİSİ — `/info` (K374, 08.11.2026)
 * ----------------------------------------------------------------------------
 *      npm run tanitim:dogrula
 *
 *  ⛔ KAPSAM DEĞİŞTİ 08.11.2026 — ESKİ GEREKÇE SİLİNMEDİ, BURADA DURUYOR.
 *  Vitrin önce AYRI bir statik site + ayrı Vercel projesiydi (K372,
 *  `tanitim.bezirga.com`) ve bu bekçi `tanitim/gorsel/` ile
 *  `public/kitap-ekran/` arasındaki BAYT BAYT aynayı ölçüyordu: eşitlik,
 *  görüntünün örnek veriden geldiğinin kanıtıydı.
 *
 *  Kullanıcı 08.11.2026'da tek alan adını seçti (_«bunu neden bezirganın ana
 *  sayfasında yapmıyoruz? www.bezirga/info»_); sayfa uygulamanın içine
 *  taşındı ve görüntüleri `public/kitap-ekran/` altından DOĞRUDAN gösteriyor.
 *  Kopya kalmadığı için ayna ölçütü de GEREKSİZLEŞTİ — ama koruduğu SÖZ
 *  aynen duruyor ve burada başka türlü ölçülüyor:
 *
 *      gösterilen her görüntü örnek veri hattının klasöründen gelmeli.
 *
 *  O klasörü dolduran tek şey `npm run ekran:cek`tir ve o betik örnek
 *  veritabanına bağlı değilse çekim yapmayı REDDEDER.
 *
 *  ⛔ VE EN PAHALI ŞEY KAPIDIR: `/info` herkese açık bir sayfa. Kapı
 *  (`src/proxy.ts` → `ACIK_YOLLAR`) varsayılan KAPALI olduğu için satır
 *  silinirse sayfa sessizce giriş ekranına yönlenir — ziyaretçi için vitrin
 *  YOK olur ve hiçbir hata görünmez.
 * ============================================================================
 */

const SAYFA = "src/app/info/page.tsx";
const KAPI = "src/proxy.ts";
const GORSEL_KLASORU = "public/kitap-ekran";
const SOZLUK = "messages/tr.json";
const YERLESIM = "src/app/layout.tsx";

/** Her bölüm koştuğunu KAYDEDER; özet beklenen sayıyla karşılaştırır. */
const BOLUM_SAYISI = 6;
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

console.log("\nTANITIM VİTRİNİ BEKÇİSİ — /info\n");

const sayfa = kaynakOku(SAYFA);
const kapi = kaynakOku(KAPI);

/* ── 1) KAPI ────────────────────────────────────────────────────────────── */
console.log("1) KAPI — sayfa gerçekten herkese açık mı");
{
  /**
   * ⚠ ÖLÇÜT YORUMSUZ GÖVDEDE ARANIR. Kapıyı ANLATAN bir yorum, kapının
   * açık OLDUĞUNU göstermez (anayasa: yorumsuz kodda ara).
   */
  const yorumsuz = kapi.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  /**
   * ⛔ ÖLÇÜT 04.12.2026'DA ÇEVRİLDİ (K388) — kullanıcı: «tanıtımdan ziyade her
   * şeyi açıklığıyla göstermiş, çalınır bu bilgiler». Sayfa kullanıcı onaylı
   * sadeleştirilmiş içerikle yeniden açılana kadar KAPALI kalır. ESKİ ÖLÇÜT
   * (K374, 08.11): «`/info` ve `/kitap-ekran` ACIK_YOLLAR içinde — yoksa
   * ziyaretçi girişe yönlenir». Yeniden açılınca o ölçüt geri gelir.
   */
  kontrol(
    "`/info` KAPALI — ACIK_YOLLAR içinde DEĞİL (kullanıcı kararı 04.12)",
    !/"\/info"/.test(yorumsuz),
  );
  kontrol(
    "`/kitap-ekran` KAPALI — ekran görüntüleri yalnız giriş yapmış kullanıcıya",
    !/"\/kitap-ekran"/.test(yorumsuz),
  );
  /**
   * ⛔ VARSAYILAN KAPALI KALMALI. Liste bir İZİN listesidir; bir gün
   * "hepsini aç" diye tersine çevrilirse bu bekçi görmeli.
   */
  /**
   * ⚠ ÖLÇÜT 03.12.2026'DA GÜNCELLENDİ (K388) — eskisi
   * `return NextResponse.next();` arıyordu. Açık yol artık TEMİZLENMİŞ
   * başlıklarla geçiyor (vitrin işareti, bkz. 5. bölüm). Kod doğruydu,
   * ölçüt eskimişti; kapının ÖZÜ (açık yolda erken dönüş, gerisi kapalı)
   * aynen ölçülüyor.
   */
  kontrol(
    "kapı hâlâ varsayılan KAPALI (açık değilse giriş istenir)",
    /if \(acikMi\(yol\)\) return NextResponse\.next\(\{ request: \{ headers: istekBasliklari \} \}\);/.test(yorumsuz),
  );
  kosanBolumler.push("kapı");
}

/* ── 2) GÖRÜNTÜ PROVENANSI ──────────────────────────────────────────────── */
console.log("\n2) GÖRÜNTÜ PROVENANSI — örnek veri hattı");
{
  const varOlan = existsSync(GORSEL_KLASORU)
    ? readdirSync(GORSEL_KLASORU).filter((d) => d.endsWith(".jpg"))
    : [];
  /**
   * ⛔ TABAN DOLULUĞU AYRICA BEYAN EDİLİR: boş klasörde aşağıdaki döngü
   * hiç dönmez ve bekçi "hepsi geçti" derdi (`every` kapısının tarama hâli).
   */
  kontrol(
    `örnek veri klasörü dolu (en az 10 görüntü, bulunan ${varOlan.length})`,
    varOlan.length >= 10,
  );

  /** Sayfanın gösterdiği HER yol — çıplak dize değil, gerçek kullanım. */
  const gosterilen = [...sayfa.matchAll(/\/kitap-ekran\/([a-z0-9-]+\.jpg)/g)].map(
    (m) => m[1],
  );
  const sabitler = [...sayfa.matchAll(/dosya: "([a-z0-9-]+\.jpg)"/g)].map(
    (m) => m[1],
  );
  const hepsi = [...new Set([...gosterilen, ...sabitler])];
  kontrol(
    `sayfa görüntü gösteriyor (en az 8 yol, bulunan ${hepsi.length})`,
    hepsi.length >= 8,
  );

  const eksik = hepsi.filter((d) => !varOlan.includes(d));
  kontrol(
    "gösterilen her görüntü örnek veri klasöründe VAR (ölü bağlantı yok)",
    eksik.length === 0,
    eksik.join(", "),
  );

  /**
   * ⛔ BAŞKA KAYNAKTAN GÖRÜNTÜ GÖSTERİLEMEZ. Gerçek defterin fotoğrafı
   * buraya konursa müşteri, tedarikçi, SKU ve kâr rakamı internete çıkar —
   * ve arama motoru önbelleği yüzünden silmek geri getirmez.
   */
  const yabanci = [...sayfa.matchAll(/src=[{"`]+([^"`}]+\.(?:jpg|jpeg|png|webp))/g)]
    .map((m) => m[1])
    .filter((y) => !y.includes("/kitap-ekran/"));
  kontrol(
    "başka klasörden görüntü gösterilmiyor (gerçek defter sızmaz)",
    yabanci.length === 0,
    yabanci.join(", "),
  );
  kosanBolumler.push("provenans");
}

/* ── 3) ÖRNEK VERİ BEYANI ───────────────────────────────────────────────── */
console.log("\n3) BEYAN — ziyaretçi bunun örnek veri olduğunu OKUYOR");
{
  /**
   * ⛔ BEYAN ÇİZİLİYOR MU — dosyada DURUYOR MU değil. Dalı `{false && …}`
   * yapan ya da anahtarı yoruma taşıyan bir değişiklik yakalanmalı; bu
   * yüzden çapa, çizim bloğunun ta kendisidir.
   */
  kontrol(
    "kahraman bölümünde «örnek veri» beyanı ÇİZİLİYOR",
    /<p className=\{stil\["kahraman-not"\]\}>\{t\("kahramanNot"\)\}<\/p>/.test(
      sayfa,
    ),
  );
  kontrol(
    "galeri de «gerçek defteri göstermez» diyor",
    /<p>\{t\("ekranlarMetin"\)\}<\/p>/.test(sayfa),
  );

  const sozluk = JSON.parse(kaynakOku(SOZLUK)) as {
    Tanitim?: Record<string, string>;
  };
  const t = sozluk.Tanitim ?? {};
  /**
   * K388 — PAKETLER FİYATSIZ VE KAYITSIZ. Sitede kayıt/ödeme olmadığı,
   * paket bölümünün KENDİSİNDE yazar (elimizde olmayan özellik varmış gibi
   * anlatılmaz). Çapa çizim satırının kendisi.
   */
  kontrol(
    "paket bölümünde «kayıt ya da ödeme yok» notu ÇİZİLİYOR",
    /<p className=\{stil\["paket-notu"\]\}>\{t\("paketNotu", \{ ad \}\)\}<\/p>/.test(sayfa),
  );
  kontrol(
    "paket notu metni GERÇEKTEN kayıt/ödeme olmadığını söylüyor",
    (((JSON.parse(kaynakOku(SOZLUK)) as { Tanitim?: Record<string, string> }).Tanitim ?? {}).paketNotu ?? "").includes("kayıt ya da ödeme yok"),
  );
  kontrol(
    "sözlükteki beyan metni GERÇEKTEN örnek veri diyor",
    (t.kahramanNot ?? "").includes("örnek veri") &&
      (t.ekranlarMetin ?? "").includes("gerçek defteri göstermez"),
  );
  kosanBolumler.push("beyan");
}

/* ── 4) SAYFANIN KENDİSİ ────────────────────────────────────────────────── */
console.log("\n4) SAYFA — herkese açık bir sayfa ne YAPMAMALI");
{
  /**
   * ⛔ HERKESE AÇIK SAYFA VERİTABANINA GİTMEZ. Vitrin statik metindir;
   * bir sorgu eklenirse hem kotayı (KAS 25 bağlantı) yer hem de oturumsuz
   * bir ziyaretçiye defterden veri taşıma yolu açılır.
   */
  kontrol(
    "sayfa veritabanına GİTMİYOR (prisma yok)",
    !/from "@\/lib\/prisma"/.test(sayfa) && !/prisma\./.test(sayfa),
  );
  /**
   * ⚠ METİN SÖZLÜKTEN. Uygulama adı tek sabitten, marka çizimi tek
   * kaynaktan gelir — ad değişikliği tek satırlık iş olmalı.
   */
  kontrol(
    "uygulama adı tek sabitten (UYGULAMA.ad)",
    /UYGULAMA\.ad/.test(sayfa) && !/"Bezirga"/.test(sayfa),
  );
  kontrol(
    "marka çizimi ortak kaynaktan (gömülü SVG yolu yok)",
    /MarkaIkonu/.test(sayfa) && !/viewBox="0 0 256 256"/.test(sayfa),
  );
  kosanBolumler.push("sayfa");
}

/* ── 5) VİTRİN KABUĞU (K388) ───────────────────────────────────────────── */
console.log("\n5) KABUK — vitrin giriş yapmış kullanıcıya da menüsüz çiziliyor");
{
  /**
   * Kullanıcı 03.12.2026: «buraların olması normal mi? info sayfası tanıtım
   * olmayacak mı» — giriş yapmışken /info programın menüsüyle açılıyordu.
   * Değer ölçütü: işaret gövdesi ÇAĞRILIR (desen taranmaz).
   */
  const dis = new Headers({ [VITRIN_BASLIGI]: VITRIN_DEGERI });
  kontrol(
    "dışarıdan gelen işaret başka adreste SİLİNİYOR",
    !vitrinMi(vitrinIsaretiKoy("/satislar", dis)),
  );
  kontrol(
    "dışarıdan gelen işaret kök adreste de SİLİNİYOR",
    !vitrinMi(vitrinIsaretiKoy("/", dis)),
  );
  kontrol(
    "vitrin adresinde işaret KONUYOR",
    vitrinMi(vitrinIsaretiKoy(VITRIN_YOLU, new Headers())),
  );
  kontrol(
    "vitrinin alt yolu vitrin sayılmıyor",
    !vitrinMi(vitrinIsaretiKoy(`${VITRIN_YOLU}/x`, new Headers())),
  );

  /** Kapı: işaret her istekte kurulur ve BÜTÜN `next` çağrıları onu taşır. */
  const yorumsuzKapi = kapi.replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  kontrol(
    "kapı işareti her istekte kuruyor (açık yol kontrolünden ÖNCE)",
    (() => {
      const i = yorumsuzKapi.indexOf("const istekBasliklari = vitrinIsaretiKoy(yol, istek.headers);");
      const j = yorumsuzKapi.indexOf("if (acikMi(yol))");
      return i >= 0 && j >= 0 && i < j;
    })(),
  );
  const nextCagrilari = [...yorumsuzKapi.matchAll(/NextResponse\.next\(([^)]*\)?[^)]*)\)/g)].map((m) => m[1]);
  kontrol(
    `kapının her \`next\` çağrısı temizlenmiş başlığı taşıyor (${nextCagrilari.length} çağrı)`,
    nextCagrilari.length >= 2 &&
      nextCagrilari.every((a) => a.includes("headers: istekBasliklari")),
    nextCagrilari.join(" | "),
  );

  /** Yerleşim: vitrinde oturum okunmaz, /cikis'e atılmaz, menü çizilmez. */
  const yerlesim = kaynakOku(YERLESIM).replace(/\/\*[\s\S]*?\*\//g, "").replace(/\/\/.*$/gm, "");
  kontrol(
    "yerleşim işareti kapıdan okuyor",
    /const vitrin = vitrinMi\(await headers\(\)\);/.test(yerlesim),
  );
  kontrol(
    "vitrinde oturum okunmuyor (kullanıcı yok → menüsüz kabuk)",
    /const kullanici = oturumCerezi && !vitrin \? await oturumdakiKullanici\(\) : null;/.test(yerlesim),
  );
  kontrol(
    "vitrinde /cikis yönlendirmesi çalışmıyor (oturum düşmez)",
    /if \(oturumCerezi && !kullanici && !vitrin\) redirect\("\/cikis"\);/.test(yerlesim),
  );
  kosanBolumler.push("kabuk");
}

/* ── 6) SÖZLÜK BAĞI (K388) ─────────────────────────────────────────────── */
console.log("\n6) SÖZLÜK — sayfanın ürettiği her anahtar sözlükte dolu");
{
  /**
   * Sayfa anahtarları DİZİDEN üretiyor (`one${n}Baslik`); i18n bekçisi bu
   * dinamik çağrıları SINAYAMIYOR. Diziler sayfadan okunur, anahtarlar
   * buradan türetilir — dizi büyürse ölçüt de büyür.
   */
  const dizi = (ad: string) => {
    const m = sayfa.match(new RegExp(`const ${ad} = \\[([0-9, ]+)\\] as const;`));
    return m ? m[1].split(",").map((x) => Number(x.trim())) : [];
  };
  /** Öne çıkanlar görsel taşıyor (`{ n, dosya, en, boy }`) — numaralar nesnelerden okunur. */
  const one = [...sayfa.matchAll(/\{ n: (\d+), dosya: "[a-z0-9-]+\.jpg"/g)].map((m) => Number(m[1]));
  const adim = dizi("PAKETLEME_ADIMLARI");
  const paket = dizi("PAKETLER");
  const gruplar = [...sayfa.matchAll(/\{ n: (\d+), madde: (\d+) \}/g)].map((m) => ({ n: +m[1], madde: +m[2] }));
  kontrol(
    `diziler okundu (öne çıkan ${one.length} · adım ${adim.length} · paket ${paket.length} · grup ${gruplar.length})`,
    one.length >= 4 && adim.length >= 5 && paket.length >= 3 && gruplar.length >= 7,
  );
  const anahtarlar: string[] = ["paketHepsi", "paketTeklif", "paketNotu", "menuOneCikanlar", "menuPaketler"];
  for (const n of one) anahtarlar.push(`one${n}Baslik`, `one${n}Metin`, `one${n}Madde1`, `one${n}Madde2`, `one${n}Madde3`, `one${n}GorselAlt`);
  for (const n of adim) anahtarlar.push(`paketlemeAdim${n}Baslik`, `paketlemeAdim${n}Metin`);
  for (const n of paket) anahtarlar.push(`paket${n}Ad`, `paket${n}Kime`, ...[1, 2, 3, 4].map((m) => `paket${n}Madde${m}`));
  for (const g of gruplar) {
    anahtarlar.push(`ozellikGrup${g.n}`);
    for (let m = 1; m <= g.madde; m++) anahtarlar.push(`ozellikGrup${g.n}Madde${m}`);
  }
  const tr = (JSON.parse(kaynakOku(SOZLUK)) as { Tanitim?: Record<string, string> }).Tanitim ?? {};
  const en = (JSON.parse(kaynakOku("messages/en.json")) as { Tanitim?: Record<string, string> }).Tanitim ?? {};
  const bos = anahtarlar.filter((k) => !(tr[k] ?? "").trim());
  kontrol(`üretilen ${anahtarlar.length} anahtarın hepsi Türkçe sözlükte DOLU`, bos.length === 0, bos.join(", "));
  const enYok = anahtarlar.filter((k) => !(k in en));
  kontrol("hepsi İngilizce iskelette de var", enYok.length === 0, enYok.join(", "));
  kosanBolumler.push("sözlük");
}

/* ── ÖZET ───────────────────────────────────────────────────────────────── */
if (kosanBolumler.length !== BOLUM_SAYISI) {
  console.log(
    "\n⛔ KOŞUM YARIM KALDI — sonuç GEÇERSİZ. Koşan bölüm: " +
      kosanBolumler.length +
      "/" +
      BOLUM_SAYISI +
      " (" +
      kosanBolumler.join(" · ") +
      ")",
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
