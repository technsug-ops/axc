import type { SupplierReturnReason } from "@/generated/prisma/enums";

/**
 * ============================================================================
 *  TEDARİKÇİYE İADE — SAF KURALLAR (K386, kullanıcı kararları 02.12.2026)
 * ----------------------------------------------------------------------------
 *  Stokta duran, mal kabulü yapılmış ürünün alındığı yere geri gönderilmesi
 *  (fiyat değişimi · sonradan fark edilen arıza · parça eksiği · garanti).
 *
 *  KAYIT `Compensation` — K305 alım iadesinin kart borcu mekanizması aynen
 *  çalışsın diye (tahsil günü → alımın kartından düşer). Farkı: mal STOKTAN
 *  çıkar ve her çıkış `SUPPLIER_RETURN` hareketiyle iade kaydına bağlanır.
 *
 *  ⭐ «BU KAYIT TEDARİKÇİYE İADE Mİ» ÖLÇÜTÜ BAĞLI STOK HAREKETİDİR — sebep alanı
 *  DEĞİL (BEKLEYENLER K386 tasarımı). Alan yalnız sebebi söyler; stoktan çıkışı
 *  hareket kanıtlar. Ölçüt tek yerde: aşağıdaki iki koşul. Tazminat ekranı ve
 *  açık alacak özeti `TAZMINAT_KOSULU` ile tedarikçi iadelerini DIŞARIDA
 *  bırakır; iki ekran aynı kaydı iki yerden yönetmesin, sayı = liste kalsın.
 *
 *  KULLANICI KARARLARI:
 *   ① stok iade kaydı AÇILINCA düşer
 *   ② tedarikçi eksik öderse fark ZARAR (GERÇEK NET'ten düşer)
 *   ③ garantide «ürün geri geldi»: aynı maliyetle stoğa döner, karta para dönmez
 *   ④ «reddedildi»: aynı maliyetle stoğa döner
 *   ⑤ parti SEÇİLİR, iade YALNIZ o partiden düşer — taşmaz; yetmiyorsa durur
 *      ve kalanı söyler; para o partinin alımının kartına döner.
 * ============================================================================
 */

/** Tedarikçiye iade kaydı: en az bir stok hareketi bağlı. */
export const TEDARIKCI_IADESI_KOSULU = { stokHareketleri: { some: {} } } as const;

/** Klasik tazminat (hasar talebi): bağlı stok hareketi YOK. */
export const TAZMINAT_KOSULU = { stokHareketleri: { none: {} } } as const;

export const IADE_SEBEPLERI = [
  "FIYAT_DEGISIMI",
  "ARIZA",
  "PARCA_EKSIGI",
  "GARANTI",
  "DIGER",
] as const satisfies readonly SupplierReturnReason[];

/** Kapanış: para döndü · ürün geri geldi (garanti) · reddedildi. */
export const KAPANIS_TURLERI = ["PARA_DONDU", "URUN_GERI_GELDI", "REDDEDILDI"] as const;
export type KapanisTuru = (typeof KAPANIS_TURLERI)[number];

export type IadeHatasi =
  | "ADET_GECERSIZ"
  | "SEBEP_GECERSIZ"
  | "ACIKLAMA_ZORUNLU"
  | "TUTAR_GECERSIZ";

/** Açılış formunun alan doğrulaması. Sunucu ve bekçi AYNI gövdeyi çağırır. */
export function iadeAcilisiniDogrula(g: {
  adet: number;
  sebep: string;
  aciklama: string;
  tutar: number;
}): IadeHatasi[] {
  const hatalar: IadeHatasi[] = [];
  if (!Number.isInteger(g.adet) || g.adet < 1) hatalar.push("ADET_GECERSIZ");
  if (!(IADE_SEBEPLERI as readonly string[]).includes(g.sebep)) hatalar.push("SEBEP_GECERSIZ");
  else if (g.sebep === "DIGER" && g.aciklama.trim() === "") hatalar.push("ACIKLAMA_ZORUNLU");
  if (!Number.isFinite(g.tutar) || g.tutar < 0) hatalar.push("TUTAR_GECERSIZ");
  return hatalar;
}

/**
 * ⑤ PARTİ KAPISI — iade YALNIZ seçilen partiden düşer.
 * Parti bulunamadıysa (tükendi ya da başka bir kayıt araya girdi) ya da kalan
 * yetmiyorsa iade YAZILMAZ; kısmi iade yok, başka partiye taşma yok.
 */
export type PartiKarari =
  | { sonuc: "UYGUN" }
  | { sonuc: "PARTI_YOK" }
  | { sonuc: "YETMIYOR"; kalan: number };

export function partiKapisi(partiKalani: number | null, adet: number): PartiKarari {
  if (partiKalani === null || partiKalani <= 0) return { sonuc: "PARTI_YOK" };
  if (adet > partiKalani) return { sonuc: "YETMIYOR", kalan: partiKalani };
  return { sonuc: "UYGUN" };
}

/**
 * Bir hareketin hangi ALIM KALEMİNE ait olduğu. Alımdan giriş partisi kendi
 * kalemini taşır; «ürün geri geldi / reddedildi» ile stoğa dönen parti
 * (artı `SUPPLIER_RETURN`) kalemini iade kaydından alır — böylece geri gelen
 * mal yeniden iade edilebilir ve parası yine aynı alımın kartına döner.
 * Başka partiler (açılış, sayım fazlası, müşteri iadesi) tedarikçiye iade
 * EDİLEMEZ: kimden, hangi karta döneceği bilinmez.
 */
export function partininAlimKalemi(h: {
  type: string;
  quantityDelta: number;
  purchaseItemId: string | null;
  iadeninAlimKalemi: string | null;
}): string | null {
  if (h.quantityDelta <= 0) return null;
  if (h.type === "PURCHASE_IN") return h.purchaseItemId;
  if (h.type === "SUPPLIER_RETURN") return h.iadeninAlimKalemi;
  return null;
}

/** Dönen para: `settledAmount` boşsa talep edilen kadar döndü (eski kayıtlar). */
export function donenTutar(k: { amount: number; settledAmount: number | null }): number {
  return k.settledAmount ?? k.amount;
}

/**
 * ② İADE FARKI — dönen para eksi stoktan NET giden malın maliyeti.
 * Eksi = zarar (GERÇEK NET'ten düşer). Geri gelen mal (artı hareket)
 * maliyetten düşülür: mal döndüyse kaybedilen bir şey yoktur.
 * Maliyeti bilinmeyen hareket varsa fark HESAPLANMAZ (`null`) — sıfır
 * maliyet varsayılmaz.
 */
export function iadeFarki(
  donen: number,
  hareketler: readonly { miktar: number; birimMaliyet: number | null }[],
): number | null {
  let maliyet = 0;
  for (const h of hareketler) {
    if (h.birimMaliyet === null) return null;
    maliyet += -h.miktar * h.birimMaliyet;
  }
  return Math.round((donen - maliyet) * 100) / 100;
}

/** Kapanış yalnız açık kayıtta yapılır; kapanmış iade yeniden kapanmaz. */
export function kapanabilirMi(durum: string): boolean {
  return durum === "OPEN" || durum === "CLAIMED" || durum === "ACCEPTED";
}

/** İz eylemleri — açılış ve kapanış (para dönüşü ayrıca tazminat tahsil izini yazar). */
export const TEDARIKCI_IADESI_ACILDI_EYLEMI = "TEDARIKCI_IADESI_ACILDI";
export const TEDARIKCI_IADESI_KAPANDI_EYLEMI = "TEDARIKCI_IADESI_KAPANDI";
