import { kaynakOku } from "./kaynak-oku";

import {
  PAKETLEME_ADIMLARI,
  kalemBul,
  kalemTamTeyitliMi,
  rafKarari,
  paketlenebilirMi,
  rafiEksikOlanlar,
  siradakiAdim,
  type PaketKalemi,
  type PaketSiparisi,
} from "../src/lib/paketleme/yonlendirme";

/**
 * ============================================================================
 *  YÖNLENDİRMELİ PAKETLEME BEKÇİSİ (K46)
 * ----------------------------------------------------------------------------
 *  ⚠ NİYE VAR: `yonlendirme.ts` kendi yorumunda _"`paketleme:dogrula`
 *  veritabanı olmadan sınayabiliyor"_ diyordu ve **öyle bir bekçi YOKTU.**
 *  Modül 146 satır, kimse import etmiyor, hiçbir kontrol koşmuyordu —
 *  ölçülmemiş bir söz. (Ölçüldü 25.08.2026.)
 *
 *  ⚠ VERİTABANI YOK. Kural saf; ekran çizer, kural karar verir.
 *
 *  ⚠ ÖRNEK VERİ AYRIMIN İKİ YAKASINI GÖSTERİR. `kalemBul`un sırası
 *  (barkod → Firma SKU → SKU) ancak AYNI kodun iki farklı rolde iki farklı
 *  kaleme düştüğü bir örnekle sınanabilir; tek kalemli bir örnek sırayı
 *  değil tesadüfü sınar.
 * ============================================================================
 */

let gecen = 0;
let kalan = 0;

function kontrol(ad: string, sonuc: boolean, gorulen?: unknown) {
  if (sonuc) {
    gecen++;
    console.log(`  OK    ${ad}`);
  } else {
    kalan++;
    console.log(
      `  HATA  ${ad}${gorulen === undefined ? "" : ` — ${JSON.stringify(gorulen)}`}`,
    );
  }
}

function kalem(ek: Partial<PaketKalemi> & { saleItemId: string }): PaketKalemi {
  return {
    variantId: `v-${ek.saleItemId}`,
    urunAdi: "Ürün",
    varyantAdi: null,
    sku: `SKU-${ek.saleItemId}`,
    companySku: `FSKU-${ek.saleItemId}`,
    barcode: `BAR-${ek.saleItemId}`,
    adet: 1,
    rafKodu: "A-01",
    teyitliAdet: 0,
    gorselUrl: null,
    gorselKaynak: null,
    ...ek,
  };
}

function siparis(kalemler: PaketKalemi[]): PaketSiparisi {
  return {
    saleId: "s1",
    siparisKodu: "11535492766",
    gonderiKodu: "7260036314074719",
    kanal: "Trendyol — AXCALI",
    kalemler,
    hazirlaniyor: false,
    bulunanAlan: "shipmentCode",
  };
}

// --- 1) ADIM SEÇİMİ --------------------------------------------------------
{
  console.log("\n1) SIRADAKİ ADIM");
  kontrol("dört adım tanımlı", PAKETLEME_ADIMLARI.length === 4, PAKETLEME_ADIMLARI);

  kontrol(
    "sipariş yok → KARGO_KODU",
    siradakiAdim({ siparis: null, sonOkumaEslestiMi: null }) === "KARGO_KODU",
  );
  /** ⚠ SİPARİŞ YOKKEN OKUMA SONUCU ÖNEMSİZ — kargo kodu her hâlde ilk adım. */
  kontrol(
    "  ...okuma sonucu dolu olsa bile",
    siradakiAdim({ siparis: null, sonOkumaEslestiMi: true }) === "KARGO_KODU",
  );
  kontrol(
    "sipariş var, okuma yok → URUN_TEYIDI",
    siradakiAdim({ siparis: siparis([kalem({ saleItemId: "a" })]), sonOkumaEslestiMi: null }) ===
      "URUN_TEYIDI",
  );
  kontrol(
    "eşleşti → ESLESTI",
    siradakiAdim({ siparis: siparis([kalem({ saleItemId: "a" })]), sonOkumaEslestiMi: true }) ===
      "ESLESTI",
  );
  kontrol(
    "eşleşmedi → ESLESMEDI",
    siradakiAdim({ siparis: siparis([kalem({ saleItemId: "a" })]), sonOkumaEslestiMi: false }) ===
      "ESLESMEDI",
  );
}

// --- 2) KALEM BULMA — ÜÇ ROL, SABİT SIRA -----------------------------------
{
  console.log("\n2) KALEM BULMA");
  const a = kalem({ saleItemId: "a", barcode: "111", companySku: "F-A", sku: "S-A" });
  const b = kalem({ saleItemId: "b", barcode: "222", companySku: "F-B", sku: "S-B" });

  kontrol("barkodla bulunur", kalemBul([a, b], "222")?.kalem.saleItemId === "b");
  kontrol("  ...alan adı döner", kalemBul([a, b], "222")?.alan === "barcode");
  kontrol("Firma SKU ile bulunur", kalemBul([a, b], "F-A")?.alan === "companySku");
  kontrol("SKU ile bulunur", kalemBul([a, b], "S-B")?.alan === "sku");

  /**
   * ⚠ ASIL AYRIM — SIRA. Aynı kod `a`nın SKU'su ve `b`nin BARKODU olsun:
   * sıra doğruysa BARKOD kazanır ve `b` döner. Sıra bozulursa `a` döner.
   * Tek kalemli bir örnek bu ayrımı HİÇ göstermezdi.
   */
  const c = kalem({ saleItemId: "c", barcode: "BAR-C", companySku: "F-C", sku: "ORTAK" });
  const d = kalem({ saleItemId: "d", barcode: "ORTAK", companySku: "F-D", sku: "S-D" });
  const sirali = kalemBul([c, d], "ORTAK");
  kontrol("SIRA: barkod, SKU'dan önce gelir", sirali?.kalem.saleItemId === "d", sirali);
  kontrol("  ...ve alan barcode yazar", sirali?.alan === "barcode");

  /**
   * ⚠ AYNI ROLDE İKİ KALEME UYUYORSA SEÇİM YAPILMAZ. Belirsizken ilkini
   * seçmek, yanlış kutuyu paketletir.
   */
  const e = kalem({ saleItemId: "e", barcode: "AYNI" });
  const f = kalem({ saleItemId: "f", barcode: "AYNI" });
  kontrol("aynı rolde iki uyan → null (tahmin yok)", kalemBul([e, f], "AYNI") === null);

  kontrol("bulunamayan kod → null", kalemBul([a, b], "YOK") === null);
  kontrol("boş kod → null", kalemBul([a, b], "   ") === null);
  kontrol("kod kırpılır", kalemBul([a, b], "  222  ")?.kalem.saleItemId === "b");
  /** ⚠ BARKODU BOŞ KALEM, boş okumayla eşleşmemeli. */
  const g = kalem({ saleItemId: "g", barcode: null });
  kontrol("barkodu null olan kalem null ile eşleşmez", kalemBul([g], "") === null);
}

