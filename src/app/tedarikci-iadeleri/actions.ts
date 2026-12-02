"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";

import type { SupplierReturnReason } from "@/generated/prisma/enums";
import { gunDegeri, gunMetni, gunMetninden, isTakvimGunu } from "@/lib/donem";
import { DonemKorumasiHatasi, donemKapisi, donemIsrariniOku } from "@/lib/donem-kapisi";
import { izYaz } from "@/lib/iz";
import { prisma } from "@/lib/prisma";
import { sayimGecersizlestir, sonSayimTarihleri } from "@/lib/sayim-damgasi";
import {
  israrGecerliMi,
  SAYIM_ISRAR_SEBEPLERI,
  sayimKorumasi,
  type SayimIsrari,
  type SayimIsrarSebebi,
} from "@/lib/sayim-korumasi";
import { gunSonu, tuketilecekPartiler } from "@/lib/stok";
import { TAHSIL_GUNU_ALANI, TAZMINAT_TAHSIL_EDILDI_EYLEMI, talepTutariniCoz } from "@/lib/tazminat";
import {
  iadeAcilisiniDogrula,
  KAPANIS_TURLERI,
  partiKapisi,
  partininAlimKalemi,
  TEDARIKCI_IADESI_ACILDI_EYLEMI,
  TEDARIKCI_IADESI_KAPANDI_EYLEMI,
  type IadeHatasi,
  type KapanisTuru,
} from "@/lib/tedarikci-iadesi";
import { yetkiIste } from "@/lib/yetki";

/**
 * ============================================================================
 *  TEDARİKÇİYE İADE — YAZAN TARAF (K386)
 * ----------------------------------------------------------------------------
 *  Kurallar `lib/tedarikci-iadesi.ts`te (saf, bekçi oradan sınar). Burada
 *  yalnız kapılar ve yazım var.
 *
 *  LEDGER: hareket silinmez. Kapanışta mal geri gelirse ARTI `SUPPLIER_RETURN`
 *  yazılır (yeni parti, aynı maliyet); eksi hareket yerinde kalır.
 *
 *  ⛔ HATA KODA ÇEVRİLİR: ham hata ekrana basılmaz, TAM hâliyle loglanır.
 * ============================================================================
 */
export type TedarikciIadesiDurumu = { hatalar?: string[]; basari?: string };

function tazele(variantIdleri: string[] = []) {
  revalidatePath("/tedarikci-iadeleri");
  revalidatePath("/stok");
  for (const v of variantIdleri) revalidatePath(`/stok/${v}`);
  revalidatePath("/envanter-degeri");
  revalidatePath("/kart-borcu");
  revalidatePath("/rapor");
}

/**
 * SAYIM ISRARI — stok düzeltmeyle AYNI alanlar ve AYNI saf ölçüt
 * (`israrGecerliMi`). İade bugüne yazıldığı için kapı ancak bugünden SONRA
 * damgalı bir sayım varsa yanar; ekran ısrar alanı göstermez, yani pratikte
 * durur ve nedeni yazar. Sunucu yine de ekrana güvenmez: ısrar gelirse ölçülür,
 * geçerse sayım geçersizleşir ve iz kalır (stok düzeltme sözleşmesi).
 */
function sayimIsrariniOku(formData: FormData): SayimIsrari {
  const sebep = String(formData.get("sayimIsrariSebep") ?? "");
  return {
    onaylandi: String(formData.get("sayimIsrariOnay") ?? "") === "1",
    sebep: (SAYIM_ISRAR_SEBEPLERI as readonly string[]).includes(sebep) ? (sebep as SayimIsrarSebebi) : null,
    aciklama: String(formData.get("sayimIsrariAciklama") ?? ""),
  };
}

/** Kapı ısrarla geçildiyse: sayım geçersizleşir (yeniden sayılmalı) ve iz yazılır. */
async function sayimIstisnasiniYaz(variantIdleri: string[], israr: SayimIsrari, yol: string) {
  await sayimGecersizlestir(prisma, variantIdleri, new Date());
  for (const v of variantIdleri) {
    await izYaz({
      action: "SAYIM_KORUMASI_ISTISNASI",
      targetType: "ProductVariant",
      targetId: v,
      detail: JSON.stringify({ yol, sebep: israr.sebep, aciklama: israr.aciklama.trim() || null, sonuc: "SAYIM GECERSIZLESTI — bu varyant yeniden sayilmali." }),
    });
  }
}

