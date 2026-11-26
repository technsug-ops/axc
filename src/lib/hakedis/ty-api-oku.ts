import type { Currency } from "@/generated/prisma/enums";
import { basligiNormalle } from "@/lib/tablo/hucre";

import { TY_TIPLER } from "./okuyucu";
import type { HakedisSatiri } from "./model";

/**
 * ============================================================================
 *  TRENDYOL SETTLEMENTS/OTHERFINANCIALS API — SAF HESAP (K220, 19.09.2026)
 * ----------------------------------------------------------------------------
 *  Veritabanına GİTMEZ, ağa çıkmaz. Girdi: `/settlements` ve
 *  `/otherfinancials` uçlarının HAM JSON kayıtları (ikisinin de gövde şekli
 *  BİREBİR AYNI — resmî dokümandan doğrulandı, 19.09.2026). Çıktı Excel
 *  okuyucusuyla AYNI `HakedisSatiri` — bundan sonraki her şey (eşleştirme,
 *  yazım) kaynağın Excel mi API mi olduğunu bilmez.
 *
 *  ⭐ TUTAR İŞARETİ — CANLI VERİYLE ÖLÇÜLDÜ (19.09.2026):
 *  `sellerRevenue` DOLUYSA (sipariş bazlı satırlar) o kullanılır ve yönü
 *  `credit`/`debt`ten gelir: `credit > 0` → GELİR (+), `debt > 0` → GİDER (−).
 *      Satış      credit=2300 debt=0   sellerRevenue=1960,75 → +1960,75
 *      İade       credit=0 debt=859    sellerRevenue=687,20  → −687,20
 *      Kupon      credit=0 debt=15     sellerRevenue=12,30   → −12,30
 *      KuponİptalcCredit=5,5 debt=0    sellerRevenue=4,40    → +4,40
 *  `sellerRevenue` BOŞSA (sipariş dışı: Stopaj/Kargo Fatura/Platform Hizmet)
 *  komisyon zaten yok, ham `credit − debt` kullanılır (aynı yön kuralı).
 *
 *  ⭐ GERÇEK "ÖDENDİ" SİNYALİ: `paymentOrderId` DOLUYSA para gerçekten
 *  ödenmiş demektir (canlı ölçüm: son 15 günde 177/177 boş, 60-105 gün
 *  önce 165/165 · 123/123 dolu).
 *
 *  ⛔ AMA "NE ZAMAN ÖDENDİ" SORUSUNU `paymentDate` CEVAPLAMIYOR — ÇÜRÜTÜLDÜ
 *  21.09.2026 (K223). Buraya şöyle yazılmıştı ve YANLIŞTI:
 *
 *      "`paymentDate` bu durumda gerçek ödeme günüdür"
 *
 *  ⚠ ESKİ GEREKÇE SİLİNMİYOR (anayasa kuralı): iddia makul görünüyordu,
 *  çünkü alan ödenmiş kayıtlarda DOLU geliyor ve adı da öyle diyor. Ama alanın
 *  ADI, içeriğinin NE OLDUĞUNU söylemez. Ölçüm şunu gösterdi — `paymentDate`
 *  ödendikten SONRA da kalemin KENDİ VADESİNİ taşıyor, ödeme gününü değil:
 *
 *      emir 76313675 · 112 kalem · ₺205.691,63
 *        GERÇEK ödeme günü          2026-08-11   (TEK gün)
 *        `paymentDate`ten yazılan   10·11·17·18·19·20·22·23·24·25 Ağu + 3 Eyl
 *
 *  Bir ödeme emri = BİR ödeme günü. Kalem başına vade yazılınca tek bir ödeme
 *  nakit takviminde on bir güne dağıldı. Ölçüldü: 91 ödeme emrinin 91'i de
 *  yanlıştı (4946 kalem), sapma −6 … +27 gün.
 *
 *  ⭐ GERÇEK ÖDEME GÜNÜ `PaymentOrder` KAYDINDADIR — emir başına tek satır,
 *  `/otherfinancials?transactionType=PaymentOrder` ucundan gelir ve
 *  `paymentDate` = `transactionDate` = o emrin ödendiği an. Bu kayıtlar
 *  KALEM OLARAK YAZILMAZ (emrin TOPLAMINI taşırlar, parayı ikinci kez
 *  sayarlardı) — yalnız TARİHİ için okunurlar.
 *
 *  ⛔ VE GÜN BİLİNMİYORSA KALEM ÖDENMİŞ YAZILMAZ. Vadeyi ödeme günü diye
 *  yazmak, sistemin bilmediği bir şeyi uydurmasıdır; `null` bir eksiklik
 *  değil BEYANDIR ("bu emrin günü henüz elimde yok"). Sonraki koşumda emir
 *  tarama penceresine girince kendiliğinden dolar.
 * ============================================================================
 */