// --- 3) PAKETLENDİ İŞARETİ — TEYİT ŞART ------------------------------------
{
  console.log("\n3) PAKETLENEBİLİR Mİ");
  kontrol("sipariş yok → basılamaz", paketlenebilirMi(null) === false);
  kontrol(
    "teyit yok → basılamaz",
    paketlenebilirMi(siparis([kalem({ saleItemId: "a" })])) === false,
  );
  kontrol(
    "bir kalem TAM teyitli → basılabilir",
    paketlenebilirMi(siparis([kalem({ saleItemId: "a", teyitliAdet: 1 })])) === true,
  );
  /**
   * ⚠ BUGÜN TEK KALEM YETER — ölçülmüş karar, tercih değil: canlıda çok
   * kalemli sipariş YOK. Çok kalemli ilk sipariş girdiğinde bu kontrol
   * "hepsi teyitli" olarak SIKILAŞTIRILIR ve bu satır kırmızı yanarak
   * hatırlatır.
   */
  kontrol(
    "çok kalemlide bir teyit BUGÜN yeter (ölçülmüş karar)",
    paketlenebilirMi(
      siparis([
        kalem({ saleItemId: "a", teyitliAdet: 1 }),
        kalem({ saleItemId: "b" }),
      ]),
    ) === true,
  );

  /**
   * ═══ K203 (10.09.2026) — AYNI ÜRÜNDEN BİRDEN FAZLA ADET ══════════════
   * ⛔ HALİL'İN FOTOĞRAFLA BULDUĞU KUSUR: `adet: 2` olan bir kalemde TEK
   * okutma "eşleşti — paketleyebilirsiniz" diyordu. Bu, "çok kalemli
   * sipariş" (yukarıdaki ölçülmüş karar) İLE KARIŞTIRILMAZ — o KALEM
   * SAYISI sorusu, bu TEK KALEMİN İÇİNDEKİ ADET sorusu.
   */
  console.log("\n3b) AYNI ÜRÜNDEN BİRDEN FAZLA ADET (K203)");
  kontrol(
    "kalemTamTeyitliMi: adet=2, 1 okutuldu → HAYIR",
    kalemTamTeyitliMi(kalem({ saleItemId: "a", adet: 2, teyitliAdet: 1 })) === false,
  );
  kontrol(
    "kalemTamTeyitliMi: adet=2, 2 okutuldu → EVET",
    kalemTamTeyitliMi(kalem({ saleItemId: "a", adet: 2, teyitliAdet: 2 })) === true,
  );
  kontrol(
    "⭐ ASIL VAKA: adet=2, TEK okutma → PAKETLENEMEZ",
    paketlenebilirMi(
      siparis([kalem({ saleItemId: "a", adet: 2, teyitliAdet: 1 })]),
    ) === false,
    "Halil'in fotoğrafı: TEFAL MB470B, adet 2, tek okutma sonrası 'eşleşti' diyordu",
  );
  kontrol(
    "adet=2, İKİ okutma → paketlenebilir",
    paketlenebilirMi(
      siparis([kalem({ saleItemId: "a", adet: 2, teyitliAdet: 2 })]),
    ) === true,
  );
  /** ⚠ ÜÇÜNCÜ OKUTMA (fazladan) TAVANI AŞMAZ — fiziksel olarak 2 taneden fazlası yok. */
  kontrol(
    "adet=2, teyitliAdet asla adedi AŞMAZ (tavan bekçi tarafında değil, veri tarafında test edilir)",
    kalemTamTeyitliMi(kalem({ saleItemId: "a", adet: 2, teyitliAdet: 2 })) === true &&
      !kalemTamTeyitliMi(kalem({ saleItemId: "a", adet: 2, teyitliAdet: 1 })),
  );
}

// --- 4) RAF EKSİKLİĞİ — AKIŞ DURMAZ, SÖYLER --------------------------------
{
  console.log("\n4) RAF EKSİKLİĞİ");
  const rafli = kalem({ saleItemId: "a", rafKodu: "B-12" });
  const rafsiz = kalem({ saleItemId: "b", rafKodu: null });
  kontrol("rafsız kalem sayılır", rafiEksikOlanlar(siparis([rafli, rafsiz])).length === 1);
  kontrol("hepsi raflıysa boş", rafiEksikOlanlar(siparis([rafli])).length === 0);
  /** ⚠ RAF EKSİKLİĞİ PAKETLEMEYİ ENGELLEMEZ — bilgi, kapı değil. */
  kontrol(
    "rafsız kalem paketlemeyi ENGELLEMEZ",
    paketlenebilirMi(
      siparis([kalem({ saleItemId: "b", rafKodu: null, teyitliAdet: 1 })]),
    ) === true,
  );
}

