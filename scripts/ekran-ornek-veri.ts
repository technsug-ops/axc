/** BETIK SINIFI: SUREKLI — el kitabı ekran görüntüleri için AYRI yerel veritabanına (axcali_ekran) örnek veri kurar; başka adreste DURUR. */
/**
 * ============================================================================
 *  EL KİTABI EKRAN GÖRÜNTÜLERİ — ÖRNEK VERİ (K350-③, 21.10.2026)
 *      npm run ekran:veri
 *  KURULUM SIRASI (hepsi `.env.ekran` yüklüyken, DATABASE_URL=…/axcali_ekran):
 *    ① yerel MySQL: CREATE DATABASE axcali_ekran  ② npx prisma migrate deploy
 *    ③ npm run kullanici:olustur -- ornek@ornek.local "<parola>"  ④ npx tsx prisma/seed.ts
 *    ⑤ npm run ekran:veri  ⑥ sunucu: npx next dev -p 3100  ⑦ EKRAN_PAROLA=… npm run ekran:cek
 *    ⚠ (K388) ⑦, ⑤'ten sonra 20 dakika içinde koşulur — panelin çekim izi tazeliği.
 * ----------------------------------------------------------------------------
 *  NİYE VAR: kullanıcı «El kitabına ekran görüntüleriyle destek sağla» dedi ve
 *  «örnek veri» seçti. Gerçek defter fotoğraflanmaz (müşteri, kâr, kanal hesabı
 *  sızar); görüntüler bu betiğin kurduğu UYDURMA ama TUTARLI veriden çekilir.
 *  Satışlar sistemin KENDİ satış yolundan (`satisKaydet`: FIFO + kâr) girer —
 *  yani ekrandaki NET rakamları gerçek motorun ürettiği rakamlardır.
 *
 *  ⛔ YALNIZ `axcali_ekran`: adres yerel değilse YA DA veritabanı adı
 *  `axcali_ekran` değilse DURUR, çıkış 1. Günlük yerel veritabanına bile yazmaz.
 *  İkinci koşum zararsız: `ORN-` ürünleri varsa hiçbir şey eklemez.
 *  Ürün/firma adları VERİDİR ve hiçbir gerçek markayı taşımaz.
 *
 *  SAYIM KORUMASI YOK: yalnız bu betiğin sıfırdan kurduğu görüntü veritabanına yazar; orada
 *  sayım damgası olamaz, korunacak sayılmış raf yoktur. Başka adrese yazmayı en başta REDDEDER.
 * ============================================================================
 */
import "dotenv/config";

/** Sabit tohumlu sözde rastgele — her koşumda AYNI görüntü verisi. */
function rastgele(tohum: number) {
  let s = tohum;
  return () => {
    s = (s * 1103515245 + 12345) % 2147483648;
    return s / 2147483648;
  };
}

const URUNLER = [
  { ad: "Çelik Tencere Seti 7 Parça", maliyet: 1604, fiyat: 2499, kategori: "Genel", desi: 6 },
  { ad: "Smoothie Blender 300 W", maliyet: 999, fiyat: 1699, kategori: "Genel", desi: 4 },
  { ad: "Buharlı Ütü 2400 W", maliyet: 450.5, fiyat: 799.9, kategori: "İndirimli", desi: 3 },
  { ad: "Cam Su Isıtıcı 1,7 L", maliyet: 320, fiyat: 549, kategori: "Genel", desi: 2 },
  { ad: "Kablosuz Kulaklık", maliyet: 780, fiyat: 1299, kategori: "Genel", desi: 1 },
  { ad: "Araç Şarj Cihazı 75 W", maliyet: 410, fiyat: 699, kategori: "Süper İndirimli", desi: 1 },
  { ad: "Kablosuz Klavye", maliyet: 1890, fiyat: 2999, kategori: "Genel", desi: 2 },
  { ad: "Termos 1 L", maliyet: 560, fiyat: 949, kategori: "İndirimli", desi: 2 },
  { ad: "Tost Makinesi", maliyet: 870, fiyat: 1449, kategori: "Genel", desi: 4 },
  { ad: "Saç Kurutma Makinesi", maliyet: 640, fiyat: 1099, kategori: "Genel", desi: 2 },
  { ad: "Elektrikli Diş Fırçası", maliyet: 520, fiyat: 899, kategori: "İndirimli", desi: 1 },
  { ad: "Robot Süpürge", maliyet: 5200, fiyat: 7999, kategori: "Genel", desi: 8 },
];

