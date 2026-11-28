"use server";

import { prisma } from "@/lib/prisma";
import { PAKETLEME_EYLEMLERI, hazirlaniyorMu } from "@/lib/okuma/paketleme";
import type { PaketSiparisi } from "@/lib/paketleme/yonlendirme";
import { satisKodKosulu } from "@/lib/varyant-arama-kurali";
import { kodlaVaryantCoz } from "@/lib/varyant-kod-cozumu";
import { yetkiIste } from "@/lib/yetki";
import { KARGO_BEKLEYEN } from "@/lib/kargo-bekleyen";
import { izYaz } from "@/lib/iz";
import {
  DURUM_EYLEMI,
  KOMUT_EYLEMI,
  ekranDurumu,
  okutmaKarari,
  type EkranDurumu,
} from "@/lib/paket-kamera/kayit-durumu";

/**
 * ============================================================================
 *  YÖNLENDİRMELİ PAKETLEME — SUNUCU EYLEMİ (K46)
 * ----------------------------------------------------------------------------
 *  Bu dosya TEK İŞ yapar: okutulan kargo/sipariş kodundan siparişi ve
 *  KALEMLERİNİN RAFINI getirir. Karar mantığı burada DEĞİL,
 *  `lib/paketleme/yonlendirme.ts`te — orası veritabanısız sınanabiliyor.
 *
 *  ⚠ "PAKETLENDİ" YAZIMI BURADA DEĞİL. `okut/actions.ts`teki
 *  `paketlendiIsaretle` zaten canlıda ve `AuditLog`a yazıyor; ikinci bir
 *  yazma yolu açmak, aynı izi iki farklı şekilde üreten iki kapı demekti.
 *  Bu ekran onu ÇAĞIRIR.
 *
 *  ⚠ SÜZGEÇ ÇAĞRI YERİNDE YAZILI — SABİTE SAKLANMIYOR. `okut/actions.ts`te
 *  aynı karar aynı gerekçeyle alındı: `iptal:bekci` iptalli satışın sızmasını
 *  arıyor ve sabite saklanmış bir süzgeci GÖREMİYOR. Bir bekçinin göremediği
 *  süzgeç, yarın silindiğinde de görünmez.
 *
 *  ⚠ İZİN `stok.gor` — YENİ İZİN AÇILMADI. Ekran depo işidir ve okutma
 *  ekranı (K34a) aynı izinle çalışıyor.
 * ============================================================================
 */

/**
 * ARAMA SONUCU — "BULUNAMADI" ÜÇE AYRILIR.
 *
 * ⚠ NİYE (canlı vaka 25.08.2026): Halil Hepsiburada kargo etiketindeki
 * barkodu okuttu, ekran _"paketlenmeyi bekleyen sipariş bulunamadı"_ dedi ve
 * **hangi sebepten** olduğunu söylemedi. Üç apayrı durum tek cümleye
 * sıkışmıştı — üstelik EN OLASI olanı hiç saymıyordu: **satışa gönderi
 * numarası henüz girilmemiş olması.**
 *
 * Anayasa bu sınıfı adıyla anıyor: _"boş sonuç ile temiz sonucu ayırt
 * edemeyen denetim, denetim değildir"_ — ve her aracın **incelenen · temiz ·
 * sapan · İNCELENEMEYEN**i ayrı sayması gerekir. Üçü ayrı sayılmazsa
 * kullanıcı yanlış yerde arar: kodu yeniden okutur, oysa yapılacak iş
 * satışa numarayı girmektir.
 *
 * ⚠ İKİNCİ SORGU YALNIZ İLK SORGU BOŞ DÖNÜNCE ATILIR — mutlu yolda maliyet
 * yok.
 */
