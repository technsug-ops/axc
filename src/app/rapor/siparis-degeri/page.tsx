import { getTranslations } from "next-intl/server";

import Link from "@/components/niyetli-baglanti";
import { IstatistikKutusu } from "@/components/istatistik-kutusu";
import { TekSeriliGrafik, type TekNokta } from "@/components/tek-serili-grafik";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import type { Currency } from "@/generated/prisma/enums";
import { bicimlendirici } from "@/lib/bicim";
import { gunDegeri, isTakvimGunu, pencereOlustur } from "@/lib/donem";
import { KALEM_GECERLI } from "@/lib/kalem-gecerli";
import { SEKME_SERIDI, sekmeSinifi } from "@/lib/kutu-bicimi";
import { prisma } from "@/lib/prisma";
import {
  gunYazisi,
  KIRILIMLAR,
  kirilimCoz,
  kovaBaslari,
  kovaSonGunu,
  seriToplami,
  SIPARIS_DEGERI_YOLU,
  siparisDegeriSerisi,
  type Kirilim,
  type SiparisGirdisi,
} from "@/lib/siparis-degeri";
import { suzgecAdresi } from "@/lib/suzgec";
import { sayfaIzni } from "@/lib/yetki";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const tBaslik = await getTranslations("Basliklar");
  return { title: tBaslik("siparisDegeri") };
}

/**
 * ============================================================================
 *  SİPARİŞ DEĞERİ VE SEPET GİDİŞATI (K387, kullanıcı isteği 03.12.2026)
 * ----------------------------------------------------------------------------
 *  Paneldeki «Ortalama sipariş tutarı» rakamına basınca açılır. Gün (son 30
 *  gün) · hafta (son 12 hafta) · ay (son 12 ay) kovalarında iki çizgi:
 *  ortalama sipariş tutarı ve sipariş başına ürün adedi (sepet). Hesap saf
 *  gövdede (`lib/siparis-degeri.ts`); burası okur ve çizer.
 *  ⚠ Küme panelle aynı: iptal edilmemiş satış · kaldırılmamış kalem · seçili
 *  para birimi · seçili kanal. Seçim adrese yazılır (`kirilim`, `kanal`, `para`).
 *  İlke #15: toplam satırı görünen kovaların toplamıdır. İlke #16: sipariş
 *  sayısı o kovanın Satışlar listesini açar — aralık `kovaSonGunu`ndan.
 * ============================================================================
 */
