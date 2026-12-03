import { gunDegeri, gunEkle, ayKaydir, type TakvimGunu } from "@/lib/donem";

/**
 * ============================================================================
 *  SİPARİŞ DEĞERİ GİDİŞATI — SAF HESAP (K387, kullanıcı isteği 03.12.2026)
 * ----------------------------------------------------------------------------
 *  _«Ortalama sipariş değerine tıkladığımızda grafik olarak göstersin,
 *  değişimlerini görelim. Sepette kaç ürün var onu da görelim.»_
 *
 *  Panelde «Ortalama sipariş tutarı» seçilen dönemin TEK rakamıydı; gidişat
 *  yoktu. Bu gövde satışları gün / hafta / ay kovalarına böler ve her kova için
 *  iki oran üretir:
 *    · ORTALAMA SİPARİŞ TUTARI = kovanın cirosu ÷ sipariş sayısı
 *    · SEPET (sipariş başına ürün) = kovada satılan adet ÷ sipariş sayısı
 *
 *  ⛔ KÜME PANELLE AYNI (`panel-bi.tsx`): iptal edilmemiş satış, kaldırılmamış
 *  kalem, seçili para biriminin kalemleri. O para biriminde hiç kalemi olmayan
 *  sipariş SAYILMAZ — sayılsaydı payda büyür, ortalama sessizce düşerdi.
 *  Okuyan taraf kümeyi kurar; bu gövde yalnız kovalar ve böler.
 *
 *  ⚠ BOŞ KOVA SIFIR DEĞİLDİR: siparişi olmayan günün ortalaması YOKTUR (`null`).
 *  Sıfır yazsaydık grafikte sahte bir çukur açılırdı (bkz. `TekSeriliGrafik`).
 *
 *  ⚠ ORANLAR TOPLANMAZ: toplam satırı kovaların ortalamasının ortalaması
 *  DEĞİLDİR — toplam ciro ÷ toplam sipariş. Aksi hâlde 1 siparişlik gün ile
 *  40 siparişlik gün aynı ağırlıkta sayılırdı.
 *
 *  ⚠ GÜN İSTANBUL GÜNÜDÜR: okuyan taraf her satışın gününü `isTakvimGunu` ile
 *  çevirip verir — çalışma ortamının saat dilimi hiçbir yerde okunmaz.
 *  Hafta PAZARTESİ başlar (Türkiye takvimi).
 * ============================================================================
 */

/** Sayfanın adresi — panel bağlantısı da buradan okur. */
export const SIPARIS_DEGERI_YOLU = "/rapor/siparis-degeri";

export const KIRILIMLAR = ["GUN", "HAFTA", "AY"] as const;
export type Kirilim = (typeof KIRILIMLAR)[number];

/** Kaç kova geriye bakılır — grafik okunur kalsın diye sabit. */
export const KOVA_SAYISI: Record<Kirilim, number> = { GUN: 30, HAFTA: 12, AY: 12 };

export const VARSAYILAN_KIRILIM: Kirilim = "GUN";

export function kirilimCoz(ham: string | undefined): Kirilim {
  return (KIRILIMLAR as readonly string[]).includes(ham ?? "") ? (ham as Kirilim) : VARSAYILAN_KIRILIM;
}

function gunune(tarih: Date): TakvimGunu {
  return { yil: tarih.getUTCFullYear(), ay: tarih.getUTCMonth() + 1, gun: tarih.getUTCDate() };
}

/** Bir günün bağlı olduğu kovanın İLK günü. */
export function kovaBasi(kirilim: Kirilim, g: TakvimGunu): TakvimGunu {
  if (kirilim === "GUN") return g;
  if (kirilim === "AY") return { yil: g.yil, ay: g.ay, gun: 1 };
  const d = gunDegeri(g);
  /** getUTCDay: Pazar 0 … Cumartesi 6 → Pazartesiden bu yana geçen gün. */
  const geri = (d.getUTCDay() + 6) % 7;
  return gunune(gunEkle(d, -geri));
}

/** "2026-12-03" — Satışlar listesinin özel aralık parametresiyle aynı biçim. */
export function gunYazisi(g: TakvimGunu): string {
  return `${g.yil}-${String(g.ay).padStart(2, "0")}-${String(g.gun).padStart(2, "0")}`;
}

