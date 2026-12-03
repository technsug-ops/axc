import { getTranslations } from "next-intl/server";
import { KodAramaKutusu } from "@/components/kod-arama-kutusu";
import { sayfaIzni } from "@/lib/yetki";
import Link from "@/components/niyetli-baglanti";
import { CircleCheck, TriangleAlert, Upload } from "lucide-react";

import { Baglanti } from "@/components/baglanti";
import { KopyalanabilirKod } from "@/components/kopyalanabilir-kod";
import { ListeKarti } from "@/components/liste-karti";
import { ListeyiHatirla } from "@/components/liste-hafizasi-bilesenleri";
import { SatirKarti, SatirListesi } from "@/components/satir-karti";
import { SekmeliBolum } from "@/components/sekmeli-bolum";
import { SuzgecCubugu, type SuzgecTanimi } from "@/components/suzgec-cubugu";
import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import { isTakvimGunu, gunDegeri } from "@/lib/donem";
import { beklenenHakedis, odemeDurumu } from "@/lib/hakedis/eslestir";
import {
  gecmisOdemeAnahtari,
  gelecekOdemeAnahtari,
  gelecekOdemeBrutMu,
  gelecekOdemeleriGrupla,
  HAKEDIS_ESIKLERI,
  odemeleriSuz,
  odemeToplamlari,
  type OdemeKalemi,
  type TahminBileseni,
  type TahminiKesinti,
} from "@/lib/hakedis/model";
import { prisma } from "@/lib/prisma";
import { sayfaCoz } from "@/lib/sayfalama";
import { suzgecAdresi } from "@/lib/suzgec";
import { KanalDagilimiGrafigi } from "./kanal-dagilimi-grafigi";
import {
  ODEME_ARAMA_PARAMETRESI,
  ODEME_KIPI_PARAMETRESI,
  OdemeOzeti,
  type OdemeKipi,
  type OdemeSatiri,
} from "./odeme-ozeti";
import {
  DURUM_KUTUSU,
  DURUM_YAZISI,
  KANAL_RENGI_VARSAYILAN,
  KANAL_RENKLERI,
  type DurumRengi,
} from "@/lib/renkler";
import { IADE_GECERLI } from "@/lib/iade-geri-alma";
import {
  hamdanAciklama,
  mutabakatIziniOku,
  ODEME_MUTABAKATI_IZI,
} from "@/lib/hakedis/ty-api-oku";
import { KUTU_ETIKETI, KUTU_RAKAMI } from "@/lib/kutu-bicimi";

export const dynamic = "force-dynamic";

/**
 * Uzun listelerde gösterilecek en fazla satır. Kesme SESSİZ DEĞİLDİR:
 * sınırı aşan her listede kaç kalemin gösterilmediği yazar.
 */
const LISTE_SINIRI = 100;

export async function generateMetadata() {
  const tBaslik = await getTranslations("Basliklar");
  return { title: tBaslik("hakedis") };
}

/**
 * K220/K221 — HANGİ KANALIN HANGİ OTOMATİK İZ ADINI YAZDIĞI BURADA BİR KEZ
 * BEYAN EDİLİR. Haritada OLMAYAN kanal (N11 ve otomasyonu olmayan her kanal)
 * seçiliyken rozet "hiç çalışmadı" der — ki bu DOĞRUDUR: gerçekten otomatik
 * çekim yok, dosya elle yükleniyor. Yeni bir kanalın API çekimi eklendiğinde
 * eklenecek TEK satır burasıdır.
 */
const HAKEDIS_SENKRON_AKSIYONU: Record<string, string> = {
  Trendyol: "TY_HAKEDIS_CEKIM_CALISTI",
  Hepsiburada: "HB_HAKEDIS_CEKIM_CALISTI",
};

/** K289 — parti araması: dosya adı · kanal · hesap adı. Boş → koşul yok. */
function partiAramaKosulu(pq: string | undefined) {
  const e = (pq ?? "").trim();
  if (e === "") return {};
  return {
    OR: [
      { sourceFile: { contains: e } },
      { channelAccount: { name: { contains: e } } },
      { channelAccount: { channel: { name: { contains: e } } } },
    ],
  };
}

