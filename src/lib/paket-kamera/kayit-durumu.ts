/**
 * ============================================================================
 *  PAKET KAMERASI — SAF KURAL (K385, 28.11.2026)
 * ----------------------------------------------------------------------------
 *  Kullanıcı isteği: sipariş etiketi 1. okutulunca kamera kayda başlasın,
 *  2. okutulunca dursun; unutulursa 7 dk sonra kendiliğinden kapansın; video
 *  sipariş numarasıyla paketleme bilgisayarına kaydedilsin.
 *  Tasarım: `docs/paket-kamera-tasarimi.md`.
 *
 *  Bu dosya veritabanısız sınanır (bekçi: `paket-kamera:dogrula`). Yazma ve
 *  okuma çağrı yerlerinde; KARAR burada.
 *
 *  ── İZ ŞEKLİ (yeni tablo YOK — `AuditLog` taşıyor, şema merdiveni 1. basamak)
 *    · `PAKET_VIDEO_KOMUT`  ekran yazar · targetType Sale · detail {komut, siparisKodu, baslaKomutId?}
 *    · `PAKET_VIDEO_DURUM`  kayıt programı yazar · detail {komutId, durum, dosya?, sureSn?, boyutBayt?, sebep?, otomatik?}
 *    Durum izleri her zaman BAŞLAT komutunun kimliğine bağlanır; bir kaydın
 *    bütün hayatı o kimlikten okunur.
 * ============================================================================
 */

export const KOMUT_EYLEMI = "PAKET_VIDEO_KOMUT";
export const DURUM_EYLEMI = "PAKET_VIDEO_DURUM";

/** Kullanıcı kararı 28.11.2026: unutulan kayıt 7 dk sonra kapanır. Program ffmpeg'e `-t` olarak verir. */
export const KAYIT_TAVANI_SN = 7 * 60;

/**
 * Program bu kadar süre içinde «başladı» demezse ekran YANITSIZ yazar.
 * Program 2 sn'de bir soruyor; ffmpeg'in kameraya bağlanması ~1–2 sn. 15 sn,
 * bunların iki katından fazla — gerçek bir kopukluğu yakalar, yavaş bir
 * bağlanmayı suçlamaz. Ölçülünce yeniden ayarlanır.
 */
export const YANIT_BEKLEME_MS = 15_000;

/**
 * Program yeniden başladığında ESKİ komutları oynatmaz: yalnız bu kadar
 * tazelikteki komutlar teslim edilir. Yoksa sabah açılan program, dünkü
 * «başlat»ı görüp boş masayı kaydederdi.
 */
export const KOMUT_TAZELIGI_MS = 60_000;

export type KomutTuru = "BASLA" | "BITIR";

export type KomutDetayi = {
  komut: KomutTuru;
  siparisKodu: string;
  /** Yalnız BITIR'de: hangi kaydın bittiği. */
  baslaKomutId?: string;
};

export type DurumTuru = "BASLADI" | "KAYDEDILDI" | "HATA";

export type DurumDetayi = {
  komutId: string;
  durum: DurumTuru;
  dosya?: string;
  sureSn?: number;
  boyutBayt?: number;
  /** HATA'da: programın ölçtüğü sebep (kamera yok · disk dolu · …). */
  sebep?: string;
  /** KAYDEDILDI'de: 7 dk tavanında kendiliğinden mi kapandı. */
  otomatik?: boolean;
};

export type Iz = { id: string; action: string; detail: string | null; createdAt: Date };

/** Bozuk JSON sessizce «boş» sayılmaz: `null` döner, çağıran bunu «okunamadı» diye ele alır. */
export function komutOku(detail: string | null): KomutDetayi | null {
  try {
    const d = JSON.parse(detail ?? "") as Partial<KomutDetayi>;
    if ((d.komut === "BASLA" || d.komut === "BITIR") && typeof d.siparisKodu === "string") {
      return {
        komut: d.komut,
        siparisKodu: d.siparisKodu,
        ...(typeof d.baslaKomutId === "string" ? { baslaKomutId: d.baslaKomutId } : {}),
      };
    }
    return null;
  } catch {
    return null;
  }
}

export function durumOku(detail: string | null): DurumDetayi | null {
  try {
    const d = JSON.parse(detail ?? "") as Partial<DurumDetayi>;
    if (
      typeof d.komutId === "string" &&
      (d.durum === "BASLADI" || d.durum === "KAYDEDILDI" || d.durum === "HATA")
    ) {
      return d as DurumDetayi;
    }
    return null;
  } catch {
    return null;
  }
}

/**
 * OKUTMA NE DEMEK — BAŞLAT MI, BİTİR Mİ.
 *
 * Kural: bu siparişin EN SON başlat komutu hâlâ AÇIKSA (bitti/hata izi yok,
 * bitir komutu yok, tavan + pay dolmamış) okutma BİTİRİR; değilse BAŞLATIR.
 *
 * ⚠ Tavan payı: 7 dk dolunca ffmpeg kendisi durur ve program KAYDEDILDI yazar.
 * Program o izi yazamamışsa (kapalıysa) kayıt sonsuza kadar «açık» görünmesin
 * diye tavan + 60 sn sonra açık sayılmaz — sonraki okutma yeni kayıt başlatır.
 */
