"use client";

import { useEffect, useState } from "react";
import { useTranslations } from "next-intl";

import { kameraDurumu } from "@/app/paketle/kamera-actions";
import type { EkranDurumu } from "@/lib/paket-kamera/kayit-durumu";
import { useBicim } from "@/lib/bicim-istemci";
import { DURUM_KUTUSU } from "@/lib/renkler";

/**
 * ============================================================================
 *  PAKET KAMERASI ŞERİDİ (K385)
 * ----------------------------------------------------------------------------
 *  Sipariş etiketi okutulunca /paketle'de çıkar ve kaydın hâlini söyler.
 *  ⚠ «Kayıtta» yalnız kayıt programı kameranın yazmaya BAŞLADIĞINI bildirince
 *  yazar; kullanıcı paketlemeye bu yazıyı görünce başlar (tasarım §4.2).
 *  ⚠ Sessiz kalmaz: program susarsa YANITSIZ, komut yazılamazsa kırmızı (İlke #5).
 *  Sorma yalnız şerit açıkken ve kayıt bitene kadar sürer.
 * ============================================================================
 */

const SORMA_ARALIGI_MS = 1500;

export type KameraIstegi =
  | { tur: "KOMUT"; saleId: string; baslaKomutId: string; komut: "BASLA" | "BITIR"; siparisKodu: string | null }
  | { tur: "YAZILAMADI" };

function bittiMi(d: EkranDurumu | null): boolean {
  return d?.tur === "KAYDEDILDI" || d?.tur === "HATA" || d?.tur === "YANITSIZ";
}

export function KameraSeridi({
  istek,
  onBasarisiz,
}: {
  istek: KameraIstegi;
  /** Başlatma tutmadıysa (HATA/YANITSIZ) ebeveyne söylenir: sonraki etiket okutması yeniden BAŞLATIR. */
  onBasarisiz?: (baslaKomutId: string) => void;
}) {
  const t = useTranslations("Paketle");
  const bicim = useBicim();
  const [durum, setDurum] = useState<EkranDurumu | null>(null);
  const [okunamadi, setOkunamadi] = useState(false);
  const [simdi, setSimdi] = useState(() => Date.now());

  const komutId = istek.tur === "KOMUT" ? istek.baslaKomutId : null;

  useEffect(() => {
    if (!komutId) return;
    let bitti = false;
    let zamanlayici: ReturnType<typeof setTimeout> | undefined;
    const sor = async () => {
      const cevap = await kameraDurumu(komutId).catch(() => ({ hata: "okunamadi" as const }));
      if (bitti) return;
      if ("ok" in cevap) {
        setOkunamadi(false);
        setDurum(cevap.durum);
        if (cevap.durum.tur === "HATA" || cevap.durum.tur === "YANITSIZ") onBasarisiz?.(komutId);
        if (bittiMi(cevap.durum)) return;
      } else {
        setOkunamadi(true);
      }
      zamanlayici = setTimeout(sor, SORMA_ARALIGI_MS);
    };
    /* Yeni kayıtta durum sıfırdan başlar: ebeveyn şeridi `key` ile yeniden kurar. */
    void sor();
    return () => {
      bitti = true;
      if (zamanlayici) clearTimeout(zamanlayici);
    };
  }, [komutId, onBasarisiz]);

  /* Kayıt sayacı saniyede bir ilerler — yalnız kayıttayken. */
  useEffect(() => {
    if (durum?.tur !== "KAYITTA") return;
    const z = setInterval(() => setSimdi(Date.now()), 1000);
    return () => clearInterval(z);
  }, [durum?.tur]);

  const sure = (sn: number) =>
    t("kameraSure", { dk: Math.floor(sn / 60), sn: Math.floor(sn % 60) });

  if (istek.tur === "YAZILAMADI") {
    return <p className={`rounded-md p-3 text-sm font-medium ${DURUM_KUTUSU.olumsuz}`}>{t("kameraKomutYazilamadi")}</p>;
  }

  const siparis = istek.siparisKodu ?? "—";
  let renk = DURUM_KUTUSU.bilgi;
  let yazi: string;
  if (durum === null || durum.tur === "BEKLIYOR") {
    yazi = istek.komut === "BITIR" ? t("kameraBitiriliyor") : t("kameraBekliyor");
  } else if (durum.tur === "KAYITTA") {
    renk = DURUM_KUTUSU.olumsuz;
    const gecen = Math.max(0, (simdi - new Date(durum.basladiAt).getTime()) / 1000);
    yazi = istek.komut === "BITIR"
      ? t("kameraBitiriliyor")
      : t("kameraKayitta", { siparis, sure: sure(gecen) });
  } else if (durum.tur === "KAYDEDILDI") {
    renk = DURUM_KUTUSU.olumlu;
    const parca = {
      dosya: durum.dosya ?? "—",
      sure: durum.sureSn === null ? "—" : sure(durum.sureSn),
      boyut: durum.boyutBayt === null ? "—" : t("kameraBoyut", { mb: bicim.sayi(durum.boyutBayt / 1048576, 1) }),
    };
    yazi = durum.otomatik ? t("kameraKaydedildiOtomatik", parca) : t("kameraKaydedildi", parca);
  } else if (durum.tur === "HATA") {
    renk = DURUM_KUTUSU.olumsuz;
    yazi = t("kameraHata", { sebep: durum.sebep ?? t("kameraHataBilinmeyen") });
  } else {
    renk = DURUM_KUTUSU.olumsuz;
    yazi = t("kameraYanitsiz");
  }

  return (
    <div className={`space-y-1 rounded-md p-3 ${renk}`} role="status" aria-live="polite">
      <p className="text-base font-semibold">{yazi}</p>
      {durum?.tur === "KAYITTA" && istek.komut === "BASLA" ? (
        <p className="text-sm">{t("kameraIpucu")}</p>
      ) : null}
      {okunamadi ? <p className="text-sm">{t("kameraDurumOkunamadi")}</p> : null}
    </div>
  );
}
