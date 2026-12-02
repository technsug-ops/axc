"use client";

import { useState, useTransition } from "react";
import { useTranslations } from "next-intl";
import { Ban, Banknote, PackageCheck } from "lucide-react";

import { HataOzeti } from "@/components/hata-ozeti";
import { Button } from "@/components/ui/button";
import {
  Dialog,
  DialogContent,
  DialogDescription,
  DialogHeader,
  DialogTitle,
  DialogTrigger,
} from "@/components/ui/dialog";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import type { KapanisTuru } from "@/lib/tedarikci-iadesi";

import { tedarikciIadesiKapat } from "./actions";

const IKON = { PARA_DONDU: Banknote, URUN_GERI_GELDI: PackageCheck, REDDEDILDI: Ban } as const;

/**
 * KAPANIŞ DİYALOĞU (K386) — üç düğme, her biri onay ister (İlke #6: kapanış
 * geri alınamaz). «Para döndü» dönen tutarı ve tahsil gününü sorar; tutar
 * talep tutarıyla dolu gelir, tedarikçi eksik öderse düzeltilir — fark raporda
 * zarar olarak yazar.
 */
export function KapanisFormu({
  id,
  tur,
  talepTutari,
  paraBirimi,
  bugun,
  iadeGunu,
}: {
  id: string;
  tur: KapanisTuru;
  /** Makine biçimi ("799.9100") — sunucu çözücüsü iki biçimi de tanır. */
  talepTutari: string;
  paraBirimi: string;
  /** İstanbul bugünü YYYY-AA-GG. */
  bugun: string;
  /** İadenin açıldığı gün — tahsil günü bundan önce olamaz. */
  iadeGunu: string;
}) {
  const t = useTranslations("TedarikciIadesi");
  const ortak = useTranslations("Ortak");
  const [acik, setAcik] = useState(false);
  const [tutar, setTutar] = useState(talepTutari);
  const [gun, setGun] = useState(bugun);
  const [hatalar, setHatalar] = useState<string[] | undefined>();
  const [bekliyor, basla] = useTransition();
  const Ikon = IKON[tur];

  const baslik = tur === "PARA_DONDU" ? t("paraDondu") : tur === "URUN_GERI_GELDI" ? t("urunGeriGeldi") : t("reddedildi");
  const aciklama =
    tur === "PARA_DONDU" ? t("paraDonduAciklama") : tur === "URUN_GERI_GELDI" ? t("urunGeriGeldiAciklama") : t("reddedildiAciklama");

  function onayla() {
    setHatalar(undefined);
    const veri = new FormData();
    veri.set("id", id);
    veri.set("tur", tur);
    veri.set("tutar", tutar);
    veri.set("gun", gun);
    basla(async () => {
      const sonuc = await tedarikciIadesiKapat({}, veri);
      if (sonuc.hatalar?.length) setHatalar(sonuc.hatalar);
      else setAcik(false);
    });
  }

  return (
    <Dialog
      open={acik}
      onOpenChange={(a) => {
        setAcik(a);
        if (a) setHatalar(undefined);
      }}
    >
      <DialogTrigger asChild>
        <Button variant={tur === "PARA_DONDU" ? "default" : "outline"} size="sm" className="h-11 md:h-8">
          <Ikon />
          {baslik}
        </Button>
      </DialogTrigger>
      <DialogContent>
        <DialogHeader>
          <DialogTitle>{baslik}</DialogTitle>
          <DialogDescription>{aciklama}</DialogDescription>
        </DialogHeader>

        {tur === "PARA_DONDU" ? (
          <div className="grid gap-4 sm:grid-cols-2">
            <div className="space-y-2">
              <Label htmlFor={`donen-${id}`}>
                {t("donenTutar")} * ({paraBirimi})
              </Label>
              <Input
                id={`donen-${id}`}
                value={tutar}
                onChange={(e) => setTutar(e.target.value)}
                placeholder={t("tutarOrnek")}
                inputMode="decimal"
                autoComplete="off"
                className="h-11 md:h-9"
              />
            </div>
            <div className="space-y-2">
              <Label htmlFor={`gun-${id}`}>{t("tahsilGunu")} *</Label>
              <Input
                id={`gun-${id}`}
                type="date"
                value={gun}
                min={iadeGunu}
                max={bugun}
                onChange={(e) => setGun(e.target.value)}
                className="h-11 md:h-9"
              />
            </div>
            <p className="text-muted-foreground text-xs sm:col-span-2">{t("donenTutarNotu")}</p>
          </div>
        ) : null}

        <HataOzeti hatalar={hatalar} />

        <div className="flex flex-wrap gap-2">
          <Button type="button" onClick={onayla} disabled={bekliyor} className="h-11 md:h-9">
            {bekliyor ? ortak("kaydediliyor") : t("onayla")}
          </Button>
          <Button type="button" variant="outline" className="h-11 md:h-9" onClick={() => setAcik(false)}>
            {ortak("vazgec")}
          </Button>
        </div>
      </DialogContent>
    </Dialog>
  );
}