async function main() {
  const adres = process.env.DATABASE_URL ?? "";
  if (!/@(localhost|127\.0\.0\.1)[:/]/.test(adres) || !/\/axcali_ekran(\?|$)/.test(adres)) {
    console.error("⛔ DURDU — DATABASE_URL yerel `axcali_ekran` değil. Bu betik yalnız görüntü veritabanına yazar.");
    process.exitCode = 1;
    return;
  }
  const { prisma } = await import("../src/lib/prisma");
  const { satisKaydet } = await import("../src/lib/satis");
  const r = rastgele(20261021);
  try {
    if ((await prisma.productVariant.count({ where: { sku: { startsWith: "ORN-" } } })) > 0) {
      console.log("örnek veri zaten var — temel aşama eklenmedi");
      await k388EkVeri(prisma, new Date());
      await tazeCekimIzi(prisma);
      return;
    }
    await prisma.company.updateMany({ data: { name: "Örnek Firma" } });

    const simdi = new Date();
    const gunOnce = (g: number, saat = 10, dk = 0) => {
      const d = new Date(simdi.getTime() - g * 86_400_000);
      d.setUTCHours(saat - 3, dk, 0, 0); // İstanbul saati (UTC+3)
      return d;
    };

    /* Raflar · tedarikçi · kart */
    const raflar = [];
    for (const kod of ["A-01", "A-02", "A-03", "B-01", "B-02", "C-01"]) raflar.push(await prisma.location.create({ data: { code: kod, name: `Raf ${kod}` } }));
    const tedarikci = await prisma.supplier.create({ data: { name: "Örnek Tedarikçi" } });
    const kart = await prisma.creditCard.create({
      data: { label: "Örnek Kart", bankName: "Örnek Banka", last4: "4242", currency: "TRY", creditLimitAmount: "250000", creditLimitCurrency: "TRY", statementDay: 12, dueDay: 22 },
    });

    /* Kanal hesapları */
    const kanallar = await prisma.channel.findMany({ where: { code: { in: ["TRENDYOL", "HEPSIBURADA", "N11"] } } });
    const hesap = new Map<string, string>();
    for (const k of kanallar) hesap.set(k.code, (await prisma.channelAccount.create({ data: { channelId: k.id, code: `ORN-${k.code}`, name: "Örnek Mağaza", defaultCurrency: "TRY" } })).id);

    /* Ürünler */
    const kategoriler = new Map((await prisma.category.findMany()).map((c) => [c.name, c.id]));
    const varyantlar: { id: string; u: (typeof URUNLER)[number] }[] = [];
    for (const [i, u] of URUNLER.entries()) {
      const no = String(i + 1).padStart(3, "0");
      const urun = await prisma.product.create({
        data: {
          name: u.ad,
          ...(kategoriler.get(u.kategori) ? { categoryId: kategoriler.get(u.kategori)! } : {}),
          variants: { create: { sku: `ORN-${no}`, companySku: `FSKU-${no}`, barcode: `86900000${String(10000 + i)}`, isDefault: true, locationId: raflar[i % raflar.length]!.id } },
        },
        include: { variants: true },
      });
      const v = urun.variants[0]!.id;
      varyantlar.push({ id: v, u });
      for (const [kod, hid] of hesap) {
        await prisma.channelSku.create({ data: { channelAccountId: hid, variantId: v, channelSku: `${kod.slice(0, 2)}-${no}`, commissionRate: kod === "TRENDYOL" ? "15" : kod === "HEPSIBURADA" ? "12" : "10" } });
      }
    }

    /* Alımlar — 4 parti, mal kabulü yapılmış; sonuncusu yolda (mal kabul bekliyor) */
    const partiler = [
      { gun: 44, kalemler: [0, 1, 2, 3, 4, 5], adet: 12 },
      { gun: 30, kalemler: [6, 7, 8, 9], adet: 10 },
      { gun: 16, kalemler: [10, 11, 0, 4], adet: 8 },
      { gun: 2, kalemler: [1, 3, 7], adet: 6, yolda: true },
    ];
    for (const [pi, p] of partiler.entries()) {
      const tarih = gunOnce(p.gun, 11);
      const alim = await prisma.purchase.create({
        data: {
          code: `ALM-2026-${String(pi + 1).padStart(4, "0")}`,
          status: p.yolda ? "ORDERED" : "RECEIVED",
          supplierId: tedarikci.id,
          supplierName: tedarikci.name,
          supplierOrderNo: `SIP-${70010 + pi}`,
          purchasedAt: tarih,
          receivedAt: p.yolda ? null : gunOnce(p.gun - 1, 14),
          creditCardId: kart.id,
          installmentCount: pi % 2 === 0 ? 3 : 1,
          items: { create: p.kalemler.map((k) => ({ variantId: varyantlar[k]!.id, quantity: p.adet, unitCostAmount: String(varyantlar[k]!.u.maliyet), unitCostCurrency: "TRY" as const })) },
        },
        include: { items: true },
      });
      if (p.yolda) continue;
      for (const kalem of alim.items) {
        await prisma.stockMovement.create({
          data: {
            variantId: kalem.variantId,
            type: "PURCHASE_IN",
            quantityDelta: kalem.quantity,
            occurredAt: gunOnce(p.gun - 1, 14),
            purchaseItemId: kalem.id,
            locationId: raflar[varyantlar.findIndex((v) => v.id === kalem.variantId) % raflar.length]!.id,
            unitCostAmount: kalem.unitCostAmount,
            unitCostCurrency: "TRY",
            note: `Mal kabul — ${alim.code}`,
          },
        });
      }
    }

    /* Satışlar — son 28 gün; bugün de birkaç sipariş. Sistemin kendi yolu (FIFO + kâr). */
    const aras = await prisma.cargoCarrier.findFirst({ where: { name: "Aras Kargo" } });
    const kanalSirasi = ["TRENDYOL", "TRENDYOL", "HEPSIBURADA", "TRENDYOL", "HEPSIBURADA", "N11"];
    let no = 0;
    for (let gun = 27; gun >= 0; gun--) {
      const adet = gun === 0 ? 4 : 1 + Math.floor(r() * 2.4);
      for (let s = 0; s < adet; s++) {
        no++;
        const kanal = kanalSirasi[Math.floor(r() * kanalSirasi.length)]!;
        const hid = hesap.get(kanal);
        if (!hid) continue;
        const soldAt = gunOnce(gun, 9 + Math.floor(r() * 11), Math.floor(r() * 60));
        if (soldAt > simdi) soldAt.setTime(simdi.getTime() - 3_600_000);
        /* FIFO satış GÜNÜNDEN önce gelmiş partiyi tüketir — stok o güne göre ölçülür. */
        const stoklu = [];
        for (const v of varyantlar) {
          const st = await prisma.stockMovement.aggregate({ where: { variantId: v.id, occurredAt: { lte: soldAt } }, _sum: { quantityDelta: true } });
          if ((st._sum.quantityDelta ?? 0) > 1) stoklu.push(v);
        }
        if (stoklu.length === 0) continue;
        const v = stoklu[Math.floor(r() * stoklu.length)]!;
        const miktar = r() < 0.12 ? 2 : 1;
        const oran = kanal === "TRENDYOL" ? 15 : kanal === "HEPSIBURADA" ? 12 : 10;
        const fiyat = v.u.fiyat;
        const id = await satisKaydet({
          code: kanal === "HEPSIBURADA" ? `42${String(74800000 + no)}` : `11${String(734600000 + no)}`,
          shipmentCode: null,
          channelAccountId: hid,
          soldAt,
          note: null,
          cargoCarrierId: aras?.id ?? null,
          cargoDesi: v.u.desi,
          cargoAmountManual: Math.round((60 + v.u.desi * 9) * 1.2 * 100) / 100,
          kalemler: [{ variantId: v.id, quantity: miktar, unitPriceAmount: String(fiyat), unitPriceCurrency: "TRY", vatRate: 20, commissionRate: oran, commissionAmount: Math.round(fiyat * miktar * oran) / 100, secilenPartiId: null }],
        });
        /* Kargo/teslim izi: eski siparişler teslim edilmiş, dünküler yolda, bugünküler bekliyor. */
        if (gun >= 1) {
          await prisma.sale.update({
            where: { id },
            data: { shippedAt: gunOnce(gun - (gun >= 1 ? 1 : 0), 15), ...(gun >= 4 ? { deliveredAt: gunOnce(gun - 3, 13) } : {}) },
          });
        }
      }
    }

    /* Giderler */
    const giderKat = new Map((await prisma.expenseCategory.findMany()).map((c) => [c.name, c.id]));
    const giderler = [
      { kat: "Kira", tutar: 12000, gun: 20, kdv: 20, aciklama: "Depo kirası" },
      { kat: "Muhasebe", tutar: 3500, gun: 18, kdv: 20, aciklama: "Aylık muhasebe ücreti" },
      { kat: "Sarf malzeme", tutar: 1840.5, gun: 9, kdv: 20, aciklama: "Koli ve bant" },
      { kat: "Abonelik", tutar: 649, gun: 5, kdv: 20, aciklama: "Yazılım aboneliği" },
    ];
    for (const g of giderler) {
      const kat = giderKat.get(g.kat);
      if (!kat) continue;
      await prisma.expense.create({ data: { spentAt: gunOnce(g.gun, 12), categoryId: kat, amount: String(g.tutar), currency: "TRY", vatRate: String(g.kdv), description: g.aciklama, odemeYontemi: g.kat === "Sarf malzeme" ? "KART" : "HAVALE", ...(g.kat === "Sarf malzeme" ? { creditCardId: kart.id } : {}) } });
    }

    /* Hedefler — ekranda hem geçilmiş hem süren hedef görünsün. */
    /* Yıl başından geçerli: hafta/ay/çeyrek pencerelerinin başında da hedef tanımlı olsun. */
    const bugun = new Date(Date.UTC(simdi.getUTCFullYear(), 0, 1));
    for (const h of [
      { olcut: "CIRO" as const, donem: "GUN" as const, tutar: "5000" },
      { olcut: "CIRO" as const, donem: "HAFTA" as const, tutar: "30000" },
      { olcut: "NET2" as const, donem: "AY" as const, tutar: "15000" },
      { olcut: "SIPARIS" as const, donem: "AY" as const, tutar: "60" },
    ]) await prisma.hedef.create({ data: { ...h, gecerlilik: bugun } });

    const ozet = {
      urun: await prisma.product.count(),
      alim: await prisma.purchase.count(),
      satis: await prisma.sale.count(),
      kari_hesaplanan: await prisma.sale.count({ where: { profitStatus: "CALCULATED" } }),
      gider: await prisma.expense.count(),
    };
    console.log("örnek veri kuruldu:", JSON.stringify(ozet));
    if (ozet.satis < 20 || ozet.kari_hesaplanan < ozet.satis * 0.8) {
      console.error("⛔ örnek veri EKSİK — ekranlar boş/yanlış görünür:", JSON.stringify(ozet));
      process.exitCode = 1;
    }
    await k388EkVeri(prisma, simdi);
    await tazeCekimIzi(prisma);
  } finally {
    await prisma.$disconnect();
  }
}