export default async function HakedisSayfasi({
  searchParams,
}: {
  searchParams: Promise<{
    kanal?: string;
    sekme?: string;
    odeme?: string;
    q?: string;
    /** K289 — parti (yüklenen rapor) araması; `q` ödeme özetinin araması. */
    pq?: string;
    sayfa?: string;
  }>;
}) {
  await sayfaIzni("hakedis.gor");

  const t = await getTranslations("Hakedis");
  const ortak = await getTranslations("Ortak");
  const bicim = await bicimlendirici();

  /**
   * ⚠ "sp" (searchParams), "p" DEĞİL: bu dosyada `p` zaten Settlement
   * kaydını dolaşan iki `.map((p) => …)` çağrısında kullanılıyor — aynı
   * adı burada da kullanmak o döngülerin İÇİNDE searchParams'ı sessizce
   * gölgelerdi.
   */
  const sp = await searchParams;
  const kanalSecili = (sp.kanal ?? "").trim() || undefined;

  /**
   * ═══════════════════════════════════════════════════════════════════════
   *  SEKMELER (K222-⑥, kullanıcı kararı 20.09.2026) — "çok fazla detay,
   *  hiç özet yok". Ekran ikiye bölündü:
   *   ÖZET  → kanal ödemeleri + bekleyen para + kanal dağılımı (panel gibi,
   *           tek bakışta okunur, döküm yok — İlke #13)
   *   DETAY → karşılaştırma/eşleşme/kalem dökümleri (satır sayısı veriyle
   *           büyüyen her şey burada yaşar)
   *  Seçim URL'ye yazılır (`lib/suzgec.ts` ilkesi) ve KANAL SÜZGECİYLE
   *  birlikte taşınır — sekme değiştirince filtre sıfırlanmaz.
   * ═══════════════════════════════════════════════════════════════════════
   */
  const SEKME_OZET = "ozet";
  const SEKME_DETAY = "detay";
  /**
   * KONTROL (22.09.2026, kullanıcı: "çok karışık, anlamak mümkün değil"):
   * eski "Detay" içeriği — satış bazlı karşılaştırma, eşleşmeyen kalemler,
   * yüklenen raporlar, bekleyen kalem dökümü — buraya taşındı. Detay artık
   * pazaryerinin kendi paneli gibi ÖDEME listesidir (`OdemeOzeti`).
   */
  const SEKME_KONTROL = "kontrol";
  const sekmeSecili =
    sp.sekme === SEKME_DETAY
      ? SEKME_DETAY
      : sp.sekme === SEKME_KONTROL
        ? SEKME_KONTROL
        : SEKME_OZET;
  const sekmeAdresi = (anahtar: string) =>
    suzgecAdresi("/hakedis", sp, { sekme: anahtar });

  /** Kanal filtresi — YALNIZ bu iki sorguya (ve satış sorgusuna) uygulanır. */
  const kanalKosulu = kanalSecili
    ? { channelAccount: { channel: { name: kanalSecili } } }
    : {};

  const senkronAksiyonlari = kanalSecili
    ? (HAKEDIS_SENKRON_AKSIYONU[kanalSecili] ? [HAKEDIS_SENKRON_AKSIYONU[kanalSecili]!] : [])
    : Object.values(HAKEDIS_SENKRON_AKSIYONU);

  const [partiler, kalemler, satislar, sonSenkronizasyon, kanalHesaplariVeri] =
    await Promise.all([
      prisma.settlement.findMany({
        /*
         * K289 · İlke #17: parti araması SORGUDA — liste en yeni 50 ile sınırlı,
         * ekranda süzülseydi 50'nin dışındaki eski parti bulunamazdı.
         */
        where: { ...kanalKosulu, ...partiAramaKosulu(sp.pq) },
        include: {
          channelAccount: { include: { channel: { select: { name: true } } } },
          _count: { select: { items: true } },
        },
        orderBy: { createdAt: "desc" },
        take: 50,
      }),
      prisma.settlementItem.findMany({
        where: kanalKosulu,
        include: {
          channelAccount: { include: { channel: { select: { name: true } } } },
          sale: { select: { id: true, code: true } },
        },
        orderBy: [{ dueDate: "asc" }, { createdAt: "asc" }],
      }),
      // Karşılaştırma için: kâr snapshot'ı + maliyet kesintisi.
      /* ⚡ YALNIZ «Kontrol» SEKMESİ AÇIKKEN (K332, 13.10.2026). Karşılaştırma
         yalnız o sekmede çizilir (`SekmeliBolum` yalnız seçili sekmeyi çizer);
         öteki sekmelerde bütün satışlar (canlı 8.370 satır, ~0,45 sn) + maliyet
         kayıtları boşuna okunuyordu. */
      sekmeSecili !== SEKME_KONTROL ? Promise.resolve([]) : prisma.sale.findMany({
        where: {
          // İptal edilen satıştan hakediş beklenmez.
          iptalTarihi: null,
          /**
           * ⛔ CANLI BULGU 20.09.2026: iade edilmiş satış bu karşılaştırmaya
           * GİREMEZ. "Beklenen" alanı `Sale.net1Amount`den okunur ve bu
           * rakam İADE ÖNCESİ kâr hesabıdır (iade, kârı geriye dönük
           * DEĞİŞTİRMEZ — "kâr snapshot'ı geçmişin kaydıdır" ilkesi).
           * Pazaryeri ise iade edilen siparişin parasını GERİ ALIR; hakediş
           * raporunda satış + iade satırları toplanıp NET SIFIRA döner.
           * Karşılaştırma "beklenen ₺1.335 / gerçekleşen ₺0" görüp "eksik
           * ödeme" derdi — oysa ödeme zaten doğru netlenmiş, eksik olan
           * hiçbir şey yok. Bu satışların hakediş takibi `/iadeler`
           * ekranındadır; burada yalnız YANLIŞ ALARM üretirler.
           */
          /** K44 ② — geri alınmış iade «iadesi var» sayılmaz. */
          returns: { none: IADE_GECERLI },
          ...kanalKosulu,
        },
        include: {
          channelAccount: { include: { channel: { select: { name: true } } } },
          fees: { where: { code: "MALIYET" }, select: { amount: true } },
        },
        orderBy: { soldAt: "desc" },
      }),
      /**
       * K220/K221 — "SON SENKRONİZASYON NE ZAMAN ÇALIŞTI" rozeti buradan
       * okur. Bu iz DEĞİŞİKLİK olmasa bile her koşumda yazılır (bkz.
       * `canli-ty-hakedis-cekim.ts`/`canli-hb-hakedis-cekim.ts` "kalp
       * atışı") — yoksa sessiz bir "hiçbir şey değişmedi" günü, "hiç
       * çalışmadı" ile karışırdı.
       *
       * ⚠ KANALA GÖRE AYRI: "Tümü" seçiliyken her iki kanalın en yenisi
       * gösterilir; tek kanal seçiliyken YALNIZ o kanalın izi okunur —
       * yoksa Hepsiburada'ya bakarken Trendyol'un senkron saati görünür,
       * ki bu yanlış bir iddia olurdu.
       */
      prisma.auditLog.findFirst({
        where: { action: { in: senkronAksiyonlari } },
        orderBy: { createdAt: "desc" },
        select: { createdAt: true },
      }),
      /**
       * SÜZGEÇ SEÇENEKLERİ VERİDEN GELİR (İlke #16'nın adres tarafı):
       * `kalemler`den TÜRETİLSEYDİ, bir kanal seçiliyken listede yalnız
       * O kanal kalır ve seçici kendi kendini daraltırdı — kullanıcı bir
       * daha "Tümü"ne dönemeden başka kanalları GÖREMEZDİ. Bu yüzden ayrı,
       * süzgeçten BAĞIMSIZ bir sorgu.
       */
      prisma.settlementItem.findMany({
        distinct: ["channelAccountId"],
        select: { channelAccount: { select: { channel: { select: { name: true } } } } },
      }),
    ]);

  /**
   * K384 — TRENDYOL ÖDEME EMRİ MUTABAKATI: çekimin en son yazdığı iz. Yalnız
   * Trendyol (ya da «Tümü») seçiliyken okunur — HB'ye bakarken TY'nin hükmü
   * görünmesin. İz yoksa satır «henüz kontrol yok» der, sessizce kaybolmaz.
   */
  const mutabakatGorunur = kanalSecili === undefined || kanalSecili === "Trendyol";
  const mutabakatKaydi = mutabakatGorunur
    ? await prisma.auditLog.findFirst({
        where: { action: ODEME_MUTABAKATI_IZI },
        orderBy: { createdAt: "desc" },
        select: { createdAt: true, detail: true },
      })
    : null;
  const mutabakat = mutabakatKaydi ? mutabakatIziniOku(mutabakatKaydi.detail) : null;
  const mutabakatEmirAdresi = (emir: string) =>
    suzgecAdresi("/hakedis", sp, {
      sekme: SEKME_DETAY,
      [ODEME_KIPI_PARAMETRESI]: "gecmis",
      [ODEME_ARAMA_PARAMETRESI]: emir,
    });

  const kanalSecenekleri = [
    ...new Set(kanalHesaplariVeri.map((k) => k.channelAccount.channel.name)),
  ].sort((a, b) => a.localeCompare(b, "tr"));

  const suzgecler: SuzgecTanimi[] = [
    {
      ad: "kanal",
      etiket: ortak("kanal"),
      secenekler: kanalSecenekleri.map((ad) => ({ deger: ad, etiket: ad })),
    },
  ];

  // "Bugün" İŞ saat diliminden — vade karşılaştırması gün-güne yapılır.
  const bugun = gunDegeri(isTakvimGunu(new Date()));

  /**
   * BEKLEYEN PARA: ödeme tarihi olmayan kalemler.
   * Beklenen tutar HENÜZ karşılaştırılmıyor (kâr motoru ile eşleme sonraki
   * iş); bu yüzden EKSIK/FAZLA ödeme durumu üretilmiyor, yalnız
   * bekliyor/gecikti ayrımı yapılıyor.
   */
  const bekleyenler = kalemler
    .filter((k) => k.paidAt === null)
    .map((k) => ({
      kayit: k,
      durum: odemeDurumu({
        beklenenTutar: null,
        gerceklesenTutar: null,
        vade: k.dueDate,
        odendiMi: false,
        bugun,
      }),
    }));

  const geciken = bekleyenler.filter((b) => b.durum === "GECIKTI");

  // Para birimi başına bekleyen toplam.
  const bekleyenToplam = new Map<string, number>();
  for (const b of bekleyenler) {
    const tutar = Number(b.kayit.amount.toString());
    bekleyenToplam.set(
      b.kayit.currency,
      (bekleyenToplam.get(b.kayit.currency) ?? 0) + tutar,
    );
  }

  /**
   * ═══════════════════════════════════════════════════════════════════════
   *  KANAL DAĞILIMI (görsel destek) — "Bekleyen Para"nın kanal kırılımı.
   * -------------------------------------------------------------------------
   *  ⚠ PASTA, EKRANDAKİ SÜZGECİ İZLER — kendi başına ayrı bir toplam
   *  ÜRETMEZ. Kanal seçiliyken `bekleyenler` zaten o kanala daralmış olur;
   *  pasta o hâlde TEK dilim gösterirdi ve bir dağılımdan söz edilemez —
   *  bu yüzden yalnız BİRDEN FAZLA kanal varken çizilir (sayı=liste ilkesi,
   *  bu kartın kendi ekranındaki karşılığı).
   *
   *  ⚠ TEK PARA BİRİMİ: hakediş bugün fiilen TRY'dir ama ileride EUR
   *  gelirse iki para birimini tek pastada toplamak yanlış bir toplam
   *  üretirdi. Baskın para birimi (varsa TRY) seçilir, ötekiler pastaya
   *  girmez — "Bekleyen Para" kutusu zaten her para birimini AYRI satırda
   *  gösteriyor, pasta onun tekrarı değil YALNIZ görsel destek.
   */
  const anaParaBirimi =
    bekleyenToplam.size === 0
      ? undefined
      : bekleyenToplam.has("TRY")
        ? "TRY"
        : [...bekleyenToplam.keys()][0];

  const kanalDagilimHaritasi = new Map<string, number>();
  if (anaParaBirimi) {
    for (const b of bekleyenler) {
      if (b.kayit.currency !== anaParaBirimi) continue;
      const ad = b.kayit.channelAccount.channel.name;
      kanalDagilimHaritasi.set(
        ad,
        (kanalDagilimHaritasi.get(ad) ?? 0) + Number(b.kayit.amount.toString()),
      );
    }
  }
  const kanalDagilimDilimleri = [...kanalDagilimHaritasi.entries()]
    .map(([ad, tutar]) => ({
      etiket: ad,
      tutar,
      renk: KANAL_RENKLERI[ad] ?? KANAL_RENGI_VARSAYILAN,
    }))
    .sort((a, b) => b.tutar - a.tutar);
  const kanalDagilimToplam = kanalDagilimDilimleri.reduce((t, d) => t + d.tutar, 0);

  /**
   * ═══════════════════════════════════════════════════════════════════════
   *  K220/K222 — KANAL ÖDEME GRUPLAMASI (pazaryerinin kendi paneliyle aynı
   *  mantık: "Ödeme Yapıldı" / "Tahmini Hesaplanmıştır")
   * -------------------------------------------------------------------------
   *  ⛔ KAPSAM: yalnız API'DEN OTOMATİK ÇEKİLEN kanallar (bugün Trendyol +
   *  Hepsiburada — `HAKEDIS_SENKRON_AKSIYONU` ile AYNI küme, iki yerde iki
   *  farklı liste olmasın diye). N11 (ve Excel'den yüklenen her şey) bu
   *  gruplamaya HİÇ girmez; onlar aşağıdaki düz "Bekleyen kalem dökümü"
   *  listesinde kalmaya devam eder.
   *
   *  ⚠ CANLI BULGU 20.09.2026 (kullanıcı): "Gelecek ödemeler" ham `dueDate`
   *  GÜNÜNE göre gruplanıyordu ve ekran sanki HER GÜN bir ödeme varmış gibi
   *  görünüyordu — "bu sıklıkta bir ödeme yok". Gerçek: pazaryeri yalnız
   *  BELİRLİ haftanın günlerinde öder (bkz. `KANAL_ODEME_GUNLERI`). Her
   *  siparişin kendi `dueDate` TAHMİNİ, o kanalın bir SONRAKİ gerçek ödeme
   *  gününe SNAP'lenir (`sonrakiOdemeGunu`) — farklı günlere düşen tahminler,
   *  aynı gerçek ödeme gününe denk geldiklerinde TEK satırda birleşir.
   *
   *  ⚠ GEÇMİŞ (ÖDENMİŞ) TARAFTA GRUPLAMA ANAHTARI KANALA GÖRE DEĞİŞİR:
   *  Trendyol'un API'si gerçek bir `paymentOrderId` veriyor — o kullanılır.
   *  Hepsiburada'nın API'si böyle bir kimlik VERMİYOR (bkz.
   *  `canli-hb-hakedis-cekim.ts`); onun için tek güvenilir gruplama `paidAt`
   *  GÜNÜDÜR — bu tahmin değil, GERÇEKLEŞMİŞ bir tarihtir, uydurma değildir.
   *  İkisi FARKLI kesinlik taşır — rozetler (`odemeEmriNo` var/yok) bunu
   *  ayırt eder.
   */
  /**
   * K233 (22.09.2026): N11 de gruplamaya girer — ama API'den değil, panelin
   * "Excel'e Aktar" TRANSFER dosyasından (`n11TransferOku`). O dosyada bir
   * satır bir banka transferidir ve tarihi GERÇEK ödeme günüdür; yani "ödeme
   * gününe göre grupla" kuralı N11'de tahmin değil, panelin kendi satırıdır.
   * Küme adı bu yüzden "API" değil "ödeme özeti kanalları". Senkron rozeti
   * (`HAKEDIS_SENKRON_AKSIYONU`) N11 için hâlâ "hiç çalışmadı" der — doğru:
   * otomatik çekim yok, dosya elle yüklenir.
   */
  const API_KANALLARI = new Set([...Object.keys(HAKEDIS_SENKRON_AKSIYONU), "N11"]);
  const apiKalemleri = kalemler.filter((k) =>
    API_KANALLARI.has(k.channelAccount.channel.name),
  );

  /**
   * ═══════════════════════════════════════════════════════════════════════
   *  TRENDYOL'UN GELECEK ÖDEMESİ BRÜTTÜR — KESİNTİ TAHMİNİ AYRI DÜŞÜLÜR
   *  (K222-⑨, ölçüm 20.09.2026)
   * -------------------------------------------------------------------------
   *  ⛔ KANALA ÖZEL VE BU BİLEREK. İki kanalın verisi FARKLI şey taşıyor:
   *   · Hepsiburada kalemleri kesintileri ZATEN içeriyor — toplamımız HB'nin
   *     kendi panelindeki rakamla kuruşuna tutuyor (84.680,85 = 84.680,85).
   *     Oraya kesinti düşmek DOĞRU olanı bozardı.
   *   · Trendyol'un `/settlements` ucu gelecek ödemede yalnız Satış/Kupon/
   *     İade satırı veriyor; kargo, platform hizmet bedeli ve stopaj satırları
   *     ancak ÖDEME ANINDA doğuyor. Ham toplam bu yüzden BRÜTTÜR.
   *
   *  ÖLÇÜM (TY'nin kendi "Gelecek Tahmini Ödemelerim" dosyaları, 6 ödeme):
   *      brüt gösterince ortalama hata  ₺7.860
   *      kesinti düşünce ortalama hata  ₺3.340   (21.09'da ₺18)
   *  Kesinti tahminimizin kendisi GERÇEKLEŞMİŞ ödemelerle doğrulandı: 21 ödeme
   *  emrinde kargo/platform/stopaj kalemlerimiz TY'nin fiilen kestiğiyle
   *  örtüşüyor (sipariş bazında kargo oranı tam 1,200 = KDV farkı).
   *
   *  ⚠ KALAN SAPMA KAPATILAMAZ VE ÖYLE YAZILIR: TY kargo faturasını ödemelere
   *  DÜZENSİZ bindiriyor (24.09'da ₺8.703, 21.09'da ₺6.179) — hangi ödemeye
   *  ne kadar bineceği önceden bilinemez. Bu yüzden rakam TAHMİNDİR ve ekran
   *  brütü de kesintiyi de AÇIKÇA yazar (İlke: para rakamı tabanıyla taşınır).
   *
   *  ⛔ KOMİSYON VE MALİYET DÜŞÜLMEZ: `SIPARIS_TUTARI` zaten komisyon sonrası
   *  (`sellerRevenue`), maliyet ise pazaryerine değil tedarikçiye ödenir.
   * ═══════════════════════════════════════════════════════════════════════
   */
  const TY_KESINTI_KODLARI = ["KARGO", "SABIT_GIDER", "STOPAJ"];
  const gelecekTySatisIdleri = [
    ...new Set(
      apiKalemleri
        .filter(
          (k) =>
            k.paidAt === null &&
            k.dueDate !== null &&
            /** ⚠ KURAL SAF GÖVDEDE — bkz. `gelecekOdemeBrutMu`. */
            gelecekOdemeBrutMu(k.channelAccount.channel.name) &&
            k.saleId !== null,
        )
        .map((k) => k.saleId!),
    ),
  ];
  const kesintiKayitlari =
    gelecekTySatisIdleri.length === 0
      ? []
      : await prisma.saleFee.findMany({
          where: {
            saleId: { in: gelecekTySatisIdleri },
            code: { in: TY_KESINTI_KODLARI },
          },
          select: { saleId: true, code: true, amount: true },
        });
  /**
   * Satış başına tahmini kesinti, BİLEŞEN bileşen (mutlak değer — hepsi gider).
   * K325-⑥: bileşen ayrı tutulur ki grupta TY'nin GERÇEK satırı varsa yalnız o
   * bileşenin tahmini düşülmesin (çift kesinti — 22.10 vakası).
   */
  const satisKesintisi = new Map<string, TahminiKesinti>();
  for (const f of kesintiKayitlari) {
    const b = f.code as TahminBileseni;
    const s = satisKesintisi.get(f.saleId) ?? {};
    s[b] = (s[b] ?? 0) + Math.abs(Number(f.amount.toString()));
    satisKesintisi.set(f.saleId, s);
  }

  type OdemeGrubu = {
    anahtar: string;
    kanalAdi: string;
    tarih: Date;
    /** Ekranda GÖSTERİLEN rakam: gelecek TY ödemesinde brüt − kesinti. */
    toplam: number;
    /** Kesinti öncesi ham toplam — ekranda ayrıca yazar. */
    brut: number;
    /** Tahmini kesinti (yalnız TY gelecek ödemesinde > 0). */
    kesinti: number;
    paraBirimi: string;
    sayi: number;
    /** Yalnız GEÇMİŞ ödemelerde anlamlı: gerçek bir ödeme emri no'su var mı. */
    odemeEmriNo: string | null;
  };

  /**
   * ÖDEME → KALEMLERİ (22.09.2026): "Ödeme özeti" satırı açılınca dökümü
   * gösterebilmek için her kalem grubuna bağlanır. ⚠ Anahtar, grubu üreten
   * AYNI gövdeden (`gecmisOdemeAnahtari` / `gelecekOdemeAnahtari`) — iki
   * formül olsaydı satırın rakamı ile açılan liste sessizce ayrışırdı.
   */
  const grupKalemleri = new Map<string, OdemeKalemi[]>();
  /**
   * K384 — tür adı Trendyol'un açıklamasını da taşır: «Tedarikçi Faturası» tek
   * başına tazmin mi kargo iadesi mi söylemiyor. Tür dökümü bu ada göre
   * gruplandığı için ikisi ayrı satır olur.
   */
  const turAdi = (k: { rawType: string | null; code: string; rawRow: string | null }) => {
    const a = hamdanAciklama(k.rawRow);
    const tur = k.rawType ?? k.code;
    return a ? `${tur} — ${a}` : tur;
  };
  const kalemOzeti = (k: (typeof apiKalemleri)[number]): OdemeKalemi => ({
    id: k.id,
    tur: turAdi(k),
    siparisNo: k.orderNo,
    saleId: k.saleId,
    kayitNo: k.externalId,
    tutar: Number(k.amount.toString()),
    paraBirimi: k.currency,
  });

  const gecmisOdemeGruplari = new Map<string, OdemeGrubu>();
  for (const k of apiKalemleri) {
    if (k.paidAt === null) continue;
    const kanalAdi = k.channelAccount.channel.name;
    /**
     * ⛔ İSTANBUL TAKVİM GÜNÜNE NORMALİZE EDİLİR (K222-④, 20.09.2026 canlı
     * bulgusu) — `paidAt` da API'nin ham zaman damgasıdır ve UTC gün sınırı
     * İstanbul'unkiyle uyuşmayabilir (`sonrakiOdemeGunu`daki AYNI hata
     * sınıfı). Anahtar VE gösterilen tarih AYNI normalize değerden gelir,
     * yoksa grup adı ile ekrandaki tarih birbirinden ayrışır.
     * TY: gerçek ödeme emri. HB (ve emri olmayan her kanal): ödeme GÜNÜ.
     * Gövde artık `lib/hakedis/model.ts`te (22.09) — ekranla paylaşılıyor.
     */
    const { anahtar, odemeGunu: paidGunu } = gecmisOdemeAnahtari({
      kanalAdi,
      paymentOrderId: k.paymentOrderId,
      paidAt: k.paidAt,
    });
    grupKalemleri.set(anahtar, [...(grupKalemleri.get(anahtar) ?? []), kalemOzeti(k)]);
    const g = gecmisOdemeGruplari.get(anahtar) ?? {
      anahtar,
      kanalAdi,
      tarih: paidGunu,
      toplam: 0,
      /** ⚠ GEÇMİŞ ÖDEMEDE KESİNTİ TAHMİNİ YOK: kesinti satırları artık
       *  GERÇEK kalem olarak defterde ve zaten toplamın içinde. */
      brut: 0,
      kesinti: 0,
      paraBirimi: k.currency,
      sayi: 0,
      odemeEmriNo: k.paymentOrderId,
    };
    g.toplam += Number(k.amount.toString());
    g.brut = g.toplam;
    g.sayi++;
    if (paidGunu > g.tarih) g.tarih = paidGunu;
    gecmisOdemeGruplari.set(anahtar, g);
  }
  const gecmisOdemeler = [...gecmisOdemeGruplari.values()].sort(
    (a, b) => b.tarih.getTime() - a.tarih.getTime(),
  );

  /**
   * ⚠ GRUPLAMA SAF GÖVDEDE — `gelecekOdemeleriGrupla`. Kesintinin satış başına
   * BİR KEZ sayılması para taşıyan bir kuraldır ve ekran içinde sınanamazdı;
   * gövdeye alınınca değer testiyle ve mutasyonla kilitlendi.
   */
  const gelecekKalemleri = apiKalemleri.filter(
    (k) => k.paidAt === null && k.dueDate !== null,
  );
  for (const k of gelecekKalemleri) {
    /* `bugun`: geçmişe düşen ödeme günü ileri kayar (K325-⑤) — gruplamayla AYNI anahtar. */
    const { anahtar } = gelecekOdemeAnahtari(k.channelAccount.channel.name, k.dueDate!, bugun);
    grupKalemleri.set(anahtar, [...(grupKalemleri.get(anahtar) ?? []), kalemOzeti(k)]);
  }
  const gelecekOdemeler: OdemeGrubu[] = gelecekOdemeleriGrupla(
    gelecekKalemleri.map((k) => ({
      kanalAdi: k.channelAccount.channel.name,
      vade: k.dueDate!,
      tutar: Number(k.amount.toString()),
      paraBirimi: k.currency,
      saleId: k.saleId,
      kod: k.code,
    })),
    satisKesintisi,
    bugun,
  ).map((g) => ({ ...g, odemeEmriNo: null }));

  /**
   * ═══════════════════════════════════════════════════════════════════════
   *  ÖDEME ÖZETİ (Detay sekmesi) — kip · arama · sayfa
   * -------------------------------------------------------------------------
   *  Süzgeç ve toplam SIRASI: önce arama süzer, toplam SÜZÜLMÜŞ kümeden
   *  alınır, sayfa dilimi EN SON (İlke #15: toplam görünen sayfanın değil
   *  süzgecin tamamının toplamıdır).
   */
  const odemeKipi: OdemeKipi = sp[ODEME_KIPI_PARAMETRESI] === "gelecek" ? "gelecek" : "gecmis";
  const odemeSorgusu = (sp[ODEME_ARAMA_PARAMETRESI] ?? "").trim();
  const odemeSatirlari: OdemeSatiri[] = (
    odemeKipi === "gecmis" ? gecmisOdemeler : gelecekOdemeler
  ).map((g) => ({ ...g, kalemler: grupKalemleri.get(g.anahtar) ?? [] }));
  const odemelerSuzulmus = odemeleriSuz(odemeSatirlari, odemeSorgusu);
  const odemeToplamlariSuzulmus = odemeToplamlari(odemelerSuzulmus);
  const odemeSayfasi = sayfaCoz(sp.sayfa, odemelerSuzulmus.length);
  const sayfadakiOdemeler = odemelerSuzulmus.slice(
    odemeSayfasi.atla,
    odemeSayfasi.atla + odemeSayfasi.boyut,
  );
  /** Seçili kanal otomatik çekimde değilse boş liste bir "yok" değil bir "gruplanamıyor"dur. */
  const odemeKapsamDisiKanal =
    kanalSecili && !API_KANALLARI.has(kanalSecili) ? kanalSecili : null;

  const ODEME_LISTE_SINIRI = 12;

  /**
   * BEKLENEN vs GERÇEKLEŞEN — satış bazında.
   *
   * Beklenen, kâr motorunun snapshot'ından türetilir (NET-1 + maliyet).
   * Gerçekleşen, o satışa bağlanmış hakediş kalemlerinin TOPLAMIDIR —
   * bir sipariş çok satırlıdır ve tek satıra bakmak yanıltır.
   *
   * Kâr hesaplanamamış satışta beklenen de YOKTUR: karşılaştırma
   * yapılmaz, ekranda "—" durur. Sıfır varsaymak yanlış rakam üretirdi.
   */
  const kalemHaritasi = new Map<
    string,
    { toplam: number; paraBirimi: string; vade: Date | null; odendi: boolean }
  >();
  for (const k of kalemler) {
    if (!k.saleId) continue;
    const m = kalemHaritasi.get(k.saleId) ?? {
      toplam: 0,
      paraBirimi: k.currency,
      vade: k.dueDate,
      odendi: true,
    };
    m.toplam += Number(k.amount.toString());
    // Vade: en GEÇ olan; ödendi: kalemlerin HEPSİ ödendiyse.
    if (k.dueDate && (!m.vade || k.dueDate > m.vade)) m.vade = k.dueDate;
    if (!k.paidAt) m.odendi = false;
    kalemHaritasi.set(k.saleId, m);
  }

  const karsilastirma = satislar.map((satis) => {
    const gelen = kalemHaritasi.get(satis.id);
    const maliyet = satis.fees.reduce(
      (t, f) => t + Number(f.amount.toString()),
      0,
    );
    const beklenen = beklenenHakedis(
      satis.net1Amount === null ? null : Number(satis.net1Amount.toString()),
      maliyet,
    );
    return {
      id: satis.id,
      kod: satis.code,
      tarih: satis.soldAt,
      hesap: `${satis.channelAccount.channel.name} — ${satis.channelAccount.name}`,
      paraBirimi: gelen?.paraBirimi ?? satis.profitCurrency ?? "TRY",
      beklenen,
      gerceklesen: gelen?.toplam ?? null,
      vade: gelen?.vade ?? null,
      durum: odemeDurumu({
        beklenenTutar: beklenen,
        gerceklesenTutar: gelen?.toplam ?? null,
        vade: gelen?.vade ?? null,
        odendiMi: gelen?.odendi ?? false,
        bugun,
        kalemVarMi: gelen !== undefined,
      }),
    };
  });

  /** Dikkat isteyenler önce: eksik/fazla ödeme, sonra gecikme. */
  const ONCELIK: Record<string, number> = {
    EKSIK_ODEME: 0,
    FAZLA_ODEME: 1,
    GECIKTI: 2,
    BEKLIYOR: 3,
    ODENDI: 4,
    GELMEDI: 5,
  };
  karsilastirma.sort((a, b) => ONCELIK[a.durum] - ONCELIK[b.durum]);

  const sorunlu = karsilastirma.filter(
    (k) => k.durum === "EKSIK_ODEME" || k.durum === "GECIKTI",
  );

  /**
   * Durum kodundan sözlük metnine SABİT eşleme.
   * Anahtar DEĞİŞKENLE birleştirilseydi i18n denetimi bu çağrıları
   * göremez, eksik anahtar sessizce canlıya giderdi.
   * (Bu açıklamada örnek kod YAZILMIYOR: denetim yorumları da tarıyor ve
   *  örneği gerçek çağrı sanıp "eksik anahtar" veriyor — 12.08.2026.)
   */
  const durumMetni = (kod: string) =>
    kod === "ODENDI"
      ? t("durumODENDI")
      : kod === "BEKLIYOR"
        ? t("durumBEKLIYOR")
        : kod === "GECIKTI"
          ? t("durumGECIKTI")
          : kod === "EKSIK_ODEME"
            ? t("durumEKSIK_ODEME")
            : kod === "FAZLA_ODEME"
              ? t("durumFAZLA_ODEME")
              : t("durumGELMEDI");

  const eslesmemis = kalemler.filter(
    (k) => k.saleId === null && k.orderNo !== null,
  );

  /**
   * EŞLEŞMEYENLER SİPARİŞ BAZINDA GRUPLANIR.
   * Bir sipariş 7 kalem olabilir; kalem kalem listelemek 648 satır
   * demekti ve okunmazdı. Kullanıcının sorduğu soru "hangi siparişler
   * sistemde yok?" — cevabı sipariş listesidir.
   *
   * Uyarıyı sayı olarak yazıp listelemeseydik, "eyleme dönük hata"
   * ilkesini kendi ekranımızda çiğnerdik: kullanıcı hangi siparişleri
   * gireceğini göremezdi.
   */
  const eslesmeyenSiparisler = [
    ...eslesmemis
      .reduce((harita, k) => {
        const no = k.orderNo!;
        const m = harita.get(no) ?? { sayi: 0, toplam: 0, paraBirimi: k.currency };
        m.sayi++;
        m.toplam += Number(k.amount.toString());
        harita.set(no, m);
        return harita;
      }, new Map<string, { sayi: number; toplam: number; paraBirimi: string }>())
      .entries(),
  ]
    .map(([siparisNo, m]) => ({ siparisNo, ...m }))
    .sort((a, b) => Math.abs(b.toplam) - Math.abs(a.toplam));

  return (
    <div className="space-y-6">
      {/* SÜZGEÇLİ LİSTE HAFIZASI (K104): kanal süzgeciyle buradan çıkan
          "Rapor yükle" ekranı geri dönerken süzgeci kaybetmesin. */}
      <ListeyiHatirla temel="/hakedis" etiket={t("baslik")} />
      <div className="flex flex-wrap items-center justify-between gap-3">
        <div>
          <h1 className="text-2xl font-semibold">{t("baslik")}</h1>
          <p className="text-muted-foreground text-sm">{t("aciklamaMetni")}</p>
          <p className="text-muted-foreground mt-1 text-xs">
            {sonSenkronizasyon
              ? t("sonSenkronizasyon", { zaman: bicim.tarihSaat(sonSenkronizasyon.createdAt) })
              : t("sonSenkronizasyonHicYok")}
          </p>
          {/* K384 — ödeme emri mutabakatı: tek satır hüküm; döküm Detay sekmesinde (İlke #13). */}
          {mutabakatGorunur ? (
            mutabakatKaydi === null ? (
              <p className="text-muted-foreground mt-1 text-xs">{t("mutabakatHicYok")}</p>
            ) : mutabakat === null ? (
              <p className="mt-1 text-xs font-medium text-destructive">
                {t("mutabakatOkunamadi", { zaman: bicim.tarihSaat(mutabakatKaydi.createdAt) })}
              </p>
            ) : mutabakat.tutmayanSayisi > 0 ? (
              <p className="mt-1 text-xs font-medium text-destructive">
                <TriangleAlert className="mr-1 inline size-3.5" aria-hidden />
                {t("mutabakatTutmadi", {
                  sayi: mutabakat.tutmayanSayisi,
                  zaman: bicim.tarihSaat(mutabakatKaydi.createdAt),
                })}{" "}
                <Baglanti href={sekmeAdresi(SEKME_DETAY)}>{t("mutabakatAc")} →</Baglanti>
              </p>
            ) : (
              <p className="text-muted-foreground mt-1 text-xs">
                <CircleCheck className="mr-1 inline size-3.5" aria-hidden />
                {t("mutabakatTuttu", {
                  incelenen: mutabakat.incelenen,
                  tutan: mutabakat.tutan,
                  zaman: bicim.tarihSaat(mutabakatKaydi.createdAt),
                })}
                {mutabakat.incelenemeyenSayisi > 0
                  ? " " + t("mutabakatIncelenemedi", { sayi: mutabakat.incelenemeyenSayisi })
                  : null}
                {mutabakat.kaymaSayisi > 0
                  ? " " + t("mutabakatKayma", { sayi: mutabakat.kaymaSayisi })
                  : null}
              </p>
            )
          ) : null}
        </div>
        <Button asChild>
          <Link href="/hakedis/yukle">
            <Upload />
            {t("yukle")}
          </Link>
        </Button>
      </div>

      <SuzgecCubugu temelAdres="/hakedis" mevcut={sp} suzgecler={suzgecler} />

      {kalemler.length === 0 ? (
        <div className="rounded-lg border border-dashed p-10 text-center">
          {/* SÜZGEÇ YÜZÜNDEN BOŞSA ONU SÖYLE: "hiç veri yok" demek, başka
              kanalda kalem varken kullanıcıya yanlış bir hüküm verirdi
              (bkz. /satislar aynı desen). */}
          <p className="font-medium">
            {kanalSecili ? t("bosFiltreBaslik") : t("bosBaslik")}
          </p>
          <p className="text-muted-foreground mt-1 text-sm">
            {kanalSecili ? t("bosFiltreIpucu") : t("bosIpucu")}
          </p>
        </div>
      ) : (
        <SekmeliBolum
          secili={sekmeSecili}
          sekmeler={[
            {
              anahtar: SEKME_OZET,
              etiket: ortak("ozet"),
              adres: sekmeAdresi(SEKME_OZET),
              icerik: (
                <div className="space-y-6">
          {/* ═══════════ ÜST SIRA — HÜKÜM: RAKAM + PASTA (K222-⑧) ═══════════
              Kullanıcı 20.09.2026: "Özet hiç özete benzemiyor. Yukarıda
              total rakamları olmalı, pasta grafik yukarıda olmalı, diğerleri
              biraz daha altta." Özet bir HÜKÜM yeridir (İlke #13): göz önce
              rakamı görür, sonra dağılımı, sonra isterse dökümü. */}
          <div className="grid items-stretch gap-4 lg:grid-cols-2">
            <Card className="flex flex-col">
              <CardHeader className="pb-3">
                <CardTitle className="text-base">{t("bekleyenPara")}</CardTitle>
              </CardHeader>
              <CardContent className="flex flex-1 flex-col gap-3">
                <div className="grid flex-1 gap-2 sm:grid-cols-3">
                  {/* ① BEKLEYEN TOPLAM — para birimi başına (genelde tek). */}
                  <OzetKutusu
                    etiket={t("toplamBekleyen")}
                    deger={
                      anaParaBirimi
                        ? bicim.para(bekleyenToplam.get(anaParaBirimi) ?? 0, anaParaBirimi)
                        : "—"
                    }
                    alt={t("kalemSayisi", { sayi: bekleyenler.length })}
                  />
                  {/* ② EN YAKIN ÖDEME — "ne zaman, ne kadar" sorusunun cevabı. */}
                  <OzetKutusu
                    etiket={t("enYakinOdeme")}
                    deger={
                      gelecekOdemeler.length > 0
                        ? bicim.para(gelecekOdemeler[0].toplam, gelecekOdemeler[0].paraBirimi)
                        : "—"
                    }
                    alt={
                      gelecekOdemeler.length > 0
                        ? `${bicim.tarih(gelecekOdemeler[0].tarih)} · ${gelecekOdemeler[0].kanalAdi}`
                        : t("bekleyenParaNotu")
                    }
                  />
                  {/* ③ GECİKMİŞ — SIFIR OLSA DA GÖRÜNÜR (İlke: sıfır satır
                      gizlenmez; "0" burada "temiz" demektir, sessizlik değil). */}
                  <OzetKutusu
                    etiket={t("gecikmisKalem")}
                    deger={String(geciken.length)}
                    alt={
                      geciken.length > 0
                        ? t("gecikmeNotu", { gun: HAKEDIS_ESIKLERI.gecikmeIsGunu })
                        : t("gecikmeYok")
                    }
                    durum={geciken.length > 0 ? "uyari" : undefined}
                  />
                </div>
                <p className="text-muted-foreground text-xs">
                  {t("bekleyenParaNotu")}
                </p>
              </CardContent>
            </Card>

            {/* PASTA — ÜSTTE, rakamın yanında. Yalnız birden fazla kanal
                varken çizilir: tek kanala süzülmüş bir "dağılım" tek dilimli
                bir pastadır ve hiçbir şey anlatmaz. */}
            {kanalDagilimDilimleri.length > 1 ? (
              <Card className="flex flex-col">
                <CardHeader className="pb-3">
                  <CardTitle className="text-base">{t("kanalDagilimiBaslik")}</CardTitle>
                  <p className="text-muted-foreground text-xs">
                    {t("kanalDagilimiNotu")}
                  </p>
                </CardHeader>
                <CardContent className="flex flex-1 items-center">
                  <KanalDagilimiGrafigi
                    dilimler={kanalDagilimDilimleri}
                    toplam={kanalDagilimToplam}
                    paraBirimi={anaParaBirimi ?? "TRY"}
                    bosMesaj={t("kanalDagilimiBosMesaj")}
                  />
                </CardContent>
              </Card>
            ) : null}
          </div>

          {/* ------------------- KANAL ÖDEMELERİ (K220/K222) -------------- */}
          {gecmisOdemeler.length > 0 || gelecekOdemeler.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>{t("kanalOdemeleriBaslik")}</CardTitle>
                <p className="text-muted-foreground text-sm">{t("kanalOdemeleriKapsamNotu")}</p>
              </CardHeader>
              <CardContent className="space-y-5">
                {gelecekOdemeler.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">{t("gelecekOdemeler")}</p>
                    <SatirListesi>
                      {gelecekOdemeler.slice(0, ODEME_LISTE_SINIRI).map((g) => (
                        <SatirKarti
                          key={g.anahtar}
                          baslik={bicim.tarih(g.tarih)}
                          baglam={[
                            t("kalemSayisi", { sayi: g.sayi }),
                            /* ⚠ RAKAMIN TABANI YAZILI DURUR: kesinti düşülmüşse
                               brütü ve kesintiyi de görsün — "bu sayı nereden
                               çıktı" sorusu ekranda cevaplanır. */
                            g.kesinti > 0
                              ? t("kesintiSerhi", {
                                  brut: bicim.para(g.brut, g.paraBirimi),
                                  kesinti: bicim.para(g.kesinti, g.paraBirimi),
                                })
                              : null,
                          ]}
                          sag={
                            <>
                              <span className="font-semibold tabular-nums whitespace-nowrap">
                                {bicim.para(g.toplam, g.paraBirimi)}
                              </span>
                              <Badge variant="outline">{g.kanalAdi}</Badge>
                              <Badge variant="outline">{t("tahminiHesaplanmistir")}</Badge>
                            </>
                          }
                        />
                      ))}
                    </SatirListesi>
                    {gelecekOdemeler.length > ODEME_LISTE_SINIRI ? (
                      <p className="text-sm font-medium">
                        {t("listeKesildi", {
                          gosterilen: ODEME_LISTE_SINIRI,
                          toplam: gelecekOdemeler.length,
                        })}
                      </p>
                    ) : null}
                  </div>
                ) : null}

                {gecmisOdemeler.length > 0 ? (
                  <div className="space-y-2">
                    <p className="text-sm font-medium">{t("gecmisOdemeler")}</p>
                    <SatirListesi>
                      {gecmisOdemeler.slice(0, ODEME_LISTE_SINIRI).map((g) => (
                        <SatirKarti
                          key={g.anahtar}
                          baslik={bicim.tarih(g.tarih)}
                          baglam={[
                            t("kalemSayisi", { sayi: g.sayi }),
                            /* ⚠ YALNIZ GERÇEK BİR EMİR NO'SU VARSA YAZILIR —
                               HB'de bu alan yok, ödeme günü zaten tarihte. */
                            g.odemeEmriNo ? `${t("odemeEmriNo")} ${g.odemeEmriNo}` : null,
                          ]}
                          sag={
                            <>
                              <span className="font-semibold tabular-nums whitespace-nowrap">
                                {bicim.para(g.toplam, g.paraBirimi)}
                              </span>
                              <Badge variant="outline">{g.kanalAdi}</Badge>
                              <Badge className={DURUM_KUTUSU.olumlu}>
                                <CircleCheck className="size-3.5" />
                                {t("odemeYapildi")}
                              </Badge>
                            </>
                          }
                        />
                      ))}
                    </SatirListesi>
                    {gecmisOdemeler.length > ODEME_LISTE_SINIRI ? (
                      <p className="text-sm font-medium">
                        {t("listeKesildi", {
                          gosterilen: ODEME_LISTE_SINIRI,
                          toplam: gecmisOdemeler.length,
                        })}
                      </p>
                    ) : null}
                  </div>
                ) : null}
                {/* DÖKÜM KENDİ SEKMESİNDE (İlke #13): özet rakam + "aç" bağlantısı. */}
                <p className="text-sm">
                  <Baglanti href={sekmeAdresi(SEKME_DETAY)}>{t("tumOdemeler")} →</Baglanti>
                </p>
              </CardContent>
            </Card>
          ) : null}

                </div>
              ),
            },
            {
              anahtar: SEKME_DETAY,
              etiket: ortak("detay"),
              adres: sekmeAdresi(SEKME_DETAY),
              icerik: (
                <div className="space-y-4">
                {/* K384 — TUTMAYAN ÖDEME EMİRLERİ: her emir o ödemeyi süzülmüş açar (İlke #16). */}
                {mutabakat !== null && mutabakat.tutmayanSayisi > 0 ? (
                  <div className="max-w-3xl rounded-md border border-destructive/50 p-3">
                    <p className="text-sm font-medium text-destructive">
                      {t("mutabakatListeBaslik", { sayi: mutabakat.tutmayanSayisi })}
                    </p>
                    <p className="text-muted-foreground mb-2 text-xs">{t("mutabakatListeNotu")}</p>
                    <div className="overflow-x-auto rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t("mutabakatSutunGun")}</TableHead>
                            <TableHead>{t("mutabakatSutunEmir")}</TableHead>
                            <TableHead className="text-right">{t("mutabakatSutunTrendyol")}</TableHead>
                            <TableHead className="text-right">{t("mutabakatSutunDefter")}</TableHead>
                            <TableHead className="text-right">{t("mutabakatSutunFark")}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {mutabakat.tutmayan.map((s) => (
                            <TableRow key={s.emir}>
                              <TableCell className="whitespace-nowrap">
                                {s.gun ? bicim.tarih(new Date(`${s.gun}T12:00:00Z`)) : "—"}
                              </TableCell>
                              <TableCell>
                                <Baglanti href={mutabakatEmirAdresi(s.emir)}>{s.emir}</Baglanti>
                              </TableCell>
                              <TableCell className="text-right whitespace-nowrap tabular-nums">
                                {bicim.para(s.trendyol, "TRY")}
                              </TableCell>
                              <TableCell className="text-right whitespace-nowrap tabular-nums">
                                {bicim.para(s.defter, "TRY")}
                              </TableCell>
                              <TableCell className="text-right font-medium whitespace-nowrap tabular-nums">
                                {bicim.para(s.fark, "TRY")}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                    {mutabakat.tutmayanSayisi > mutabakat.tutmayan.length ? (
                      <p className="mt-1 text-xs font-medium">
                        {t("listeKesildi", {
                          gosterilen: mutabakat.tutmayan.length,
                          toplam: mutabakat.tutmayanSayisi,
                        })}
                      </p>
                    ) : null}
                  </div>
                ) : null}
                {/* K384 — ÖDEMELER ARASI KAYMA: kayıt, görev değil (K49) — gri, kalıcı, kapatılamaz yazıyor. */}
                {mutabakat !== null && mutabakat.kayma.length > 0 ? (
                  <div className="max-w-3xl rounded-md border p-3">
                    <p className="text-sm font-medium">
                      {t("mutabakatKaymaBaslik", { sayi: mutabakat.kaymaSayisi })}
                    </p>
                    <p className="text-muted-foreground mb-2 text-xs">{t("mutabakatKaymaNotu")}</p>
                    <div className="overflow-x-auto rounded-md border">
                      <Table>
                        <TableHeader>
                          <TableRow>
                            <TableHead>{t("mutabakatSutunGun")}</TableHead>
                            <TableHead>{t("mutabakatSutunEmir")}</TableHead>
                            <TableHead className="text-right">{t("mutabakatSutunTrendyol")}</TableHead>
                            <TableHead className="text-right">{t("mutabakatSutunDefter")}</TableHead>
                            <TableHead className="text-right">{t("mutabakatSutunFark")}</TableHead>
                          </TableRow>
                        </TableHeader>
                        <TableBody>
                          {mutabakat.kayma.map((s) => (
                            <TableRow key={s.emir}>
                              <TableCell className="whitespace-nowrap">
                                {s.gun ? bicim.tarih(new Date(`${s.gun}T12:00:00Z`)) : "—"}
                              </TableCell>
                              <TableCell>
                                <Baglanti href={mutabakatEmirAdresi(s.emir)}>{s.emir}</Baglanti>
                              </TableCell>
                              <TableCell className="text-right whitespace-nowrap tabular-nums">
                                {bicim.para(s.trendyol, "TRY")}
                              </TableCell>
                              <TableCell className="text-right whitespace-nowrap tabular-nums">
                                {bicim.para(s.defter, "TRY")}
                              </TableCell>
                              <TableCell className="text-right whitespace-nowrap tabular-nums">
                                {bicim.para(s.fark, "TRY")}
                              </TableCell>
                            </TableRow>
                          ))}
                        </TableBody>
                      </Table>
                    </div>
                  </div>
                ) : null}
                <OdemeOzeti
                  kip={odemeKipi}
                  sorgu={odemeSorgusu}
                  sayfadakiler={sayfadakiOdemeler}
                  suzulmusSayi={odemelerSuzulmus.length}
                  toplamlar={odemeToplamlariSuzulmus}
                  sayfalama={odemeSayfasi}
                  sp={sp}
                  kapsamDisiKanal={odemeKapsamDisiKanal}
                />
                </div>
              ),
            },
            {
              anahtar: SEKME_KONTROL,
              etiket: t("kontrolSekmesi"),
              adres: sekmeAdresi(SEKME_KONTROL),
              icerik: (
                <div className="space-y-6">
          {/* ---------------- BEKLENEN vs GERÇEKLEŞEN ------------------- */}
          {karsilastirma.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>
                  {t("karsilastirmaBaslik")} ({karsilastirma.length})
                </CardTitle>
                {/* EŞİK SABİTTEN GELİR — 18.08.2026.
                    Metin eşiği ZATEN beyan ediyordu ama sayıyı ("1 ₺")
                    sözlüğe ELLE yazıyordu. `HAKEDIS_ESIKLERI.tutarFarki`
                    değişseydi ekran eski sayıyı söylemeye devam ederdi:
                    beyan doğru görünür, yanlış olurdu. Tek kaynak. */}
                <p className="text-muted-foreground text-sm">
                  {t("karsilastirmaNotu", {
                    tutar: HAKEDIS_ESIKLERI.tutarFarki,
                  })}
                </p>
              </CardHeader>
              <CardContent className="space-y-3">
                {sorunlu.length > 0 ? (
                  <div className={`rounded-md p-3 ${DURUM_KUTUSU.uyari}`}>
                    <p className={`flex items-center gap-2 text-sm font-medium ${DURUM_YAZISI.uyari}`}>
                      <TriangleAlert className="size-4 shrink-0" />
                      {t("karsilastirmaSorunlu", { sayi: sorunlu.length })}
                    </p>
                  </div>
                ) : null}

                <div className="hidden overflow-x-auto rounded-lg border md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{ortak("siparisNo")}</TableHead>
                        <TableHead>{ortak("kanalHesabi")}</TableHead>
                        <TableHead className="text-right">
                          {t("sutunBeklenen")}
                        </TableHead>
                        <TableHead className="text-right">
                          {t("sutunGerceklesen")}
                        </TableHead>
                        <TableHead className="text-right">
                          {t("sutunFark")}
                        </TableHead>
                        <TableHead>{ortak("durum")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {karsilastirma.slice(0, LISTE_SINIRI).map((k) => (
                        <TableRow key={k.id}>
                          <TableCell>
                            <Baglanti href={`/satislar/${k.id}`}>
                              {k.kod ?? bicim.tarih(k.tarih)}
                            </Baglanti>
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {k.hesap}
                          </TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            {k.beklenen === null
                              ? "—"
                              : bicim.para(k.beklenen, k.paraBirimi)}
                          </TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            {k.gerceklesen === null
                              ? "—"
                              : bicim.para(k.gerceklesen, k.paraBirimi)}
                          </TableCell>
                          {/* Fark yalnız İKİSİ DE varsa yazılır; biri yoksa
                              çıkarma yapmak uydurmak olurdu. */}
                          <TableCell className="text-right whitespace-nowrap">
                            {k.beklenen !== null && k.gerceklesen !== null
                              ? bicim.para(
                                  k.gerceklesen - k.beklenen,
                                  k.paraBirimi,
                                )
                              : "—"}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                k.durum === "EKSIK_ODEME" ||
                                k.durum === "GECIKTI"
                                  ? "secondary"
                                  : "outline"
                              }
                            >
                              {durumMetni(k.durum)}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>

                {/* -------------------- TELEFON: KART -------------------- */}
                <div className="space-y-3 md:hidden">
                  {karsilastirma.slice(0, LISTE_SINIRI).map((k) => (
                    <ListeKarti
                      key={k.id}
                      baslik={
                        <Baglanti href={`/satislar/${k.id}`}>
                          {k.kod ?? bicim.tarih(k.tarih)}
                        </Baglanti>
                      }
                      altBaslik={k.hesap}
                      alanlar={[
                        {
                          etiket: t("sutunBeklenen"),
                          deger:
                            k.beklenen === null
                              ? "—"
                              : bicim.para(k.beklenen, k.paraBirimi),
                        },
                        {
                          etiket: t("sutunGerceklesen"),
                          deger:
                            k.gerceklesen === null
                              ? "—"
                              : bicim.para(k.gerceklesen, k.paraBirimi),
                        },
                        {
                          etiket: ortak("durum"),
                          deger: (
                            <Badge variant="outline">
                              {durumMetni(k.durum)}
                            </Badge>
                          ),
                        },
                      ]}
                    />
                  ))}
                </div>

                {karsilastirma.length > LISTE_SINIRI ? (
                  <p className="text-sm font-medium">
                    {t("listeKesildi", {
                      gosterilen: LISTE_SINIRI,
                      toplam: karsilastirma.length,
                    })}
                  </p>
                ) : null}
              </CardContent>
            </Card>
          ) : null}

          {/* -------------------- EŞLEŞMEYEN KALEMLER ------------------- */}
          {eslesmemis.length > 0 ? (
            <div className={`rounded-md p-3 ${DURUM_KUTUSU.uyari}`}>
              <p className={`text-sm font-medium ${DURUM_YAZISI.uyari}`}>
                {t("eslesmemisKalem", { sayi: eslesmemis.length })}
              </p>
              <p className={`mt-1 text-sm ${DURUM_YAZISI.uyari}`}>
                {t("eslesmemisNotu", { siparis: eslesmeyenSiparisler.length })}
              </p>

              {/* HANGİ SİPARİŞLER — tutara göre, en büyük önce. */}
              <div className="mt-3 overflow-x-auto rounded-md border bg-background">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{ortak("siparisNo")}</TableHead>
                      <TableHead className="text-right">
                        {t("sutunKalem")}
                      </TableHead>
                      <TableHead className="text-right">
                        {t("sutunTutar")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {eslesmeyenSiparisler
                      .slice(0, LISTE_SINIRI)
                      .map((s2) => (
                        <TableRow key={s2.siparisNo}>
                          <TableCell>
                            <KopyalanabilirKod
                              deger={s2.siparisNo}
                              etiket={ortak("siparisNo")}
                            />
                          </TableCell>
                          <TableCell className="text-right">{s2.sayi}</TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            {bicim.para(s2.toplam, s2.paraBirimi)}
                          </TableCell>
                        </TableRow>
                      ))}
                  </TableBody>
                </Table>
              </div>
              {eslesmeyenSiparisler.length > LISTE_SINIRI ? (
                <p className={`mt-2 text-sm font-medium ${DURUM_YAZISI.uyari}`}>
                  {t("listeKesildi", {
                    gosterilen: LISTE_SINIRI,
                    toplam: eslesmeyenSiparisler.length,
                  })}
                </p>
              ) : null}
            </div>
          ) : null}

          {/* -------------------------- KALEMLER ------------------------ */}
          <Card>
            <CardHeader>
              <CardTitle>
                {t("partiler", { sayi: partiler.length })}
              </CardTitle>
            </CardHeader>
            <CardContent className="space-y-3">
              <div className="space-y-1">
                <KodAramaKutusu temelAdres="/hakedis" baslangic={(sp.pq ?? "").trim()} tasinanlar={sp} parametre="pq" ipucu={t("partiAramaIpucu")} />
                {(sp.pq ?? "").trim() ? (
                  <p className="text-muted-foreground text-xs">{t("partiAramaSonuc", { q: (sp.pq ?? "").trim(), sayi: partiler.length })}</p>
                ) : null}
              </div>
              {/* ------------------ MASAÜSTÜ: TABLO ------------------- */}
              <div className="hidden overflow-x-auto rounded-lg border md:block">
                <Table>
                  <TableHeader>
                    <TableRow>
                      <TableHead>{t("sutunDosya")}</TableHead>
                      <TableHead>{t("sutunKanal")}</TableHead>
                      <TableHead className="text-right">
                        {t("sutunKalem")}
                      </TableHead>
                      <TableHead>{t("sutunOdeme")}</TableHead>
                      <TableHead className="text-right">
                        {t("sutunTutar")}
                      </TableHead>
                    </TableRow>
                  </TableHeader>
                  <TableBody>
                    {partiler.map((p) => (
                      <TableRow key={p.id}>
                        <TableCell className="max-w-[20rem]">
                          <span className="block truncate">
                            {p.sourceFile ?? "—"}
                          </span>
                        </TableCell>
                        <TableCell className="text-muted-foreground">
                          {p.channelAccount.channel.name} —{" "}
                          {p.channelAccount.name}
                        </TableCell>
                        <TableCell className="text-right">
                          {p._count.items}
                        </TableCell>
                        <TableCell className="whitespace-nowrap">
                          {p.paidAt ? (
                            bicim.tarih(p.paidAt)
                          ) : (
                            <Badge variant="outline">{t("odenmedi")}</Badge>
                          )}
                        </TableCell>
                        <TableCell className="text-right whitespace-nowrap">
                          {bicim.para(p.amount, p.currency)}
                        </TableCell>
                      </TableRow>
                    ))}
                  </TableBody>
                </Table>
              </div>

              {/* -------------------- TELEFON: KART ------------------- */}
              <div className="space-y-3 md:hidden">
                {partiler.map((p) => (
                  <ListeKarti
                    key={p.id}
                    baslik={p.sourceFile ?? "—"}
                    altBaslik={`${p.channelAccount.channel.name} — ${p.channelAccount.name}`}
                    alanlar={[
                      { etiket: t("sutunKalem"), deger: p._count.items },
                      {
                        etiket: t("sutunOdeme"),
                        deger: p.paidAt ? bicim.tarih(p.paidAt) : t("odenmedi"),
                      },
                      {
                        etiket: t("sutunTutar"),
                        deger: bicim.para(p.amount, p.currency),
                      },
                    ]}
                  />
                ))}
              </div>
            </CardContent>
          </Card>

          {/* ----------------- BEKLEYEN KALEM DÖKÜMÜ -------------------- */}
          {bekleyenler.length > 0 ? (
            <Card>
              <CardHeader>
                <CardTitle>{t("bekleyenPara")}</CardTitle>
              </CardHeader>
              <CardContent className="space-y-2">
                <div className="hidden overflow-x-auto rounded-lg border md:block">
                  <Table>
                    <TableHeader>
                      <TableRow>
                        <TableHead>{ortak("tarih")}</TableHead>
                        <TableHead>{ortak("siparisNo")}</TableHead>
                        {/* HB'de bu alan bir FATURA numarasıdır ve o
                            faturanın tüm kalemleri aynı numarayı taşır. */}
                        <TableHead>{t("faturaNo")}</TableHead>
                        <TableHead>{t("sutunKalem")}</TableHead>
                        <TableHead className="text-right">
                          {t("sutunTutar")}
                        </TableHead>
                        <TableHead>{ortak("durum")}</TableHead>
                      </TableRow>
                    </TableHeader>
                    <TableBody>
                      {bekleyenler.slice(0, LISTE_SINIRI).map(({ kayit, durum }) => (
                        <TableRow key={kayit.id}>
                          <TableCell className="whitespace-nowrap">
                            {kayit.dueDate ? (
                              bicim.tarih(kayit.dueDate)
                            ) : (
                              <span className="text-muted-foreground">
                                {t("vadeYok")}
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            {kayit.sale ? (
                              <Baglanti href={`/satislar/${kayit.sale.id}`}>
                                {kayit.sale.code ?? kayit.orderNo}
                              </Baglanti>
                            ) : (
                              <span className="text-muted-foreground">
                                {kayit.orderNo ?? "—"}
                              </span>
                            )}
                          </TableCell>
                          <TableCell>
                            <KopyalanabilirKod
                              deger={kayit.externalId}
                              etiket={t("faturaNo")}
                            />
                          </TableCell>
                          <TableCell className="text-muted-foreground">
                            {turAdi(kayit)}
                          </TableCell>
                          <TableCell className="text-right whitespace-nowrap">
                            {bicim.para(kayit.amount, kayit.currency)}
                          </TableCell>
                          <TableCell>
                            <Badge
                              variant={
                                durum === "GECIKTI" ? "secondary" : "outline"
                              }
                            >
                              {durum === "GECIKTI"
                                ? t("gecikti")
                                : t("bekliyor")}
                            </Badge>
                          </TableCell>
                        </TableRow>
                      ))}
                    </TableBody>
                  </Table>
                </div>
                {/* SESSİZ KESME YOK: kaç kalemin gösterilmediği yazar.
                    Görünmeyen 12 satır, "hepsi bu" sanılmamalı. */}
                {bekleyenler.length > LISTE_SINIRI ? (
                  <p className="text-sm font-medium">
                    {t("listeKesildi", {
                      gosterilen: LISTE_SINIRI,
                      toplam: bekleyenler.length,
                    })}
                  </p>
                ) : null}
                <p className="text-muted-foreground text-xs">
                  {t("faturaNoNotu")}
                </p>
              </CardContent>
            </Card>
          ) : null}
                </div>
              ),
            },
          ]}
        />
      )}
    </div>
  );
}

/**
 * ÖZET RAKAM KUTUSU — `nakit-ozeti.tsx`in `Kutu`suyla AYNI anatomi: gri
 * etiket üstte, iri rakam ortada, açıklama altta (İlke #10 — aynı bilgi iki
 * ekranda iki farklı kutuda görünmesin).
 *
 * ⚠ RAKAM BOYUTU AKIŞKAN (`clamp`), sabit değil: `₺210.942,81` gibi uzun bir
 * tutar dar ekranda kutunun dışına taşıyordu (15.08.2026 vakası).
 */
function OzetKutusu({
  etiket,
  deger,
  alt,
  durum,
}: {
  etiket: string;
  deger: string;
  alt: string;
  /** Yalnız dikkat isteyen kutu renklenir; hepsi renkliyse hiçbiri vurgulu değildir. */
  durum?: DurumRengi;
}) {
  return (
    <div className="flex min-w-0 flex-col justify-center gap-1 rounded-lg border p-3">
      <div className={KUTU_ETIKETI}>{etiket}</div>
      {/* K388 (03.12.2026): boy PENCEREYE (`2vw`) değil KUTUYA göre — üçlü sıradaki
          kutu dar kaldığında «₺15.136, / 75» diye iki satıra bölünüyordu
          (1366 ve 1440'ta ölçüldü). Ölçü kabı sarmalayıcıda, kutu genişliği aynı. */}
      <div className="@container min-w-0">
        <div
          className={`text-[clamp(1.125rem,12cqi,1.75rem)] leading-tight break-words ${KUTU_RAKAMI} ${
            durum ? DURUM_YAZISI[durum] : ""
          }`}
        >
          {deger}
        </div>
      </div>
      <div className="text-muted-foreground text-xs">{alt}</div>
    </div>
  );
}
