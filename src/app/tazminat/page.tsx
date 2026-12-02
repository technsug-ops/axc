import { getTranslations } from "next-intl/server";
import { KodAramaKutusu } from "@/components/kod-arama-kutusu";
import { sayfaIzni } from "@/lib/yetki";
import { PackageX, TriangleAlert } from "lucide-react";

import { Baglanti } from "@/components/baglanti";
import { KopyalanabilirKod } from "@/components/kopyalanabilir-kod";
import { SatirKarti, SatirListesi } from "@/components/satir-karti";
import { Badge } from "@/components/ui/badge";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { bicimlendirici, tarihGirdisi } from "@/lib/bicim";
import { prisma } from "@/lib/prisma";
import {
  acikAlacakToplami,
  acikMi,
  kalanTalepEdilebilirAdet,
  varsayilanTalepTutari,
  karsiTarafAdi,
  karsiTarafDegeri,
  TAZMINAT_TAHSILAT_EYLEMLERI,
  tazminatTahsilTarihleri,
} from "@/lib/tazminat";

import { DurumSecici } from "./durum-secici";
import { NotAlani } from "./not-alani";
import { TahsilGunuAlani } from "./tahsil-gunu-alani";
import { TalepFormu, type HasarKalemi, type KarsiTarafSecenegi } from "./talep-formu";
import { KarsiTarafAlani } from "./karsi-taraf-alani";
import { IADE_GECERLI } from "@/lib/iade-geri-alma";
import { TAZMINAT_KOSULU } from "@/lib/tedarikci-iadesi";

export const dynamic = "force-dynamic";

export async function generateMetadata() {
  const tBaslik = await getTranslations("Basliklar");
  return { title: tBaslik("tazminat") };
}