/** `/settlements` ve `/otherfinancials`in ORTAK gövdesi. */
export type TyFinansKaydi = {
  id: string | number;
  transactionType: string;
  barcode?: string | null;
  debt?: number | null;
  credit?: number | null;
  sellerRevenue?: number | null;
  orderNumber?: string | null;
  paymentOrderId?: number | null;
  paymentDate?: number | null;
  /**
   * `PaymentOrder` kayıtlarında ödemenin gerçekleştiği an (ölçüldü 21.09.2026:
   * 36/36 kayıtta `paymentDate` ile AYNI değer). Sipariş satırlarında yok.
   */
  transactionDate?: number | null;
  currency?: string | null;
  /**
   * K384 — Trendyol'un satıra yazdığı açıklama. Sipariş dışı kalemde kalemin NE
   * olduğunu yalnız bu söyler: aynı «Tedarikçi Faturası» tipi bir gün «TZM Tazmin
   * Faturası», bir gün «MP Kargo İtiraz İade Faturası» taşıyor (ölçüldü 26.11.2026).
   */
  description?: string | null;
};

/**
 * K384 — açıklama `rawRow`a bu ayraçla eklenir ve AYNI dosyadaki `hamdanAciklama`
 * ile geri okunur (yazan ile okuyan tek gövde; ayraç iki yerde yazılmaz).
 * ⛔ Açıklama `rawType`a KONMAZ: `rawType` satır anahtarının parçası, Excel'den
 * gelmiş aynı kayıt ikinci kez yazılırdı.
 */
export const ACIKLAMA_AYRACI = " ¦ ";

export function hamdanAciklama(rawRow: string | null | undefined): string | null {
  if (!rawRow) return null;
  const i = rawRow.indexOf(ACIKLAMA_AYRACI);
  if (i < 0) return null;
  const a = rawRow.slice(i + ACIKLAMA_AYRACI.length).trim();
  return a === "" ? null : a;
}

/** Sipariş no'suna bağlı, `/settlements` ucundan gelen satır tipleri. */
export const TY_API_SIPARIS_TIPLERI = [
  "Sale",
  "Return",
  "Discount",
  "DiscountCancel",
  "Coupon",
  "CouponCancel",
  "TyDiscount",
  "TyDiscountCancel",
  "TyCoupon",
  "TyCouponCancel",
] as const;

/**
 * Sipariş dışı, `/otherfinancials` ucundan gelen satır tipleri.
 * ⛔ `PaymentOrder` ve `CommissionAgreementInvoice` BİLEREK DIŞARIDA:
 * ikisi de `/settlements`teki satırların TOPLAMINI ikinci kez anlatıyor
 * (ölçüldü 19.09.2026) — kalem olarak yazılsalar parayı İKİ KEZ sayardık.
 */
export const TY_API_SIPARIS_DISI_TIPLERI = [
  "Stoppage",
  "DeductionInvoices",
  /**
   * K384 (26.11.2026) — Trendyol'un BİZE ödediği sipariş dışı kalemler. Çekim
   * bunları hiç istemiyordu; ödeme emrine giriyor, deftere girmiyordu. 200 günlük
   * ölçüm: «Tedarikçi Faturası» 6 kayıt (TZM Tazmin ₺1.184 · kargo itiraz iadesi ·
   * kurumsal kampanya faturası) · «Tahsilat Fişi» 1 kayıt (₺700). Hepsi alacak.
   * `CashAdvance` · `WireTransfer` · `FinancialItem` aynı pencerede 0 kayıt;
   * `SupplierFinance` uç 400 dönüyor (tip adı kabul edilmiyor). Yarın başka bir
   * tip doğarsa bunu ödeme emri mutabakatı söyler (`odemeEmriMutabakati`).
   */
  "ReturnInvoice",
  "IncomingTransfer",
] as const;

function paraBirimiCoz(ham: string | null | undefined): Currency {
  return ham?.trim().toUpperCase() === "EUR" ? "EUR" : "TRY";
}

/**
 * Tek bir API kaydını `HakedisSatiri`ye çevirir.
 * `satirNo` Excel'deki gibi anlamlı değil (API'de "satır" yok) — 0 sabit.
 */
/** Ödeme emri no → o emrin GERÇEK ödendiği an. */
export type OdemeEmriGunleri = ReadonlyMap<string, Date>;