export function kovaAnahtari(kirilim: Kirilim, g: TakvimGunu): string {
  return gunYazisi(kovaBasi(kirilim, g));
}

/**
 * Kovanın SON günü (dahil) — kovaya tıklanınca açılan Satışlar listesinin
 * bitiş günü. Liste ile tablo AYNI aralığı saysın diye buradan üretilir
 * (İlke #16: adres, sözleşmenin sahibi dosyadan).
 */
export function kovaSonGunu(kirilim: Kirilim, bas: TakvimGunu): TakvimGunu {
  if (kirilim === "GUN") return bas;
  if (kirilim === "HAFTA") return gunune(gunEkle(gunDegeri(bas), 6));
  const sonraki = ayKaydir(bas.yil, bas.ay, 1);
  return gunune(gunEkle(gunDegeri({ yil: sonraki.yil, ay: sonraki.ay, gun: 1 }), -1));
}

/** Bugünü içeren kova dahil, eskiden yeniye `KOVA_SAYISI` kova başı. */
export function kovaBaslari(kirilim: Kirilim, bugun: TakvimGunu): TakvimGunu[] {
  const n = KOVA_SAYISI[kirilim];
  const son = kovaBasi(kirilim, bugun);
  const sonuc: TakvimGunu[] = [];
  for (let i = n - 1; i >= 0; i--) {
    if (kirilim === "AY") {
      const k = ayKaydir(son.yil, son.ay, -i);
      sonuc.push({ yil: k.yil, ay: k.ay, gun: 1 });
    } else {
      sonuc.push(gunune(gunEkle(gunDegeri(son), -i * (kirilim === "HAFTA" ? 7 : 1))));
    }
  }
  return sonuc;
}

export type SiparisGirdisi = {
  /** Satışın İSTANBUL günü. */
  gun: TakvimGunu;
  /** Yalnız seçili para biriminin geçerli kalemleri. */
  kalemler: { adet: number; tutar: number }[];
};

export type KovaOzeti = {
  bas: TakvimGunu;
  anahtar: string;
  siparis: number;
  ciro: number;
  adet: number;
  /** Ortalama sipariş tutarı — siparişsiz kovada `null`. */
  ortalamaTutar: number | null;
  /** Sipariş başına ürün adedi — siparişsiz kovada `null`. */
  sepet: number | null;
};

function oranlar(ciro: number, adet: number, siparis: number) {
  return {
    ortalamaTutar: siparis > 0 ? ciro / siparis : null,
    sepet: siparis > 0 ? adet / siparis : null,
  };
}

export function siparisDegeriSerisi(
  kirilim: Kirilim,
  bugun: TakvimGunu,
  siparisler: readonly SiparisGirdisi[],
): KovaOzeti[] {
  const kovalar = new Map<string, { bas: TakvimGunu; siparis: number; ciro: number; adet: number }>();
  for (const bas of kovaBaslari(kirilim, bugun)) {
    kovalar.set(kovaAnahtari(kirilim, bas), { bas, siparis: 0, ciro: 0, adet: 0 });
  }
  for (const s of siparisler) {
    /** Para biriminde kalemi olmayan sipariş paydaya GİRMEZ (panelle aynı kural). */
    if (s.kalemler.length === 0) continue;
    const k = kovalar.get(kovaAnahtari(kirilim, s.gun));
    /** Pencere dışındaki satış sessizce bir kovaya itilmez — atlanır. */
    if (!k) continue;
    k.siparis += 1;
    for (const kalem of s.kalemler) {
      k.ciro += kalem.tutar;
      k.adet += kalem.adet;
    }
  }
  return [...kovalar.entries()].map(([anahtar, k]) => ({
    anahtar,
    bas: k.bas,
    siparis: k.siparis,
    ciro: k.ciro,
    adet: k.adet,
    ...oranlar(k.ciro, k.adet, k.siparis),
  }));
}

/** Görünen kovaların TOPLAMI — oranlar toplanmaz, pay ve payda toplanır. */
export function seriToplami(seri: readonly KovaOzeti[]) {
  let siparis = 0;
  let ciro = 0;
  let adet = 0;
  for (const k of seri) {
    siparis += k.siparis;
    ciro += k.ciro;
    adet += k.adet;
  }
  return { siparis, ciro, adet, ...oranlar(ciro, adet, siparis) };
}
