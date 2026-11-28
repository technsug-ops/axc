import { NextRequest, NextResponse } from "next/server";

import { prisma } from "@/lib/prisma";
import { KOMUT_EYLEMI, KOMUT_TAZELIGI_MS, komutOku } from "@/lib/paket-kamera/kayit-durumu";
import { kameraSirriGecerli } from "@/lib/paket-kamera/sir";

/**
 * ============================================================================
 *  PAKET KAMERASI — KOMUT KUTUSU (K385)
 * ----------------------------------------------------------------------------
 *  Paketleme bilgisayarındaki kayıt programı 2 sn'de bir sorar: «yeni komut
 *  var mı». Telefondan ve bilgisayardan okutma aynı yoldan gelir (tasarım §4.2).
 *
 *  · Kapı: `PAKET_KAMERA_SIRRI`; yanlış/boş sır 404.
 *  · Hiçbir şey YAZMAZ. Tek sorgu: indeksli `action` + `createdAt` aralığı.
 *  · `sonra` imleci programındır; ama pencere en fazla `KOMUT_TAZELIGI_MS`
 *    geriye gider — yeniden açılan program eski komutları oynatmaz.
 * ============================================================================
 */

export const dynamic = "force-dynamic";

export async function GET(istek: NextRequest) {
  if (!kameraSirriGecerli(istek)) return new NextResponse(null, { status: 404 });

  const simdi = Date.now();
  const enEski = new Date(simdi - KOMUT_TAZELIGI_MS);
  const ham = istek.nextUrl.searchParams.get("sonra");
  const imlec = ham ? new Date(ham) : null;
  const sonra = imlec && !Number.isNaN(imlec.getTime()) && imlec > enEski ? imlec : enEski;

  try {
    const izler = await prisma.auditLog.findMany({
      where: { action: KOMUT_EYLEMI, createdAt: { gt: sonra } },
      orderBy: { createdAt: "asc" },
      take: 20,
      select: { id: true, createdAt: true, targetId: true, detail: true },
    });
    const komutlar = izler.map((i) => {
      const k = komutOku(i.detail);
      /* Okunamayan komut sessizce atlanmaz: programa «okunamadı» diye gider, günlüğe yazar. */
      return {
        id: i.id,
        an: i.createdAt.toISOString(),
        saleId: i.targetId,
        komut: k?.komut ?? "OKUNAMADI",
        siparisKodu: k?.siparisKodu ?? null,
        baslaKomutId: k?.baslaKomutId ?? null,
      };
    });
    return NextResponse.json({ durum: "TAMAM", sunucuAni: new Date(simdi).toISOString(), komutlar });
  } catch (hata) {
    console.error("[paket-kamera/komut] okunamadı:", hata);
    return NextResponse.json({ durum: "VERITABANI_YOK" }, { status: 503 });
  }
}
