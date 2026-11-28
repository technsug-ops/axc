import { NextRequest, NextResponse } from "next/server";

import { izYaz } from "@/lib/iz";
import { prisma } from "@/lib/prisma";
import {
  DURUM_EYLEMI,
  KOMUT_EYLEMI,
  komutOku,
  type DurumDetayi,
} from "@/lib/paket-kamera/kayit-durumu";
import { kameraSirriGecerli } from "@/lib/paket-kamera/sir";

/**
 * ============================================================================
 *  PAKET KAMERASI — DURUM BİLDİRİMİ (K385)
 * ----------------------------------------------------------------------------
 *  Kayıt programı üç an bildirir: BASLADI (kamera gerçekten yazıyor) ·
 *  KAYDEDILDI (dosya adı, süre, boyut) · HATA (sebep). Her bildirim bir
 *  BAŞLAT komutuna bağlıdır; ekran o kimlikten okur.
 *
 *  · Kapı: `PAKET_KAMERA_SIRRI`; yanlış/boş sır 404.
 *  · Yazdığı TEK şey `PAKET_VIDEO_DURUM` izi (`userId` boş: bunu bir insan yazmadı).
 *  · Video Bezirga'ya GELMEZ; yalnız dosya adı, süre ve boyut.
 * ============================================================================
 */

export const dynamic = "force-dynamic";

const DURUMLAR = new Set(["BASLADI", "KAYDEDILDI", "HATA"]);

function metin(x: unknown, tavan: number): string | undefined {
  return typeof x === "string" && x.trim() !== "" ? x.trim().slice(0, tavan) : undefined;
}
function sayi(x: unknown): number | undefined {
  return typeof x === "number" && Number.isFinite(x) && x >= 0 ? x : undefined;
}

export async function POST(istek: NextRequest) {
  if (!kameraSirriGecerli(istek)) return new NextResponse(null, { status: 404 });

  let govde: Record<string, unknown>;
  try {
    govde = (await istek.json()) as Record<string, unknown>;
  } catch {
    return NextResponse.json({ durum: "GOVDE_OKUNAMADI" }, { status: 400 });
  }
  const komutId = metin(govde.komutId, 64);
  const durum = metin(govde.durum, 16);
  if (!komutId || !durum || !DURUMLAR.has(durum)) {
    return NextResponse.json({ durum: "ALAN_EKSIK" }, { status: 400 });
  }

  try {
    const komut = await prisma.auditLog.findUnique({
      where: { id: komutId },
      select: { action: true, targetId: true, detail: true },
    });
    if (!komut || komut.action !== KOMUT_EYLEMI || komutOku(komut.detail)?.komut !== "BASLA") {
      return NextResponse.json({ durum: "KOMUT_YOK" }, { status: 404 });
    }
    const detay: DurumDetayi = {
      komutId,
      durum: durum as DurumDetayi["durum"],
      dosya: metin(govde.dosya, 255),
      sureSn: sayi(govde.sureSn),
      boyutBayt: sayi(govde.boyutBayt),
      sebep: metin(govde.sebep, 500),
      otomatik: govde.otomatik === true ? true : undefined,
    };
    await izYaz({
      action: DURUM_EYLEMI,
      targetType: "Sale",
      targetId: komut.targetId,
      detail: JSON.stringify(detay),
      userId: null,
    });
    return NextResponse.json({ durum: "TAMAM" });
  } catch (hata) {
    console.error("[paket-kamera/durum] yazılamadı:", hata);
    return NextResponse.json({ durum: "VERITABANI_YOK" }, { status: 503 });
  }
}