// --- 5) EKRAN — KURALI KENDİ YAZMIYOR, ÇAĞIRIYOR ---------------------------
/**
 * ⚠ DESEN KULLANIM BLOĞUNDA ARANIR, DOSYANIN TAMAMINDA DEĞİL. Aynı kelime
 * import satırında da geçiyor; `indexOf` onu bulur ve kontrol hep yanlış
 * yere bakar (anayasa: beş kez düşülen tuzak).
 */
{
  console.log("\n5) EKRAN KURALI ÇAĞIRIYOR");
  const ekran = kaynakOku("src/app/paketle/paketleyici.tsx");
  const yorumsuz = ekran
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "")
    .replace(/^\s*\/\/.*$/gm, "");

  for (const cagri of [
    "kalemBul(",
    "paketlenebilirMi(",
    "siradakiAdim(",
    "rafiEksikOlanlar(",
    "kalemTamTeyitliMi(",
  ]) {
    kontrol(`  ${cagri} çağrılıyor`, yorumsuz.includes(cagri));
  }

  /**
   * ═══ K203 — TEYİT SAYACI ARTIYOR VE `adet`TE TAVANLANIYOR ═══════════
   * ⛔ SAF GÖVDEDE ADET TAVANI YOK (`kalemTamTeyitliMi` yalnız KARŞILAŞTIRIR,
   * yazmaz) — tavanlama İSTEMCİDE, `urunTeyitEt` içinde olmak ZORUNDA. Bu
   * yüzden burada bir DEĞER testi değil, KULLANIM BLOĞUNA daraltılmış bir
   * desen kontrolü var: `Math.min(` ile `.adet)` aynı artırma ifadesinde.
   */
  const teyitFonksiyonuBasi = yorumsuz.indexOf("const urunTeyitEt");
  const teyitFonksiyonuSonu = yorumsuz.indexOf(
    "const geriAl = ()",
    teyitFonksiyonuBasi,
  );
  const teyitFonksiyonuBlogu =
    teyitFonksiyonuBasi < 0 || teyitFonksiyonuSonu < 0
      ? ""
      : yorumsuz.slice(teyitFonksiyonuBasi, teyitFonksiyonuSonu);
  kontrol("teyit fonksiyonu (urunTeyitEt) bulundu", teyitFonksiyonuBlogu.length > 0);
  kontrol(
    "  ...sayaç Math.min ile TAVANLANIYOR (adete)",
    /Math\.min\([^)]*\.adet\)/.test(teyitFonksiyonuBlogu),
  );
  kontrol(
    "  ...zaten-tam durumu AYRICA işaretleniyor (fazladan okutma sessiz kalmaz)",
    teyitFonksiyonuBlogu.includes("zatenTamdi"),
  );

  /**
   * ⚠ KAMERA HER YERDE (İlke #7). Ölçüt SAYIM DEĞİL DESEN YASAĞI: çıplak
   * `<input` hiçbir yerde kalamaz — yarın eklenen kutu da yakalansın.
   */
  kontrol("çıplak <input yok — ortak bileşen kullanılıyor", !/<input[\s>]/i.test(yorumsuz));
  kontrol("BarkodGirisi iki kez kullanılıyor", (yorumsuz.match(/<BarkodGirisi/g) ?? []).length === 2);

  /**
   * ⚠ EŞLEŞMEME KIRMIZI OLAMAZ. Bu bir tercih değil, K34'ün kilitli olma
   * sebebi: eksik defterin üstünde çalışan kırmızı uyarı çoğunlukla HAKLI
   * OLARAK çalar ve kullanıcı okumadan geçmeyi öğrenir. Desen KULLANIM
   * BLOĞUNA daraltılıyor — "ESLESMEDI" kelimesi başka yerlerde de geçiyor.
   */
  const bas = yorumsuz.indexOf('adim === "ESLESMEDI"');
  const blok = bas < 0 ? "" : yorumsuz.slice(bas, bas + 400);
  kontrol("eşleşmedi dalı var", bas >= 0);
  kontrol("  ...ve NÖTR (olumsuz/uyarı değil)", blok.includes("DURUM_KUTUSU.notr"), blok.slice(0, 120));
  kontrol(
    "  ...kırmızı ya da uyarı tonu KULLANMIYOR",
    !blok.includes("DURUM_KUTUSU.olumsuz") && !blok.includes("DURUM_KUTUSU.uyari"),
  );

  /**
   * ⚠ KİLİTLİ DÜĞME SESSİZ KALMAZ (İlke #5). Koşul VE sonucu aynı desende
   * aranıyor — koşulu bırakıp metni silmek yakalanmalı.
   */
  kontrol(
    "kilitli Paketlendi düğmesi SEBEBİNİ yazıyor",
    /!paketlenebilirMi\(siparis\)[\s\S]{0,200}paketlendiKilitli/.test(yorumsuz),
  );

  /** ⚠ RAF AKIŞIN ÇIKTISI — ekranda görünmek ZORUNDA. */
  kontrol("raf kodu ekrana basılıyor", yorumsuz.includes("kalem.rafKodu"));
  kontrol("rafsız kalem ayrıca söyleniyor", yorumsuz.includes("rafGirilmemis"));
  /**
   * ⚠ "BULUNAMADI" ÜÇE AYRILIR (canlı vaka 25.08.2026, HB kargo etiketi).
   * Ekran tek cümle basıyordu ve üç apayrı sebebi yutuyordu; kullanıcı
   * hangi işi yapacağını bilemiyordu. Üç ayrı anahtar ÜÇÜ DE çizilmeli.
   */
  for (const anahtar of [
    "bulunamadiHicYok",
    "bulunamadiKargoyaVerilmis",
    "bulunamadiIptal",
  ]) {
    kontrol(`  ekran ${anahtar} çiziyor`, yorumsuz.includes(anahtar));
  }

  /**
   * ⚠ SESLİ ONAY — Halil tarifinin parçası, sessizce düşmemeli.
   *
   * ⚠ DESEN ÇAĞRI YERİNE BAĞLI, ADA DEĞİL. İlk yazımda `tonCal(` dosyanın
   * tamamında aranıyordu ve TANIM SATIRI (`function tonCal(eslesti…`) deseni
   * ayakta tutuyordu: `tonCal(true)` mutasyonu YEŞİL KALDI. Kontrol artık
   * teyit fonksiyonunun gövdesine daraltılıp ARGÜMANI okuyor.
   */
  /* ⚠ PENCERE SABİT UZUNLUK DEĞİL, FONKSİYONUN SONU (29.11.2026, K385): 900 karakterlik
     pencere, fonksiyona kargo-etiketi dalı eklenince ses çağrısını dışarıda bıraktı ve
     kırmızı yandı — kod doğruydu, pencere eskimişti (anayasa: «pencere ölçülür; gövde
     büyüyünce dar pencere kör kalır»). Blok, bir sonraki eylemin (`geriAl`) tanımında biter. */
  const teyitBasi = yorumsuz.indexOf("const urunTeyitEt");
  const teyitSonu = teyitBasi < 0 ? -1 : yorumsuz.indexOf("const geriAl = ", teyitBasi);
  const teyitBloku = teyitBasi < 0 || teyitSonu < 0 ? "" : yorumsuz.slice(teyitBasi, teyitSonu);
  kontrol("teyit fonksiyonu bulundu", teyitBasi >= 0 && teyitSonu > teyitBasi);
  /* ⚠ SES ÖLÇÜTÜ ÜRÜN EŞLEŞMESİ BÖLGESİNDE (29.11.2026, K385): fonksiyonun başına kargo-etiketi
     dalı eklendi ve orada BİLİNÇLİ sabit `tonCal(false)` var (eksik ürünle etiket = her zaman
     hata sesi). İlk eşleşmeyi alan ölçüt onu buldu ve «sabit argüman» diye kırmızı yandı.
     Ölçtüğümüz şey ÜRÜN okutmasının sesi: bölge `kalemBul(`dan başlar; yoksa ölçüt kırmızı. */
  const urunBolgesiBasi = teyitBloku.indexOf("kalemBul(");
  kontrol("ürün eşleşmesi bölgesi bulundu", urunBolgesiBasi >= 0);
  const sesCagrisi = urunBolgesiBasi < 0 ? null : teyitBloku.slice(urunBolgesiBasi).match(/tonCal\(([^)]*)\)/);
  kontrol("sesli onay teyit anında çağrılıyor", sesCagrisi !== null);
  kontrol(
    "  ...argümanı SABİT DEĞİL (eşleşme sonucuna bağlı)",
    sesCagrisi !== null && !/^(true|false)$/.test(sesCagrisi[1].trim()),
    sesCagrisi?.[1],
  );

  /**
   * ═══ K203 — ÜÇ MESAJ ÜÇÜNÜN DE EKRANDA ÇİZİLDİĞİ ═══════════════════════
   * ⛔ Tek "eşleşti" cümlesi HER durumda basılırsa (adet fark etmeksizin)
   * kusurun kendisi geri gelir. Üç sözlük anahtarının üçü de kullanım
   * bloğunda geçmeli — ve bloğun İÇİNDE, dosyanın herhangi bir yerinde değil.
   */
  /**
   * ⚠ ÇAPA "adim === "ESLESTI"" DEĞİL — bu dize dosyada İKİ kez geçiyor
   * (rozet rengi + mesaj bloğu). Rozet dalı BİRİNCİ eşleşme; mesaj bloğu
   * kendine özgü bir dize taşıyor (`&& sonTeyitDetay`) ve çapa ona bağlandı.
   */
  const eslestiBlokBasi = yorumsuz.indexOf('adim === "ESLESTI" && sonTeyitDetay');
  const eslestiBlok =
    eslestiBlokBasi < 0 ? "" : yorumsuz.slice(eslestiBlokBasi, eslestiBlokBasi + 700);
  kontrol("ESLESTI bloğu bulundu", eslestiBlok.length > 0);
  for (const anahtar of ["eslesti", "eslestiDevamEdiyor", "eslestiZatenTam"]) {
    kontrol(`  ...${anahtar} bu blokta çiziliyor`, eslestiBlok.includes(`t("${anahtar}")`) || eslestiBlok.includes(`t("${anahtar}",`));
  }
  /** ⚠ ÜÇ SÖZLÜK ANAHTARI DA DOLU — boş kalan bir cümle sessiz bir boşluk üretir. */
  const paketSozlukK203 = (
    JSON.parse(kaynakOku("messages/tr.json")) as { Paketle: Record<string, string> }
  ).Paketle;
  for (const anahtar of ["eslesti", "eslestiDevamEdiyor", "eslestiZatenTam"]) {
    kontrol(
      `  ${anahtar} sözlükte dolu`,
      typeof paketSozlukK203[anahtar] === "string" && paketSozlukK203[anahtar].length > 10,
    );
  }
  kontrol(
    "eslestiDevamEdiyor KAÇ TANE KALDIĞINI söylüyor ({kalan})",
    (paketSozlukK203.eslestiDevamEdiyor ?? "").includes("{kalan}"),
  );

  /** ⚠ SATIR GÖSTERİMİ: kısmi teyit tam teyitle AYNI RENK olamaz (bitti yanılgısı). */
  /** ⚠ PENCERE ÖLÇÜLDÜ: fonksiyonun tamamı (rakam kutusuna kadar) ~1700 karakter. */
  const kalemSatiriBasi = yorumsuz.indexOf("function KalemSatiri");
  const kalemSatiriBlogu =
    kalemSatiriBasi < 0 ? "" : yorumsuz.slice(kalemSatiriBasi, kalemSatiriBasi + 2200);
  kontrol(
    "KalemSatiri tam/kısmi teyidi AYRI renklerle çiziyor",
    /DURUM_KUTUSU\.olumlu/.test(kalemSatiriBlogu) &&
      /DURUM_KUTUSU\.bilgi/.test(kalemSatiriBlogu) &&
      kalemSatiriBlogu.includes("kalemTamTeyitliMi("),
  );
  kontrol(
    "adet kutusu okutulan/toplam ORANI gösteriyor (teyitliAdet)",
    kalemSatiriBlogu.includes("kalem.teyitliAdet") && kalemSatiriBlogu.includes("kalem.adet"),
  );
}

