"use client";

import { useActionState, useState } from "react";
import { useTranslations } from "next-intl";
import { Undo2 } from "lucide-react";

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
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from "@/components/ui/select";
import { Textarea } from "@/components/ui/textarea";
import { formGonderimi } from "@/lib/form-gonderimi";
import { DURUM_YAZISI } from "@/lib/renkler";
import { IADE_SEBEPLERI } from "@/lib/tedarikci-iadesi";
import { varsayilanTalepTutari } from "@/lib/tazminat";

import { tedarikciIadesiAc, type TedarikciIadesiDurumu } from "@/app/tedarikci-iadeleri/actions";

/** Ekrana giden parti — sunucu bileşeni biçimlenmiş metinleri hazırlar. */
export type FormPartisi = {
  hareketId: string;
  alimKodu: string;
  girisGunu: string;
  tedarikci: string | null;
  kart: string | null;
  kalanAdet: number;
  birimMaliyet: number | null;
  birimMaliyetMetni: string;
  paraBirimi: string;
};

/**
 * TEDARİKÇİYE İADE FORMU (K386) — partinin satırından açılır; parti BAŞTAN
 * seçilidir (karar ⑤). Önerilen tutar adet × partinin birim maliyeti; tedarikçi
 * farklı tutar öderse kapanışta «dönen tutar» girilir.
 */
export function TedarikciIadesiFormu({ variantId, parti }: { variantId: string; parti: FormPartisi }) {
  const t = useTranslations("TedarikciIadesi");
  const tSebep = useTranslations("TedarikciIadeSebebi");
  const ortak = useTranslations("Ortak");

  const [acik, setAcik] = useState(false);
  const [adet, setAdet] = useState(String(parti.kalanAdet));
  const [sebep, setSebep] = useState("");
  const [durum, formAction, bekliyor] = useActionState<TedarikciIadesiDurumu, FormData>(tedarikciIadesiAc, {});

  const [sonDurum, setSonDurum] = useState(durum);
  if (sonDurum !== durum) {
    setSonDurum(durum);
    if (durum.basari) setAcik(false);
  }

  const adetSayi = Number(adet);
  const onerilen =
    parti.birimMaliyet !== null && Number.isInteger(adetSayi) && adetSayi > 0
      ? varsayilanTalepTutari(adetSayi, parti.birimMaliyet)
      : "";

  return (
    <div className="space-y-1">
      <Dialog open={acik} onOpenChange={setAcik}>
        <DialogTrigger asChild>
          <Button variant="outline" size="sm" className="h-11 md:h-8">
            <Undo2 />
            {t("iadeEt")}
          </Button>
        </DialogTrigger>
        <DialogContent>
          <DialogHeader>
            <DialogTitle>{t("formBaslik")}</DialogTitle>
            <DialogDescription>
              {parti.alimKodu} · {parti.girisGunu} · {parti.tedarikci ?? t("tedarikciYok")} ·{" "}
              {parti.kart ? t("kartaDoner", { kart: parti.kart }) : t("kartYok")}
            </DialogDescription>
          </DialogHeader>

          <form onSubmit={formGonderimi(formAction)} className="space-y-4">
            <input type="hidden" name="variantId" value={variantId} />
            <input type="hidden" name="partiId" value={parti.hareketId} />

            <div className="grid gap-4 sm:grid-cols-2">
              <div className="space-y-2">
                <Label htmlFor="ti-adet">
                  {ortak("adet")} * ({t("partideKalan", { adet: parti.kalanAdet })})
                </Label>
                <Input
                  id="ti-adet"
                  name="adet"
                  value={adet}
                  onChange={(e) => setAdet(e.target.value)}
                  inputMode="numeric"
                  autoComplete="off"
                  className="h-11 md:h-9"
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="ti-sebep">{t("sebep")} *</Label>
                <Select name="sebep" value={sebep} onValueChange={setSebep}>
                  <SelectTrigger id="ti-sebep" className="h-11 w-full md:h-9">
                    <SelectValue placeholder={t("sebepSec")} />
                  </SelectTrigger>
                  <SelectContent>
                    {IADE_SEBEPLERI.map((s) => (
                      <SelectItem key={s} value={s}>
                        {tSebep(s)}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
              <div className="space-y-2 sm:col-span-2">
                <Label htmlFor="ti-tutar">
                  {t("talepTutari")} * ({parti.paraBirimi})
                </Label>
                {/* `key`: adet değişince önerilen tutar yeniden dolar. */}
                <Input
                  key={onerilen}
                  id="ti-tutar"
                  name="tutar"
                  defaultValue={onerilen}
                  placeholder={t("tutarOrnek")}
                  inputMode="decimal"
                  autoComplete="off"
                  className="h-11 md:h-9"
                />
                <p className="text-muted-foreground text-xs">
                  {t("birimMaliyetNotu", { birim: parti.birimMaliyetMetni })}
                </p>
              </div>
            </div>

            <div className="space-y-2">
              <Label htmlFor="ti-aciklama">
                {t("aciklama")}
                {sebep === "DIGER" ? " *" : ""}
              </Label>
              <Textarea
                id="ti-aciklama"
                name="aciklama"
                rows={2}
                placeholder={sebep === "DIGER" ? t("aciklamaZorunluIpucu") : ortak("istegeBagli")}
              />
            </div>

            <p className={`text-xs ${DURUM_YAZISI.uyari}`}>{t("stokDuserUyari")}</p>

            <HataOzeti hatalar={durum.hatalar} />

            <div className="flex flex-wrap gap-2">
              <Button type="submit" disabled={bekliyor} className="h-11 md:h-9">
                {bekliyor ? ortak("kaydediliyor") : t("iadeEt")}
              </Button>
              <Button type="button" variant="outline" className="h-11 md:h-9" onClick={() => setAcik(false)}>
                {ortak("vazgec")}
              </Button>
            </div>
          </form>
        </DialogContent>
      </Dialog>
      {durum.basari ? (
        <p className={`text-xs font-medium ${DURUM_YAZISI.olumlu}`} role="status">
          {durum.basari}
        </p>
      ) : null}
    </div>
  );
}
