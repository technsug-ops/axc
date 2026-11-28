import type { NextRequest } from "next/server";

/**
 * PAKET KAMERASI CİHAZ SIRRI (K385).
 *
 * Kayıt programı Bezirga'ya bir kullanıcı oturumuyla değil, bu sırla bağlanır.
 *
 * ⛔ `CRON_SECRET` KULLANILMAZ. O sır kanala fiyat yazan uçları da açıyor
 * (`/api/cron/buybox-otomatik`). Paketleme bilgisayarına konan bir sır
 * yalnız kamera uçlarını açmalı; sızarsa yalnız bu sır değiştirilir.
 *
 * Sır tanımlı değilse ya da yanlışsa çağıran 404 alır; uçların varlığı sızmaz.
 */
export const SIR_DEGISKENI = "PAKET_KAMERA_SIRRI";

export function kameraSirriGecerli(istek: NextRequest): boolean {
  const sir = process.env[SIR_DEGISKENI]?.trim() ?? "";
  const gelen = istek.headers.get("authorization") ?? "";
  return sir !== "" && gelen === `Bearer ${sir}`;
}