/**
 * `PaymentOrder` ham kayıtlarından emir no → gerçek ödeme günü haritası kurar.
 *
 * ⚠ TARİH ALANI İKİ ADLA GELİYOR ve ölçümde ikisi de AYNI değeri taşıyordu
 * (36/36 kayıtta `paymentDate === transactionDate`). Yine de ikisi de okunur:
 * birinin boş geldiği bir kayıt varsa öteki kurtarır — ve JSON boş alanı hiç
 * göndermeyebilir (alan kümesi tek kayıttan okunmaz kuralı).
 *
 * ⛔ GEÇERSİZ TARİH SESSİZCE GEÇMEZ: `new Date(bozuk)` `Invalid Date` üretir
 * ve veritabanına kadar gider. Kapı okuma anında kurulur.
 */
export function odemeEmriGunleriniCoz(
  kayitlar: readonly TyFinansKaydi[],
): Map<string, Date> {
  const harita = new Map<string, Date>();
  for (const k of kayitlar) {
    const emirNo =
      k.paymentOrderId !== null && k.paymentOrderId !== undefined
        ? String(k.paymentOrderId)
        : String(k.id ?? "");
    if (emirNo === "" || emirNo === "null" || emirNo === "undefined") continue;
    const ham = k.paymentDate ?? k.transactionDate;
    if (ham === null || ham === undefined) continue;
    const t = new Date(ham);
    if (Number.isNaN(t.getTime())) continue;
    harita.set(emirNo, t);
  }
  return harita;
}

export function tyApiSatiriniOku(
  kayit: TyFinansKaydi,
  /**
   * Ödeme emri günleri. VERİLMEZSE hiçbir kalem ödenmiş yazılmaz — çünkü
   * ödeme gününü bilmiyoruz ve vadeyi ödeme günü diye yazmak uydurmadır.
   */
  odemeGunleri?: OdemeEmriGunleri,
): HakedisSatiri {
  const credit = kayit.credit ?? 0;
  const debt = kayit.debt ?? 0;
  const yon = credit > 0 ? 1 : -1;
  const tutar = kayit.sellerRevenue !== null && kayit.sellerRevenue !== undefined
    ? yon * kayit.sellerRevenue
    : credit - debt;

  const odendi = kayit.paymentOrderId !== null && kayit.paymentOrderId !== undefined;
  /** Vade — TY'nin kendi bildirdiği tahmin; ödendikten sonra da değişmiyor. */
  const vade = kayit.paymentDate !== null && kayit.paymentDate !== undefined
    ? new Date(kayit.paymentDate)
    : null;
  /**
   * ⛔ ÖDEME GÜNÜ VADEDEN OKUNMAZ — emrin kendi kaydından gelir (K223).
   * Emir bilinmiyorsa `null`: "ödendi ama gününü bilmiyorum" hâli, sonraki
   * koşumda dolar. Vadeyi buraya yazmak tek ödemeyi günlere dağıtıyordu.
   */
  const odemeGunu =
    odendi && odemeGunleri
      ? odemeGunleri.get(String(kayit.paymentOrderId)) ?? null
      : null;

  return {
    externalId: String(kayit.id),
    kod: TY_TIPLER[basligiNormalle(kayit.transactionType)] ?? "DIGER",
    hamTip: kayit.transactionType,
    siparisNo: kayit.orderNumber ?? null,
    tutar,
    paraBirimi: paraBirimiCoz(kayit.currency),
    /** Vade: rapordaki gibi TY'nin kendi bildirdiği tarih — TAHMİN olsa da. */
    vadeTarihi: vade,
    /** Ödeme: emrin GERÇEK günü; bilinmiyorsa null (vade YAZILMAZ). */
    odemeTarihi: odemeGunu,
    urunKodu: kayit.barcode ?? null,
    satirNo: 0,
    ham:
      `${kayit.transactionType} · ${kayit.orderNumber ?? "-"} · ${tutar}` +
      (kayit.description?.trim() ? ACIKLAMA_AYRACI + kayit.description.trim() : ""),
  };
}