export type PaketAramasi =
  | { durum: "BULUNDU"; siparis: PaketSiparisi }
  /** Kod bir satışı gösteriyor ama o satış paketlenecek listede değil. */
  | { durum: "KARGOYA_VERILMIS"; siparisKodu: string | null }
  /** İçe aktarılmış, stok bağı KURULMAMIŞ satış — önce panelden ONAY (K164). */
  | { durum: "ONAY_BEKLIYOR"; siparisKodu: string | null }
  | { durum: "IPTAL"; siparisKodu: string | null }
  /**
   * ⭐ BEŞİNCİ HÂL (K240, 23.09.2026) — KOD BİR SATIŞ DEĞİL, BİR ÜRÜN.
   *
   * VAKA: kullanıcı Fisher-Price kutusunun barkodunu (`0027084667271`)
   * `/paketle`de okuttu; ekran _"böyle sipariş yok"_ dedi. Cümle teknik
   * olarak doğruydu — bu ekran `shipmentCode` ve sipariş numarası arar —
   * ama SİSTEM O KODU TANIYOR (`/okut` ürünü buluyor) ve dahası o ürünü
   * bekleyen açık siparişi de BİLİYOR (ölçüldü: `11634062753`).
   * "Tanımadım" ile "tanıdım ama bu başka bir şey" aynı cümleye sıkışınca
   * kullanıcı kodu yeniden okutuyor; yapılacak iş ise kargo etiketini
   * okutmak ya da o siparişi açmak.
   * _(İlke #5 · anayasa: "boş sonuç ile temiz sonucu ayırt edemeyen denetim,
   * denetim değildir" · İlke #16: rakam kaynağına götürür.)_
   */
  | {
      durum: "URUN_KODU";
      /** Tek varyanta çözülemediyse null — ekran yine "ürün kodu" der. */
      urunAdi: string | null;
      /** Bu ürünü bekleyen, kargoya VERİLMEMİŞ siparişler (tavanla). */
      siparisler: { siparisKodu: string | null; kanal: string }[];
      /** Tavanı aşan var mı — sessiz kesme yok. */
      dahaVar: boolean;
    }
  /** Kod hiçbir satışta yok — büyük ihtimalle numara hiç girilmemiş. */
  | { durum: "HIC_YOK" };

/** Ürün kodundan açılan sipariş listesinin tavanı. */
const URUN_SIPARIS_TAVANI = 5;

const KALEM_SECIMI = {
  id: true,
  quantity: true,
  variant: {
    select: {
      id: true,
      sku: true,
      companySku: true,
      barcode: true,
      name: true,
      /* K376 — paketleme kartındaki ürün görseli. */
      gorselUrl: true,
      gorselKaynak: true,
      location: { select: { code: true } },
      product: { select: { name: true } },
    },
  },
} as const;

