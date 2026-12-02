import { KALEM_GECERLI } from "@/lib/kalem-gecerli";
import Link from "@/components/niyetli-baglanti";
import { KargosuzNotu } from "@/components/kargosuz-notu";
import { izinVarMi, sayfaIzni } from "@/lib/yetki";
import { NakitOzeti } from "@/app/nakit-ozeti";
import { HakedisOzeti } from "@/app/hakedis-ozeti";
import {
  nakitTakvimiKur,
  type TakvimPenceresi,
} from "@/lib/panel/nakit-takvimi";
import {
  takvimBugunu,
  takvimSatirlariniTopla,
} from "@/lib/panel/takvim-verisi";
import { beklenenHakedisOzetiGetir } from "@/lib/panel/hakedis-ozeti";
import { getTranslations } from "next-intl/server";
import { ArrowRight, Plus, TriangleAlert } from "lucide-react";

import { KarSorunuCozumu } from "@/components/kar-sorunu";
import { ListeKarti } from "@/components/liste-karti";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
import { MarjSerhi } from "@/components/marj-serhi";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import {
  Table,
  TableBody,
  TableCell,
  TableHead,
  TableHeader,
  TableRow,
} from "@/components/ui/table";
import { bicimlendirici } from "@/lib/bicim";
import {
  gunMetni,
  PENCERE_TURLERI,
  PencereHatasi,
  pencereOlustur,
  type Pencere,
  type PencereTuru,
} from "@/lib/donem";
import { prisma } from "@/lib/prisma";
import { kargosuzParametreleri, satisKosulu } from "@/lib/liste-suzgeci";
import { suzgecAdresi } from "@/lib/suzgec";
import {
  raporHesapla,
  type ParaBirimiRaporu,
  type RaporGider,
  type RaporIade,
  type RaporDuzeltmesi,
  type RaporSatis,
  type RaporTazminat,
} from "@/lib/rapor";
import {
  TAZMINAT_TAHSILAT_EYLEMLERI,
  tazminatTahsilTarihleri,
} from "@/lib/tazminat";
import { donenTutar, iadeFarki } from "@/lib/tedarikci-iadesi";

import {
  KIYAS_ANAHTARLARI,
  ciroyaOran,
  degisim,
  kiyasCoz,
  kiyasPenceresi,
} from "@/lib/karsilastirma";
import { DurumRozeti } from "@/components/durum-rozeti";

import { PencereSecici } from "./pencere-secici";

import type { Currency } from "@/generated/prisma/enums";
import { DURUM_KUTUSU, DURUM_YAZISI } from "@/lib/renkler";
import { IADE_GECERLI } from "@/lib/iade-geri-alma";

/**
 * ============================================================================
 *  DÖNEM RAPORU
 * ----------------------------------------------------------------------------
 *  Kâr rakamları SNAPSHOT'lardan okunur — burada hiçbir kâr YENİDEN
 *  HESAPLANMAZ. Satışın kârı satış anında, iadenin etkisi iade anında
 *  yazılmıştı; rapor yalnızca toplar. Böylece oran/tarife bugün değişse
 *  geçmiş ayın raporu oynamaz.
 * ============================================================================
 */

export async function generateMetadata() {
  const tBaslik = await getTranslations("Basliklar");
  return { title: tBaslik("rapor") };
}

/**
 * Uyarı kutusunda kaç sorunlu kayıt doğrudan gösterilir.
 * Fazlası kutuyu ekran boyu uzatırdı; kalanı süzülmüş listeye gider.
 */
const GORUNEN_SORUN = 6;