/** Bugünün İSTANBUL günü (gece yarısı UTC damgası) — iade tarihi buna yazılır. */
function bugun(): Date {
  return gunDegeri(isTakvimGunu(new Date()));
}

/**
 * İADE AÇ — stok o anda, YALNIZ seçilen partiden düşer (karar ① ve ⑤).
 * Tarih bugündür; geçmişe yazılmaz (ısrar akışı bu ekrana bağlanmadı —
 * kapı yanarsa iade durur ve nedeni yazar).
 */
export async function tedarikciIadesiAc(
  _onceki: TedarikciIadesiDurumu,
  formData: FormData,
): Promise<TedarikciIadesiDurumu> {
  await yetkiIste("tazminat.yaz");
  const t = await getTranslations("TedarikciIadesi");

  const variantId = String(formData.get("variantId") ?? "");
  const partiId = String(formData.get("partiId") ?? "");
  const adet = Number(String(formData.get("adet") ?? "").trim());
  const sebep = String(formData.get("sebep") ?? "");
  const aciklama = String(formData.get("aciklama") ?? "").trim();
  const tutar = talepTutariniCoz(formData.get("tutar"));
  if (!variantId || !partiId) return { hatalar: [t("partiSecilmedi")] };

  const hataMetni: Record<IadeHatasi, string> = {
    ADET_GECERSIZ: t("hataAdet"),
    SEBEP_GECERSIZ: t("hataSebep"),
    ACIKLAMA_ZORUNLU: t("hataAciklama"),
    TUTAR_GECERSIZ: t("hataTutar"),
  };
  const hatalar = iadeAcilisiniDogrula({ adet, sebep, aciklama, tutar });
  if (hatalar.length) return { hatalar: hatalar.map((h) => hataMetni[h]) };

  const tarih = bugun();

  /* ═══ DÖNEM KAPISI (K108) — ısrarsız: kapalı dönemse durur. ═══ */
  try {
    await donemKapisi(prisma, tarih, donemIsrariniOku(formData));
  } catch (e) {
    if (e instanceof DonemKorumasiHatasi) return { hatalar: [t("donemKapali", { donem: e.donem })] };
    throw e;
  }

  /* ═══ SAYIM KAPISI — fiziksel sayım son sözdür; sayımdan öncesine yazılmaz. ═══ */
  const sonSayim = (await sonSayimTarihleri(prisma, [variantId])).get(variantId) ?? null;
  const kapi = sayimKorumasi({ sonSayimIsTarihi: sonSayim, hareketIsTarihi: tarih, adet: -adet });
  const israr = sayimIsrariniOku(formData);
  if (kapi.sonuc === "DURAKSA" && !israrGecerliMi(israr).gecerli) return { hatalar: [t("sayimSonrasi")] };

  /* Parti hangi alım kalemine ait — iade yalnız alıma bağlı partiden yapılır. */
  const giris = await prisma.stockMovement.findUnique({
    where: { id: partiId },
    select: {
      variantId: true,
      type: true,
      quantityDelta: true,
      purchaseItemId: true,
      compensation: { select: { purchaseItemId: true } },
    },
  });
  const kalemId = giris
    ? partininAlimKalemi({
        type: giris.type,
        quantityDelta: giris.quantityDelta,
        purchaseItemId: giris.purchaseItemId,
        iadeninAlimKalemi: giris.compensation?.purchaseItemId ?? null,
      })
    : null;
  if (!giris || giris.variantId !== variantId || !kalemId) return { hatalar: [t("partiIadeEdilemez")] };

  const kalem = await prisma.purchaseItem.findUnique({
    where: { id: kalemId },
    select: { unitCostCurrency: true, purchase: { select: { code: true, supplierId: true } } },
  });
  if (!kalem) return { hatalar: [t("partiIadeEdilemez")] };
  /* Karşı tarafsız alacak yazılmaz (tazminat kuralı): alımda tedarikçi boşsa söylenir. */
  if (!kalem.purchase.supplierId) return { hatalar: [t("tedarikcisizAlim", { kod: kalem.purchase.code })] };

  try {
    await prisma.$transaction(async (tx) => {
      /** ⛔ KİLİTLİ OKUMA (K362) — eşzamanlı satış aynı partiyi yiyemez. */
      const partiler = await tuketilecekPartiler(tx, variantId, gunSonu(tarih));
      const secilen = partiler.find((p) => p.hareketId === partiId) ?? null;
      const karar = partiKapisi(secilen?.kalanAdet ?? null, adet);
      if (karar.sonuc !== "UYGUN" || !secilen) {
        throw Object.assign(new Error("PARTI_KAPISI"), { karar });
      }

      const iade = await tx.compensation.create({
        data: {
          supplierId: kalem.purchase.supplierId,
          purchaseItemId: kalemId,
          quantity: adet,
          amount: String(tutar),
          currency: secilen.birimMaliyetParaBirimi ?? kalem.unitCostCurrency,
          status: "OPEN",
          occurredAt: tarih,
          note: aciklama || null,
          supplierReturnReason: sebep as SupplierReturnReason,
        },
        select: { id: true },
      });
      await tx.stockMovement.create({
        data: {
          variantId,
          type: "SUPPLIER_RETURN",
          quantityDelta: -adet,
          occurredAt: tarih,
          sourceMovementId: secilen.hareketId,
          locationId: secilen.locationId,
          /* Maliyet PARTİDEN — giden malın gerçek alış bedeli. */
          unitCostAmount: secilen.birimMaliyet,
          unitCostCurrency: secilen.birimMaliyetParaBirimi,
          compensationId: iade.id,
          note: aciklama || null,
        },
      });
      await izYaz(
        {
          action: TEDARIKCI_IADESI_ACILDI_EYLEMI,
          targetType: "Compensation",
          targetId: iade.id,
          detail: JSON.stringify({ variantId, partiId, adet, sebep, tutar: String(tutar) }),
        },
        tx,
      );
    });
  } catch (e) {
    const karar = (e as { karar?: ReturnType<typeof partiKapisi> }).karar;
    if (karar?.sonuc === "YETMIYOR") return { hatalar: [t("partiYetmiyor", { kalan: karar.kalan })] };
    if (karar?.sonuc === "PARTI_YOK") return { hatalar: [t("partiTukendi")] };
    console.error("[tedarikçiye iade] açılamadı:", e);
    return { hatalar: [t("acilamadi")] };
  }

  if (kapi.sonuc === "DURAKSA") await sayimIstisnasiniYaz([variantId], israr, "/tedarikci-iadeleri — iade açılışı");

  tazele([variantId]);
  return { basari: t("acildi", { adet }) };
}