export default async function SiparisDegeriSayfasi({
  searchParams,
}: {
  searchParams: Promise<{ kirilim?: string; kanal?: string; para?: string }>;
}) {
  await sayfaIzni("rapor.gor");

  const t = await getTranslations("SiparisDegeri");
  const bicim = await bicimlendirici();
  const sp = await searchParams;

  const kirilim = kirilimCoz(sp.kirilim);
  const para: Currency = sp.para === "EUR" ? "EUR" : "TRY";
  const bugun = isTakvimGunu(new Date());
  const baslar = kovaBaslari(kirilim, bugun);
  const ilk = baslar[0]!;
  const son = baslar[baslar.length - 1]!;

  /** Okuma aralığı Satışlar listesinin ÖZEL penceresiyle aynı gövdeden. */
  const okuma = pencereOlustur("OZEL", new Date(), {
    baslangic: gunYazisi(ilk),
    bitis: gunYazisi(kovaSonGunu(kirilim, son)),
  });

  const satislar = await prisma.sale.findMany({
    where: { soldAt: { gte: okuma.baslangic, lt: okuma.bitisHaric }, iptalTarihi: null },
    select: {
      soldAt: true,
      channelAccount: { select: { channel: { select: { code: true, name: true } } } },
      items: {
        where: { ...KALEM_GECERLI },
        select: { quantity: true, unitPriceAmount: true, unitPriceCurrency: true },
      },
    },
  });

  /** Kanal seçenekleri okunan dönemde satışı olan kanallardan — boş sekme çizilmez. */
  const kanallar = [...new Map(satislar.map((s) => [s.channelAccount.channel.code, s.channelAccount.channel.name])).entries()].sort(
    (a, b) => a[1].localeCompare(b[1], "tr"),
  );
  const kanal = sp.kanal && kanallar.some(([k]) => k === sp.kanal) ? sp.kanal : null;

  const girdiler: SiparisGirdisi[] = satislar
    .filter((s) => kanal === null || s.channelAccount.channel.code === kanal)
    .map((s) => ({
      gun: isTakvimGunu(s.soldAt),
      kalemler: s.items
        .filter((k) => k.unitPriceCurrency === para)
        .map((k) => ({ adet: k.quantity, tutar: Number(k.unitPriceAmount) * k.quantity })),
    }));

  const seri = siparisDegeriSerisi(kirilim, bugun, girdiler);
  const toplam = seriToplami(seri);

  const mevcut = { kirilim: kirilim === "GUN" ? undefined : kirilim, kanal: kanal ?? undefined, para: para === "TRY" ? undefined : para };
  const adres = (d: Record<string, string | undefined>) => suzgecAdresi(SIPARIS_DEGERI_YOLU, mevcut, d);

  const kovaEtiketi = (k: (typeof seri)[number]) => {
    const tarih = gunDegeri(k.bas);
    if (kirilim === "AY") return bicim.ayYil(tarih);
    if (kirilim === "HAFTA") return t("haftaEtiketi", { bas: bicim.tarih(tarih), son: bicim.tarih(gunDegeri(kovaSonGunu("HAFTA", k.bas))) });
    return bicim.tarih(tarih);
  };
  const eksenEtiketi = (k: (typeof seri)[number]) => {
    const tarih = gunDegeri(k.bas);
    /** Eksende kısa ad: ay adı ya da gün.ay — yıl eksende yer kaplar. */
    if (kirilim === "AY") return bicim.ayYil(tarih).split(" ")[0] ?? bicim.ayYil(tarih);
    return bicim.tarih(tarih).slice(0, 5);
  };

  const tutarNoktalari: TekNokta[] = seri.map((k) => ({ etiket: eksenEtiketi(k), tamEtiket: kovaEtiketi(k), deger: k.ortalamaTutar }));
  const sepetNoktalari: TekNokta[] = seri.map((k) => ({ etiket: eksenEtiketi(k), tamEtiket: kovaEtiketi(k), deger: k.sepet }));

  const satisListesi = (bas: (typeof seri)[number]["bas"]) =>
    suzgecAdresi("/satislar", {}, { pencere: "OZEL", baslangic: gunYazisi(bas), bitis: gunYazisi(kovaSonGunu(kirilim, bas)), kanal: kanal ?? undefined });

  const sepetYazisi = (n: number | null) => (n === null ? t("yok") : bicim.sayi(n, 2));
  const tutarYazisi = (n: number | null) => (n === null ? t("yok") : bicim.para(n, para));

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("baslik")}</h1>
        <p className="text-muted-foreground max-w-3xl text-sm">{t("aciklama")}</p>
      </div>

      <div className="space-y-2">
        <div className={SEKME_SERIDI}>
          {KIRILIMLAR.map((k: Kirilim) => (
            <Link key={k} href={adres({ kirilim: k === "GUN" ? undefined : k })} aria-current={k === kirilim ? "page" : undefined} className={sekmeSinifi(k === kirilim)}>
              {t(`kirilim_${k}`)}
            </Link>
          ))}
        </div>
        <div className={SEKME_SERIDI}>
          <Link href={adres({ kanal: undefined })} aria-current={kanal === null ? "page" : undefined} className={sekmeSinifi(kanal === null)}>
            {t("tumKanallar")}
          </Link>
          {kanallar.map(([kod, ad]) => (
            <Link key={kod} href={adres({ kanal: kod })} aria-current={kod === kanal ? "page" : undefined} className={sekmeSinifi(kod === kanal)}>
              {ad}
            </Link>
          ))}
        </div>
      </div>

      {/* ── DÖNEMİN TOPLAMI — grafikteki bütün kovalar (İlke #15) ── */}
      <div className="grid max-w-3xl grid-cols-2 gap-2 md:grid-cols-4">
        <IstatistikKutusu etiket={t("ortalamaTutar")} cocuk={tutarYazisi(toplam.ortalamaTutar)} altNot={t(`donem_${kirilim}`)} />
        <IstatistikKutusu etiket={t("sepet")} cocuk={sepetYazisi(toplam.sepet)} altNot={t("sepetNotu")} />
        <IstatistikKutusu etiket={t("siparis")} cocuk={bicim.sayi(toplam.siparis)} />
        <IstatistikKutusu etiket={t("ciro")} cocuk={bicim.para(toplam.ciro, para)} altNot={t("ciroNotu", { adet: bicim.sayi(toplam.adet) })} />
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>{t("grafikTutar")}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <TekSeriliGrafik
              noktalar={tutarNoktalari}
              seriAdi={t("ortalamaTutar")}
              bicimle={(d) => bicim.paraKisa(d, para)}
              bosMesaj={t("bos")}
            />
          </CardContent>
        </Card>
        <Card className="min-w-0">
          <CardHeader>
            <CardTitle>{t("grafikSepet")}</CardTitle>
          </CardHeader>
          <CardContent className="overflow-x-auto">
            <TekSeriliGrafik
              noktalar={sepetNoktalari}
              seriAdi={t("sepet")}
              bicimle={(d) => bicim.sayi(d, 2)}
              bosMesaj={t("bos")}
            />
          </CardContent>
        </Card>
      </div>

      {/* ── TABLO — en yeni üstte; boş kova da satırda durur, «—» yazar ── */}
      <Card className="max-w-4xl">
        <CardHeader>
          <CardTitle>{t("tabloBaslik")}</CardTitle>
        </CardHeader>
        <CardContent className="overflow-x-auto">
          <Table>
            <TableHeader>
              <TableRow>
                <TableHead>{t("donem")}</TableHead>
                <TableHead className="text-right">{t("siparis")}</TableHead>
                <TableHead className="text-right">{t("ortalamaTutar")}</TableHead>
                <TableHead className="text-right">{t("sepet")}</TableHead>
                <TableHead className="text-right">{t("adet")}</TableHead>
                <TableHead className="text-right">{t("ciro")}</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {[...seri].reverse().map((k) => (
                <TableRow key={k.anahtar}>
                  <TableCell className="whitespace-nowrap">{kovaEtiketi(k)}</TableCell>
                  <TableCell className="text-right tabular-nums">
                    {k.siparis > 0 ? (
                      <Link href={satisListesi(k.bas)} className="text-primary underline-offset-2 hover:underline">
                        {bicim.sayi(k.siparis)}
                      </Link>
                    ) : (
                      0
                    )}
                  </TableCell>
                  <TableCell className="text-right tabular-nums">{tutarYazisi(k.ortalamaTutar)}</TableCell>
                  <TableCell className="text-right tabular-nums">{sepetYazisi(k.sepet)}</TableCell>
                  <TableCell className="text-right tabular-nums">{bicim.sayi(k.adet)}</TableCell>
                  <TableCell className="text-right tabular-nums">{bicim.para(k.ciro, para)}</TableCell>
                </TableRow>
              ))}
              <TableRow className="font-semibold">
                <TableCell>{t("toplam")}</TableCell>
                <TableCell className="text-right tabular-nums">{bicim.sayi(toplam.siparis)}</TableCell>
                <TableCell className="text-right tabular-nums">{tutarYazisi(toplam.ortalamaTutar)}</TableCell>
                <TableCell className="text-right tabular-nums">{sepetYazisi(toplam.sepet)}</TableCell>
                <TableCell className="text-right tabular-nums">{bicim.sayi(toplam.adet)}</TableCell>
                <TableCell className="text-right tabular-nums">{bicim.para(toplam.ciro, para)}</TableCell>
              </TableRow>
            </TableBody>
          </Table>
          <p className="text-muted-foreground mt-2 text-xs">{t("notu")}</p>
        </CardContent>
      </Card>
    </div>
  );
}