export default async function TazminatSayfasi({ searchParams }: { searchParams: Promise<{ q?: string }> }) {
  await sayfaIzni("tazminat.yaz");

  const t = await getTranslations("Tazminat");
  const ortak = await getTranslations("Ortak");
  const bicim = await bicimlendirici();

  const [talepler, hasarliKalemler, hasarliIadeler] = await Promise.all([
    prisma.compensation.findMany({
      /* K386: tedarikçiye iadeler kendi ekranında (`/tedarikci-iadeleri`) — burada değil. */
      where: TAZMINAT_KOSULU,
      include: {
        supplier: { select: { name: true } },
        carrier: { select: { name: true } },
        purchaseItem: {
          select: {
            variant: {
              select: { sku: true, product: { select: { name: true } } },
            },
            purchase: { select: { id: true, code: true, supplierOrderNo: true } },
          },
        },
        returnItem: {
          select: {
            variant: {
              select: { sku: true, product: { select: { name: true } } },
            },
            return: { select: { saleId: true, sale: { select: { code: true } } } },
          },
        },
      },
      orderBy: [{ occurredAt: "desc" }, { createdAt: "desc" }],
    }),
    // Mal kabulde HASARLI sayılmış kalemler — talebin kaynağı.
    prisma.purchaseItem.findMany({
      where: { damagedQuantity: { gt: 0 } },
      select: {
        id: true,
        damagedQuantity: true,
        damageNote: true,
        unitCostAmount: true,
        unitCostCurrency: true,
        variant: {
          select: { sku: true, product: { select: { name: true } } },
        },
        purchase: {
          select: { code: true, supplierOrderNo: true, supplierId: true, supplier: { select: { name: true } } },
        },
        compensations: { select: { quantity: true } },
      },
      orderBy: { id: "desc" },
    }),
    // İKİNCİ KAYNAK: müşteriden hasarlı dönen iade kalemleri.
    prisma.returnItem.findMany({
      where: { damagedQuantity: { gt: 0 }, return: IADE_GECERLI },
      select: {
        id: true,
        damagedQuantity: true,
        damageNote: true,
        variantId: true,
        variant: {
          select: { sku: true, product: { select: { name: true } } },
        },
        return: { select: { sale: { select: { code: true } } } },
        compensations: { select: { quantity: true } },
      },
      orderBy: { id: "desc" },
    }),
  ]);

  /**
   * İade tarafında tedarikçi ve maliyet DOLAYLI bulunur: o varyantın en son
   * alındığı parti. Tek sorguda toplanır; varyant başına tek kayıt yeter.
   */
  const iadeVaryantlari = [...new Set(hasarliIadeler.map((i) => i.variantId))];
  const sonAlimlar = iadeVaryantlari.length
    ? await prisma.purchaseItem.findMany({
        where: {
          variantId: { in: iadeVaryantlari },
          purchase: { NOT: { supplierId: null } },
        },
        select: {
          variantId: true,
          unitCostAmount: true,
          unitCostCurrency: true,
          purchase: {
            select: { purchasedAt: true, supplierId: true, supplier: { select: { name: true } } },
          },
        },
        orderBy: { purchase: { purchasedAt: "desc" } },
      })
    : [];

  /**
   * KARŞI TARAF SEÇENEKLERİ (30.09.2026) — tedarikçiler (pazaryerleri de
   * tedarikçi listesinde) ve kargo firmaları. Pasifler de listede: eski bir
   * talebin karşı tarafı pasif olabilir ve düzeltmede görünmezse kaybolurdu.
   */
  const [tedarikciSecenekleri, kargoSecenekleri] = await Promise.all([
    prisma.supplier.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
    prisma.cargoCarrier.findMany({ select: { id: true, name: true }, orderBy: { name: "asc" } }),
  ]);
  const karsiTarafSecenekleri: KarsiTarafSecenegi[] = [
    ...tedarikciSecenekleri.map((x) => ({ deger: karsiTarafDegeri({ supplierId: x.id })!, ad: x.name, tur: "tedarikci" as const })),
    ...kargoSecenekleri.map((x) => ({ deger: karsiTarafDegeri({ carrierId: x.id })!, ad: x.name, tur: "kargo" as const })),
  ];

  const sonAlimHaritasi = new Map<string, (typeof sonAlimlar)[number]>();
  for (const a of sonAlimlar) {
    if (!sonAlimHaritasi.has(a.variantId)) sonAlimHaritasi.set(a.variantId, a);
  }

  // --- açık alacak: para birimi başına, tedarikçiden bağımsız toplam ---
  const acikToplam = acikAlacakToplami(
    talepler.map((k) => ({
      durum: k.status,
      tutar: Number(k.amount.toString()),
      paraBirimi: k.currency,
    })),
  );

  // --- talep bekleyen hasar ---
  const bekleyenler: HasarKalemi[] = hasarliKalemler
    .map((k) => {
      const kalan = kalanTalepEdilebilirAdet(
        k.damagedQuantity,
        k.compensations.map((c) => c.quantity),
      );
      return {
        kaynak: "alim" as const,
        kalemId: k.id,
        baglam: k.purchase.code,
        siparisNo: k.purchase.supplierOrderNo,
        tedarikci: k.purchase.supplier?.name ?? "—",
        onerilenKarsiTaraf: karsiTarafDegeri({ supplierId: k.purchase.supplierId }),
        urun: k.variant.product.name,
        sku: k.variant.sku,
        hasarliAdet: k.damagedQuantity,
        kalanAdet: kalan,
        onerilenTutar: varsayilanTalepTutari(
          kalan,
          Number(k.unitCostAmount.toString()),
        ),
        paraBirimi: k.unitCostCurrency,
        hasarNotu: k.damageNote,
      };
    })
    .filter((k) => k.kalanAdet > 0);

  const bekleyenIadeler: HasarKalemi[] = hasarliIadeler
    .map((i) => {
      const kalan = kalanTalepEdilebilirAdet(
        i.damagedQuantity,
        i.compensations.map((c) => c.quantity),
      );
      const sonAlim = sonAlimHaritasi.get(i.variantId);
      return {
        kaynak: "iade" as const,
        kalemId: i.id,
        baglam: i.return.sale.code ?? "—",
        siparisNo: null,
        tedarikci: sonAlim?.purchase.supplier?.name ?? "—",
        onerilenKarsiTaraf: karsiTarafDegeri({ supplierId: sonAlim?.purchase.supplierId ?? null }),
        urun: i.variant.product.name,
        sku: i.variant.sku,
        hasarliAdet: i.damagedQuantity,
        kalanAdet: kalan,
        onerilenTutar: varsayilanTalepTutari(
          kalan,
          sonAlim ? Number(sonAlim.unitCostAmount.toString()) : 0,
        ),
        paraBirimi: sonAlim?.unitCostCurrency ?? "TRY",
        hasarNotu: i.damageNote,
      };
    })
    .filter((i) => i.kalanAdet > 0);

  // İki kaynak TEK listede: kullanıcı için ikisi de "talep bekleyen hasar".
  const tumBekleyenler = [...bekleyenler, ...bekleyenIadeler];

  /** Talep hangi kaynaktan gelirse gelsin ürün adı tek yerden okunur. */
  function talepUrunu(k: (typeof talepler)[number]): string {
    return (
      k.purchaseItem?.variant.product.name ??
      k.returnItem?.variant.product.name ??
      "—"
    );
  }

  const bugun = tarihGirdisi(new Date());

  /**
   * TAHSİL GÜNÜ (30.09.2026) — kart borcu ve rapor ile AYNI kural
   * (`tazminatTahsilTarihleri`, `detail` dahil). Yalnız kapanmış talepler.
   */
  const kapananlar = talepler.filter((k) => k.status === "SETTLED").map((k) => k.id);
  const tahsilIzleri = kapananlar.length
    ? await prisma.auditLog.findMany({
        where: { targetId: { in: kapananlar }, action: { in: [...TAZMINAT_TAHSILAT_EYLEMLERI] } },
        select: { action: true, createdAt: true, targetId: true, detail: true },
      })
    : [];
  const tahsilGunleri = tazminatTahsilTarihleri(tahsilIzleri);

  /*
   * K289 · İlke #17: iki listede de ürün · SKU · alım/sipariş no · tedarikçide
   * arar. «Sipariş no» = pazaryerinden aldığımız sipariş numarası
   * (`supplierOrderNo`) — kullanıcı 30.10.2026: «pazaryerinden aldığımız sipariş
   * numarası ile ürünü bulamıyoruz»; arama yalnız sistemin ALM kodunu tanıyordu. «Açık alacak» özeti TÜM taleplerden — bir listenin toplamı değil,
   * alacağın kendisi (aramayla değişseydi alacak küçülmüş gibi okunurdu).
   */
  const { q } = await searchParams;
  const arama = (q ?? "").trim();
  const kucuk = (x: string) => x.toLocaleLowerCase("tr");
  const eslesir = (alanlar: (string | null | undefined)[]) =>
    !arama || alanlar.some((a) => kucuk(a ?? "").includes(kucuk(arama)));
  const gorunenBekleyen = tumBekleyenler.filter((h) => eslesir([h.urun, h.sku, h.baglam, h.siparisNo, h.tedarikci]));
  const gorunenTalep = talepler.filter((k) =>
    eslesir([
      talepUrunu(k),
      k.purchaseItem?.variant.sku ?? k.returnItem?.variant.sku,
      k.purchaseItem?.purchase.code ?? k.returnItem?.return.sale.code,
      k.purchaseItem?.purchase.supplierOrderNo,
      k.supplier?.name,
    ]),
  );

  return (
    <div className="space-y-6">
      <div>
        <h1 className="text-2xl font-semibold">{t("baslik")}</h1>
        <p className="text-muted-foreground text-sm">{t("aciklamaMetni")}</p>
      </div>

      <div className="space-y-1">
        <KodAramaKutusu temelAdres="/tazminat" baslangic={arama} tasinanlar={{}} ipucu={t("aramaIpucu")} />
        {arama ? (
          <p className="text-muted-foreground text-xs">
            {t("aramaSonuc", { q: arama, bekleyen: gorunenBekleyen.length, talep: gorunenTalep.length })}
          </p>
        ) : null}
      </div>

      {/* ----------------------- AÇIK ALACAK ÖZETİ ---------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>{t("acikAlacak")}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-2">
          {acikToplam.length === 0 ? (
            <p className="text-muted-foreground text-sm">{t("talepYok")}</p>
          ) : (
            <div className="flex flex-wrap gap-6">
              {acikToplam.map((a) => (
                <div key={a.paraBirimi}>
                  <div className="text-2xl font-semibold">
                    {bicim.para(a.tutar, a.paraBirimi)}
                  </div>
                </div>
              ))}
            </div>
          )}
          <p className="text-muted-foreground text-xs">{t("acikAlacakNotu")}</p>
        </CardContent>
      </Card>

      {/* -------------------- TALEP BEKLEYEN HASAR ---------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>
            {t("talepEdilebilir")} ({gorunenBekleyen.length})
          </CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {arama && gorunenBekleyen.length === 0 ? (
            <p className="text-muted-foreground rounded-lg border border-dashed p-6 text-center text-sm">{t("aramaBos", { q: arama })}</p>
          ) : gorunenBekleyen.length === 0 ? (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <PackageX className="text-muted-foreground mx-auto size-6" />
              <p className="mt-2 font-medium">{t("hasarBosBaslik")}</p>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("hasarBosIpucu")}
              </p>
            </div>
          ) : (
            <SatirListesi>
              {gorunenBekleyen.map((h) => (
                <SatirKarti
                  key={`${h.kaynak}-${h.kalemId}`}
                  baslik={h.urun}
                  baglam={[
                    h.tedarikci,
                    h.baglam,
                    h.siparisNo ? <KopyalanabilirKod key="siparis" deger={h.siparisNo} etiket={ortak("siparisNo")} /> : null,
                    h.kaynak === "iade" ? (
                      <Badge variant="outline">{t("kaynakIade")}</Badge>
                    ) : null,
                    <>
                      {t("hasarliAdet")}: <strong>{h.hasarliAdet}</strong>
                    </>,
                    <>
                      {t("kalanAdet")}: <strong>{h.kalanAdet}</strong>
                    </>,
                  ]}
                  sag={<TalepFormu hasar={h} bugun={bugun} secenekler={karsiTarafSecenekleri} />}
                />
              ))}
            </SatirListesi>
          )}
          <p className="text-muted-foreground text-xs">
            {t("talepEdilebilirNotu")}
          </p>
        </CardContent>
      </Card>

      {/* --------------------------- TALEPLER --------------------------- */}
      <Card>
        <CardHeader>
          <CardTitle>{t("talepler", { sayi: gorunenTalep.length })}</CardTitle>
        </CardHeader>
        <CardContent className="space-y-3">
          {arama && gorunenTalep.length === 0 ? (
            <p className="text-muted-foreground rounded-lg border border-dashed p-6 text-center text-sm">{t("aramaBos", { q: arama })}</p>
          ) : gorunenTalep.length === 0 ? (
            <div className="rounded-lg border border-dashed p-8 text-center">
              <p className="font-medium">{t("bosBaslik")}</p>
              <p className="text-muted-foreground mt-1 text-sm">
                {t("bosIpucu")}
              </p>
            </div>
          ) : (
            /*
             * ⚠ TEK RENDER (K235, 22.09.2026): burada aynı liste İKİ KEZ
             * çiziliyordu — masaüstü `<Table>` (7 sütun) ve telefon
             * `ListeKarti`. Satır kartı ikisinin yerine geçer: `flex-wrap`
             * ile telefonda da okunur ve "birini düzeltip ötekini unutma"
             * riski ortadan kalkar (İlke #10).
             * ⚠ DURUM KAYBOLMADI: rozet yerine DurumSecici zaten durumu
             * YAZIYOR ve değiştirilebilir kılıyor — iki yerde iki gösterim
             * olmasın.
             */
            <SatirListesi>
              {gorunenTalep.map((k) => (
                <SatirKarti
                  key={k.id}
                  baslik={talepUrunu(k)}
                  baglam={[
                    bicim.tarih(k.occurredAt),
                    <KarsiTarafAlani
                      key="karsi"
                      kayitId={k.id}
                      ad={karsiTarafAdi(k) ?? t("karsiTarafYok")}
                      deger={karsiTarafDegeri(k)}
                      secenekler={karsiTarafSecenekleri}
                    />,
                    /* Kaynak neyse oraya götürür: alım kaydına ya da hasarın
                       döndüğü satışa (İlke #16). */
                    k.purchaseItem ? (
                      <Baglanti href={`/alimlar/${k.purchaseItem.purchase.id}`}>
                        {k.purchaseItem.purchase.code}
                      </Baglanti>
                    ) : k.returnItem ? (
                      <span className="inline-flex items-center gap-1.5">
                        <Badge variant="outline">{t("kaynakIade")}</Badge>
                        <Baglanti href={`/satislar/${k.returnItem.return.saleId}`}>
                          {k.returnItem.return.sale.code ?? "—"}
                        </Baglanti>
                      </span>
                    ) : null,
                    k.purchaseItem?.purchase.supplierOrderNo ? (
                      <KopyalanabilirKod key="siparis" deger={k.purchaseItem.purchase.supplierOrderNo} etiket={ortak("siparisNo")} />
                    ) : null,
                    `${ortak("adet")}: ${k.quantity}`,
                    k.status === "SETTLED" ? (
                      <TahsilGunuAlani
                        key="tahsil"
                        kayitId={k.id}
                        gun={tahsilGunleri.has(k.id) ? tarihGirdisi(tahsilGunleri.get(k.id)!) : null}
                        bugun={bugun}
                      />
                    ) : null,
                  ]}
                  /*
                    ⛔ SÜTUNLAR SABİT (K235-③): tutar ve not satırdan satıra
                    farklı genişlikte olduğu için sağ blok kayıyordu ve
                    ARADAKİ açılır kutu her satırda başka yerde duruyordu.
                    Genişlikler uydurulmadı, en uzun içeriğe göre seçildi:
                    tutar `₺123.456,78` (11 hane) 8rem'e sığar · seçici
                    zaten `w-40` · not `w-48`.
                  */
                  sagIzgara="sm:grid-cols-[8rem_10rem_12rem]"
                  sag={
                    <>
                      <span
                        className={`tabular-nums whitespace-nowrap sm:text-right ${
                          acikMi(k.status) ? "font-semibold" : ""
                        }`}
                      >
                        {bicim.para(k.amount, k.currency)}
                      </span>
                      <DurumSecici kayitId={k.id} mevcut={k.status} />
                      <NotAlani kayitId={k.id} not={k.note} />
                    </>
                  }
                />
              ))}
            </SatirListesi>
          )}

          <p className="text-muted-foreground flex items-start gap-2 text-xs">
            <TriangleAlert className="mt-0.5 size-3.5 shrink-0" />
            {t("listeNotu")}
          </p>
        </CardContent>
      </Card>
    </div>
  );
}
