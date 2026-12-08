/**
 * ============================================================================
 *  TAKILAN HAVUZUN KENDİNİ YENİLEMESİ (K359, kullanıcı «1 ve 2'yi yap» 22.10.2026)
 * ----------------------------------------------------------------------------
 *  22.10 akşamı (16:58–17:22 UTC) ana sayfa ~25 dk boyunca `pool timeout … active=0
 *  idle=0` ile düştü — AYNI anda: veritabanında bizim yalnız 5 bağlantımız vardı,
 *  sıcak tutma her dakika BAŞARILIYDI, ölçüm ucu 336–795 ms'de dönüyordu. Yani veritabanı
 *  ayakta, kota boş; bir sunucu kopyasının havuzu (16:59'daki kota dolmasından sonra)
 *  takılı kalmıştı ve kopya yeniden başlayana kadar düzelmedi. Aynı sürüm yeniden
 *  yayımlanınca (yeni kopyalar) hata SIFIRA indi.
 *  Çare: kopya bu hatayı görünce veritabanı istemcisini (ve havuzunu) YENİLER.
 *
 *  ⚠ YENİLEME FIRTINASI OLMAZ: aynı anda düşen onlarca istek her biri yeni havuz
 *  kursaydı kota daha da dolardı — en çok 30 sn'de bir yenilenir.
 *  ⚠ Kota GERÇEKTEN doluyken de aynı hata görülür; yenileme o durumda zararsızdır
 *  (yeni havuz da sırasını bekler) — ayırt edilmeye çalışılmaz, uydurma ölçüt yok.
 * ============================================================================
 */

export const ONARIM_ARALIGI_MS = 30_000;
/** Eski istemci bu kadar sonra kapatılır — o an süren başka sorgular yarıda kesilmesin. */
export const ESKI_ISTEMCI_KAPATMA_MS = 15_000;

/** Saf: hata, takılı havuzun imzasını taşıyor mu (sürücü mesajı: «pool timeout … active=0 idle=0»). */
export function havuzTakildiMi(hata: unknown): boolean {
  const metin = hata instanceof Error ? hata.message : String(hata);
  return /pool timeout/i.test(metin) && /active=0 idle=0/.test(metin);
}

/** Saf: son yenilemeden bu yana aralık doldu mu (ilk yenileme her zaman serbest). */
export function onarimYapilsinMi(sonOnarim: number | null, simdi: number): boolean {
  return sonOnarim === null || simdi - sonOnarim >= ONARIM_ARALIGI_MS;
}

/*
 * ============================================================================
 *  K389 — BAĞLANAMAYAN KOPYA KENDİNİ KAPATIR (kullanıcı «B'yi yaz» 09.12.2026)
 * ----------------------------------------------------------------------------
 *  07.12 ve 08.12 (pano K381-③): TEK bir Vercel çıkış adresinden KAS'a yeni bağlantı
 *  kurulamadı — 145 ve 138 teşhis, hepsi ZAMAN_ASIMI, hepsi aynı adres — ve AYNI dakikalarda
 *  başka adresler bağlandı (kota 5–18/25). Yukarıdaki havuz yenilemesi aynı kopyada AYNI
 *  adresle yeniden denediği için işe yaramadı; kesinti 73 ve 67 dk sürdü. 08.12'de aynı sürümü
 *  yeniden yayımlamak (yeni kopyalar) kesintiyi anında bitirdi.
 *  Çare: kopya art arda `KAPANMA_SERISI` kez ZAMAN_ASIMI teşhis ederse ve arada tek başarılı
 *  sorgu yoksa SÜRECİ kapatır; Vercel sonraki istekte yeni kopya açar.
 *
 *  ⚠ ÖLÇÜLMEDİ: yeni kopyanın BAŞKA çıkış adresi alacağı. Yeniden yayında aldı; süreç kapanınca
 *    aynı makinede aynı adresle açılabilir. İlk kesintide günlükten okunur: «kopya kendini
 *    kapatıyor» satırından sonraki teşhislerin `cikisIp`i. Aynıysa bu çare yetmez → üst kol.
 *  ⚠ EŞİK 3 — gerekçe ölçüm + bedel: 25.11–08.12 arası teşhis olayları 1 · 1 · 1 · 3 · 4 · 4
 *    (kısa) ve 49 · 138 · 145 (uzun). Tek takılma kapanma sebebi değil; 3, teşhis kapısı 30 sn'de
 *    bir açıldığı için ≥ 1 dk süren bir kopukluk demek. Yanlış kapanmanın bedeli bir soğuk açılış.
 *  ⛔ KOTA_DOLU / SUNUCU_DOLU seriyi büyütmez: yeni kopya da bağlantı açar, sıkışma büyür.
 *  ⛔ RET · ASILI · DIGER büyütmez: ölçülmüş vakası yok (iki kesintinin hepsi ZAMAN_ASIMI);
 *    eklenecekse ölçümle eklenir. BAGLANDI seriyi keser (yol açık, bozuk olan havuz — K359).
 *  ⛔ YALNIZ VERCEL'DE: bilgisayardaki betikler canlıya bağlanırken kendini kapatmaz.
 *  Bekçi `kopya-yenileme:dogrula` · mutasyon `kopya-yenileme-mutasyon:kontrol`.
 * ============================================================================
 */
export const KAPANMA_SERISI = 3;
/** Kapanma günlük satırı yazıldıktan bu kadar sonra — satır kaybolmasın. */
export const KAPANMA_GECIKMESI_MS = 1000;

/** Saf: teşhis sonucuna göre ardışık bağlanamama serisi. */
export function seriGuncelle(seri: number, sinif: string): number {
  return sinif === "ZAMAN_ASIMI" ? seri + 1 : 0;
}

/** Saf: kopya kapansın mı — yalnız Vercel'de ve eşikte. */
export function kopyaKapatilsinMi(seri: number, ortam: { VERCEL?: string }): boolean {
  return ortam.VERCEL === "1" && seri >= KAPANMA_SERISI;
}