/**
 * ============================================================================
 *  K388 EK AŞAMA — VİTRİNİN ÖNE ÇIKAN DÖRT ÖZELLİĞİ İÇİN ÖRNEK VERİ (03.12.2026)
 * ----------------------------------------------------------------------------
 *  Kullanıcı 03.12.2026: tanıtım sayfası «eskide kalmış», öne çıkan özellikler
 *  (buybox · alım rehberi · paket kamerası · ödeme mutabakatı) görselli olsun.
 *  21.10'daki temel aşama bunların verisini kurmuyordu: ekranlar boş çıkardı.
 *  · BUYBOX: panelin «Buybox savaşları» kutusu ve geçmiş grafiği veritabanından
 *    okur (Buybox listesi ekranı kanala ANLIK sorar — örnek veriyle çekilemez,
 *    gerçek anahtarla çekilirse gerçek ürün sızar; o ekran bilerek çekilmez).
 *  · ÖDEME: hakediş satırları örnek satışlardan TÜRETİLİR (sipariş tutarı ve
 *    komisyon satışın kendi kaleminden) — ekrandaki rakam kendi içinde tutarlı.
 *  · PAKET KAMERASI: video Bezirga'da durmaz, yalnız kayıt programının izi;
 *    örnek iz aynı biçimde yazılır (`PAKET_VIDEO_DURUM`).
 *  İkinci koşum zararsız: buybox ölçümü varsa hiçbir şey eklemez.
 * ============================================================================
 */
