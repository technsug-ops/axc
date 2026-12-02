import type { Currency } from "@/generated/prisma/enums";
import { prisma } from "@/lib/prisma";
import { acikPartiler } from "@/lib/stok";
import { partininAlimKalemi } from "@/lib/tedarikci-iadesi";

/**
 * ============================================================================
 *  TEDARİKÇİYE İADE EDİLEBİLİR PARTİLER — VERİ (K386)
 * ----------------------------------------------------------------------------
 *  Bir ürünün açık partilerinden, bir ALIM KALEMİNE bağlananları (alımdan
 *  giriş ya da tedarikçiden geri gelen mal). Ekran yalnız GÖSTERİR; yazan
 *  eylem partiyi işlem içinde kilitli okuyarak yeniden bulur
 *  (`tuketilecekPartiler`) — buradaki kalan adet bilgi amaçlıdır.
 *  Hiçbir şey YAZMAZ.
 * ============================================================================
 */
export type IadeEdilebilirParti = {
  /** Partinin giriş hareketi — formun seçtiği kimlik. */
  hareketId: string;
  girisTarihi: Date;
  kalanAdet: number;
  birimMaliyet: number | null;
  paraBirimi: Currency;
  alimId: string;
  alimKodu: string;
  siparisNo: string | null;
  tedarikci: string | null;
  kart: string | null;
};

export async function iadeEdilebilirPartiler(variantId: string): Promise<IadeEdilebilirParti[]> {
  const partiler = await acikPartiler(prisma, variantId);
  if (partiler.length === 0) return [];

  const hareketler = await prisma.stockMovement.findMany({
    where: { id: { in: partiler.map((p) => p.hareketId) } },
    select: {
      id: true,
      type: true,
      quantityDelta: true,
      purchaseItemId: true,
      compensation: { select: { purchaseItemId: true } },
    },
  });
  const kalemAdi = new Map<string, string>();
  for (const h of hareketler) {
    const kalem = partininAlimKalemi({
      type: h.type,
      quantityDelta: h.quantityDelta,
      purchaseItemId: h.purchaseItemId,
      iadeninAlimKalemi: h.compensation?.purchaseItemId ?? null,
    });
    if (kalem) kalemAdi.set(h.id, kalem);
  }
  if (kalemAdi.size === 0) return [];

  const kalemler = await prisma.purchaseItem.findMany({
    where: { id: { in: [...new Set(kalemAdi.values())] } },
    select: {
      id: true,
      unitCostCurrency: true,
      purchase: {
        select: {
          id: true,
          code: true,
          supplierOrderNo: true,
          supplierName: true,
          supplier: { select: { name: true } },
          creditCard: { select: { label: true } },
        },
      },
    },
  });
  const kalemHaritasi = new Map(kalemler.map((k) => [k.id, k]));

  const sonuc: IadeEdilebilirParti[] = [];
  for (const p of partiler) {
    const kalemId = kalemAdi.get(p.hareketId);
    const kalem = kalemId ? kalemHaritasi.get(kalemId) : undefined;
    if (!kalem) continue;
    sonuc.push({
      hareketId: p.hareketId,
      girisTarihi: p.occurredAt,
      kalanAdet: p.kalanAdet,
      birimMaliyet: p.birimMaliyet === null ? null : Number(p.birimMaliyet),
      paraBirimi: p.birimMaliyetParaBirimi ?? kalem.unitCostCurrency,
      alimId: kalem.purchase.id,
      alimKodu: kalem.purchase.code,
      siparisNo: kalem.purchase.supplierOrderNo,
      tedarikci: kalem.purchase.supplier?.name ?? kalem.purchase.supplierName ?? null,
      kart: kalem.purchase.creditCard?.label ?? null,
    });
  }
  return sonuc;
}