/**
 * ═══════════════════════════════════════════════════════════════════════════
 *  K384 — ÖDEME EMRİ MUTABAKATI (SAF GÖVDE)
 * ---------------------------------------------------------------------------
 *  Trendyol'un bankaya yatırdığı tutar (`PaymentOrder` kaydı) ile defterde o
 *  emre bağlı kalemlerin toplamını karşılaştırır. Tutmayan emir, çekimin
 *  istemediği bir kalem tipi var demektir — bankaya bakmadan görünür.
 *
 *  ⛔ `PaymentOrder` kaydının tutarı `debt`te gelir (ölçüldü: 25/25 kayıt
 *  `credit=0`), yön işareti taşımaz; yatırılan tutar MUTLAK değerdir.
 *  ⛔ Defterde emre bağlı HİÇ kalem yoksa sonuç «tutmadı» değil «incelenemedi»:
 *  boş defter ile tutan defter aynı görünmesin (boş sonuç ≠ temiz sonuç).
 * ═══════════════════════════════════════════════════════════════════════════
 */
export type EmirMutabakatSatiri = {
  emir: string;
  /** Emrin gerçek ödeme günü (ISO gün) — bilinmiyorsa null. */
  gun: string | null;
  trendyol: number;
  defter: number;
  fark: number;
};

export type EmirMutabakati = {
  incelenen: number;
  tutan: number;
  tutmayan: EmirMutabakatSatiri[];
  /** Defterde bu emre bağlı tek kalem yok — karşılaştırılamadı. */
  incelenemeyen: EmirMutabakatSatiri[];
  /**
   * ÖDEMELER ARASI KAYMA — farkları kuruşuna birbirini SIFIRLAYAN emir çiftleri
   * (+x / −x). Para tam; Trendyol bir kalemi listede bir ödemede gösterip
   * parasını ötekinde ödemiş. Ölçüldü 26.11.2026: `78520211` +56,86 ·
   * `78406286` −56,86, iki emrin 63 kalemi defterle BİREBİR aynı.
   * ⛔ Ayırt edici işaret AYNADIR, «defter = Trendyol'un listesi» DEĞİL: çekimin
   * istemediği bir kalem türü hem listede hem defterde yoktur, o ölçüt onu da
   * gizlerdi — K384'ün asıl yakaladığı şeyi. Eksik tür tek yönlü fark bırakır,
   * eşi olmaz → kırmızıda kalır.
   */
  kayma: EmirMutabakatSatiri[];
};

export function odemeEmriMutabakati(
  emirKayitlari: readonly TyFinansKaydi[],
  defterToplamlari: ReadonlyMap<string, { toplam: number; adet: number }>,
): EmirMutabakati {
  const emirler = new Map<string, { tutar: number; gun: string | null }>();
  for (const k of emirKayitlari) {
    const emir =
      k.paymentOrderId !== null && k.paymentOrderId !== undefined
        ? String(k.paymentOrderId)
        : String(k.id ?? "");
    if (emir === "" || emir === "null" || emir === "undefined") continue;
    const tutar = Math.abs((k.debt ?? 0) - (k.credit ?? 0));
    const ham = k.paymentDate ?? k.transactionDate;
    const t = ham === null || ham === undefined ? null : new Date(ham);
    const gun = t && !Number.isNaN(t.getTime()) ? t.toISOString().slice(0, 10) : null;
    emirler.set(emir, { tutar, gun });
  }
  const sonuc: EmirMutabakati = { incelenen: 0, tutan: 0, tutmayan: [], incelenemeyen: [], kayma: [] };
  for (const [emir, e] of emirler) {
    sonuc.incelenen++;
    const d = defterToplamlari.get(emir);
    const defter = d ? Math.round(d.toplam * 100) / 100 : 0;
    const trendyol = Math.round(e.tutar * 100) / 100;
    const fark = Math.round((trendyol - defter) * 100) / 100;
    const satir = { emir, gun: e.gun, trendyol, defter, fark };
    if (!d || d.adet === 0) sonuc.incelenemeyen.push(satir);
    else if (Math.abs(fark) >= 0.01) sonuc.tutmayan.push(satir);
    else sonuc.tutan++;
  }
  const yeniOnce = (a: EmirMutabakatSatiri, b: EmirMutabakatSatiri) =>
    (b.gun ?? "").localeCompare(a.gun ?? "");
  sonuc.tutmayan.sort(yeniOnce);
  sonuc.incelenemeyen.sort(yeniOnce);
  /*
   * Ayna eşleme — BÜTÜN aday çiftler (farkları kuruşuna sıfırlayan) tarih
   * uzaklığına göre sıralanır, en yakından başlanarak eşlenir. Sırayla dolaşıp
   * ilk bulunanı almak, en yakın eşi uzak bir emre kaptırırdı (bekçide vakası).
   */
  const gunSayisi = (g: string | null) => (g ? Date.parse(`${g}T00:00:00Z`) : Number.NaN);
  const adaylar: { i: number; j: number; u: number }[] = [];
  for (let i = 0; i < sonuc.tutmayan.length; i++) {
    for (let j = i + 1; j < sonuc.tutmayan.length; j++) {
      if (Math.round((sonuc.tutmayan[i].fark + sonuc.tutmayan[j].fark) * 100) !== 0) continue;
      const u = Math.abs(gunSayisi(sonuc.tutmayan[i].gun) - gunSayisi(sonuc.tutmayan[j].gun));
      adaylar.push({ i, j, u: Number.isNaN(u) ? Number.MAX_VALUE : u });
    }
  }
  adaylar.sort((a, b) => a.u - b.u);
  const eslendi = new Set<number>();
  for (const a of adaylar) {
    if (eslendi.has(a.i) || eslendi.has(a.j)) continue;
    eslendi.add(a.i);
    eslendi.add(a.j);
  }
  sonuc.kayma = sonuc.tutmayan.filter((_, i) => eslendi.has(i));
  sonuc.tutmayan = sonuc.tutmayan.filter((_, i) => !eslendi.has(i));
  return sonuc;
}