export default async function RaporSayfasi({
  searchParams,
}: {
  searchParams: Promise<{
    pencere?: string;
    baslangic?: string;
    bitis?: string;
    /** Karşılaştırma tabanı: onceki | ucAy | gecenYil. Boşsa kapalı. */
    kiyas?: string;
    /** Nakit özeti penceresi: "14" (varsayılan) ya da "30". */
    takvim?: string;
  }>;
}) {
  await sayfaIzni("rapor.gor");

  const parametreler = await searchParams;
  const t = await getTranslations("Rapor");
  const tSatis = await getTranslations("Satis");
  const tGider = await getTranslations("Gider");
  const bicim = await bicimlendirici();

  const istenen = (parametreler.pencere ?? "BU_AY") as PencereTuru;
  const tur: PencereTuru = PENCERE_TURLERI.includes(istenen)
    ? istenen
    : "BU_AY";

  /**
   * ── NAKİT ÖZETİ — PANELDEN BURAYA TAŞINDI (kullanıcı kararı 21.08.2026)
   * ⚠ Panelin ÜST SIRASINDA duruyordu ve orada günlük iş kartlarıyla yer
   * paylaşıyordu. Nakit özeti günlük bir iş değil, İLERİYE bakan bir rapor
   * sorusu ("ne zaman sıkışırım"); panelin yerine burada duruyor.
   *
   * ⚠ KENDİ PENCERESİ VAR (14/30 gün) ve rapor dönem süzgecinden BAĞIMSIZ:
   * "vadesi gelen" sorusu geçmiş bir aralığa bağlanmaz. Bu ayrım panelde de
   * böyleydi ve taşınırken korundu — taşımak, davranışı değiştirmek değil.
   */
  /**
   * ⚠ YETKİ TAŞIMADA DÜŞMÜŞTÜ — TEST YAKALADI (21.08.2026).
   *
   * Panelde nakit takvimi `satis.kar.gor` ile korunuyordu ve izin yoksa
   * SORGU BİLE atılmıyordu. Rapor sayfasına taşırken bu koruma unutuldu:
   * sayfanın kendi izni `rapor.gor` ve o AYNI ŞEY DEĞİL — birinde rapor
   * görüp kâr göremeyen bir rol tanımlanabilir.
   *
   * Taşımak, davranışı değiştirmek değildir; koruma birebir geri kondu.
   */
  const karGorunur = await izinVarMi("satis.kar.gor");
  const takvimPenceresi: TakvimPenceresi =
    parametreler.takvim === "30" ? 30 : 14;
  const takvimBugun = takvimBugunu();
  /* ⚡ SÖZ — ana okumayla AYNI ANDA beklenir (K332, 13.10.2026). Eskiden takvim ·
     hakediş özeti · kargosuz sayısı · ana okuma SIRAYLA bekleniyordu; dördü de
     birbirinden bağımsız. Takvim ana okumadan sonra kurulur. */
  const takvimSatirlariSozu = karGorunur ? takvimSatirlariniTopla(takvimBugun) : Promise.resolve([]);
  takvimSatirlariSozu.catch(() => {});

  /**
   * ── BEKLENEN HAKEDİŞ ÖZETİ — RAPOR'A EKLENDİ (kullanıcı kararı 20.09.2026)
   * Aynı gerekçe: ileriye bakan bir rapor sorusu, panelin "bugün ne
   * yapmalıyım" sorusuna ait değil (bkz. `HakedisOzeti` başlığı).
   *
   * ⚠ İZİN AYRI: `hakedis.gor` ile korunuyor — `satis.kar.gor` ile AYNI ŞEY
   * DEĞİL (bir rol hakediş görüp kâr göremeyen biri olabilir). Sorgu bile
   * izin yoksa atılmaz (bkz. "yetki taşımada düşmüştü" dersi).
   */
  const hakedisGorunur = await izinVarMi("hakedis.gor");
  const hakedisOzetiSozu = hakedisGorunur
    ? beklenenHakedisOzetiGetir(takvimBugun)
    : Promise.resolve(null);
  hakedisOzetiSozu.catch(() => {});

  const an = new Date();
  let pencere: Pencere;
  let pencereHatasi: string | null = null;

  try {
    pencere = pencereOlustur(tur, an, {
      baslangic: parametreler.baslangic ?? "",
      bitis: parametreler.bitis ?? "",
    });
  } catch (hata) {
    // Bozuk aralık sessizce "bu ay"a düşmez; NEDEN düştüğü yazılır (#5).
    pencereHatasi =
      hata instanceof PencereHatasi && hata.kod === "TERS_ARALIK"
        ? t("tersAralik")
        : t("aralikGecersiz");
    pencere = pencereOlustur("BU_AY", an);
  }

  const aralik = { gte: pencere.baslangic, lt: pencere.bitisHaric };

  /**
   * K141 — KARGOSU DÜŞÜLMEMİŞ KÂR, BU DÖNEM. Satış listesinin süzgeç gövdesiyle
   * (`satisKosulu`) ve aynı parametrelerle sayılır; tıklanınca aynı küme açılır.
   * Bozuk aralık «bu ay»a düştüyse bağlantı da «bu ay»ı taşır — ekranla aynı dönem.
   */
  const kargosuzParam = kargosuzParametreleri({
    pencere: pencereHatasi ? "BU_AY" : tur,
    baslangic: parametreler.baslangic,
    bitis: parametreler.bitis,
  });
  const kargosuzSayisiSozu = karGorunur
    ? prisma.sale.count({ where: satisKosulu(kargosuzParam, an).kosul })
    : Promise.resolve(0);
  kargosuzSayisiSozu.catch(() => {});

  /**
   * Kıyas seçimi adreste yaşar; DÖNEM SEÇİMİ KORUNUR. Aynı düğmeye tekrar
   * basmak karşılaştırmayı KAPATIR — açtığın şeyi kapatmanın yolu, açtığın
   * düğmedir (İlke #10).
   */
  const kiyasAdresi = (yeni: string | null) => {
    const q = new URLSearchParams();
    if (parametreler.pencere) q.set("pencere", parametreler.pencere);
    if (parametreler.baslangic) q.set("baslangic", parametreler.baslangic);
    if (parametreler.bitis) q.set("bitis", parametreler.bitis);
    if (yeni) q.set("kiyas", yeni);
    const metin = q.toString();
    return metin ? `/rapor?${metin}` : "/rapor";
  };

  /**
   * KARŞILAŞTIRMA PENCERESİ — seçiliyse kurulur, değilse yok.
   *
   * Karşılaştırma KAPALI gelir: her rapora zorla ikinci bir rakam basmak,
   * kullanıcı istemediği hâlde ekranı iki katına çıkarırdı. Seçilince açılır
   * ve seçim adreste yaşar (özet ekranda döküm olmaz ilkesiyle aynı çizgi).
   */
  const kiyasTuru = kiyasCoz(parametreler.kiyas);
  const kiyasPencere = kiyasTuru ? kiyasPenceresi(pencere, kiyasTuru) : null;

  /**
   * SORGU İKİ PENCEREYİ DE KAPSAR AMA ARADAKİ BOŞLUĞU KAPSAMAZ.
   * "Geçen yıl aynı dönem" seçilince tek aralık kullansaydık 13 ayın
   * tamamını okurduk; oysa iki uçtaki pencereler yetiyor.
   */
  const ikiAralik = (alan: string) =>
    kiyasPencere
      ? {
          OR: [
            { [alan]: aralik },
            {
              [alan]: {
                gte: kiyasPencere.baslangic,
                lt: kiyasPencere.bitisHaric,
              },
            },
          ],
        }
      : { [alan]: aralik };

  const [
    satisKayitlari,
    iadeKayitlari,
    duzeltmeKayitlari,
    giderKayitlari,
    tazminatIzleri,
    takvimSatirlari,
    hakedisOzeti,
    kargosuzSayisi,
  ] =
    await Promise.all([
      prisma.sale.findMany({
        // Rapor ciro/NET taşır: iptal edilen satış hiç doğmamış sayılır.
        where: { ...ikiAralik("soldAt"), iptalTarihi: null },
        select: {
          id: true,
          code: true,
          soldAt: true,
          net1Amount: true,
          net2Amount: true,
          profitCurrency: true,
          profitStatus: true,
          items: {
            /** ⛔ KALDIRILMIŞ KALEM RAPOR CİROSUNA GİRMEZ (K78). */
            where: { ...KALEM_GECERLI },
            select: {
              quantity: true,
              unitPriceAmount: true,
              unitPriceCurrency: true,
            },
          },
        },
      }),
      /**
       * ⛔ İADE PENCERESİ **SATIŞIN** TARİHİNDEN (K185-③) — panelle AYNI kural.
       * Eskiden `ikiAralik("occurredAt")` idi, yani iadenin kendi günü.
       * Atıf satışın gününe çevrildiği için pencere de çevrilmek ZORUNDA:
       * yoksa iade çekilir ama görüntülenen aylardan hiçbirine düşmez ve
       * sessizce kaybolur. `ikiAralik` üst düzey alan için kurulduğundan
       * ilişkinin altına sarılıyor — `{ sale: { OR: [...] } }`.
       *
       * ⚠ MUHASEBE DÖNEMİ RAPORU (`lib/donem-raporu.ts`) BU KURALA UYMAZ ve
       * uymayacak: KDV düzeltmesi iadenin GERÇEKLEŞTİĞİ dönemde yapılır.
       * İki atıf gerekçeli ayrışır; fark ekranda yazılı.
       */
      prisma.return.findMany({
        where: { sale: ikiAralik("soldAt"), ...IADE_GECERLI },
        select: {
          id: true,
          saleId: true,
          code: true,
          /** ⛔ `occurredAt` SEÇİLMİYOR — atıf satışın gününden (K185-③). */
          sale: { select: { soldAt: true } },
          net1Amount: true,
          net2Amount: true,
          profitCurrency: true,
          profitStatus: true,
        },
      }),
      // Fire ve sayim farki: ADJUSTMENT + COUNT_CORRECTION hareketleri.
      // Gider tablosuna bakilmaz — tek kaynak stok defteri.
      prisma.stockMovement.findMany({
        where: {
          occurredAt: aralik,
          type: { in: ["ADJUSTMENT", "COUNT_CORRECTION"] },
        },
        select: {
          occurredAt: true,
          quantityDelta: true,
          unitCostAmount: true,
          unitCostCurrency: true,
          type: true,
          /* İadeden doğan hareketi ayırt etmek için — süzme SAF KATMANDA
           yapılır ki test görebilsin (bkz. rapor.ts, iadeKaynakliMi). */
          returnItemId: true,
        },
      }),
      prisma.expense.findMany({
        where: ikiAralik("spentAt"),
        select: {
          id: true,
          spentAt: true,
          amount: true,
          vatRate: true,
          currency: true,
          category: { select: { id: true, name: true, isFixed: true } },
        },
      }),
      /**
       * ⛔ TARİH SÜZGECİ YOK — `hazirlananSiparisKimlikleri()` İLE AYNI
       * GEREKÇE (`lib/panel/gorev-verisi.ts`). "En yeni iz kazanır" kuralı
       * TÜM geçmişe bakmak zorunda: dönem penceresine `ikiAralik` ile
       * kısıtlasaydık, bu dönemden ÖNCE tahsil edilip SONRA geri alınmış
       * bir kayıt yanlışlıkla hâlâ "tahsil edildi" sanılırdı. Küme bugün
       * küçük; büyürse alt sorguya çevrilir.
       */
      prisma.auditLog.findMany({
        where: {
          action: { in: [...TAZMINAT_TAHSILAT_EYLEMLERI] },
          targetType: "Compensation",
        },
        /* `detail` ŞART: tahsil günü (pazaryeri bildirimi) izin içinde durur. */
        select: { action: true, createdAt: true, targetId: true, detail: true },
      }),
      takvimSatirlariSozu,
      hakedisOzetiSozu,
      kargosuzSayisiSozu,
    ]);
  const takvim = nakitTakvimiKur({
    satirlar: takvimSatirlari,
    bugun: takvimBugun,
    pencereGun: takvimPenceresi,
  });

  const sayi = (deger: { toString(): string } | null) =>
    deger === null ? null : Number(deger.toString());

  const satislar: RaporSatis[] = satisKayitlari.map((satis) => {
    // Satışın para birimi: kâr snapshot'ındaki birim, yoksa ilk kalemin.
    // Kalemler farklı para biriminde olsaydı kâr motoru zaten
    // CURRENCY_MISMATCH derdi; gelir yalnız eşleşen kalemlerden toplanır.
    const paraBirimi: Currency =
      satis.profitCurrency ?? satis.items[0]?.unitPriceCurrency ?? "TRY";

    const gelir = satis.items
      .filter((k) => k.unitPriceCurrency === paraBirimi)
      .reduce(
        (t2, k) => t2 + Number(k.unitPriceAmount.toString()) * k.quantity,
        0,
      );

    return {
      id: satis.id,
      kod: satis.code,
      tarih: satis.soldAt,
      gelir,
      net1: sayi(satis.net1Amount),
      net2: sayi(satis.net2Amount),
      paraBirimi,
      durum: satis.profitStatus,
    };
  });

  const iadeler: RaporIade[] = iadeKayitlari.map((iade) => ({
    id: iade.id,
    satisId: iade.saleId,
    kod: iade.code,
    /** ⛔ ATIF SATIŞIN GÜNÜNE (K185-③) — iadenin kendi günü `/iadeler`de. */
    tarih: iade.sale.soldAt,
    net1: sayi(iade.net1Amount),
    net2: sayi(iade.net2Amount),
    paraBirimi: iade.profitCurrency ?? "TRY",
    durum: iade.profitStatus,
  }));

  const giderler: RaporGider[] = giderKayitlari.map((gider) => ({
    id: gider.id,
    tarih: gider.spentAt,
    tutar: Number(gider.amount.toString()),
    kdvOrani: Number(gider.vatRate.toString()),
    paraBirimi: gider.currency,
    kategoriId: gider.category.id,
    kategoriAd: gider.category.name,
    sabitMi: gider.category.isFixed,
  }));

  const duzeltmeler: RaporDuzeltmesi[] = duzeltmeKayitlari.map((d) => ({
    tarih: d.occurredAt,
    miktar: d.quantityDelta,
    birimMaliyet: sayi(d.unitCostAmount),
    paraBirimi: d.unitCostCurrency,
    tip: d.type === "COUNT_CORRECTION" ? "COUNT_CORRECTION" : "ADJUSTMENT",
    iadeKaynakliMi: d.returnItemId !== null,
  }));

  /**
   * TAHSİL EDİLMİŞ TAZMİNATLAR — ikinci adım, ilk sorgunun sonucuna bağlı
   * (K209). Önce HANGİ taleplerin şu an "tahsil edildi" durumunda olduğu
   * ve NE ZAMAN tahsil edildiği çözülür (`tazminatIzleri`den); sonra
   * yalnız o taleplerin tutar/karşı taraf/ürün bilgisi çekilir — tüm
   * `Compensation` tablosu değil.
   */
  const tahsilTarihleri = tazminatTahsilTarihleri(tazminatIzleri);
  const tahsilEdilenIdler = [...tahsilTarihleri.keys()];
  const tahsilEdilenTalepler = tahsilEdilenIdler.length
    ? await prisma.compensation.findMany({
        where: { id: { in: tahsilEdilenIdler } },
        select: {
          id: true,
          amount: true,
          settledAmount: true,
          currency: true,
          supplier: { select: { name: true } },
          carrier: { select: { name: true } },
          /* K386 — bağlı stok hareketi = tedarikçiye iade; maliyeti farkı kurar. */
          stokHareketleri: { select: { quantityDelta: true, unitCostAmount: true } },
          purchaseItem: {
            select: { variant: { select: { product: { select: { name: true } } } } },
          },
          returnItem: {
            select: { variant: { select: { product: { select: { name: true } } } } },
          },
        },
      })
    : [];

  const tazminatlar: RaporTazminat[] = tahsilEdilenTalepler.map((k) => ({
    id: k.id,
    // Bulunamayan tarih olamaz — `tahsilTarihleri` kümesinden geldi.
    tarih: tahsilTarihleri.get(k.id)!,
    /* K386: dönen para `settledAmount ?? amount` (eski kayıtlar talep kadar). */
    tutar: donenTutar({ amount: Number(k.amount.toString()), settledAmount: sayi(k.settledAmount) }),
    paraBirimi: k.currency,
    karsiTaraf: k.supplier?.name ?? k.carrier?.name ?? null,
    urunAdi:
      k.purchaseItem?.variant.product.name ??
      k.returnItem?.variant.product.name ??
      null,
    /* K305: alım kalemine bağlı = mal kabulde hasarlı, stoğa girmemiş adedin
       karta dönen parası — gelir DEĞİL (bkz. `RaporTazminat.alimIadesi`). */
    alimIadesi: k.purchaseItem !== null,
    tedarikciIadesi:
      k.stokHareketleri.length > 0
        ? {
            fark: iadeFarki(
              donenTutar({ amount: Number(k.amount.toString()), settledAmount: sayi(k.settledAmount) }),
              k.stokHareketleri.map((h) => ({ miktar: h.quantityDelta, birimMaliyet: sayi(h.unitCostAmount) })),
            ),
          }
        : null,
  }));

  const girdi = { satislar, iadeler, giderler, duzeltmeler, tazminatlar };
  const sonuc = raporHesapla(pencere, girdi);

  /**
   * KIYAS DÖNEMİ AYNI MOTORDAN GEÇER.
   *
   * `raporHesapla` pencereyi kendi içinde süzdüğü için ikinci çağrı aynı
   * veriyle yetiniyor. Kıyas için ayrı bir hesap yazmak, aynı kuralın
   * ikinci kopyasını doğururdu — bu oturumda tam olarak o yüzden bir hata
   * bulmuştuk (alım sayfası `select`i elle ikinci kez yazmıştı).
   */
  const kiyasSonuc = kiyasPencere ? raporHesapla(kiyasPencere, girdi) : null;

  /** Kıyas bloğunu para birimine göre bulur; o dönemde hiç hareket yoksa null. */
  const kiyasBlogu = (paraBirimi: string) =>
    kiyasSonuc?.paraBirimleri.find((b) => b.paraBirimi === paraBirimi) ?? null;

  const durumEtiketi = (durum: string) =>
    durum === "NO_COST"
      ? tSatis("durumKisaNoCost")
      : durum === "CURRENCY_MISMATCH"
        ? tSatis("durumKisaCurrency")
        : tSatis("durumKisaRule");

  /**
   * DEĞİŞİM ROZETİ — HEM SAYI HEM ORAN (kullanıcı isteği 15.08.2026).
   *
   * Yalnız yüzde gösterilseydi "%200 arttı" küçük rakamlarda abartılı
   * görünürdü (2 TL'den 6 TL'ye); yalnız sayı gösterilseydi büyüklüğün
   * anlamı kaybolurdu. İkisi birlikte duruyor.
   *
   * YÖN RENGİ İÇERİĞE GÖRE DEĞİL, KULLANICIYA GÖRE: gider ve zarar
   * kalemlerinde ARTIŞ kötüdür. Bu yüzden `artisIyiMi` çağıran taraftan
   * geliyor; burada tahmin edilmiyor.
   */
  function degisimRozeti(
    simdi: number,
    onceki: number | null,
    bicimle: (n: number) => string,
    artisIyiMi = true,
  ) {
    const d = degisim(simdi, onceki);
    /**
     * KIYAS DÖNEMİNDE KAYIT YOK. "Karşılaştırılamaz" DEMEK ZORUNDAYIZ:
     * rozeti hiç çizmemek "sorun yok" gibi okunur, %0 yazmak "hiç
     * değişmedi" der. İkisi de veri yokluğunu gizler (sessiz sıfır yasağı).
     */
    if (!d.karsilastirilabilir || d.mutlak === null) {
      return (
        <DurumRozeti durum="notr" isaretsiz>
          {t("kiyaslanamaz")}
        </DurumRozeti>
      );
    }
    if (d.mutlak === 0) {
      return (
        <DurumRozeti durum="notr" isaretsiz>
          {t("degisimYok")}
        </DurumRozeti>
      );
    }
    const iyi = d.mutlak > 0 === artisIyiMi;
    const yon = d.mutlak > 0 ? "▲" : "▼";
    return (
      <DurumRozeti durum={iyi ? "olumlu" : "olumsuz"} isaretsiz>
        <span className="tabular-nums">
          {yon} {bicimle(Math.abs(d.mutlak))}
          {/* Kıyas dönemi SIFIRSA yüzde yok — "%100 arttı" yalan olurdu. */}
          {d.yuzde === null ? "" : ` · ${bicim.yuzde(Math.abs(d.yuzde))}`}
        </span>
      </DurumRozeti>
    );
  }

  /** Üst kart — büyük rakam + değişim rozeti + altında not. */
  function kart(
    etiket: string,
    deger: string,
    not?: string,
    vurgu?: "iyi" | "kotu",
    rozet?: React.ReactNode,
  ) {
    return (
      <div className="space-y-1 rounded-lg border p-4">
        <div className="text-muted-foreground text-xs">{etiket}</div>
        <div
          className={
            vurgu === "kotu"
              ? "text-destructive text-xl font-semibold"
              : vurgu === "iyi"
                ? `text-xl font-semibold ${DURUM_YAZISI.olumlu}`
                : "text-xl font-semibold"
          }
        >
          {deger}
        </div>
        {rozet ? <div className="flex">{rozet}</div> : null}
        {not ? (
          <div className="text-muted-foreground text-xs">{not}</div>
        ) : null}
      </div>
    );
  }

  function blokCiz(b: ParaBirimiRaporu) {
    const para = (n: number) => bicim.para(n, b.paraBirimi);
    const k = kiyasBlogu(b.paraBirimi);

    /**
     * CİROYA ORANLA NET — kullanıcı isteği 15.08.2026.
     * Payda BRÜT CİRO; paneldeki "satış fiyatına göre" oranıyla AYNI tanım
     * ki iki ekran aynı kavramı farklı hesaplamasın. Ciro yoksa satır yok.
     */
    const oranNotu = (net: number, taban: string) => {
      const oran = ciroyaOran(net, b.satisGeliri);
      return oran === null
        ? taban
        : `${t("ciroyaOran", { oran: bicim.yuzde(oran) })} · ${taban}`;
    };

    return (
      <div key={b.paraBirimi} className="space-y-5">
        {sonuc.paraBirimleri.length > 1 ? (
          <h2 className="text-lg font-semibold">{b.paraBirimi}</h2>
        ) : null}

        {/*
          ⚠ MARJ ŞERHİ — bu ekran satış geliri ile NET'i YAN YANA basıyor
          (`satisGeliri` · `netBir` · `netIki`) ve okuyan ikisini kafasında
          oranlıyor. İçe aktarılan satışlar birincisine girip ikincisine
          girmediği için o oran olduğundan DÜŞÜK. Şerh maliyet bağı
          kurulunca kendiliğinden söner.
        */}
        <MarjSerhi />

        {/* ------------------------- ÜST KARTLAR ------------------------- */}
        <div className="grid gap-3 sm:grid-cols-2 lg:grid-cols-3">
          {kart(
            t("satisGeliri"),
            para(b.satisGeliri),
            undefined,
            undefined,
            degisimRozeti(b.satisGeliri, k?.satisGeliri ?? null, para),
          )}
          {kart(
            t("netBir"),
            para(b.brutNet1),
            oranNotu(b.brutNet1, t("brutNotu")),
            undefined,
            degisimRozeti(b.brutNet1, k?.brutNet1 ?? null, para),
          )}
          {kart(
            t("netIki"),
            para(b.brutNet2),
            oranNotu(b.brutNet2, t("brutNotu")),
            undefined,
            degisimRozeti(b.brutNet2, k?.brutNet2 ?? null, para),
          )}
          {/* K170: devreden KDV — yalnız > 0 iken (İlke #49). */}
          {b.devreden > 0
            ? kart(t("devredenBaslik"), para(b.devreden), t("devredenNot"))
            : null}
          {/* GİDERDE ARTIŞ KÖTÜDÜR — yön rengi tersine çevriliyor.
              AYRICA "DİKKATLİ OKU" İŞARETİ: aylık sabit giderler (kira,
              abonelik) ayın belirli bir gününe düşer. Eşit gün kıyası
              ciroyu adil böler ama gideri bölmez — ayın 10'unda düşen kira,
              8'inde bakıldığında bir dönemde var diğerinde yoktur. */}
          {kart(
            t("donemGiderleri"),
            para(b.giderNetDusen),
            kiyasPencere
              ? `${t("giderNotu")} · ⚠ ${t("giderKiyasNotu")}`
              : t("giderNotu"),
            undefined,
            degisimRozeti(
              b.giderNetDusen,
              k?.giderNetDusen ?? null,
              para,
              false,
            ),
          )}
          {kart(
            t("satisAdedi"),
            String(b.satisAdedi),
            undefined,
            undefined,
            degisimRozeti(b.satisAdedi, k?.satisAdedi ?? null, (n) =>
              String(n),
            ),
          )}
          {/* İADE SATIRI KARŞILAŞTIRMA ROZETİ ALMAZ (mimar kararı
              15.08.2026). Geçmiş ayın malı bu ay iade edilince etkisi BU
              ayın hanesine yazılır; rozet bunu "performans düşüşü" sanardı.
              Bu bir performans ölçüsü değil, GEÇMİŞE DÖNÜK DÜZELTMEDİR. */}
          {kart(
            t("iadeAdedi"),
            `${b.iadeAdedi} · ${para(b.iadeNet2)}`,
            kiyasPencere
              ? `${t("iadeEtkisi")} · ${t("iadeKiyasNotu")}`
              : t("iadeEtkisi"),
            b.iadeNet2 < 0 ? "kotu" : undefined,
          )}
        </div>

        {/* -------------------------- GERÇEK NET ------------------------- */}
        <div className="rounded-lg border-2 p-5">
          <div className="text-muted-foreground text-sm">{t("gercekNet")}</div>
          <div
            className={
              b.gercekNet < 0
                ? "text-destructive text-3xl font-bold"
                : `text-3xl font-bold ${DURUM_YAZISI.olumlu}`
            }
          >
            {para(b.gercekNet)}
          </div>
          <div className="text-muted-foreground mt-1 text-xs">
            {t("gercekNetForm")} · {para(b.brutNet2)} − {para(b.giderNetDusen)}
            {/* Net düzeltme EKSİ ise (kazanç kayıptan büyük) formülde
                "− −₺500" yazmaz; işaret düzeltilip artı olarak okunur. */}
            {b.duzeltmeZarari > 0
              ? ` − ${para(b.duzeltmeZarari)}`
              : b.duzeltmeZarari < 0
                ? ` + ${para(-b.duzeltmeZarari)}`
                : ""}
            {/* K209: sıfırken formülde görünmez — boş terim bilgi taşımaz. */}
            {b.tazminatGeliri > 0 ? ` + ${para(b.tazminatGeliri)}` : ""}
            {/* K386: tedarikçiye iade farkı — eksi ise zarar olarak düşer. */}
            {b.tedarikciIadeFarki < 0
              ? ` − ${para(-b.tedarikciIadeFarki)}`
              : b.tedarikciIadeFarki > 0
                ? ` + ${para(b.tedarikciIadeFarki)}`
                : ""}
          </div>
        </div>

        {/* ------------------- FİRE VE DÜZELTME ------------------------
            Stok defterinden türer; gider tablosuna YAZILMAZ. Bu yüzden
            gider dökümünde değil, kendi kutusunda duruyor. */}
        {/**
         * GÖRÜNÜRLÜK ÖLÇÜTÜ NET DEĞİL, HAREKETİN KENDİSİ — 16.08.2026.
         *
         * Koşul \`duzeltmeZarari !== 0\` idi. ₺500 fire ile ₺500 fazla
         * çıkan mal aynı dönemdeyse net sıfır olur ve kutu HİÇ ÇİZİLMEZDİ:
         * iki gerçek olay ekrandan tamamen silinirdi. Ölçüt artık net değil,
         * hareketin varlığı.
         */}
        {b.fireZarari > 0 ||
        b.fireKazanci > 0 ||
        b.sayimZarari > 0 ||
        b.sayimKazanci > 0 ||
        b.duzeltmeBilinmeyenAdet > 0 ? (
          <div className="space-y-2 rounded-lg border p-4">
            <div className="text-sm font-medium">{t("duzeltmeBaslik")}</div>
            {/* KAYIP VE KAZANÇ AYRI KUTU: biri diğerini götürmez. Sıfır
                olan kutu çizilmez — boş kutu bilgi taşımaz. */}
            <div className="grid gap-3 sm:grid-cols-3">
              {b.fireZarari > 0
                ? kart(
                    t("fireZarari"),
                    para(b.fireZarari),
                    t("duzeltmeAdet", { sayi: b.fireAdedi }),
                  )
                : null}
              {b.fireKazanci > 0
                ? kart(
                    t("fireKazanci"),
                    para(b.fireKazanci),
                    t("duzeltmeAdet", { sayi: b.fireKazancAdedi }),
                  )
                : null}
              {b.sayimZarari > 0
                ? kart(
                    t("sayimZarari"),
                    para(b.sayimZarari),
                    t("duzeltmeAdet", { sayi: b.sayimAdedi }),
                  )
                : null}
              {b.sayimKazanci > 0
                ? kart(
                    t("sayimKazanci"),
                    para(b.sayimKazanci),
                    t("duzeltmeAdet", { sayi: b.sayimKazancAdedi }),
                  )
                : null}
              {kart(
                t("duzeltmeToplam"),
                para(b.duzeltmeZarari),
                t("duzeltmeToplamNotu"),
              )}
              {/* K305: sayım farkı + fazla çıkan mal — VERİ DÜZELTMESİ, GERÇEK NET'e girmez. */}
              {kart(
                t("veriDuzeltmesi"),
                `${b.veriDuzeltmeEtkisi > 0 ? "+" : ""}${para(b.veriDuzeltmeEtkisi)}`,
                t("veriDuzeltmesiNotu"),
              )}
            </div>
            {b.duzeltmeBilinmeyenAdet > 0 ? (
              <p className={`text-sm ${DURUM_YAZISI.uyari}`}>
                {t("duzeltmeBilinmeyen", { sayi: b.duzeltmeBilinmeyenAdet })}
              </p>
            ) : null}
            <p className="text-muted-foreground text-xs">{t("duzeltmeNotu")}</p>
          </div>
        ) : null}

        {/* ---------------- HESAPLANAMAYANLAR — TIKLANABİLİR -------------
            Uyarı "bir sorun var" demekle kalmaz, SORUNUN NEREDE olduğunu
            gösterir: her kayıt kendi satışına giden bir bağlantıdır.
            _Kullanıcı isteği 10.08.2026: "tıklayınca problemli olan yere
            giderse kullanıcı kolaylığı olmuş olur."_                    */}
        {b.hesaplanamayanSatisAdedi > 0 || b.hesaplanamayanIadeAdedi > 0 ? (
          <div className={`space-y-3 rounded-md p-3 ${DURUM_KUTUSU.uyari}`}>
            <div className="space-y-1">
              <p
                className={`flex gap-2 text-sm font-medium ${DURUM_YAZISI.uyari}`}
              >
                <TriangleAlert className="mt-0.5 size-4 shrink-0" />
                <span>
                  {t("hesaplanamayanBaslik", {
                    sayi: b.hesaplanamayanSatisAdedi,
                  })}
                </span>
              </p>
              <p className={`text-xs ${DURUM_YAZISI.uyari}`}>
                {t("hesaplanamayanNotu")} {t("hesaplanamayanTikla")}
              </p>
            </div>

            <div className="flex flex-wrap gap-2">
              {[...b.hesaplanamayanSatislar, ...b.hesaplanamayanIadeler]
                .slice(0, GORUNEN_SORUN)
                .map((kayit) => (
                  <Button
                    key={`${kayit.satisId}-${kayit.tarih.getTime()}`}
                    variant="outline"
                    size="sm"
                    className={`bg-background ${DURUM_YAZISI.uyari} border-current/40`}
                    asChild
                  >
                    <Link href={`/satislar/${kayit.satisId}`}>
                      <ArrowRight />
                      <span>{bicim.tarih(kayit.tarih)}</span>
                      <span className="font-mono text-xs">
                        {kayit.kod ?? tSatis("siparisNoYok")}
                      </span>
                      <Badge variant="secondary">
                        {durumEtiketi(kayit.durum ?? "RULE_MISSING")}
                      </Badge>
                    </Link>
                  </Button>
                ))}
            </div>

            {/* Çok sayıda varsa hepsi listede süzülür. */}
            {b.hesaplanamayanSatisAdedi + b.hesaplanamayanIadeAdedi >
            GORUNEN_SORUN ? (
              <Button variant="outline" size="sm" asChild>
                <Link href="/satislar?kar=eksik">
                  {t("hepsiniGor", {
                    sayi:
                      b.hesaplanamayanSatisAdedi +
                      b.hesaplanamayanIadeAdedi -
                      GORUNEN_SORUN,
                  })}
                </Link>
              </Button>
            ) : null}

            {b.hesaplanamayanIadeAdedi > 0 ? (
              <p className={`text-xs ${DURUM_YAZISI.uyari}`}>
                {t("hesaplanamayanIade", { sayi: b.hesaplanamayanIadeAdedi })}
              </p>
            ) : null}

            {/* SORUNU YAZDIK — ÇÖZÜMÜ DE YAZ. Kutuda hangi nedenler varsa
                yalnızca onların yol haritası çıkar; üçünü birden yazıp
                ekranı doldurmaz. */}
            {[
              ...new Set(
                [...b.hesaplanamayanSatislar, ...b.hesaplanamayanIadeler].map(
                  (k) => k.durum ?? "RULE_MISSING",
                ),
              ),
            ].map((durum) => (
              <KarSorunuCozumu key={durum} durum={durum} />
            ))}
          </div>
        ) : null}

        {/* --------------- TEDARİKÇİYE İADE FARKI (K386) ---------------
            Dönen para − stoktan giden malın maliyeti. Yalnız iade varsa çizilir;
            kaynak listesi `/tedarikci-iadeleri`nde (İlke #16). */}
        {b.tedarikciIadesiAdedi > 0 ? (
          <div className="space-y-1 rounded-lg border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-medium">{t("tedarikciIadeFarkiBaslik")}</div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/tedarikci-iadeleri">{t("tedarikciIadeleriniGor")}</Link>
              </Button>
            </div>
            <div className={`text-2xl font-semibold ${b.tedarikciIadeFarki < 0 ? DURUM_YAZISI.olumsuz : ""}`}>
              {para(b.tedarikciIadeFarki)}
            </div>
            <p className="text-muted-foreground text-xs">
              {t("tedarikciIadeFarkiNotu", { sayi: b.tedarikciIadesiAdedi, tutar: para(b.tedarikciIadesiTutari) })}
            </p>
            {b.tedarikciIadeFarkiBilinmeyen > 0 ? (
              <p className={`text-xs ${DURUM_YAZISI.uyari}`}>
                {t("tedarikciIadeFarkiBilinmeyen", { sayi: b.tedarikciIadeFarkiBilinmeyen })}
              </p>
            ) : null}
          </div>
        ) : null}

        {/* ------------------------ TAZMİNAT GELİRİ (K209) ------------------------
            Tedarikçiden tahsil edilmiş tazminat — GERÇEK NET'e eklenir.
            Boş kutu bilgi taşımaz (İlke #13); yalnız tahsilat varsa çizilir. */}
        {b.tazminatAdedi > 0 || b.alimIadesiAdedi > 0 ? (
          <div className="space-y-2 rounded-lg border p-4">
            <div className="flex flex-wrap items-center justify-between gap-2">
              <div className="text-sm font-medium">
                {t("tazminatGeliriBaslik")}
              </div>
              <Button variant="outline" size="sm" asChild>
                <Link href="/tazminat">{t("tazminatTalepleriGor")}</Link>
              </Button>
            </div>
            <div className={`text-2xl font-semibold ${DURUM_YAZISI.olumlu}`}>
              {para(b.tazminatGeliri)}
            </div>
            <p className="text-muted-foreground text-xs">
              {t("tazminatGeliriNotu", { sayi: b.tazminatAdedi })}
            </p>
            {b.alimIadesiAdedi > 0 ? (
              <p className="text-muted-foreground text-xs">
                {t("alimIadesiNotu", { sayi: b.alimIadesiAdedi, tutar: para(b.alimIadesiTutari) })}
              </p>
            ) : null}
            {/* KAYNAK VERİ SATIR SATIR GÖRÜNÜR (İlke #16) — tıklanacak bir
                detay sayfası yok (/tazminat kalem bazlı bağlantı vermiyor),
                bu yüzden liste doğrudan burada açık duruyor. */}
            <div className="divide-y">
              {b.tazminatKalemleri.map((tz) => (
                <div
                  key={tz.id}
                  className="flex flex-wrap items-center justify-between gap-x-3 gap-y-0.5 py-1.5 text-sm"
                >
                  <span className="min-w-0 flex-1 truncate">
                    {tz.urunAdi ?? t("tazminatUrunBilinmiyor")}
                    {tz.karsiTaraf ? ` · ${tz.karsiTaraf}` : ""}
                    {tz.alimIadesi ? ` · ${t("alimIadesiEtiketi")}` : ""}
                  </span>
                  <span className="text-muted-foreground shrink-0 text-xs whitespace-nowrap">
                    {bicim.tarih(tz.tarih)}
                  </span>
                  <span className="shrink-0 font-medium whitespace-nowrap">
                    {para(tz.tutar)}
                  </span>
                </div>
              ))}
            </div>
          </div>
        ) : null}

        {/* ------------------------ GİDER DÖKÜMÜ ------------------------- */}
        <Card>
          <CardHeader>
            <CardTitle>{t("giderDokumu")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            {b.kategoriler.length === 0 ? (
              <div className="rounded-lg border border-dashed p-6 text-center">
                <p className="text-muted-foreground text-sm">{t("giderYok")}</p>
                <Button variant="outline" className="mt-3" asChild>
                  <Link href="/giderler/yeni">
                    <Plus />
                    {t("giderEkle")}
                  </Link>
                </Button>
              </div>
            ) : (
              <>
                <div className="hidden overflow-x-auto rounded-lg border md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{t("sutunKategori")}</TableHead>
                        <TableHead>{t("sutunTur")}</TableHead>
                        <TableHead className="text-right">
                          {t("sutunAdet")}
                        </TableHead>
                        <TableHead className="text-right">
                          {t("sutunKdvDahil")}
                        </TableHead>
                        <TableHead className="text-right">
                          {t("sutunKdv")}
                        </TableHead>
                        <TableHead className="text-right">
                          {t("sutunNetDusen")}
                        </TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {b.kategoriler.map((k) => (
                        <TableRow key={k.kategoriId}>
                          <TableCell>{k.kategoriAd}</TableCell>
                          <TableCell>
                            <Badge variant="outline">
                              {k.sabitMi ? tGider("sabit") : tGider("degisken")}
                            </Badge>
                          </TableCell>
                          <TableCell className="text-right">{k.adet}</TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            {para(k.kdvDahil)}
                          </TableCell>
                          <TableCell className="text-muted-foreground text-right whitespace-nowrap">
                            {para(k.kdv)}
                          </TableCell>
                          <TableCell className="text-right font-medium whitespace-nowrap">
                            {para(k.netDusen)}
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                <div className="space-y-3 md:hidden">
                  {b.kategoriler.map((k) => (
                    <ListeKarti
                      key={k.kategoriId}
                      baslik={
                        <span className="flex flex-wrap items-center gap-2">
                          {k.kategoriAd}
                          <Badge variant="outline">
                            {k.sabitMi ? tGider("sabit") : tGider("degisken")}
                          </Badge>
                        </span>
                      }
                      alanlar={[
                        { etiket: t("sutunAdet"), deger: String(k.adet) },
                        {
                          etiket: t("sutunKdvDahil"),
                          deger: para(k.kdvDahil),
                        },
                        { etiket: t("sutunKdv"), deger: para(k.kdv) },
                        {
                          etiket: t("sutunNetDusen"),
                          deger: (
                            <span className="font-semibold">
                              {para(k.netDusen)}
                            </span>
                          ),
                        },
                      ]}
                    />
                  ))}
                </div>

                <div className="flex flex-wrap gap-6 text-sm">
                  <div>
                    <span className="text-muted-foreground">
                      {t("sabitToplam")}:{" "}
                    </span>
                    <span className="font-medium">
                      {para(b.sabitGiderNetDusen)}
                    </span>
                  </div>
                  <div>
                    <span className="text-muted-foreground">
                      {t("degiskenToplam")}:{" "}
                    </span>
                    <span className="font-medium">
                      {para(b.degiskenGiderNetDusen)}
                    </span>
                  </div>
                </div>

                <p className="text-muted-foreground text-xs">
                  {t("indirilebilirKdvNotu", {
                    tutar: para(b.giderIndirilebilirKdv),
                  })}
                </p>
              </>
            )}
          </CardContent>
        </Card>

        {/* --------------------- REFERANS GÖSTERGELER -------------------- */}
        <Card>
          <CardHeader>
            <CardTitle>{t("referansBaslik")}</CardTitle>
          </CardHeader>
          <CardContent className="space-y-3">
            <div className="grid gap-3 sm:grid-cols-2">
              <div className="rounded-lg border p-4">
                <div className="text-muted-foreground text-xs">
                  {t("satisBasinaGider")}
                </div>
                <div className="text-lg font-semibold">
                  {b.satisBasinaOrtGider === null
                    ? "—"
                    : para(b.satisBasinaOrtGider)}
                </div>
              </div>
              <div className="rounded-lg border p-4">
                <div className="text-muted-foreground text-xs">
                  {t("satisBasinaKar")}
                </div>
                <div className="text-lg font-semibold">
                  {b.satisBasinaOrtBrutKar === null
                    ? "—"
                    : para(b.satisBasinaOrtBrutKar)}
                </div>
              </div>
            </div>
            <p className="text-muted-foreground text-xs">{t("referansNotu")}</p>
          </CardContent>
        </Card>
      </div>
    );
  }

  return (
    <div className="space-y-6">
      <div className="flex flex-wrap items-start justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{t("baslik")}</h1>
          <p className="text-muted-foreground max-w-3xl text-sm">
            {t("aciklamaMetni")}
          </p>
        </div>
        <Button variant="outline" asChild>
          <Link href="/giderler">
            <Plus />
            {t("giderEkle")}
          </Link>
        </Button>
      </div>

      {/* Aralık bozuksa panel AÇIK kalır: kullanıcı tarihi düzeltebilsin. */}
      <PencereSecici
        secili={tur}
        baslangic={parametreler.baslangic ?? gunMetni(pencere.ilkGun)}
        bitis={parametreler.bitis ?? gunMetni(pencere.sonGun)}
      />

      {/* NAKİT ÖZETİ + BEKLENEN HAKEDİŞ — ikisi de panelden taşındı/eklendi;
          ikisi de ileriye bakan RAPOR sorusu, dönem süzgecinden bağımsız.
          İzinleri AYRI: biri `satis.kar.gor`, öteki `hakedis.gor` — biri
          yoksa öteki yine de çizilir. `NakitOzeti` kartının `h-full
          flex-col` kabuğu tam bu yan yana yerleşim için tasarlanmıştı. */}
      {karGorunur || hakedisOzeti ? (
        <div className="grid items-stretch gap-4 lg:grid-cols-2">
          {karGorunur ? (
            <NakitOzeti takvim={takvim} pencereGun={takvimPenceresi} />
          ) : null}
          {hakedisOzeti ? <HakedisOzeti ozet={hakedisOzeti} /> : null}
        </div>
      ) : null}

      {/* ══════════════════ KARŞILAŞTIRMA SEÇİCİ ══════════════════
          Kapalı gelir; her rapora zorla ikinci bir rakam basmak ekranı
          gereksiz yere iki katına çıkarırdı. Seçim adreste yaşar.

          KIYASLANAN ARALIK YAZILI DURUR: "1–15 Ağu ↔ 1–15 Tem". Tanım
          ekranda olmazsa rozet sessiz bir varsayıma dönerdi — kâr
          oranlarında da aynı ilkeyi uyguladık. */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="text-muted-foreground text-sm">
          {t("kiyasBaslik")}
        </span>
        {KIYAS_ANAHTARLARI.map((a) => (
          <Button
            key={a}
            asChild
            size="sm"
            variant={kiyasTuru === a ? "default" : "outline"}
            className="h-11 md:h-8"
          >
            <Link href={kiyasAdresi(kiyasTuru === a ? null : a)}>
              {t(`kiyas_${a}`)}
            </Link>
          </Button>
        ))}
        {kiyasPencere ? (
          <span className="text-muted-foreground text-xs">
            {bicim.tarih(pencere.baslangic)} – {bicim.tarih(pencere.sonGun)}
            {" ↔ "}
            {bicim.tarih(kiyasPencere.baslangic)} –{" "}
            {bicim.tarih(kiyasPencere.sonGun)}
          </span>
        ) : null}
      </div>

      {kiyasPencere ? (
        <p className="text-muted-foreground text-xs">{t("kiyasNotu")}</p>
      ) : null}

      {pencereHatasi ? (
        <p
          className="text-destructive border-destructive/50 rounded-md border p-3 text-sm font-medium"
          role="alert"
        >
          {pencereHatasi}
        </p>
      ) : null}

      <p className="text-muted-foreground text-sm">
        {bicim.tarih(pencere.baslangic)} — {bicim.tarih(pencere.sonGun)}
      </p>

      {/* K141: kârı kargo düşülmeden hesaplanan satışlar — rakamların ÜSTÜNDE, listeye götürür. */}
      {kargosuzSayisi > 0 ? (
        <KargosuzNotu
          adres={suzgecAdresi("/satislar", kargosuzParam, {})}
          metin={t("kargosuzNotu", { sayi: kargosuzSayisi })}
          goster={t("kargosuzGoster")}
        />
      ) : null}

      {sonuc.bos ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          <p className="font-medium">{t("bosBaslik")}</p>
          <p className="text-muted-foreground mt-1 text-sm">{t("bosIpucu")}</p>
        </div>
      ) : (
        <div className="space-y-8">
          {sonuc.paraBirimleri.map(blokCiz)}
          {sonuc.paraBirimleri.length > 1 ? (
            <p className="text-muted-foreground text-xs">
              {t("paraBirimiNotu")}
            </p>
          ) : null}
        </div>
      )}
    </div>
  );
}
