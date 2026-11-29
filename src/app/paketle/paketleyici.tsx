"use client";

import { useEffect, useRef, useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { MapPin, PackageCheck, RotateCcw } from "lucide-react";

import { paketlemeIcinAra, type PaketAramasi } from "@/app/paketle/actions";
import { kameraBitir, kameraOkutma } from "@/app/paketle/kamera-actions";
import { KameraSeridi, type KameraIstegi } from "@/app/paketle/kamera-seridi";
import {
  paketlemeyiGeriAl,
  paketlendiIsaretle,
} from "@/app/okut/actions";
import { BarkodGirisi } from "@/components/barkod-okuyucu";
import { DurumRozeti } from "@/components/durum-rozeti";
import { KopyalanabilirKod } from "@/components/kopyalanabilir-kod";
import { UrunGorseli } from "@/components/urun-gorseli";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { DURUM_KUTUSU, DURUM_YAZISI } from "@/lib/renkler";
import { okumaSinyali, sesiHazirla } from "@/lib/okuma-sinyali";
import { KUTU_ETIKETI, KUTU_RAKAMI } from "@/lib/kutu-bicimi";
import {
  kalemBul,
  kalemTamTeyitliMi,
  rafKarari,
  paketlenebilirMi,
  rafiEksikOlanlar,
  siradakiAdim,
  type PaketKalemi,
  type PaketSiparisi,
} from "@/lib/paketleme/yonlendirme";

/**
 * ============================================================================
 *  YÖNLENDİRMELİ PAKETLEME — EKRAN (K46)
 * ----------------------------------------------------------------------------
 *  Halil tarifi: kargo kodu okut → sistem ürün + adet + RAF söyler → raftan
 *  aldığın ürünü okut → eşleşirse onay → paketlendi. İKİ OKUTMA, SIFIR EZBER.
 *
 *  ⚠ EKRAN KARAR VERMEZ, ÇİZER. Adım seçimi · kalem eşleştirme · "paketlendi
 *  basılabilir mi" — üçü de `lib/paketleme/yonlendirme.ts`te ve orası
 *  veritabanısız sınanıyor (`paketleme:dogrula`). Buraya kural yazmak, aynı
 *  kuralın iki yerde yaşamasına ve birinin gün gelip ötekinden ayrışmasına
 *  yol açardı.
 *
 *  ⚠ EŞLEŞMEME UYARI DEĞİL BİLGİDİR. Kırmızı yok, engel yok: defterin bir
 *  kısmı eksikken kırmızı uyarı çoğunlukla HAKLI OLARAK çalar ve kullanıcı
 *  iki haftada okumadan geçmeyi öğrenir (K34'ün kilitli olma sebebi). Bu
 *  ekran ARAR, SUÇLAMAZ.
 *
 *  ⚠ OKUNAN DEĞER PARAMETRE OLARAK GEÇER, DURUMDAN OKUNMAZ. Kamera
 *  `setKod` çağırıp hemen aramayı tetiklerse React durumu senkron
 *  güncellenmediği için arama HÂLÂ ESKİ kodu kullanır — ekranda hata yok,
 *  yalnız yanlış ürün (fiyat denemesi vakası, 23.08.2026).
 * ============================================================================
 */

/**
 * SESLİ + GÖRSEL ONAY — ortak sinyalden (`lib/okuma-sinyali.ts`).
 *
 * ⚠ Halil tarifinde "görsel/SESLİ onay" var: depoda telefon elde, ekrana
 * bakmadan çalışılıyor. ⭐ 15.10.2026 kullanıcı: _«doğruda belirgin yeşil +
 * onay sesi, yanlışta kırmızı + sesli uyarı»_ — eski ton kısık ve kısaydı,
 * renk yalnız küçük kutudaydı. Artık ekranın tamamı parlar, sesler ayırt
 * edici (ding-ding ↔ üç sert bıp), hatada telefon titrer.
 *
 * ⚠ SESSİZ DÜŞER. Tarayıcı sesi vermezse akış aynen sürer — ses bir KOLAYLIK, kapı değil.
 */
function tonCal(eslesti: boolean) {
  okumaSinyali(eslesti);
}

/**
 * ⚠ BAŞLANGIÇ DEĞERİ SUNUCUDAN GELİR, İSTEMCİDE İKİNCİ KEZ ARANMAZ.
 * `?kod=` ile gelindiğinde arama sayfada (sunucuda) yapılıyor ve sonucu
 * buraya hazır düşüyor. İstemcide `useEffect` ile tekrar aramak, aynı
 * kodu iki kez sorgulamak ve ekranın bir an boş görünmesi demekti.
 */
export function Paketleyici({
  baslangicKodu = "",
  baslangic = null,
  resimEkleyebilir = false,
}: {
  baslangicKodu?: string;
  baslangic?: PaketAramasi | null;
  /** Ürün düzenleme izni (`urun.yaz`) — sayfa SUNUCUDA hesaplar (K376). */
  resimEkleyebilir?: boolean;
} = {}) {
  const t = useTranslations("Paketle");
  /* Tarayıcı sesi ancak ilk dokunuş/tuştan sonra çaldırır — USB okuyucu da tuş gönderir. */
  useEffect(() => sesiHazirla(), []);

  const kargoOdagi = useRef<HTMLInputElement>(null);
  const urunOdagi = useRef<HTMLInputElement>(null);

  const [kargoKodu, setKargoKodu] = useState(baslangicKodu);
  const [urunKodu, setUrunKodu] = useState("");
  const [siparis, setSiparis] = useState<PaketSiparisi | null>(
    baslangic?.durum === "BULUNDU" ? baslangic.siparis : null,
  );
  /** `null` = henüz okutulmadı · `true/false` = son okumanın sonucu. */
  const [sonOkumaEslestiMi, setSonOkuma] = useState<boolean | null>(null);
  const [okunmayanKod, setOkunmayanKod] = useState<string | null>(null);
  /**
   * K203 — SON EŞLEŞMENİN ADET DETAYI. `sonOkumaEslestiMi` yalnız "eşleşti
   * mi" sorusuna cevap verir; bu ayrıca "kaçıncı adet" sorusuna cevap verir,
   * çünkü aynı ESLESTI adımı üç FARKLI cümle gerektirebilir: devam ediyor ·
   * tamamlandı · zaten tamdı (fazladan okutma).
   */
  const [sonTeyitDetay, setSonTeyitDetay] = useState<{
    teyitliAdet: number;
    adet: number;
    zatenTamdi: boolean;
  } | null>(null);
  /**
   * RAF DOĞRULAMASI (K50 ⑤) — AYRI DURUM, `sonOkumaEslestiMi`DEN BAĞIMSIZ.
   *
   * ⛔ Aynı duruma yazılsaydı raf okumak bir ÜRÜN TEYİDİ gibi görünürdü ve
   * "raf = konum, adet değil" kuralı sessizce çiğnenirdi.
   */
  const [rafNotu, setRafNotu] = useState<string | null>(null);
  /** K385 — ürünler eksikken kargo etiketi okutuldu: paketlendi sayılmadı, kayıt sürüyor. */
  const [etiketUyarisi, setEtiketUyarisi] = useState(false);
  /**
   * ⚠ "BULUNAMADI" TEK BAYRAK DEĞİL, SEBEBİ TAŞIYAN BİR DEĞER. Üç apayrı
   * durum (hiç yok · kargoya verilmiş · iptal) tek cümleye sıkışınca
   * kullanıcı yanlış işe yönelir: kodu yeniden okutur, oysa yapılacak şey
   * satışa gönderi numarasını girmektir. (Canlı vaka 25.08.2026, HB etiketi.)
   */
  const [bulunamadi, setBulunamadi] = useState<Exclude<
    PaketAramasi,
    { durum: "BULUNDU" }
  > | null>(baslangic && baslangic.durum !== "BULUNDU" ? baslangic : null);
  const [bekliyor, basla] = useTransition();
  /** K385 — paket kamerası: son okutmanın kayıt komutu (BAŞLAT/BİTİR). */
  const [kamera, setKamera] = useState<KameraIstegi | null>(null);
  /** K385 — başlatılamayan kaydın komutu (HATA/YANITSIZ): sonraki etiket yeniden BAŞLATIR. */
  const [basarisizKomut, setBasarisizKomut] = useState<string | null>(null);

  const adim = siradakiAdim({ siparis, sonOkumaEslestiMi });

  /**
   * K385 — İMLEÇ HEDEFİ, SUNUCU İŞİ BİTİNCE VERİLİR (Türkiye denemesi 29.11.2026: «ilk okutmadan
   * sonra imleç ürün kısmına inmiyor»). İki sebep ölçüldü: ① ürün kutusu arama dönüşünde henüz
   * ÇİZİLMEMİŞTİ (ref boş) · ② iki kutu da sunucu beklerken `disabled={bekliyor}` — kilitlenen kutu
   * imleci KAYBEDER, yani işlem ortasında verilen her odak boşa gidiyordu. Çare: hedef bir kenara
   * yazılır, kutular açılıp çizildikten SONRA verilir.
   */
  const odakHedefi = useRef<"urun" | "kargo" | null>(null);
  const acikSiparisId = siparis?.saleId ?? null;
  useEffect(() => {
    if (bekliyor || odakHedefi.current === null) return;
    (odakHedefi.current === "urun" ? urunOdagi : kargoOdagi).current?.focus();
    odakHedefi.current = null;
  }, [bekliyor, acikSiparisId]);

  /**
   * K385 — KAYDI BİTİR (kullanıcı isteği 29.11.2026: «kaydı bitirmek için etiket kutusuna
   * dönüp kodu silip yeniden okutmak çok vakit alıyor»). Paketlendi düğmesi ve ürün
   * kutusunda okutulan kargo etiketi çağırır. Açık kayıt yoksa sunucu hiçbir şey yazmaz.
   * Ardından etiket kutusu boşalır ve imleç oraya döner: sıradaki paket silmeden okutulur.
   */
  const kaydiBitirVeSiradakine = async (s: PaketSiparisi) => {
    const k = await kameraBitir(s.saleId);
    if ("ok" in k) {
      setKamera({ tur: "KOMUT", saleId: s.saleId, baslaKomutId: k.baslaKomutId, komut: k.komut, siparisKodu: s.siparisKodu ?? s.gonderiKodu });
    } else if ("hata" in k) {
      setKamera({ tur: "YAZILAMADI" });
    }
    setKargoKodu("");
    odakHedefi.current = "kargo";
    kargoOdagi.current?.focus();
  };

  const paketlendi = () => {
    if (!siparis) return;
    basla(async () => {
      const cevap = await paketlendiIsaretle(
        siparis.saleId,
        siparis.gonderiKodu ?? siparis.siparisKodu ?? "",
        siparis.bulunanAlan,
      );
      if ("ok" in cevap) {
        setSiparis({ ...siparis, hazirlaniyor: true });
        /* K385 — Paketlendi kaydı da bitirir (açık kayıt yoksa hiçbir şey yazılmaz). */
        await kaydiBitirVeSiradakine(siparis);
      }
    });
  };

  /**
   * K385 — AÇIK SİPARİŞİN KARGO ETİKETİ YENİDEN OKUTULDU (kullanıcı akışı 29.11.2026):
   *   1. okutma (siparisAra): bilgi gelir, kayıt YOK — çalışan ürünü raftan getirir
   *   2. okutma (burası, kayıt açık değil): kayıt BAŞLAR
   *   ürün okutulur, paketlenir (videoda)
   *   3. okutma (burası, kayıt açık): ürünler tamamsa «paketlendi» + kayıt biter
   * ⛔ Ürünler eksikse paketlendi SAYILMAZ ve kayıt BİTMEZ — düğmenin kuralıyla aynı (sesli uyarı).
   * Başlatma tutmadıysa (program yanıtsız/hata) sonraki okutma yeniden BAŞLATIR.
   */
  const etiketOkundu = () => {
    if (!siparis) return;
    setUrunKodu("");
    setOkunmayanKod(null);
    setRafNotu(null);
    const kayitAcik =
      kamera?.tur === "KOMUT" &&
      kamera.komut === "BASLA" &&
      kamera.saleId === siparis.saleId &&
      kamera.baslaKomutId !== basarisizKomut;
    if (!kayitAcik) {
      setEtiketUyarisi(false);
      tonCal(true);
      const bu = siparis;
      basla(async () => {
        const k = await kameraOkutma(bu.saleId);
        setKamera(
          "ok" in k
            ? { tur: "KOMUT", saleId: bu.saleId, baslaKomutId: k.baslaKomutId, komut: k.komut, siparisKodu: bu.siparisKodu ?? bu.gonderiKodu }
            : { tur: "YAZILAMADI" },
        );
      });
      odakHedefi.current = "urun";
      urunOdagi.current?.focus();
      return;
    }
    {
      if (!siparis.hazirlaniyor && !paketlenebilirMi(siparis)) {
        setEtiketUyarisi(true);
        tonCal(false);
        urunOdagi.current?.focus();
        return;
      }
      setEtiketUyarisi(false);
      if (siparis.hazirlaniyor) {
        const bu = siparis;
        basla(async () => {
          await kaydiBitirVeSiradakine(bu);
        });
      } else {
        paketlendi();
      }
      return;
    }
  };

  /** ── 1. OKUTMA: kargo/sipariş kodu ─────────────────────────────────── */
  const siparisAra = (okunan?: string) => {
    const aranacak = (okunan ?? kargoKodu).trim();
    if (!aranacak) return;
    /* K385 — açık siparişin etiketi ÜST kutuda yeniden okutulduysa da aynı «etiket» adımıdır
       (kayıt başlat / paketlendi+bitir); siparişi baştan aramaz, okutulan ürünleri silmez. */
    if (siparis && (aranacak === siparis.gonderiKodu || aranacak === siparis.siparisKodu)) {
      etiketOkundu();
      return;
    }
    basla(async () => {
      const cevap = await paketlemeIcinAra(aranacak);
      setSiparis(cevap.durum === "BULUNDU" ? cevap.siparis : null);
      setBulunamadi(cevap.durum === "BULUNDU" ? null : cevap);
      /* 15.10.2026: sipariş ETİKETİ okutulunca da sinyal — bulundu yeşil, bulunamadı kırmızı. */
      tonCal(cevap.durum === "BULUNDU");
      setSonOkuma(null);
      setSonTeyitDetay(null);
      setOkunmayanKod(null);
      setUrunKodu("");
      setEtiketUyarisi(false);
      /* K385 (Türkiye denemesi 29.11.2026): kod üst kutuda KALIRSA okuyucu ikinci okutmayı onun
         ARKASINA ekliyordu («6275…6275…») ve etiket tanınmıyordu. Bulununca kutu boşalır; sipariş ve
         gönderi no aşağıda yazılı. İmleç ürün kutusuna `useEffect`le iner (aşağıda). */
      if (cevap.durum === "BULUNDU") {
        setKargoKodu("");
        odakHedefi.current = "urun";
      }
      /* K385 — kullanıcı akışı 29.11.2026: 1. okutma YALNIZ bilgi getirir, kayıt BAŞLAMAZ
         (çalışan ürünü raftan getirir). Kayıt etiketin 2. okutmasında başlar (`etiketOkundu`). */
      setKamera(null);
      setBasarisizKomut(null);
    });
  };

  /** ── 2. OKUTMA: raftan alınan ürün. Sunucuya GİTMEZ — kalemler elde. */
  const urunTeyitEt = (okunan?: string) => {
    const aranacak = (okunan ?? urunKodu).trim();
    if (!aranacak || !siparis) return;

    /* K385 — ürün kutusunda BU siparişin kargo etiketi: ürün değil, etiket adımı (başlat / bitir). */
    if (aranacak === siparis.gonderiKodu || aranacak === siparis.siparisKodu) {
      etiketOkundu();
      return;
    }
    setEtiketUyarisi(false);

    const bulunan = kalemBul(siparis.kalemler, aranacak);

    /**
     * ═══ RAF DOĞRULAMASI (K50 ⑤) — ÜRÜNDEN SONRA SORULUR ═══════════════
     *
     * ⚠ SIRA: önce ÜRÜN. Günlük iş ürün okutmaktır; raf etiketi istisnadır.
     * Ve çakışma canlıda ölçüldü (30.08.2026): 41 raf kodunun hiçbiri bir
     * ürünün SKU/Firma SKU/barkoduyla çakışmıyor.
     *
     * ⛔ RAF OKUMASI KALEMİ TEYİTLİ YAPMAZ — raf KONUMDUR, ADET DEĞİL.
     * Yapsaydı rafın önünde durmak "ürünü aldım" sayılır ve akışın tek işi
     * (doğru ürünün eline geldiğini doğrulamak) sessizce atlanırdı.
     *
     * ⛔ VE AKIŞ DURMAZ: yanlış raf okutmak bir hata değil bir bilgidir.
     */
    if (!bulunan) {
      const raf = rafKarari(siparis.kalemler, aranacak);
      if (raf.tur === "RAFTA_VAR") {
        setRafNotu(
          t("rafEslesti", {
            kod: aranacak,
            adet: raf.kalemler.length,
          }),
        );
        setOkunmayanKod(null);
        /** ⚠ `sonOkuma` DOKUNULMAZ: raf okuması bir ürün teyidi değildir. */
        setUrunKodu("");
        urunOdagi.current?.focus();
        return;
      }
    }
    setRafNotu(null);

    setOkunmayanKod(bulunan ? null : aranacak);
    setSonOkuma(bulunan !== null);
    /* 15.10.2026: zaten tam teyitli kalemin FAZLADAN okutulması da HATA sinyalidir —
       eskiden «doğru» sesi çalıyordu (fazla ürün pakete girerdi). */
    const fazladan = bulunan !== null && bulunan.kalem.teyitliAdet >= bulunan.kalem.adet;
    tonCal(bulunan !== null && !fazladan);

    if (bulunan) {
      /**
       * K203 — HER OKUTMA SAYACI 1 ARTIRIR, `adet`TE TAVANLANIR. Zaten tam
       * teyitli bir kalem tekrar okutulursa (fazladan/yanlışlıkla) sayaç
       * artmaz — o durum `zatenTamdi` ile AYRICA işaretlenir ki ekran
       * "bir şey oldu ama neydi" boşluğunda kalmasın.
       */
      const eskiTeyitliAdet = bulunan.kalem.teyitliAdet;
      const zatenTamdi = eskiTeyitliAdet >= bulunan.kalem.adet;
      const yeniTeyitliAdet = Math.min(eskiTeyitliAdet + 1, bulunan.kalem.adet);
      setSonTeyitDetay({
        teyitliAdet: yeniTeyitliAdet,
        adet: bulunan.kalem.adet,
        zatenTamdi,
      });
      setSiparis({
        ...siparis,
        kalemler: siparis.kalemler.map((k) =>
          k.saleItemId === bulunan.kalem.saleItemId
            ? { ...k, teyitliAdet: yeniTeyitliAdet }
            : k,
        ),
      });
    } else {
      setSonTeyitDetay(null);
    }
    setUrunKodu("");
    urunOdagi.current?.focus();
  };

  const geriAl = () => {
    if (!siparis) return;
    basla(async () => {
      const cevap = await paketlemeyiGeriAl(siparis.saleId);
      if ("ok" in cevap) setSiparis({ ...siparis, hazirlaniyor: false });
    });
  };

  const bastanBasla = () => {
    setSiparis(null);
    setKargoKodu("");
    setUrunKodu("");
    setSonOkuma(null);
    setSonTeyitDetay(null);
    setOkunmayanKod(null);
    setBulunamadi(null);
    kargoOdagi.current?.focus();
  };

  const rafsizlar = siparis ? rafiEksikOlanlar(siparis) : [];

  return (
    <div className="max-w-3xl space-y-5">
      {/* ── ADIM 1 ──────────────────────────────────────────────────────── */}
      <div className="border-border space-y-3 rounded-lg border p-4">
        <div className="flex flex-wrap items-center gap-2">
          <DurumRozeti durum={siparis ? "olumlu" : "bilgi"} isaretsiz>
            {t("adim1")}
          </DurumRozeti>
          <Label htmlFor="kargo-kodu" className="text-sm font-medium">
            {t("kargoKoduEtiketi")}
          </Label>
        </div>

        <BarkodGirisi
          id="kargo-kodu"
          value={kargoKodu}
          onChange={setKargoKodu}
          onOkundu={(k) => siparisAra(k)}
          inputRef={kargoOdagi}
          autoFocus
          disabled={bekliyor}
          placeholder={t("kargoKoduIpucu")}
          kameraBasligi={t("kargoKoduEtiketi")}
        />

        {kamera ? (
          <KameraSeridi
            key={kamera.tur === "KOMUT" ? `${kamera.baslaKomutId}-${kamera.komut}` : "yazilamadi"}
            istek={kamera}
            onBasarisiz={setBasarisizKomut}
          />
        ) : siparis ? (
          /* K385 — 1. okutmadan sonra: kaydın nasıl başlayacağı yazar (kayıt henüz yok). */
          <p className={`rounded-md p-3 text-sm font-medium ${DURUM_KUTUSU.bilgi}`}>{t("kameraBaslatIpucu")}</p>
        ) : null}

        {/*
          ⚠ SESSİZ BAŞARISIZLIK YASAK (İlke #5) — VE "BULUNAMADI" ÜÇE AYRILIR.
          Tek cümle üç sebebi birden anlatamaz; kullanıcı hangi işi yapacağını
          bilemez. Sunucu sebebi ÖLÇÜP gönderiyor, ekran yalnız çiziyor.
        */}
        {/*
          ⭐ BEŞİNCİ HÂL AYRI ÇİZİLİR (K240): kod bir ÜRÜNSE ekran bunu ADIYLA
          söyler ve o ürünü bekleyen siparişleri TIKLANABİLİR verir — kullanıcı
          elinde kutuyla "hangi sipariş" diye aramaz (İlke #9, #16).
        */}
        {bulunamadi?.durum === "URUN_KODU" ? (
          <div className={`space-y-2 rounded-md p-3 text-sm ${DURUM_KUTUSU.uyari}`}>
            <p className={DURUM_YAZISI.uyari}>
              {t("urunKoduOkundu", { urun: bulunamadi.urunAdi ?? t("urunKoduBilinmeyen") })}
            </p>
            {bulunamadi.siparisler.length === 0 ? (
              <p className={DURUM_YAZISI.uyari}>{t("urunKoduSiparisYok")}</p>
            ) : (
              <>
                <p className={DURUM_YAZISI.uyari}>
                  {t("urunKoduSiparisVar", { sayi: bulunamadi.siparisler.length })}
                </p>
                <div className="flex flex-wrap gap-2">
                  {bulunamadi.siparisler.map((x) =>
                    x.siparisKodu ? (
                      <Button
                        key={x.siparisKodu}
                        type="button"
                        variant="outline"
                        size="sm"
                        className="min-h-11 md:min-h-9"
                        onClick={() => siparisAra(x.siparisKodu ?? "")}
                      >
                        {x.siparisKodu} · {x.kanal}
                      </Button>
                    ) : null,
                  )}
                </div>
                {bulunamadi.dahaVar ? (
                  <p className={`text-xs ${DURUM_YAZISI.uyari}`}>{t("urunKoduDahaVar")}</p>
                ) : null}
              </>
            )}
          </div>
        ) : bulunamadi ? (
          <p className={`text-sm ${DURUM_YAZISI.notr}`} role="status">
            {bulunamadi.durum === "HIC_YOK"
              ? t("bulunamadiHicYok")
              : bulunamadi.durum === "ONAY_BEKLIYOR"
                ? t("bulunamadiOnayBekliyor", {
                    siparis: bulunamadi.siparisKodu ?? "—",
                  })
                : bulunamadi.durum === "KARGOYA_VERILMIS"
                  ? t("bulunamadiKargoyaVerilmis", {
                      siparis: bulunamadi.siparisKodu ?? "—",
                    })
                  : t("bulunamadiIptal", { siparis: bulunamadi.siparisKodu ?? "—" })}
          </p>
        ) : null}
      </div>

      {/* ── ADIM 2: sipariş bulundu, RAF söyleniyor ─────────────────────── */}
      {siparis ? (
        <div className="border-border space-y-4 rounded-lg border p-4">
          <div className="flex flex-wrap items-center justify-between gap-2">
            <div className="flex flex-wrap items-center gap-2">
              <DurumRozeti durum={adim === "ESLESTI" ? "olumlu" : "bilgi"} isaretsiz>
                {t("adim2")}
              </DurumRozeti>
              <span className="text-muted-foreground text-sm">{siparis.kanal}</span>
              {siparis.hazirlaniyor ? (
                <DurumRozeti durum="olumlu">{t("zatenHazirlaniyor")}</DurumRozeti>
              ) : null}
            </div>
            <Button
              type="button"
              variant="ghost"
              className="min-h-11"
              onClick={bastanBasla}
            >
              <RotateCcw className="size-4" />
              {t("bastanBasla")}
            </Button>
          </div>

          {/* Kimlik kodları LİSTEDE ve TIK-KOPYALA (İlke #3, #4). */}
          <div className="flex flex-wrap items-center gap-x-4 gap-y-1 text-sm">
            {siparis.siparisKodu ? (
              <span className="text-muted-foreground">
                {t("siparisNo")}:{" "}
                <KopyalanabilirKod deger={siparis.siparisKodu} etiket={t("siparisNo")} />
              </span>
            ) : null}
            {siparis.gonderiKodu ? (
              <span className="text-muted-foreground">
                {t("gonderiNo")}:{" "}
                <KopyalanabilirKod deger={siparis.gonderiKodu} etiket={t("gonderiNo")} />
              </span>
            ) : null}
          </div>

          {/* ── KALEMLER — RAF EN GÖRÜNÜR ŞEY ─────────────────────────── */}
          <ul className="space-y-2">
            {siparis.kalemler.map((k) => (
              <KalemSatiri
                key={k.saleItemId}
                kalem={k}
                resimEkleyebilir={resimEkleyebilir}
              />
            ))}
          </ul>

          {/* ⚠ RAF EKSİKSE AKIŞ DURMAZ, SÖYLER. */}
          {rafsizlar.length > 0 ? (
            <p className={`text-sm ${DURUM_YAZISI.uyari}`}>
              {t("rafGirilmemis", { adet: rafsizlar.length })}
            </p>
          ) : null}

          {/* ── ADIM 3: ürün okutma ─────────────────────────────────────── */}
          <div className="space-y-2 border-t pt-4">
            <Label htmlFor="urun-kodu" className="text-sm font-medium">
              {t("urunKoduEtiketi")}
            </Label>
            <BarkodGirisi
              id="urun-kodu"
              value={urunKodu}
              onChange={setUrunKodu}
              onOkundu={(k) => urunTeyitEt(k)}
              inputRef={urunOdagi}
              disabled={bekliyor}
              placeholder={t("urunKoduIpucu")}
              kameraBasligi={t("urunKoduEtiketi")}
            />

            {/*
              ═══ RAF DOĞRULAMASI (K50 ⑤) — NÖTR KUTU ══════════════════════
              ⛔ YEŞİL DEĞİL: yeşil "iş bitti" der ve raf okutmak bir iş
              bitirmez. Ürün hâlâ okutulacak. Nötr renk bunu söylüyor.
              ⚠ Yalnız raf okununca çıkar; sonraki ürün okumasında silinir.
            */}
            {/* K385 — eksik ürünle okutulan etiket: kırmızı, çünkü bir iş YAPILMADI (İlke #5). */}
            {etiketUyarisi ? (
              <p className={`rounded-md p-3 text-sm font-medium ${DURUM_KUTUSU.olumsuz}`} role="alert">
                {t("etiketEksikUrun")}
              </p>
            ) : null}

            {rafNotu ? (
              <div className={`rounded-md p-3 ${DURUM_KUTUSU.notr}`} role="status">
                <p className="flex items-center gap-2 text-sm">
                  <MapPin className="size-4 shrink-0" aria-hidden />
                  {rafNotu}
                </p>
              </div>
            ) : null}

            {/*
              ═══ K203 — AYNI "EŞLEŞTİ" ADIMI ÜÇ FARKLI CÜMLE TAŞIR ═══════
              ⛔ NİYE: `adet: 2` olan bir kalemde tek okutma "eşleştirilebilir
              — paketleyebilirsiniz" derse, ikinci fiziksel birim hiç
              doğrulanmadan paketlenir (Halil'in fotoğrafla bulduğu kusur,
              10.09.2026). Renk hâlâ OLUMLU (doğru ürün, iyi haber) ama
              metin DEVAM EDİYOR mu TAMAMLANDI mı ayrı söylüyor.
            */}
            {adim === "ESLESTI" && sonTeyitDetay ? (
              <div className={`rounded-md p-3 ${DURUM_KUTUSU.olumlu}`} role="status">
                <p className="text-sm font-medium">
                  {sonTeyitDetay.zatenTamdi
                    ? t("eslestiZatenTam", { adet: sonTeyitDetay.adet })
                    : sonTeyitDetay.teyitliAdet < sonTeyitDetay.adet
                      ? t("eslestiDevamEdiyor", {
                          teyitli: sonTeyitDetay.teyitliAdet,
                          adet: sonTeyitDetay.adet,
                          kalan: sonTeyitDetay.adet - sonTeyitDetay.teyitliAdet,
                        })
                      : t("eslesti")}
                </p>
              </div>
            ) : null}

            {/*
              ⚠ NÖTR, KIRMIZI DEĞİL. "Bu siparişte yok" bir suçlama değil bir
              bilgi: kullanıcı yanlış kutuyu almış da olabilir, kayıt eksik de
              olabilir. Akış KİLİTLENMEZ — başka bir ürün okutulabilir.
            */}
            {adim === "ESLESMEDI" ? (
              <div className={`rounded-md p-3 ${DURUM_KUTUSU.notr}`} role="status">
                <p className="text-sm">
                  {t("eslesmedi", { kod: okunmayanKod ?? "" })}
                </p>
              </div>
            ) : null}
          </div>

          {/* ── ADIM 4: paketlendi ──────────────────────────────────────── */}
          <div className="flex flex-wrap items-center gap-2 border-t pt-4">
            <Button
              type="button"
              className="min-h-11"
              disabled={bekliyor || !paketlenebilirMi(siparis) || siparis.hazirlaniyor}
              onClick={paketlendi}
            >
              <PackageCheck className="size-4" />
              {t("paketlendi")}
            </Button>

            {siparis.hazirlaniyor ? (
              <Button
                type="button"
                variant="ghost"
                className="min-h-11"
                disabled={bekliyor}
                onClick={geriAl}
              >
                {t("geriAl")}
              </Button>
            ) : null}

            {/*
              ⚠ KİLİTLİ DÜĞME SESSİZ KALMAZ (İlke #5): niye basılamadığı ve
              nasıl basılabileceği YAZILI. Sebepsiz gri bir düğme, kullanıcıyı
              "bozuk mu" diye düşündürür.
            */}
            {/* K385 — kayıt açıkken nasıl biteceği düğmenin yanında yazar. */}
            {kamera?.tur === "KOMUT" && kamera.komut === "BASLA" && !siparis.hazirlaniyor ? (
              <span className="text-xs font-medium">{t("kameraPaketlendiIpucu")}</span>
            ) : null}

            {!paketlenebilirMi(siparis) && !siparis.hazirlaniyor ? (
              <span className="text-muted-foreground text-xs">
                {t("paketlendiKilitli")}
              </span>
            ) : null}
          </div>
        </div>
      ) : null}
    </div>
  );
}

/** Tek kalem — RAF en görünür öğe, çünkü akışın çıktısı o. */
function KalemSatiri({
  kalem,
  resimEkleyebilir,
}: {
  kalem: PaketKalemi;
  resimEkleyebilir: boolean;
}) {
  const t = useTranslations("Paketle");

  /**
   * K203 — ÜÇ GÖRSEL DURUM, KARIŞTIRILMAZ:
   *   tam teyitli (adet==adet)     → OLUMLU (yeşil) — "bitti"
   *   kısmi teyitli (0<sayı<adet)  → BİLGİ — "devam ediyor", henüz bitmedi
   *   hiç okutulmadı               → NÖTR (varsayılan çerçeve)
   * Kısmi durumu OLUMLU ile aynı renge boyamak "bitti" yanılgısı üretirdi —
   * tam bunun için okuma bilgisi bir boolean'a sığmıyordu.
   */
  const tamTeyitli = kalemTamTeyitliMi(kalem);
  const kismiTeyitli = !tamTeyitli && kalem.teyitliAdet > 0;

  return (
    <li
      className={`rounded-md border p-3 ${
        tamTeyitli
          ? DURUM_KUTUSU.olumlu
          : kismiTeyitli
            ? DURUM_KUTUSU.bilgi
            : ""
      }`}
    >
      <div className="flex flex-wrap items-start justify-between gap-2">
        {/*
          ⚠ GÖRSEL ADIN SOLUNDA, AKIŞI BÖLMEDEN (K376). Raftan ürün alan kişi
          önce resme bakar, sonra kodu okutur; kutu bu yüzden adın YANINDA
          duruyor ve kendi satırını açmıyor — adet ve raf kutucukları yerinde
          kalır (İlke #12). `boyut={48}` telefonda da okunur bir kare.
        */}
        <div className="flex min-w-0 items-start gap-3">
          <UrunGorseli
            ekleyebilir={resimEkleyebilir}
            variantId={kalem.variantId}
            url={kalem.gorselUrl}
            kaynak={kalem.gorselKaynak}
            ad={kalem.urunAdi}
            boyut={48}
          />
          <div className="min-w-0 space-y-1">
            <p className="text-sm font-medium">
              {kalem.urunAdi}
              {kalem.varyantAdi ? (
                <span className="text-muted-foreground"> · {kalem.varyantAdi}</span>
              ) : null}
            </p>
            <div className="text-muted-foreground flex flex-wrap items-center gap-x-3 gap-y-1 text-xs">
              <span>
                {t("sku")}: <KopyalanabilirKod deger={kalem.sku} etiket={t("sku")} />
              </span>
              <span>
                {t("firmaSku")}:{" "}
                <KopyalanabilirKod deger={kalem.companySku} etiket={t("firmaSku")} />
              </span>
              {kalem.barcode ? (
                <span>
                  {t("barkod")}:{" "}
                  <KopyalanabilirKod deger={kalem.barcode} etiket={t("barkod")} />
                </span>
              ) : null}
            </div>
          </div>
        </div>

        {/* ⚠ ADET VE RAF YAN YANA, KOMPAKT KUTUCUK (İlke #12). */}
        <div className="flex shrink-0 items-center gap-2">
          <div className="bg-card rounded-lg border px-3 py-1.5 text-center">
            <p className={KUTU_ETIKETI}>{t("adet")}</p>
            {/*
              K203 — OKUTULAN/TOPLAM HER ZAMAN GÖSTERİLİR (adet 1 olsa
              bile), çünkü İlke #10 aynı işlemin her yerde aynı görünmesini
              ister: adete göre koşullu bir gösterim, "1 adetlik kalemlerde
              sayaç neden yok" sorusunu üretirdi. `0/1` → `1/1` geçişi de
              tek okutmanın gerçekten SAYILDIĞINI gösterir.
            */}
            <p className={`text-base ${KUTU_RAKAMI}`}>
              {kalem.teyitliAdet}/{kalem.adet}
            </p>
          </div>
          <div className="bg-card rounded-lg border px-3 py-1.5 text-center">
            <p className={`flex items-center gap-1 ${KUTU_ETIKETI}`}>
              <MapPin className="size-3" aria-hidden />
              {t("raf")}
            </p>
            <p className={`text-base ${KUTU_RAKAMI}`}>
              {kalem.rafKodu ?? (
                <span className={`text-sm ${DURUM_YAZISI.uyari}`}>
                  {t("rafYok")}
                </span>
              )}
            </p>
          </div>
        </div>
      </div>
    </li>
  );
}