/** İz adı — çekim YAZAR, `/hakedis` OKUR; iki yerde iki ad olmasın. */
export const ODEME_MUTABAKATI_IZI = "TY_ODEME_MUTABAKATI";

/** İzin içindeki özet — liste kırpılmış olabilir, SAYILAR tamdır. */
export type MutabakatIzi = {
  incelenen: number;
  tutan: number;
  tutmayanSayisi: number;
  tutmayan: EmirMutabakatSatiri[];
  incelenemeyenSayisi: number;
  kaymaSayisi: number;
  kayma: EmirMutabakatSatiri[];
};

/**
 * İz metnini okur. ⛔ Çözülemeyen iz `null` döner ve ekran «okunamadı» der —
 * bozuk bir iz «0 tutmayan» diye okunup temiz sanılmasın (susturma kuralı:
 * çözülemeyen iz susturmaz).
 */
export function mutabakatIziniOku(detail: string | null | undefined): MutabakatIzi | null {
  if (!detail) return null;
  let ham: unknown;
  try {
    ham = JSON.parse(detail);
  } catch {
    return null;
  }
  if (typeof ham !== "object" || ham === null) return null;
  const o = ham as Record<string, unknown>;
  const sayi = (x: unknown) => (typeof x === "number" && Number.isFinite(x) ? x : null);
  const incelenen = sayi(o.incelenen);
  const tutan = sayi(o.tutan);
  const tutmayanSayisi = sayi(o.tutmayanSayisi);
  const incelenemeyenSayisi = sayi(o.incelenemeyenSayisi);
  if (incelenen === null || tutan === null || tutmayanSayisi === null || incelenemeyenSayisi === null) {
    return null;
  }
  const liste = (x: unknown): EmirMutabakatSatiri[] | null => {
    if (!Array.isArray(x)) return null;
    const cikti: EmirMutabakatSatiri[] = [];
    for (const s of x) {
      if (typeof s !== "object" || s === null) return null;
      const r = s as Record<string, unknown>;
      const trendyol = sayi(r.trendyol);
      const defter = sayi(r.defter);
      const fark = sayi(r.fark);
      if (typeof r.emir !== "string" || trendyol === null || defter === null || fark === null) return null;
      cikti.push({ emir: r.emir, gun: typeof r.gun === "string" ? r.gun : null, trendyol, defter, fark });
    }
    return cikti;
  };
  const tutmayan = liste(o.tutmayan);
  if (tutmayan === null) return null;
  /* Kayma alanı yoksa 0 — eksik alan hiçbir farkı GRİYE çekmez (susturmaz), yalnız kırmızı kalır. */
  const kaymaSayisi = o.kaymaSayisi === undefined ? 0 : sayi(o.kaymaSayisi);
  const kayma = o.kayma === undefined ? [] : liste(o.kayma);
  if (kaymaSayisi === null || kayma === null) return null;
  return { incelenen, tutan, tutmayanSayisi, tutmayan, incelenemeyenSayisi, kaymaSayisi, kayma };
}

export function tyApiSatirlariniOku(
  kayitlar: TyFinansKaydi[],
  odemeGunleri?: OdemeEmriGunleri,
): HakedisSatiri[] {
  /**
   * ⚠ `map(tyApiSatiriniOku)` YAZILMAZ: `.map` ikinci parametreye İNDEKSİ
   * geçirir ve o da `odemeGunleri` yerine düşerdi. Çağrı açık yazılır.
   */
  return kayitlar.map((k) => tyApiSatiriniOku(k, odemeGunleri));
}