export function okutmaKarari(
  komutIzleri: Iz[],
  durumIzleri: Iz[],
  simdi: Date,
): { komut: "BASLA" } | { komut: "BITIR"; baslaKomutId: string } {
  const sirali = [...komutIzleri].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  const sonBaslat = sirali.find((i) => komutOku(i.detail)?.komut === "BASLA");
  if (!sonBaslat) return { komut: "BASLA" };

  const bitirildi = sirali.some((i) => {
    const k = komutOku(i.detail);
    return k?.komut === "BITIR" && k.baslaKomutId === sonBaslat.id;
  });
  const kapandi = durumIzleri.some((i) => {
    const d = durumOku(i.detail);
    return d?.komutId === sonBaslat.id && (d.durum === "KAYDEDILDI" || d.durum === "HATA");
  });
  const tavanGecti =
    simdi.getTime() - sonBaslat.createdAt.getTime() > (KAYIT_TAVANI_SN + 60) * 1000;

  if (bitirildi || kapandi || tavanGecti) return { komut: "BASLA" };
  return { komut: "BITIR", baslaKomutId: sonBaslat.id };
}

/**
 * EKRANDA NE YAZAR — bir başlat komutunun hayatı.
 *
 * ⚠ «Kayıt başladı» yalnız PROGRAM «BASLADI» dediğinde yazar, komut
 * gönderildiğinde değil (kullanıcı paketlemeye bu yazıyı görünce başlar).
 * Program susarsa YANITSIZ — sessiz başarısızlık yok (İlke #5).
 */
export type EkranDurumu =
  | { tur: "BEKLIYOR" }
  | { tur: "YANITSIZ" }
  | { tur: "KAYITTA"; basladiAt: Date }
  | { tur: "KAYDEDILDI"; dosya: string | null; sureSn: number | null; boyutBayt: number | null; otomatik: boolean }
  | { tur: "HATA"; sebep: string | null };

export function ekranDurumu(
  baslaKomutu: Iz,
  durumIzleri: Iz[],
  simdi: Date,
): EkranDurumu {
  const bu = durumIzleri
    .map((i) => ({ iz: i, d: durumOku(i.detail) }))
    .filter((x) => x.d?.komutId === baslaKomutu.id)
    .sort((a, b) => b.iz.createdAt.getTime() - a.iz.createdAt.getTime());

  const son = bu[0];
  if (son?.d?.durum === "KAYDEDILDI") {
    return {
      tur: "KAYDEDILDI",
      dosya: son.d.dosya ?? null,
      sureSn: son.d.sureSn ?? null,
      boyutBayt: son.d.boyutBayt ?? null,
      otomatik: son.d.otomatik === true,
    };
  }
  if (son?.d?.durum === "HATA") return { tur: "HATA", sebep: son.d.sebep ?? null };
  if (son?.d?.durum === "BASLADI") {
    /* Tavan + pay geçti ve program hâlâ «kaydedildi» demediyse program susmuştur:
       ekran sonsuza kadar «kayıtta» saymaz. */
    if (simdi.getTime() - son.iz.createdAt.getTime() > (KAYIT_TAVANI_SN + 60) * 1000) {
      return { tur: "YANITSIZ" };
    }
    return { tur: "KAYITTA", basladiAt: son.iz.createdAt };
  }

  if (simdi.getTime() - baslaKomutu.createdAt.getTime() > YANIT_BEKLEME_MS) {
    return { tur: "YANITSIZ" };
  }
  return { tur: "BEKLIYOR" };
}

/**
 * SİPARİŞİN VİDEOLARI — sipariş sayfasındaki «Paketleme videosu» satırı.
 *
 * Bir sipariş birden çok kez paketlenebilir (yeniden okutma); her kaydedilen
 * video ayrı listelenir, en yenisi önce. Son kaydın HATA'sı da döner: video
 * yoksa «yok» ile «denendi ama başlamadı» ayrı yazılır (boş ≠ temiz).
 */
export type SiparisVideosu = {
  dosya: string | null;
  an: Date;
  sureSn: number | null;
  boyutBayt: number | null;
  otomatik: boolean;
};

export function siparisVideolari(durumIzleri: Iz[]): {
  videolar: SiparisVideosu[];
  sonHata: string | null;
} {
  const sirali = [...durumIzleri].sort((a, b) => b.createdAt.getTime() - a.createdAt.getTime());
  const videolar: SiparisVideosu[] = [];
  let sonHata: string | null = null;
  let ilk = true;
  for (const iz of sirali) {
    const d = durumOku(iz.detail);
    if (!d) continue;
    if (d.durum === "KAYDEDILDI") {
      videolar.push({
        dosya: d.dosya ?? null,
        an: iz.createdAt,
        sureSn: d.sureSn ?? null,
        boyutBayt: d.boyutBayt ?? null,
        otomatik: d.otomatik === true,
      });
    } else if (d.durum === "HATA" && ilk) {
      sonHata = d.sebep ?? "";
    }
    if (d.durum !== "BASLADI") ilk = false;
  }
  return { videolar, sonHata };
}

/** İz bu tarihte açıldı (K385); öncesi için «video yok» bir hüküm değildir. */
export const VIDEO_IZI_DOGUMU = "2026-11-28";