async function k388EkVeri(prisma: (typeof import("../src/lib/prisma"))["prisma"], simdi: Date) {
  if ((await prisma.buyboxOlcumu.count()) > 0) {
    console.log("K388 ek verisi zaten var — eklenmedi");
    return;
  }
  const { DURUM_EYLEMI } = await import("../src/lib/paket-kamera/kayit-durumu");

  /** Örnek mağaza hesapları SATIŞ hesabıdır — buybox ve panel bunu arar. */
  await prisma.channelAccount.updateMany({ where: { code: { startsWith: "ORN-" } }, data: { satisIcin: true } });
  const hesaplar = await prisma.channelAccount.findMany({ where: { code: { startsWith: "ORN-" } }, select: { id: true, code: true } });
  const hesapId = (kod: string) => hesaplar.find((h) => h.code === `ORN-${kod}`)?.id;

  const varyantlar = await prisma.productVariant.findMany({ where: { sku: { startsWith: "ORN-" } }, orderBy: { sku: "asc" }, select: { id: true, sku: true } });
  const fiyatlar = [2499, 1699, 799.9, 549, 1299, 699, 2999, 949, 1449, 1099, 899, 7999];

  /** İstanbul gününün başı (UTC+3, sabit) — «bugün» değişimleri bu andan sonra düşer. */
  const ist = new Date(simdi.getTime() + 3 * 3_600_000);
  const bugunBasi = new Date(Date.UTC(ist.getUTCFullYear(), ist.getUTCMonth(), ist.getUTCDate()) - 3 * 3_600_000);

  /* ── BUYBOX — iki kanal, 48 saat, 3 saatte bir ölçüm; bugün birkaç el değiştirme ── */
  type D = "BIRINCI" | "KAYBEDILDI" | "GORUNMUYOR";
  const planlar: Record<string, { ilk: D[]; bugun: { i: number; yeni: D }[] }> = {
    TRENDYOL: {
      ilk: ["BIRINCI", "BIRINCI", "BIRINCI", "KAYBEDILDI", "BIRINCI", "BIRINCI", "KAYBEDILDI", "BIRINCI", "BIRINCI", "BIRINCI", "GORUNMUYOR", "BIRINCI"],
      bugun: [{ i: 3, yeni: "BIRINCI" }, { i: 6, yeni: "BIRINCI" }, { i: 1, yeni: "KAYBEDILDI" }, { i: 8, yeni: "KAYBEDILDI" }, { i: 8, yeni: "BIRINCI" }],
    },
    HEPSIBURADA: {
      ilk: ["BIRINCI", "KAYBEDILDI", "BIRINCI", "BIRINCI", "BIRINCI", "KAYBEDILDI", "BIRINCI", "BIRINCI", "KAYBEDILDI", "BIRINCI", "BIRINCI", "BIRINCI"],
      bugun: [{ i: 1, yeni: "BIRINCI" }, { i: 5, yeni: "BIRINCI" }, { i: 4, yeni: "KAYBEDILDI" }],
    },
  };
  for (const [kanal, plan] of Object.entries(planlar)) {
    const hid = hesapId(kanal);
    if (!hid) continue;
    const durum: D[] = [...plan.ilk];
    const ilkAn = new Date(simdi.getTime() - 48 * 3_600_000);
    const anlar: Date[] = [];
    for (let t = ilkAn.getTime(); t < simdi.getTime() - 20 * 60_000; t += 3 * 3_600_000) anlar.push(new Date(t));
    /** Gece yarısından hemen sonra kurulursa bugüne ait ölçüm kalmaz ve kutu «Bugün +0 / −0» der: son ölçüm şimdiye yazılır. */
    if (anlar[anlar.length - 1]!.getTime() < bugunBasi.getTime()) anlar.push(new Date(simdi.getTime() - 10 * 60_000));
    /** Bugünkü değişimler, bugünün başından sonraki ölçümlere dağıtılır. */
    const bugunkuAnlar = anlar.filter((a) => a >= bugunBasi);
    const sira = bugunkuAnlar.length > 0 ? bugunkuAnlar : [anlar[anlar.length - 1]!];
    for (const [ai, an] of anlar.entries()) {
      const degisen: { i: number; onceki: D | null; yeni: D }[] = [];
      if (ai === 0) plan.ilk.forEach((d, i) => degisen.push({ i, onceki: null, yeni: d }));
      plan.bugun.forEach((b, bi) => {
        if (sira[bi % sira.length]!.getTime() === an.getTime()) {
          degisen.push({ i: b.i, onceki: durum[b.i]!, yeni: b.yeni });
          durum[b.i] = b.yeni;
        }
      });
      const birinci = durum.filter((d) => d === "BIRINCI").length;
      const kaybedilen = durum.filter((d) => d === "KAYBEDILDI").length;
      const olcum = await prisma.buyboxOlcumu.create({
        data: { channelAccountId: hid, olculduAt: an, incelenen: durum.length, birinci, kaybedilen, gorunmuyor: durum.length - birinci - kaybedilen, sorgulanamadi: 0, rakipli: 8, rakipliBirinci: Math.max(0, birinci - 4) },
      });
      for (const d of degisen) {
        const v = varyantlar[d.i];
        if (!v) continue;
        const bizim = fiyatlar[d.i]!;
        await prisma.buyboxDegisimi.create({
          data: {
            olcumId: olcum.id,
            channelAccountId: hid,
            variantId: v.id,
            olculduAt: an,
            oncekiDurum: d.onceki,
            yeniDurum: d.yeni,
            siramiz: d.yeni === "BIRINCI" ? 1 : d.yeni === "KAYBEDILDI" ? 2 : null,
            bizimFiyatAmount: bizim.toFixed(4),
            buyboxFiyatAmount: (d.yeni === "BIRINCI" ? bizim : Math.round(bizim * 0.97 * 100) / 100).toFixed(4),
            currency: "TRY",
            buyboxSaticisi: d.yeni === "BIRINCI" ? "Örnek Mağaza" : "Rakip Mağaza",
          },
        });
      }
    }
  }

  /* ── ÖDEME MUTABAKATI — teslim edilmiş satışlardan hakediş: biri ödendi, biri bekliyor ── */
  for (const kanal of ["TRENDYOL", "HEPSIBURADA"]) {
    const hid = hesapId(kanal);
    if (!hid) continue;
    const satislar = await prisma.sale.findMany({
      where: { channelAccountId: hid, deliveredAt: { not: null }, iptalTarihi: null },
      orderBy: { deliveredAt: "asc" },
      select: { id: true, code: true, deliveredAt: true, items: { select: { quantity: true, unitPriceAmount: true, commissionRate: true } } },
    });
    const sinir = new Date(simdi.getTime() - 9 * 86_400_000);
    for (const [grup, kume] of [
      ["ODENDI", satislar.filter((s) => s.deliveredAt! < sinir)],
      ["BEKLIYOR", satislar.filter((s) => s.deliveredAt! >= sinir)],
    ] as const) {
      if (kume.length === 0) continue;
      const odendi = grup === "ODENDI";
      const odemeGunu = odendi ? new Date(simdi.getTime() - 3 * 86_400_000) : new Date(simdi.getTime() + 6 * 86_400_000);
      const satirlar: { kod: string; tutar: number; s: (typeof kume)[number] }[] = [];
      for (const s of kume) {
        const ciro = s.items.reduce((a, k) => a + Number(k.unitPriceAmount) * k.quantity, 0);
        const komisyon = s.items.reduce((a, k) => a + (Number(k.unitPriceAmount) * k.quantity * Number(k.commissionRate ?? 0)) / 100, 0);
        satirlar.push({ kod: "SIPARIS_TUTARI", tutar: ciro, s }, { kod: "KOMISYON", tutar: -Math.round(komisyon * 100) / 100, s });
        if (kanal === "HEPSIBURADA") satirlar.push({ kod: "HIZMET_BEDELI", tutar: -12.6, s });
      }
      const toplam = Math.round(satirlar.reduce((a, x) => a + x.tutar, 0) * 100) / 100;
      const odeme = await prisma.settlement.create({
        data: { channelAccountId: hid, code: `ORN-${kanal.slice(0, 2)}-${grup}`, paidAt: odendi ? odemeGunu : null, amount: toplam.toFixed(4), currency: "TRY", sourceFile: "ornek-veri", note: "Örnek veri (K388) — gerçek hakediş değildir" },
      });
      await prisma.settlementItem.createMany({
        data: satirlar.map((x) => ({
          settlementId: odeme.id,
          saleId: x.s.id,
          channelAccountId: hid,
          externalId: `ORN-${x.s.code}`,
          rowKey: `ORN-${x.s.code}-${x.kod}`,
          code: x.kod,
          orderNo: x.s.code,
          amount: x.tutar.toFixed(4),
          currency: "TRY" as const,
          dueDate: odemeGunu,
          paidAt: odendi ? odemeGunu : null,
        })),
      });
    }
  }

  /* ── ALIM REHBERİ — özel gün takvimi + hedef alış fiyatı takibi ── */
  const gun = (g: number) => {
    const d = new Date(bugunBasi.getTime() + g * 86_400_000 + 3 * 3_600_000);
    return new Date(Date.UTC(d.getUTCFullYear(), d.getUTCMonth(), d.getUTCDate()));
  };
  for (const o of [
    { ad: "Yılbaşı", tur: "SATIS_GUNU" as const, bas: 20, son: 28, aciklama: "Hediye alışverişi — küçük ev aletleri ve kulaklık" },
    { ad: "Kış İndirimleri", tur: "ALIM_KAMPANYASI" as const, bas: 9, son: 15, aciklama: "Tedarikçi kampanyası — stok için alım dönemi" },
    { ad: "Sevgililer Günü", tur: "SATIS_GUNU" as const, bas: 63, son: 72, aciklama: "Kişisel bakım ürünleri" },
  ]) {
    await prisma.ozelGun.create({ data: { ad: o.ad, tur: o.tur, aciklama: o.aciklama, tarihler: { create: { baslangic: gun(o.bas), bitis: gun(o.son), kaynak: "örnek veri" } } } });
  }
  for (const h of [
    { i: 0, hedef: 1500, ty: 1589, hb: 1612 },
    { i: 4, hedef: 760, ty: 749, hb: 779, altinda: true },
    { i: 11, hedef: 5000, ty: 5349, hb: 5299 },
  ]) {
    const v = varyantlar[h.i];
    if (!v) continue;
    await prisma.alimHedefi.create({
      data: {
        variantId: v.id,
        hedefAmount: h.hedef.toFixed(4),
        currency: "TRY",
        sonKontrolAt: new Date(simdi.getTime() - 40 * 60_000),
        tyFiyatAmount: h.ty.toFixed(4),
        hbFiyatAmount: h.hb.toFixed(4),
        ...(h.altinda ? { sonAltindaAt: new Date(simdi.getTime() - 40 * 60_000), sonAltindaAmount: h.ty.toFixed(4), sonAltindaKanal: "TY" } : {}),
      },
    });
  }

  /* ── PAKET KAMERASI — kargoya verilmiş son siparişlere kayıt programının izi ── */
  const kargolanan = await prisma.sale.findMany({ where: { shippedAt: { not: null }, iptalTarihi: null }, orderBy: { shippedAt: "desc" }, take: 6, select: { id: true, code: true, shippedAt: true } });
  for (const [i, s] of kargolanan.entries()) {
    const an = new Date(s.shippedAt!.getTime() - 2 * 3_600_000);
    const komutId = `orn-${s.code}`;
    await prisma.auditLog.createMany({
      data: [
        { action: DURUM_EYLEMI, targetType: "Sale", targetId: s.id, detail: JSON.stringify({ komutId, durum: "BASLADI" }), createdAt: an },
        {
          action: DURUM_EYLEMI,
          targetType: "Sale",
          targetId: s.id,
          detail: JSON.stringify({ komutId, durum: "KAYDEDILDI", dosya: `${s.code}_paketleme.mp4`, sureSn: 70 + i * 13, boyutBayt: 31_000_000 + i * 4_200_000, otomatik: false }),
          createdAt: new Date(an.getTime() + (70 + i * 13) * 1000),
        },
      ],
    });
  }

  console.log(
    "K388 ek verisi kuruldu:",
    JSON.stringify({
      buyboxOlcumu: await prisma.buyboxOlcumu.count(),
      buyboxDegisimi: await prisma.buyboxDegisimi.count(),
      hakedisSatiri: await prisma.settlementItem.count(),
      ozelGun: await prisma.ozelGun.count(),
      alimHedefi: await prisma.alimHedefi.count(),
      paketVideosu: kargolanan.length,
    }),
  );
}

/**
 * K388 — SİPARİŞ ÇEKİMİ İZİ, HER KOŞUMDA TAZE. Panel üç kanalın son çekim izine
 * bakar ve 20 dakikadan eskiyse kırmızı «çekim: hiç iz yok / N dk önce» yazar.
 * Örnek veritabanında gerçek çekim yoktur; iz yazılmazsa vitrin görselinin
 * köşesinde sahte bir arıza durur. Bu yüzden `ekran:veri` her koşumda izi şimdiye
 * yazar ve `ekran:cek` HEMEN ardından koşulur (kurulum sırası dosya başında).
 */
async function tazeCekimIzi(prisma: (typeof import("../src/lib/prisma"))["prisma"]) {
  const { CEKIM_KANALLARI } = await import("../src/lib/panel/ty-cekim-yasi");
  await prisma.auditLog.createMany({
    data: CEKIM_KANALLARI.map((k) => ({ action: k.iz, detail: JSON.stringify({ ornekVeri: true }), createdAt: new Date() })),
  });
  console.log("sipariş çekimi izi şimdiye yazıldı — görüntüleri 20 dakika içinde çekin");
}

main().catch((e) => {
  console.error("⛔ ÖRNEK VERİ HATASI:", e);
  process.exitCode = 1;
});
