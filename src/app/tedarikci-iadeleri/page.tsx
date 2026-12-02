import { getTranslations } from "next-intl/server";

import { Baglanti } from "@/components/baglanti";
import { KodAramaKutusu } from "@/components/kod-arama-kutusu";
import { KopyalanabilirKod } from "@/components/kopyalanabilir-kod";
import { SatirKarti, SatirListesi } from "@/components/satir-karti";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import type { Currency } from "@/generated/prisma/enums";
import { bicimlendirici, tarihGirdisi } from "@/lib/bicim";
import { prisma } from "@/lib/prisma";
import { DURUM_YAZISI } from "@/lib/renkler";
import { acikMi } from "@/lib/tazminat";
import {
  donenTutar,
  iadeFarki,
  kapanabilirMi,
  KAPANIS_TURLERI,
  TEDARIKCI_IADESI_KOSULU,
} from "@/lib/tedarikci-iadesi";
import { sayfaIzni } from "@/lib/yetki";

import { KapanisFormu } from "./kapanis-formu";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const tBaslik = await getTranslations("Basliklar");
  return { title: tBaslik("tedarikciIadeleri") };
}

/**
 * ============================================================================
 *  TEDARİKÇİYE İADELER (K386)
 * ----------------------------------------------------------------------------
 *  Stoktan alındığı yere geri gönderilen mallar. SATIŞ İADELERİYLE KARIŞMAZ:
 *  müşteri iadeleri `/iadeler`de, hasar tazminatları `/tazminat`ta. Bu liste
 *  yalnız bağlı stok hareketi olan iade kayıtlarını gösterir (ölçüt
 *  `TEDARIKCI_IADESI_KOSULU`, tek yerde).
 *  İlke #15: toplamlar EKRANDAKİ kümenin (arama dahil) toplamıdır.
 *  İlke #17: arama ürün · SKU · barkod · Firma SKU · alım kodu · sipariş no ·
 *  tedarikçide.
 * ============================================================================
 */
