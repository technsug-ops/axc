/**
 * ============================================================================
 *  VİTRİN KABUĞU — `/info` menüsüz çizilir (K388, kullanıcı 03.12.2026)
 * ----------------------------------------------------------------------------
 *  _«Buraların olması normal mi? Info sayfası tanıtım olmayacak mı?»_
 *  Tanıtım sayfası oturumsuz ziyaretçiye tek başına açılıyordu, ama giriş
 *  yapmış kullanıcı aynı adresi programın menüsü ve üst çubuğuyla görüyordu:
 *  kök yerleşim kabuğu yalnız «oturum var mı» sorusuna bakıyordu. Sahibi,
 *  ziyaretçinin gördüğünü göremiyordu.
 *
 *  Kök yerleşim adresi bilemez (Next bunu yerleşime vermez). Bu yüzden kapı
 *  (`src/proxy.ts`) her isteğe bir işaret koyar, yerleşim de onu okur.
 *
 *  ⛔ İŞARETİ YALNIZ KAPI KOYAR: dışarıdan gelen aynı adlı başlık kapıda
 *  HER İSTEKTE silinir ve yalnız vitrin adresinde yeniden yazılır. Silinmeseydi
 *  biri başlığı kendisi ekleyip başka bir ekranda menüyü gizleyebilirdi.
 *  Sayfa kapıları (sayfaIzni) ayrıca kapalı olduğu için bu bir veri sızıntısı
 *  olmazdı, ama kabuğun kararı dışarıya bırakılmaz.
 * ============================================================================
 */

import { UYGULAMA } from "@/lib/uygulama";

/** Vitrinin adresi — kapının açık yollar listesi de bu sayfayı taşır. */
export const VITRIN_YOLU = "/info";

/** Kapının isteğe koyduğu işaret. Ad tek sabitten (`uygulama-adi:dogrula`). */
export const VITRIN_BASLIGI = `x-${UYGULAMA.teknikAd}-vitrin`;
export const VITRIN_DEGERI = "1";

/** Kapı: dışarıdan gelen işareti sil, yalnız vitrin adresinde koy. */
export function vitrinIsaretiKoy(yol: string, basliklar: Headers): Headers {
  const yeni = new Headers(basliklar);
  yeni.delete(VITRIN_BASLIGI);
  if (yol === VITRIN_YOLU) yeni.set(VITRIN_BASLIGI, VITRIN_DEGERI);
  return yeni;
}

/** Yerleşim: bu istek vitrin mi. */
export function vitrinMi(basliklar: { get(ad: string): string | null }): boolean {
  return basliklar.get(VITRIN_BASLIGI) === VITRIN_DEGERI;
}