export async function paketlemeIcinAra(kod: string): Promise<PaketAramasi> {
  await yetkiIste("stok.gor");

  const temiz = kod.trim();
  if (!temiz) return { durum: "HIC_YOK" };

  const satis = await prisma.sale.findFirst({
    where: {
      OR: satisKodKosulu(temiz),
      /* Paket henüz çıkmadı — paketlenecek olan bu. ⚠ İÇE AKTARILMIŞ sipariş
         bu kümede YOK (K60): kargo tarihi bilinmiyor, "çıkmadı" DEĞİL.
         Aksi hâlde paketleme ekranı aylar önce teslim edilmiş 5190 siparişi
         paketlenecek diye gösterirdi. */
      ...KARGO_BEKLEYEN,
      /* İptal edilmiş satış paketlenmez. */
      iptalTarihi: null,
    },
    select: {
      id: true,
      code: true,
      shipmentCode: true,
      channelAccount: {
        select: { name: true, channel: { select: { name: true } } },
      },
      items: { select: KALEM_SECIMI },
    },
  });

  /**
   * ⚠ BULUNAMADIYSA SEBEBİ ÖLÇÜLÜR, TAHMİN EDİLMEZ. Süzgeçsiz ikinci bir
   * arama, "hiç yok" ile "var ama listede değil"i AYIRIR. Bu ayrım olmadan
   * ekran, kullanıcıyı yanlış işe yollar.
   */
  if (!satis) {
    const disarida = await prisma.sale.findFirst({
      where: { OR: satisKodKosulu(temiz) },
      select: { code: true, shippedAt: true, iptalTarihi: true },
    });
    if (!disarida) {
      /**
       * ⚠ BURADA HÜKÜM VERMEDEN ÖNCE BİR SORU DAHA: bu kod bir ÜRÜN olabilir.
       * Çözüm ORTAK gövdeden (`kodlaVaryantCoz`) — bu ekran kendi arama
       * kuralını kurmaz, yoksa `/okut` ile `/paketle` aynı kodu farklı
       * görürdü (İlke #10).
       * ⚠ PASİF DAHİL: pasif mal da raftadır ve elde tutulup okutulabilir
       * (K121); "bu bir ürün" demek için aktiflik şart değil.
       */
      const cozum = await kodlaVaryantCoz(temiz, { pasifDahil: true });
      if (cozum.durum !== "YOK") {
        const varyantIdleri =
          cozum.durum === "TEK" ? [cozum.id] : cozum.adaylar.map((a) => a.id);
        /**
         * ⚠ KARGOYA VERİLMEMİŞ VE İPTALSİZ — paketlenecek olan bunlar.
         * Onay bekleyen sipariş de listeye girer: kullanıcı açtığında ekran
         * zaten `ONAY_BEKLIYOR` diyecek ve ne yapacağını söyleyecek.
         */
        /**
         * ⛔ KÜME EKRANIN KENDİ ARAMASIYLA AYNI OLMAK ZORUNDA (İlke #10):
         * çıplak `shippedAt: null` burada YASAK ve `kargo-bekleyen:dogrula`
         * bunu yakaladı — içe aktarılmış, henüz onaylanmamış sipariş
         * "kargo bekliyor" DEĞİLDİR (K60/K164). Önerdiğim sipariş, üstüne
         * basıldığında ekranın AÇABİLECEĞİ sipariş olmalı; başka bir kümeden
         * önerirsem kullanıcıyı kendi ekranının bulamadığı bir kayda yollarım.
         * ⚠ `AND` ÇAKIŞMASI YOK: bu sorguda kardeş `AND`/`OR` bulunmuyor.
         */
        const siparisler = await prisma.sale.findMany({
          where: {
            items: { some: { variantId: { in: varyantIdleri } } },
            ...KARGO_BEKLEYEN,
            iptalTarihi: null,
          },
          select: {
            code: true,
            channelAccount: {
              select: { name: true, channel: { select: { name: true } } },
            },
          },
          orderBy: { soldAt: "desc" },
          take: URUN_SIPARIS_TAVANI + 1,
        });
        return {
          durum: "URUN_KODU",
          urunAdi: cozum.durum === "TEK" ? cozum.aday.ad : null,
          siparisler: siparisler.slice(0, URUN_SIPARIS_TAVANI).map((x) => ({
            siparisKodu: x.code,
            kanal: x.channelAccount
              ? `${x.channelAccount.channel.name} — ${x.channelAccount.name}`
              : "—",
          })),
          dahaVar: siparisler.length > URUN_SIPARIS_TAVANI,
        };
      }
      return { durum: "HIC_YOK" };
    }
    /**
     * ⚠ İPTAL ÖNCE SORULUR. Bir satış hem iptal hem kargoya verilmiş
     * damgası taşıyabilir (iptal sonradan yazılmış olabilir); o hâlde
     * kullanıcıya söylenecek asıl şey İPTAL'dir — kargo bilgisi artık
     * hükümsüz.
     */
    if (disarida.iptalTarihi) {
      return { durum: "IPTAL", siparisKodu: disarida.code };
    }
    /**
     * ⭐ K164 — YANLIŞ TEŞHİS DÜZELTMESİ (Halil bulgusu 04.09.2026).
     * Eski kod kümede olmayan her açık satışa "KARGOYA VERİLMİŞ" diyordu;
     * oysa `shippedAt` BOŞSA kümeden düşmesinin tek sebebi içe aktarılıp
     * henüz ONAYLANMAMIŞ olmasıdır. Ölçüldü: LEGO vakasında `shippedAt=NULL`
     * iken ekran "kargoya verilmiş" dedi ve kullanıcıyı yanlış işe yolladı
     * _(metin, sahip olmadığı anlamı iddia etmez)_.
     */
    if (disarida.shippedAt === null) {
      return { durum: "ONAY_BEKLIYOR", siparisKodu: disarida.code };
    }
    return { durum: "KARGOYA_VERILMIS", siparisKodu: disarida.code };
  }

  /**
   * PAKETLEME İZİ — "bu sipariş zaten hazırlandı mı".
   * ⚠ En yeni iz kazanır ve eşitlikte "geri alındı" kazanır; kural
   * `lib/okuma/paketleme.ts`te, burada yalnız okunuyor.
   */
  const izler = await prisma.auditLog.findMany({
    where: {
      targetType: "Sale",
      targetId: satis.id,
      action: { in: [...PAKETLEME_EYLEMLERI] },
    },
    select: { action: true, createdAt: true },
  });

  return {
    durum: "BULUNDU",
    siparis: {
      saleId: satis.id,
      siparisKodu: satis.code,
      gonderiKodu: satis.shipmentCode,
      kanal: satis.channelAccount
        ? `${satis.channelAccount.channel.name} — ${satis.channelAccount.name}`
        : "—",
      kalemler: satis.items.map((k) => ({
        saleItemId: k.id,
        variantId: k.variant.id,
        urunAdi: k.variant.product.name,
        varyantAdi: k.variant.name,
        sku: k.variant.sku,
        companySku: k.variant.companySku,
        barcode: k.variant.barcode,
        adet: k.quantity,
        /* Akışın ASIL çıktısı. `null` ise ekran "raf girilmemiş" der. */
        rafKodu: k.variant.location?.code ?? null,
        /* K376 — görsel yoksa `null` kalır; ekran ilk harfi gösterir. */
        gorselUrl: k.variant.gorselUrl,
        gorselKaynak: k.variant.gorselKaynak,
        /* Teyit istemcide okutularak kurulur; sunucudan teyitli gelmez. */
        teyitliAdet: 0,
      })),
      hazirlaniyor: hazirlaniyorMu(izler),
      /**
       * ⚠ `code` (sipariş numarası) BİR ROL DEĞİL — `KOD_ROLLERI` ürün kodu
       * rollerini sayar. Sipariş numarasıyla bulunduysa `null` döner ve
       * ekran iki kodu da gösterdiği için bilgi kaybolmaz.
       */
      bulunanAlan: satis.shipmentCode === temiz ? "shipmentCode" : null,
    },
  };
}