export default async function TedarikciIadeleriSayfasi({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await sayfaIzni("tazminat.yaz");

  const t = await getTranslations("TedarikciIadesi");
  const tSebep = await getTranslations("TedarikciIadeSebebi");
  const tDurum = await getTranslations("TazminatDurumu");
  const ortak = await getTranslations("Ortak");
  const bicim = await bicimlendirici();

  const kayitlar = await prisma.compensation.findMany({
    where: TEDARIKCI_IADESI_KOSULU,
    select: {
      id: true,
      quantity: true,
      amount: true,
      settledAmount: true,
      currency: true,
      status: true,
      occurredAt: true,
      note: true,
      supplierReturnReason: true,
      supplier: { select: { name: true } },
      purchaseItem: {
        select: {
          variant: {
            select: { id: true, sku: true, barcode: true, companySku: true, product: { select: { name: true } } },
          },
          purchase: {
            select: { id: true, code: true, supplierOrderNo: true, creditCard: { select: { label: true } } },
          },
        },
      },
      stokHareketleri: { select: { quantityDelta: true, unitCostAmount: true } },
    },
    orderBy: [{ occurredAt: "desc" }, { createdAt: "desc" }],
  });

  const { q } = await searchParams;
  const arama = (q ?? "").trim();
  const kucuk = (x: string) => x.toLocaleLowerCase("tr");
  const gorunen = kayitlar.filter((k) => {
    if (!arama) return true;
    const v = k.purchaseItem?.variant;
    const p = k.purchaseItem?.purchase;
    return [v?.product.name, v?.sku, v?.barcode, v?.companySku, p?.code, p?.supplierOrderNo, k.supplier?.name].some((a) =>
      kucuk(a ?? "").includes(kucuk(arama)),
    );
  });

  /* Satır başına hesap — toplamlar ve satırlar AYNI değerden beslenir. */
  const satirlar = gorunen.map((k) => {
    const talep = Number(k.amount.toString());
    const kapali = !acikMi(k.status);
    const donen = k.status === "SETTLED" ? donenTutar({ amount: talep, settledAmount: k.settledAmount === null ? null : Number(k.settledAmount.toString()) }) : null;
    const fark =
      donen === null
        ? null
        : iadeFarki(
            donen,
            k.stokHareketleri.map((h) => ({ miktar: h.quantityDelta, birimMaliyet: h.unitCostAmount === null ? null : Number(h.unitCostAmount.toString()) })),
          );
    return { k, talep, kapali, donen, fark };
  });

  type Toplam = { acik: number; donen: number; fark: number; farkBilinmeyen: number };
  const toplamlar = new Map<Currency, Toplam>();
  for (const s of satirlar) {
    const b = toplamlar.get(s.k.currency) ?? { acik: 0, donen: 0, fark: 0, farkBilinmeyen: 0 };
    if (!s.kapali) b.acik += s.talep;
    if (s.donen !== null) b.donen += s.donen;
    if (s.donen !== null && s.fark === null) b.farkBilinmeyen++;
    if (s.fark !== null) b.fark += s.fark;
    toplamlar.set(s.k.currency, b);
  }

  const bugun = tarihGirdisi(new Date());

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("baslik")}</h1>
        <p className="text-muted-foreground max-w-3xl text-sm">{t("aciklamaMetni")}</p>
      </div>

      <div className="space-y-1">
        <KodAramaKutusu temelAdres="/tedarikci-iadeleri" baslangic={arama} tasinanlar={{}} ipucu={t("aramaIpucu")} />
        {arama ? <p className="text-muted-foreground text-xs">{t("aramaSonuc", { q: arama, sayi: gorunen.length })}</p> : null}
      </div>

      {/* ---------------- TOPLAMLAR — ekrandaki kümenin (İlke #15) ---------------- */}
      <div className="grid max-w-3xl gap-3 sm:grid-cols-3">
        {[...(toplamlar.size ? toplamlar : new Map<Currency, Toplam>([["TRY", { acik: 0, donen: 0, fark: 0, farkBilinmeyen: 0 }]]))].map(
          ([pb, b]) => (
            <div key={pb} className="contents">
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">{t("acikToplam")}</CardTitle>
                </CardHeader>
                <CardContent className="text-2xl font-semibold tabular-nums">{bicim.para(b.acik, pb)}</CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">{t("donenToplam")}</CardTitle>
                </CardHeader>
                <CardContent className="text-2xl font-semibold tabular-nums">{bicim.para(b.donen, pb)}</CardContent>
              </Card>
              <Card>
                <CardHeader>
                  <CardTitle className="text-sm font-medium">{t("farkToplam")}</CardTitle>
                </CardHeader>
                <CardContent className="space-y-1">
                  <p className={`text-2xl font-semibold tabular-nums ${b.fark < 0 ? DURUM_YAZISI.olumsuz : ""}`}>{bicim.para(b.fark, pb)}</p>
                  {b.farkBilinmeyen > 0 ? (
                    <p className={`text-xs ${DURUM_YAZISI.uyari}`}>{t("farkBilinmeyen", { sayi: b.farkBilinmeyen })}</p>
                  ) : null}
                </CardContent>
              </Card>
            </div>
          ),
        )}
      </div>
      <p className="text-muted-foreground max-w-3xl text-xs">{t("toplamNotu")}</p>

      <Card>
        <CardHeader>
          <CardTitle>{t("liste", { sayi: gorunen.length })}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {gorunen.length === 0 ? (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <p className="font-medium">{arama ? t("aramaBos", { q: arama }) : t("bosBaslik")}</p>
              {arama ? null : <p className="text-muted-foreground mt-1 text-sm">{t("bosIpucu")}</p>}
            </div>
          ) : (
            <SatirListesi>
              {satirlar.map(({ k, talep, donen, fark }) => {
                const v = k.purchaseItem?.variant;
                const p = k.purchaseItem?.purchase;
                return (
                  <SatirKarti
                    key={k.id}
                    baslik={v ? <Baglanti href={`/stok/${v.id}`}>{v.product.name}</Baglanti> : "—"}
                    baglam={[
                      bicim.tarih(k.occurredAt),
                      k.supplierReturnReason ? <Badge key="sebep" variant="outline">{tSebep(k.supplierReturnReason)}</Badge> : null,
                      v ? <KopyalanabilirKod key="sku" deger={v.sku} etiket={ortak("sku")} /> : null,
                      k.supplier?.name ?? null,
                      p ? (
                        <Baglanti key="alim" href={`/alimlar/${p.id}`}>
                          {p.code}
                        </Baglanti>
                      ) : null,
                      p?.supplierOrderNo ? <KopyalanabilirKod key="siparis" deger={p.supplierOrderNo} etiket={ortak("siparisNo")} /> : null,
                      p?.creditCard?.label ?? t("kartYok"),
                      `${ortak("adet")}: ${k.quantity}`,
                      k.note ? <span key="not" className="text-muted-foreground">{k.note}</span> : null,
                    ]}
                    sag={
                      <div className="flex flex-col items-start gap-2 sm:items-end">
                        <span className="tabular-nums font-semibold whitespace-nowrap">
                          {t("talepEdilen", { tutar: bicim.para(talep, k.currency) })}
                        </span>
                        {kapanabilirMi(k.status) ? (
                          <>
                            <Badge variant="secondary">{tDurum(k.status)}</Badge>
                            <div className="flex flex-wrap gap-2">
                              {KAPANIS_TURLERI.map((tur) => (
                                <KapanisFormu
                                  key={tur}
                                  id={k.id}
                                  tur={tur}
                                  talepTutari={k.amount.toString()}
                                  paraBirimi={k.currency}
                                  bugun={bugun}
                                  iadeGunu={tarihGirdisi(k.occurredAt)}
                                />
                              ))}
                            </div>
                          </>
                        ) : (
                          <>
                            <Badge variant="outline">
                              {k.status === "REJECTED"
                                ? t("sonucReddedildi")
                                : donen === 0
                                  ? t("sonucUrunGeriGeldi")
                                  : t("sonucParaDondu")}
                            </Badge>
                            {donen !== null && donen > 0 ? (
                              <span className="text-xs tabular-nums">{t("donenDeger", { tutar: bicim.para(donen, k.currency) })}</span>
                            ) : null}
                            {donen !== null && donen > 0 ? (
                              fark === null ? (
                                <span className={`text-xs ${DURUM_YAZISI.uyari}`}>{t("farkHesaplanamadi")}</span>
                              ) : (
                                <span className={`text-xs tabular-nums ${fark < 0 ? DURUM_YAZISI.olumsuz : ""}`}>
                                  {t("farkDeger", { tutar: bicim.para(fark, k.currency) })}
                                </span>
                              )
                            ) : null}
                          </>
                        )}
                      </div>
                    }
                  />
                );
              })}
            </SatirListesi>
          )}
          <p className="text-muted-foreground text-xs">{t("listeNotu")}</p>
        </CardContent>
      </Card>
    </div>
  );
}