// --- 6) SUNUCU EYLEMİ — SÜZGEÇ ÇAĞRI YERİNDE -------------------------------
{
  console.log("\n6) SUNUCU EYLEMİ");
  const eylem = kaynakOku("src/app/paketle/actions.ts");
  const yorumsuz = eylem.replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");

  /**
   * ⚠ İPTALLİ VE KARGOYA VERİLMİŞ SATIŞ PAKETLENMEZ — ve süzgeç SORGUNUN
   * YANINDA yazılı olmalı: sabite saklanmış bir süzgeci `iptal:bekci`
   * göremiyor, ve bir bekçinin göremediği süzgeç silindiğinde de görünmez.
   */
  /**
   * ⚠ ÖLÇÜT 27.08.2026'DA GÜNCELLENDİ — SUSTURULMADI, ESKİDİĞİ İÇİN.
   * Eskiden çıplak `shippedAt: null` aranıyordu ve gerekçesi yukarıda yazılı:
   * "sabite saklanmış süzgeci bekçi göremez". O gerekçe `iptalTarihi` için
   * HÂLÂ GEÇERLİ ve o koşul hâlâ çağrı yerinde duruyor.
   *
   * Kargo koşulu ise K60'ta tek gövdeye taşındı (`lib/kargo-bekleyen.ts`) —
   * çünkü aynı soruyu ALTI yer soruyordu ve biri düzeltilince ötekiler eski
   * kuralla kalmıştı; görev kutusu hâlâ 5599 gösteriyordu. Yani burada
   * sabit, bekçiyi kör etmek için değil, **beş okuyucunun ayrışmasını
   * engellemek** için var — ve kendi bekçisi de var:
   * `kargo-bekleyen:dogrula` hem gövdenin içeriğini hem her okuyucunun onu
   * kullandığını ölçüyor.
   */
  kontrol("kargo bekleyen süzgeci sorguda", /\.\.\.KARGO_BEKLEYEN/.test(yorumsuz));
  kontrol("iptalTarihi süzgeci sorguda", /iptalTarihi:\s*null/.test(yorumsuz));
  kontrol("izin isteniyor", /yetkiIste\("stok\.gor"\)/.test(yorumsuz));
  /** ⚠ RAF OKUNMADAN bu ekranın varlık sebebi kalmaz. */
  kontrol("raf (location) seçiliyor", /location:\s*\{\s*select/.test(yorumsuz));
  /** ⚠ TEYİT SUNUCUDAN GELMEZ — okutularak kurulur. */
  kontrol("kalemler teyitsiz doğar (sayaç sıfır)", /teyitliAdet:\s*0/.test(yorumsuz));
  /**
   * ⚠ İKİNCİ YAZMA YOLU AÇILMADI: paketlendi izi tek yerde.
   *
   * ⛔ ÖLÇÜT K90'DA GENİŞLETİLDİ — VE BU BİR REFAKTÖRÜN KÖRLEŞTİRDİĞİ
   * YASAKTI. İz ortak gövdeye taşınınca (`izYaz`) bu satır hâlâ YEŞİL
   * yanıyordu ama artık hiçbir şeyi yasaklamıyordu: buraya `izYaz(`
   * eklenseydi ikinci yazma yolu sessizce açılırdı.
   * _(Anayasa: "iyi bir refaktör bekçiyi kör etmemeli" — düzeltirken
   * sorulacak ek soru: bu değişiklik hangi bekçinin aradığı izi siliyor?)_
   */
  kontrol(
    "paketlendi izi BURADA yazılmıyor (tek kapı korunuyor)",
    !yorumsuz.includes("auditLog.create") && !yorumsuz.includes("izYaz("),
  );
  /**
   * ⚠ SEBEP ÖLÇÜLÜR, TAHMİN EDİLMEZ. "Hiç yok" ile "var ama listede değil"
   * ancak SÜZGEÇSİZ ikinci bir aramayla ayrılır. Desen TİPE değil DÖNÜŞE
   * bağlı: birlik tanımı (${"durum: HIC_YOK"} gibi) dosyada zaten geçiyor
   * ve dönüş silinse bile ayakta kalırdı.
   */
  for (const donus of [
    `return { durum: "HIC_YOK" }`,
    `return { durum: "KARGOYA_VERILMIS"`,
    `return { durum: "IPTAL"`,
  ]) {
    kontrol(`  sunucu ${donus.slice(9, 40)} döndürüyor`, yorumsuz.includes(donus));
  }
  kontrol(
    "sebep ÖLÇÜLÜYOR — süzgeçsiz ikinci arama var",
    yorumsuz.includes("const disarida = await prisma.sale.findFirst"),
  );
  /**
   * ⚠ DESEN "where" BLOĞUNA DARALTILIYOR. İlk yazımda 240 karakterlik bir
   * pencereye bakıyordu ve KIRMIZI yandı — çünkü ikinci sorgu o alanları
   * SEÇİYOR (sebebi ayırt etmek için), SÜZMÜYOR. Kontrol doğru şeye
   * bakmıyordu; ölçüt düzeltildi, kod değil.
   */
  kontrol(
    "  ...ve o aramanın WHERE bloğu süzgeçsiz",
    (() => {
      const bas = yorumsuz.indexOf("const disarida");
      if (bas < 0) return false;
      const wBas = yorumsuz.indexOf("where:", bas);
      const sSon = yorumsuz.indexOf("select:", wBas);
      if (wBas < 0 || sSon < 0) return false;
      const wBlok = yorumsuz.slice(wBas, sSon);
      return !wBlok.includes("shippedAt") && !wBlok.includes("iptalTarihi");
    })(),
  );

  /** ⚠ MESAJ, KULLANICININ YAPACAĞI İŞİ ADIYLA SÖYLEMELİ (İlke #5). */
  const paketSozluk = (
    JSON.parse(kaynakOku("messages/tr.json")) as {
      Paketle: Record<string, string>;
    }
  ).Paketle;
  for (const anahtar of [
    "bulunamadiHicYok",
    "bulunamadiKargoyaVerilmis",
    "bulunamadiIptal",
  ]) {
    kontrol(
      `  ${anahtar} sözlükte ve dolu`,
      typeof paketSozluk[anahtar] === "string" && paketSozluk[anahtar].length > 20,
    );
  }
  kontrol(
    "HIC_YOK mesajı GÖNDERİ NUMARASI eksikliğini adıyla anıyor",
    (paketSozluk.bulunamadiHicYok ?? "").toLowerCase().includes("gönderi numarası"),
  );
  /** ⚠ ÜÇ SEBEBİ YUTAN ESKİ TEK CÜMLE GERİ GELMEMELİ. */
  kontrol(
    "eski tek cümle sözlükten kalktı",
    !("siparisBulunamadi" in paketSozluk),
  );

  /**
   * ═══ BEŞİNCİ HÂL — KOD BİR ÜRÜN (K240, 23.09.2026) ═══════════
   * ⛔ VAKA: kullanıcı ürün barkodunu `/paketle`de okuttu, ekran "böyle
   * sipariş yok" dedi. Cümle teknik olarak doğruydu ama SİSTEM O KODU
   * TANIYOR — `/okut` ürünü buluyor — ve defterde o ürünü bekleyen AÇIK
   * sipariş de var (ölçüldü: `11634062753`). "Tanımadım" ile "tanıdım ama
   * bu başka bir şey" aynı cümleye sıkışınca kullanıcı kodu yeniden okutuyor;
   * oysa yapılacak iş kargo etiketini okutmak ya da o siparişi açmaktı.
   */
  kontrol(
    "sunucu ÜRÜN KODU hâlini DÖNDÜRÜYOR (tip tanımı yetmez)",
    /return \{\s*durum: "URUN_KODU"/.test(yorumsuz),
  );
  /**
   * ⚠ ÇÖZÜM ORTAK GÖVDEDEN: bu ekran kendi arama kuralını kurarsa `/okut`
   * ile `/paketle` aynı kodu farklı görür (İlke #10 · dört kod rolü).
   */
  kontrol(
    "  ...ürün çözümü ORTAK gövdeden (kendi sorgusunu kurmuyor)",
    /kodlaVaryantCoz\(temiz, \{ pasifDahil: true \}\)/.test(yorumsuz) &&
      !/productVariant\.findFirst/.test(yorumsuz),
  );
  /**
   * ⚠ ÖNERİLEN SİPARİŞ PAKETLENEBİLİR OLMALI: kargoya verilmiş ya da
   * iptal bir siparişi önermek, kullanıcıyı yapamayacağı işe yollardı.
   * ⚠ `indexOf` − 1 döndürür; VARLIK ayrıca kapılanıyor (anayasa).
   */
  kontrol(
    "  ...önerilen siparişler KARGOYA VERİLMEMİŞ ve İPTALSİZ",
    (() => {
      const bas = yorumsuz.indexOf("prisma.sale.findMany");
      if (bas < 0) return false;
      const son = yorumsuz.indexOf("take: URUN_SIPARIS_TAVANI", bas);
      if (son < 0) return false;
      const blok = yorumsuz.slice(bas, son);
      /**
       * ⛔ ÇIPLAK `shippedAt: null` YASAK — küme ORTAK gövdeden gelir
       * (K60). Bunu `kargo-bekleyen:dogrula` push anında yakaladı; ölçüt
       * burada da açıkça duruyor ki aynı hata bir daha yazılmasın.
       */
      return (
        blok.includes("iptalTarihi: null") &&
        blok.includes("...KARGO_BEKLEYEN") &&
        !/shippedAt:\s*null/.test(blok)
      );
    })(),
  );
  /** ⚠ SESSİZ KESME YOK: tavanı aşan varsa ekran bunu SÖYLER. */
  kontrol(
    "  ...tavan aşılırsa 'daha var' bildiriliyor",
    /dahaVar: siparisler\.length > URUN_SIPARIS_TAVANI/.test(yorumsuz),
  );

  for (const anahtar of ["urunKoduOkundu", "urunKoduSiparisVar", "urunKoduSiparisYok"]) {
    kontrol(
      `  ${anahtar} sözlükte ve dolu`,
      typeof paketSozluk[anahtar] === "string" && paketSozluk[anahtar].length > 20,
    );
  }
  kontrol(
    "  mesaj NE YAPILACAĞINI söylüyor (kargo etiketi)",
    (paketSozluk.urunKoduOkundu ?? "").toLowerCase().includes("kargo etiketi"),
  );

  /** ⛔ GÖVDE ÇALIŞIP EKRAN ÇİZMEZSE HİÇBİR ŞEY DEĞİŞMEZ (K121 dersi). */
  {
    const urunEkrani = kaynakOku("src/app/paketle/paketleyici.tsx")
      .replace(/\{\/\*[\s\S]*?\*\/\}/g, " ")
      .replace(/\/\*[\s\S]*?\*\//g, " ");
    kontrol(
      "ekran ÜRÜN KODU dalını AYRI çiziyor",
      /bulunamadi\?\.durum === "URUN_KODU"/.test(urunEkrani),
    );
    kontrol(
      "  ...önerilen sipariş TIKLANABİLİR (aramayı yeniden koşuyor)",
      /onClick=\{\(\) => siparisAra\(x\.siparisKodu \?\? ""\)\}/.test(urunEkrani),
    );
  }
}

// --- 8) KÖPRÜ: /okut → /paketle, TEK YÖNLÜ ---------------------------------
/**
 * ⚠ KÖPRÜ YALNIZ SİPARİŞ DALINDA. Kod bir ÜRÜN çıktığında yönlendirmeli
 * paketlemeye geçmek anlamsız: bir ürünün üç açık siparişi olabilir ve
 * hangisinin paketleneceğini sistem BİLEMEZ. Ürün dalında düğme göstermek,
 * sistemin bilmediği bir seçimi kendi yapması olurdu.
 *
 * ⚠ VE TEK YÖNLÜ. /paketle içinden /okut a dönüş düğmesi açılmaz — akışın
 * ortasında ölçüm ekranına düşen bir teyit okuması, kova karışmasını arka
 * kapıdan geri getirirdi (mimar kararı 25.08.2026).
 */
{
  console.log("");
  console.log("8) KÖPRÜ — TEK YÖNLÜ, YALNIZ SİPARİŞ DALINDA");
  const okuyucu = kaynakOku("src/app/okut/okuyucu.tsx");
  const oY = okuyucu
    .replace(/[/][*][^]*?[*][/]/g, "")
    .replace(/[{][/][*][^]*?[*][/][}]/g, "");

  const kopruSayisi = oY.split("/paketle?kod=").length - 1;
  kontrol("köprü düğmesi var", kopruSayisi >= 1);
  /** ⚠ TEK YERDE: ikinci bir kopya, biri bozulunca ötekini ayakta bırakır. */
  kontrol("  ...ve TEK yerde", kopruSayisi === 1, kopruSayisi);

  /**
   * ⚠ KONUM SINANIYOR, VARLIK DEĞİL. Desen dosyanın herhangi bir yerinde
   * olabilir; asıl soru HANGİ DALDA olduğu. Sipariş dalı
   * "siparisBulundu" ile başlıyor, ürünsüz dal "siparistteYokBaslik" ile.
   */
  const satisDali = oY.indexOf("t(" + JSON.stringify("siparisBulundu") + ")");
  const urunsuzDal = oY.indexOf("siparistteYokBaslik");
  const kopru = oY.indexOf("/paketle?kod=");
  kontrol("sipariş dalı bulundu", satisDali >= 0);
  kontrol("ürünsüz dal bulundu", urunsuzDal >= 0);
  kontrol(
    "köprü SİPARİŞ dalının İÇİNDE",
    satisDali >= 0 && urunsuzDal > satisDali && kopru > satisDali && kopru < urunsuzDal,
    { satisDali, kopru, urunsuzDal },
  );

  /** ⚠ ADRESLE GELEN KOD, ELLE OKUTULANLA AYNI KAPIDAN GİRER. */
  const sayfa = kaynakOku("src/app/paketle/page.tsx");
  const sY = sayfa.replace(/[/][*][^]*?[*][/]/g, "");
  kontrol("?kod= aynı arama işlevinden geçiyor", sY.includes("paketlemeIcinAra("));
  kontrol("  ...ve searchParams okunuyor", sY.includes("searchParams"));

  /** ⚠ TERS YÖN AÇILMAMALI. */
  const ekranY = kaynakOku("src/app/paketle/paketleyici.tsx")
    .replace(/[/][*][^]*?[*][/]/g, "")
    .replace(/[{][/][*][^]*?[*][/][}]/g, "");
  kontrol(
    "KÖPRÜ TEK YÖNLÜ — /paketle içinden /okut a bağlantı YOK",
    !ekranY.includes("href=" + JSON.stringify("/okut")) &&
      !ekranY.includes(`href={` + JSON.stringify("/okut")),
  );
}

/**
 * ============================================================================
 *  RAF DOĞRULAMASI — OKUT-AL (K50 ⑤)
 * ----------------------------------------------------------------------------
 *  ⛔ İKİ KURAL BİRDEN SINANIR VE İKİSİ DE "YAPMAMA" İDDİASIDIR:
 *    ① raf okuması bir kalemi TEYİTLİ YAPMAZ  (raf = KONUM, adet değil)
 *    ② raf okuması akışı DURDURMAZ            (nötr bilgi)
 *  "Dokunmuyor" iddiası da bir davranıştır ve dokunan bir mutasyonla
 *  sınanmadıkça doğru sayılmaz. _(Anayasa, 25.08.2026.)_
 * ============================================================================
 */
{
  console.log("\nRAF DOĞRULAMASI (K50 ⑤)");

  const K = (ek: Partial<PaketKalemi>): PaketKalemi => ({
    saleItemId: "s1",
    variantId: "v1",
    urunAdi: "Ürün",
    varyantAdi: null,
    sku: "SKU1",
    companySku: "F1",
    barcode: "111",
    adet: 1,
    rafKodu: "RAF-SLN1-1",
    teyitliAdet: 0,
    gorselUrl: null,
    gorselKaynak: null,
    ...ek,
  });

  const kalemler = [
    K({}),
    K({ saleItemId: "s2", sku: "SKU2", companySku: "F2", barcode: "222" }),
    K({
      saleItemId: "s3",
      sku: "SKU3",
      companySku: "F3",
      barcode: "333",
      rafKodu: "RAF-SLN2-3",
    }),
    /** ⚠ RAFI GİRİLMEMİŞ KALEM — ayrımın öteki yakası. */
    K({ saleItemId: "s4", sku: "SKU4", companySku: "F4", barcode: "444", rafKodu: null }),
    /**
     * ⚠ RAF KODU BOŞ DİZE — `null`DAN AYRI BİR HÂL VE BİLEREK BURADA.
     * Bu satır olmadan "boş kod eşleşmiyor" kapısı ÖLÇÜLEMİYORDU: mutasyon
     * kapıyı kaldırıyor, hiçbir kalemin raf kodu boş olmadığı için davranış
     * değişmiyor ve bekçi yeşil kalıyordu.
     */
    K({ saleItemId: "s5", sku: "SKU5", companySku: "F5", barcode: "555", rafKodu: "" }),
  ];

  kontrol(
    "rafı okunan kalemler bulunuyor",
    (() => {
      const r = rafKarari(kalemler, "RAF-SLN1-1");
      return r.tur === "RAFTA_VAR" && r.kalemler.length === 2;
    })(),
  );
  kontrol(
    "başka rafın kalemi karışmıyor",
    (() => {
      const r = rafKarari(kalemler, "RAF-SLN2-3");
      return r.tur === "RAFTA_VAR" && r.kalemler[0].saleItemId === "s3";
    })(),
  );
  /** ⚠ SİPARİŞTE OLMAYAN RAF BİR HÜKÜM DEĞİL — bilgi. */
  kontrol(
    "siparişte olmayan raf → RAFTA_YOK",
    rafKarari(kalemler, "RAF-DEPO9-9").tur === "RAFTA_YOK",
  );
  /**
   * ⛔ BOŞ KOD BOŞ RAFLA EŞLEŞMEZ. Eşleşseydi yeri bilinmeyen ürün
   * "bu raftaymış" gibi görünürdü.
   */
  /**
   * ⛔ BOŞ OKUMA, RAF KODU BOŞ OLAN KALEMLE DE EŞLEŞMEZ.
   * Örnekte `s5`in raf kodu `""` — kapı kalkarsa boş okuma onu bulur ve
   * "bu raftasınız" der. Yeri belli olmayan ürün, bir rafta gösterilmiş
   * olurdu.
   */
  kontrol("boş kod hiçbir şeyle eşleşmiyor", rafKarari(kalemler, "  ").tur === "RAFTA_YOK");
  kontrol(
    "  ...raf kodu BOŞ DİZE olan kalem de eşleşmiyor",
    rafKarari(kalemler, "").tur === "RAFTA_YOK",
  );
  kontrol(
    "rafı `null` olan kalem EŞLEŞMİYOR",
    (() => {
      const r = rafKarari(kalemler, "RAF-SLN1-1");
      return (
        r.tur === "RAFTA_VAR" && !r.kalemler.some((k) => k.saleItemId === "s4")
      );
    })(),
  );
  /**
   * ⭐ TEYİTLİ KALEM DE DÖNER: aynı rafa ikinci kez uğrayan operatöre
   * "burada bir şey yok" demek yanlış olurdu.
   */
  kontrol(
    "teyitli kalem de rafta GÖRÜNÜYOR",
    (() => {
      const t = kalemler.map((k) =>
        k.saleItemId === "s1" ? { ...k, teyitliAdet: k.adet } : k,
      );
      const r = rafKarari(t, "RAF-SLN1-1");
      return r.tur === "RAFTA_VAR" && r.kalemler.length === 2;
    })(),
  );

  /* ═══ EKRAN — İKİ "YAPMAMA" İDDİASI ═════════════════════════════════ */
  const pEkran = kaynakOku("src/app/paketle/paketleyici.tsx");
  const pY = pEkran
    .replace(/\/\*[\s\S]*?\*\//g, "")
    .replace(/\{\/\*[\s\S]*?\*\/\}/g, "");

  kontrol("ekran SAF gövdeyi çağırıyor", /rafKarari\(siparis\.kalemler,/.test(pY));

  /**
   * ⛔ ÖLÇÜT DALIN KENDİSİNE BAĞLI — dosya geneline değil.
   * Raf dalı, kalemin `teyitliAdet` sayacına ULAŞMADAN dönmeli. Dosya
   * genelinde `teyitliAdet` aransaydı ürün dalındaki (urunTeyitEt) meşru
   * kullanım mutasyonu ayakta tutardı — K203 ile alan adı değişti, ölçüt de
   * onunla birlikte güncellendi (isim değişince aynı davranış aynı pencerede
   * yeniden aranır).
   */
  const dalBas = pY.indexOf('const raf = rafKarari(');
  const dalSon = pY.indexOf("setRafNotu(null);", dalBas);
  const rafDali = dalBas < 0 || dalSon < 0 ? "" : pY.slice(dalBas, dalSon);
  kontrol("raf dalı bulunuyor", rafDali.length > 0, rafDali.length);
  /** ⚠ PENCERE ÖLÇÜLDÜ: dal ~500 karakter; büyürse bu ölçü güncellenir. */
  kontrol("  ...ve dal makul uzunlukta (kapsam kaymadı)", rafDali.length < 1200);
  kontrol(
    "① raf okuması kalemin teyitliAdet SAYACINA DOKUNMUYOR",
    rafDali.length > 0 && !/teyitliAdet/.test(rafDali),
  );
  kontrol(
    "  ...ve ürün teyidi durumuna DOKUNMUYOR",
    rafDali.length > 0 && !/setSonOkuma\(/.test(rafDali),
  );
  /** ⛔ SES DE ÇALMAZ: onay tonu "ürün eline geldi" demektir. */
  kontrol("  ...ve onay tonu ÇALMIYOR", rafDali.length > 0 && !/tonCal\(/.test(rafDali));
  /**
   * ② AKIŞ DURMAZ — raf notu ayrı bir durumda yaşıyor ve `siradakiAdim`
   * onu hiç görmüyor. Görseydi ekran raf okununca adım değiştirirdi.
   */
  kontrol(
    "② raf notu AYRI durumda (adım kararına girmiyor)",
    /const \[rafNotu, setRafNotu\]/.test(pY) &&
      !/siradakiAdim\(\{[^}]*rafNotu/.test(pY),
  );
  /** ⛔ NÖTR KUTU — yeşil "iş bitti" derdi, oysa ürün hâlâ okutulacak. */
  const notKutusu = pY.slice(pY.indexOf("{rafNotu ?"), pY.indexOf("{rafNotu ?") + 400);
  kontrol("nötr kutuda gösteriliyor (yeşil DEĞİL)",
    /DURUM_KUTUSU\.notr/.test(notKutusu) && !/DURUM_KUTUSU\.olumlu/.test(notKutusu));
  /** ⚠ Raf notu YOKSA hiç çıkmaz — sönmeyen kutu okunmaz olur. */
  kontrol("raf notu yoksa kutu HİÇ çıkmıyor", /\{rafNotu \? \(/.test(pEkran));

  const sozlukP = JSON.parse(kaynakOku("messages/tr.json")) as {
    Paketle: Record<string, string>;
  };
  /**
   * ⚠ METİN "TEYİTLENDİ" DEMEZ — "ürünü okutunca teyitlenir" der. Metin
   * teyit iddia etseydi kullanıcı ürünü okutmadan paketlerdi ve kural
   * ekranda değil yalnız kodda kalırdı.
   */
  kontrol(
    "metin teyidi ÜRÜN OKUMASINA bağlıyor",
    (sozlukP.Paketle.rafEslesti ?? "").includes("okutunca teyitlenir"),
  );
}

// --- ÜRÜN GÖRSELİ ZİNCİRİ (K376, 10.11.2026) ---------------------------
console.log("\n6) ÜRÜN GÖRSELİ — kart ADLA değil GÖZLE teyit ettirir");
{
  /**
   * ⛔ NİYE ÖLÇÜLÜYOR: kullanıcı 10.11.2026'da _«Paketlemede buraya ürün
   * görseli gelse»_ dedi. Zincir ÜÇ halkalı ve ortası en kolay düşen:
   * sorgu alanı seçer · eylem onu kaleme taşır · kart çizer. Ortadaki halka
   * kopsa görsel sessizce `undefined` gelir ve kutu hep ilk harfi gösterir —
   * hiçbir hata çıkmaz. _(Anayasa: "zincir, halkalarının varlığıyla değil
   * BAĞLANTISIYLA sınanır".)_
   */
  const gEylem = kaynakOku("src/app/paketle/actions.ts");
  const gEkran = kaynakOku("src/app/paketle/paketleyici.tsx");
  const gSayfa = kaynakOku("src/app/paketle/page.tsx");

  /** ① SORAR — varyant seçimi görsel alanlarını içeriyor. */
  kontrol("sorgu gorselUrl seçiyor", /gorselUrl: true/.test(gEylem));
  kontrol("sorgu gorselKaynak seçiyor", /gorselKaynak: true/.test(gEylem));
  /** ② TAŞIR — kaleme eşleniyor; `select` satırı tek başına yetmez. */
  kontrol(
    "kaleme gorselUrl taşınıyor",
    /gorselUrl: k\.variant\.gorselUrl/.test(gEylem),
  );
  kontrol(
    "kaleme gorselKaynak taşınıyor",
    /gorselKaynak: k\.variant\.gorselKaynak/.test(gEylem),
  );
  /** ③ ÇİZER — ve ortak bileşenle (İlke #10: aynı işlem her yerde aynı). */
  kontrol("kart ortak bileşeni kullanıyor", gEkran.includes("<UrunGorseli"));
  kontrol(
    "bileşen kalemin görselinden besleniyor",
    /url=\{kalem\.gorselUrl\}/.test(gEkran) &&
      /kaynak=\{kalem\.gorselKaynak\}/.test(gEkran),
  );
  /**
   * ⛔ "+" İLE GÖRSEL EKLEME İZNE BAĞLI — ve izin SUNUCUDA hesaplanır.
   * İstemcide hesaplanamaz; sayfa prop olarak geçirir.
   */
  kontrol(
    "izin sunucuda hesaplanıyor",
    gSayfa.includes('izinVarMi("urun.yaz")'),
  );
  kontrol(
    "izin bileşene geçiyor",
    /ekleyebilir=\{resimEkleyebilir\}/.test(gEkran),
  );
}

console.log("");
console.log("=".repeat(70));
if (kalan === 0) console.log(`TÜM KONTROLLER GEÇTİ (${gecen})`);
else {
  console.log(`${kalan} KONTROL BAŞARISIZ (${gecen + kalan} kontrolden)`);
  process.exitCode = 1;
}
console.log("");