/* ============================================================================
 *  K385 — PAKET KAMERASI: OKUTMA → KOMUT · KOMUT → EKRAN DURUMU
 * ----------------------------------------------------------------------------
 *  Karar `lib/paket-kamera/kayit-durumu.ts`te (saf, bekçili). Burada yalnız
 *  izler okunur ve komut yazılır. Video Bezirga'ya gelmez.
 *  ⚠ İzin `stok.gor` — paketleme ekranıyla aynı; yeni izin açılmadı.
 * ========================================================================== */

export type KameraOkutmaSonucu =
  | { ok: true; komut: "BASLA" | "BITIR"; baslaKomutId: string }
  | { hata: "satis-yok" | "yazilamadi" };

/** Sipariş etiketi okutuldu: kayıt açıksa BİTİR, değilse BAŞLAT komutu yazılır. */
export async function kameraOkutma(saleId: string): Promise<KameraOkutmaSonucu> {
  await yetkiIste("stok.gor");
  try {
    const satis = await prisma.sale.findUnique({
      where: { id: saleId },
      select: { id: true, code: true, shipmentCode: true },
    });
    if (!satis) return { hata: "satis-yok" };

    const [komutIzleri, durumIzleri] = await Promise.all([
      prisma.auditLog.findMany({
        where: { action: KOMUT_EYLEMI, targetType: "Sale", targetId: saleId },
        orderBy: { createdAt: "desc" },
        take: 10,
        select: { id: true, action: true, detail: true, createdAt: true },
      }),
      prisma.auditLog.findMany({
        where: { action: DURUM_EYLEMI, targetType: "Sale", targetId: saleId },
        orderBy: { createdAt: "desc" },
        take: 20,
        select: { id: true, action: true, detail: true, createdAt: true },
      }),
    ]);
    const karar = okutmaKarari(komutIzleri, durumIzleri, new Date());
    const siparisKodu = satis.code ?? satis.shipmentCode ?? satis.id;
    const id = await izYaz({
      action: KOMUT_EYLEMI,
      targetType: "Sale",
      targetId: saleId,
      detail: JSON.stringify(
        karar.komut === "BITIR"
          ? { komut: "BITIR", siparisKodu, baslaKomutId: karar.baslaKomutId }
          : { komut: "BASLA", siparisKodu },
      ),
    });
    return {
      ok: true,
      komut: karar.komut,
      baslaKomutId: karar.komut === "BITIR" ? karar.baslaKomutId : id,
    };
  } catch (hata) {
    console.error("[paketle/kameraOkutma] komut yazılamadı:", hata);
    return { hata: "yazilamadi" };
  }
}

/** Bir kaydın ekrandaki hâli — ekran kayıt sürerken 1,5 sn'de bir sorar. */
export async function kameraDurumu(
  baslaKomutId: string,
): Promise<{ ok: true; durum: EkranDurumu } | { hata: "okunamadi" }> {
  await yetkiIste("stok.gor");
  try {
    const komut = await prisma.auditLog.findUnique({
      where: { id: baslaKomutId },
      select: { id: true, action: true, detail: true, createdAt: true, targetId: true },
    });
    if (!komut || komut.action !== KOMUT_EYLEMI) return { hata: "okunamadi" };
    const durumIzleri = await prisma.auditLog.findMany({
      where: { action: DURUM_EYLEMI, targetType: "Sale", targetId: komut.targetId },
      orderBy: { createdAt: "desc" },
      take: 20,
      select: { id: true, action: true, detail: true, createdAt: true },
    });
    return { ok: true, durum: ekranDurumu(komut, durumIzleri, new Date()) };
  } catch (hata) {
    console.error("[paketle/kameraDurumu] okunamadı:", hata);
    return { hata: "okunamadi" };
  }
}
