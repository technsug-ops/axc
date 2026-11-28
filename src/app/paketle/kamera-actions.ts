"use server";

import { prisma } from "@/lib/prisma";
import { yetkiIste } from "@/lib/yetki";
import { izYaz } from "@/lib/iz";
import {
  DURUM_EYLEMI,
  KOMUT_EYLEMI,
  ekranDurumu,
  okutmaKarari,
  type EkranDurumu,
} from "@/lib/paket-kamera/kayit-durumu";

/*
 * ⚠ AYRI DOSYA (K385): `paketle/actions.ts`te iz yazılmaz — «paketlendi» izinin tek kapısı
 * `okut/actions.ts` (`paketleme:dogrula` bunu korur). Kamera izi başka bir iz; kendi dosyasında yazılır.
 */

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
  return komutYaz(saleId, false);
}

/**
 * YALNIZ BİTİR (kullanıcı isteği 29.11.2026: «kaydı bitirmek için etiket kutusuna dönüp
 * kodu silip yeniden okutmak çok vakit alıyor»). «Paketlendi» düğmesi ve ürün kutusunda
 * okutulan kargo etiketi bunu çağırır. ⛔ Açık kayıt yoksa HİÇBİR ŞEY yazmaz — Paketlendi
 * asla kayıt BAŞLATMAZ.
 */
export async function kameraBitir(saleId: string): Promise<KameraOkutmaSonucu | { yok: true }> {
  await yetkiIste("stok.gor");
  return komutYaz(saleId, true);
}

async function komutYaz(saleId: string, yalnizBitir: true): Promise<KameraOkutmaSonucu | { yok: true }>;
async function komutYaz(saleId: string, yalnizBitir: false): Promise<KameraOkutmaSonucu>;
async function komutYaz(saleId: string, yalnizBitir: boolean): Promise<KameraOkutmaSonucu | { yok: true }> {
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
    if (yalnizBitir && karar.komut !== "BITIR") return { yok: true };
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