/**
 * KAPANIŞ — üç yol:
 *  · PARA_DONDU      — dönen tutar + tahsil günü; para alımın kartına düşer.
 *                      Az dönerse fark raporda ZARAR (karar ②).
 *  · URUN_GERI_GELDI — garantiden mal döndü: aynı maliyetle stoğa, para yok (③).
 *  · REDDEDILDI      — tedarikçi almadı: aynı maliyetle stoğa (④).
 * Kapanmış iade yeniden kapanmaz: durum, yazımla AYNI işlemde koşullu
 * güncellenir — çift tıklama iki kez stoğa sokamaz.
 */
export async function tedarikciIadesiKapat(
  _onceki: TedarikciIadesiDurumu,
  formData: FormData,
): Promise<TedarikciIadesiDurumu> {
  await yetkiIste("tazminat.yaz");
  const t = await getTranslations("TedarikciIadesi");

  const id = String(formData.get("id") ?? "");
  const tur = String(formData.get("tur") ?? "") as KapanisTuru;
  if (!id) return { hatalar: [t("bulunamadi")] };
  if (!(KAPANIS_TURLERI as readonly string[]).includes(tur)) return { hatalar: [t("kapanisGecersiz")] };

  const kayit = await prisma.compensation.findUnique({
    where: { id },
    select: {
      occurredAt: true,
      currency: true,
      stokHareketleri: {
        select: { variantId: true, quantityDelta: true, unitCostAmount: true, unitCostCurrency: true },
      },
    },
  });
  if (!kayit || kayit.stokHareketleri.length === 0) return { hatalar: [t("bulunamadi")] };
  const acik = { id, status: { in: ["OPEN" as const, "CLAIMED" as const, "ACCEPTED" as const] } };

  if (tur === "PARA_DONDU") {
    const donen = talepTutariniCoz(formData.get("tutar"));
    if (!Number.isFinite(donen) || donen <= 0) return { hatalar: [t("donenTutarGecersiz")] };
    const gunHam = String(formData.get("gun") ?? "");
    const gun = gunMetninden(gunHam);
    if (!gun) return { hatalar: [t("gunGecersiz")] };
    if (gun.getTime() > bugun().getTime()) return { hatalar: [t("gunGelecek")] };
    if (gun.getTime() < gunDegeri(isTakvimGunu(kayit.occurredAt)).getTime()) return { hatalar: [t("gunIadeOncesi")] };

    try {
      const kapandi = await prisma.$transaction(async (tx) => {
        const s = await tx.compensation.updateMany({
          where: acik,
          data: { status: "SETTLED", settledAmount: String(donen) },
        });
        if (s.count !== 1) return false;
        /* K209/K305 tahsil izi — kart borcu ve rapor tahsil gününü buradan okur. */
        await izYaz(
          {
            action: TAZMINAT_TAHSIL_EDILDI_EYLEMI,
            targetType: "Compensation",
            targetId: id,
            detail: JSON.stringify({ tutar: String(donen), paraBirimi: kayit.currency, [TAHSIL_GUNU_ALANI]: gunMetni(gun) }),
          },
          tx,
        );
        await izYaz(
          { action: TEDARIKCI_IADESI_KAPANDI_EYLEMI, targetType: "Compensation", targetId: id, detail: JSON.stringify({ tur, donen: String(donen) }) },
          tx,
        );
        return true;
      });
      if (!kapandi) return { hatalar: [t("zatenKapali")] };
    } catch (e) {
      console.error("[tedarikçiye iade] para dönüşü yazılamadı:", e);
      return { hatalar: [t("kapatilamadi")] };
    }
    tazele();
    return { basari: t("paraDonduKaydedildi") };
  }

  /* Mal stoğa döner — giden her eksi hareketin aynası, aynı maliyetle. */
  const gidenler = kayit.stokHareketleri.filter((h) => h.quantityDelta < 0);
  const varyantlar = [...new Set(gidenler.map((h) => h.variantId))];
  const tarih = bugun();
  const sonSayimlar = await sonSayimTarihleri(prisma, varyantlar);
  const israr = sayimIsrariniOku(formData);
  const duraksayan = gidenler
    .filter((h) => sayimKorumasi({ sonSayimIsTarihi: sonSayimlar.get(h.variantId) ?? null, hareketIsTarihi: tarih, adet: -h.quantityDelta }).sonuc === "DURAKSA")
    .map((h) => h.variantId);
  if (duraksayan.length > 0 && !israrGecerliMi(israr).gecerli) return { hatalar: [t("sayimSonrasi")] };

  try {
    const kapandi = await prisma.$transaction(async (tx) => {
      const s = await tx.compensation.updateMany({
        where: acik,
        data: tur === "URUN_GERI_GELDI" ? { status: "SETTLED", settledAmount: "0" } : { status: "REJECTED" },
      });
      if (s.count !== 1) return false;
      const raflar = await tx.productVariant.findMany({ where: { id: { in: varyantlar } }, select: { id: true, locationId: true } });
      const raf = new Map(raflar.map((r) => [r.id, r.locationId]));
      for (const h of gidenler) {
        await tx.stockMovement.create({
          data: {
            variantId: h.variantId,
            type: "SUPPLIER_RETURN",
            quantityDelta: -h.quantityDelta,
            occurredAt: tarih,
            /* Mal ürünün durduğu rafa döner (stok düzeltmedeki artı yönle aynı). */
            locationId: raf.get(h.variantId) ?? null,
            unitCostAmount: h.unitCostAmount,
            unitCostCurrency: h.unitCostCurrency,
            compensationId: id,
          },
        });
      }
      await izYaz(
        { action: TEDARIKCI_IADESI_KAPANDI_EYLEMI, targetType: "Compensation", targetId: id, detail: JSON.stringify({ tur }) },
        tx,
      );
      return true;
    });
    if (!kapandi) return { hatalar: [t("zatenKapali")] };
  } catch (e) {
    console.error("[tedarikçiye iade] mal stoğa döndürülemedi:", e);
    return { hatalar: [t("kapatilamadi")] };
  }

  if (duraksayan.length > 0) await sayimIstisnasiniYaz([...new Set(duraksayan)], israr, "/tedarikci-iadeleri — mal stoğa döndü");

  tazele(varyantlar);
  return { basari: tur === "URUN_GERI_GELDI" ? t("urunGeriGeldiKaydedildi") : t("reddedildiKaydedildi") };
}
