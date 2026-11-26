/**
 * ============================================================================
 *  K384-④ — EXCEL'DEN GELMİŞ 4 «TEDARİKÇİ FATURASI»NA ÖDEME EMRİ + ÖDEME GÜNÜ
 * ----------------------------------------------------------------------------
 *  BETIK SINIFI: TEK_SEFERLIK — dört kaydın kimliğine kilitli metadata onarımı;
 *  genel araç DEĞİL (anayasa: «genel araç istisnayı kurala çevirir»).
 *
 *      npx tsx scripts/canli-k384-tedarikci-emir-onar.ts          → KURU KOŞUM
 *      npx tsx scripts/canli-k384-tedarikci-emir-onar.ts --yaz    → yazar
 *      npx tsx scripts/canli-k384-tedarikci-emir-onar.ts --geri   → geri alır
 *
 *  NEDEN: bu dört kalem Trendyol'un ödeme Excel'inden (`OdemeDetay_…xlsx`)
 *  yüklenmişti; Excel'de ödeme emri ve ödeme günü YOK → `paymentOrderId` ve
 *  `paidAt` boş kaldı, kalem «bekleyen para» sayıldı, ödemesi yarım göründü.
 *  Otomatik çekimin «boşsa doldur» kuralı (K220-③) bunlara hiç ulaşmadı:
 *  çekim bu tipi istemiyordu (K384-①) ve 45 günlük pencerenin çok dışındalar.
 *
 *  ÜÇ BAĞIMSIZ KAYNAK — ölçüldü 26.11.2026 (kullanıcı onayı «onay veriyorum»):
 *   ① Excel dosya adı   `OdemeDetay_TR_<gün>_870249_<emir>.xlsx`
 *   ② Trendyol API      `/otherfinancials?transactionType=ReturnInvoice` →
 *                       kaydın `paymentOrderId`si dosya adındakiyle AYNI
 *   ③ `PaymentOrder`    o emrin gerçek ödeme anı (aşağıdaki `odendi`) VE
 *                       yatırılan tutar = defterdeki emir toplamı + bu kalem,
 *                       kuruşuna (62.951,98 · 98.741,19 · 76.943,42 · 95.200,53)
 *
 *  ⛔ YALNIZ BOŞ ALAN DOLAR. Tutara, koda, vadeye DOKUNULMAZ (metadata dar
 *  istisnası: miktar/para değil · alternatif yok — Excel'de bilgi yok, çekim
 *  ulaşmıyor · iz eski+yeni değeri taşır). Kayıt beklenen hâlde değilse
 *  (tutar farklı, alan doluysa) o kayıt ATLANIR ve neden yazılır.
 *
 *  GERİ ALMA ÖLÇÜTÜ LİSTEYE DEĞİL HÂLE BAĞLI: rowKey + yazdığımız emir no +
 *  yazdığımız an hep birlikte tutuyorsa geri alınır; aynı ölçüt yazımın
 *  «zaten yapılmış» kapısıdır.
 * ============================================================================
 */
import { PrismaMariaDb } from "@prisma/adapter-mariadb";

import { PrismaClient } from "../src/generated/prisma/client";
import { betikAdresi } from "../src/lib/veritabani-adresi";
import { izYaz } from "../src/lib/iz";
import { canliYapilandirma } from "./canli-ortak";

const HEDEFLER = [
  { rowKey: "TEF2026000000001||Tedarikçi Faturası", tutar: 3904.0, emir: "54482538", odendi: "2026-01-02T10:00:00.000Z" },
  { rowKey: "TEF2026000000002||Tedarikçi Faturası", tutar: 56.49, emir: "54564247", odendi: "2026-01-05T10:00:00.000Z" },
  { rowKey: "TEF2026000000013||Tedarikçi Faturası", tutar: 171.73, emir: "55181010", odendi: "2026-01-29T12:00:00.000Z" },
  { rowKey: "TEF2026000000067||Tedarikçi Faturası", tutar: 172.66, emir: "59702717", odendi: "2026-07-27T14:00:00.000Z" },
] as const;
const TY_SATICI = "870249";

async function main() {
  const YAZ = process.argv.includes("--yaz");
  const GERI = process.argv.includes("--geri");
  if (YAZ && GERI) throw new Error("--yaz ile --geri birlikte verilemez");
  const c = canliYapilandirma();
  if (!c.tamam) throw new Error("canlı adres okunamadı: " + JSON.stringify(c));
  const db = new PrismaClient({ adapter: new PrismaMariaDb(betikAdresi(c.veri.ham)) });
  const hesap = await db.channelAccount.findFirstOrThrow({ where: { externalId: TY_SATICI }, select: { id: true } });

  const kayitlar = await db.settlementItem.findMany({
    where: { channelAccountId: hesap.id, rowKey: { in: HEDEFLER.map((h) => h.rowKey) } },
    select: { id: true, rowKey: true, amount: true, paymentOrderId: true, paidAt: true },
  });
  const harita = new Map(kayitlar.map((k) => [k.rowKey, k]));

  const yazilacak: { id: string; h: (typeof HEDEFLER)[number] }[] = [];
  const geriAlinacak: { id: string; h: (typeof HEDEFLER)[number] }[] = [];
  let sorunlu = 0;
  console.log(`\nK384-④ — ${GERI ? "GERİ ALMA" : YAZ ? "⚠ YAZIM" : "KURU KOŞUM (yazmaz)"}\n`);
  for (const h of HEDEFLER) {
    const k = harita.get(h.rowKey);
    if (!k) { sorunlu++; console.log(`  ⛔ ${h.rowKey}: defterde YOK — atlandı`); continue; }
    const tutar = Number(k.amount.toString());
    if (Math.abs(tutar - h.tutar) > 0.005) { sorunlu++; console.log(`  ⛔ ${h.rowKey}: tutar ${tutar} ≠ beklenen ${h.tutar} — atlandı`); continue; }
    const bizimYazdigimiz = k.paymentOrderId === h.emir && k.paidAt?.toISOString() === h.odendi;
    if (GERI) {
      if (bizimYazdigimiz) geriAlinacak.push({ id: k.id, h });
      else console.log(`  · ${h.rowKey}: bizim yazdığımız hâlde değil (emir ${k.paymentOrderId ?? "boş"}) — dokunulmaz`);
      continue;
    }
    if (bizimYazdigimiz) { console.log(`  ✓ ${h.rowKey}: zaten yazılı — dokunulmaz`); continue; }
    if (k.paymentOrderId !== null || k.paidAt !== null) {
      sorunlu++;
      console.log(`  ⛔ ${h.rowKey}: alan DOLU (emir ${k.paymentOrderId ?? "boş"} · ödeme ${k.paidAt?.toISOString() ?? "boş"}) — ezilmez, atlandı`);
      continue;
    }
    yazilacak.push({ id: k.id, h });
    console.log(`  → ${h.rowKey} · ₺${h.tutar} · emir boş → ${h.emir} · ödeme boş → ${h.odendi}`);
  }

  const liste = GERI ? geriAlinacak : yazilacak;
  console.log(`\n${GERI ? "geri alınacak" : "yazılacak"}: ${liste.length} · sorunlu: ${sorunlu}`);
  if (!(YAZ || GERI) || liste.length === 0) {
    if (!(YAZ || GERI)) console.log("KURU KOŞUM — hiçbir şey yazılmadı. Yazmak için: --yaz");
    await db.$disconnect();
    process.exitCode = sorunlu > 0 ? 1 : 0;
    return;
  }

  /* Tamamı-ya-hiçbiri: 4 satır × 2 sorgu; tavan açıkça 60 sn (varsayılan 5 sn'ye bel bağlanmaz). */
  await db.$transaction(
    async (tx) => {
      for (const { id, h } of liste) {
        await tx.settlementItem.update({
          where: { id },
          data: GERI ? { paymentOrderId: null, paidAt: null } : { paymentOrderId: h.emir, paidAt: new Date(h.odendi) },
        });
        await izYaz(
          {
            action: GERI ? "K384_TEDARIKCI_EMIR_GERI" : "K384_TEDARIKCI_EMIR_YAZILDI",
            targetType: "SettlementItem",
            targetId: id,
            userId: null,
            detail: JSON.stringify({
              rowKey: h.rowKey,
              tutar: h.tutar,
              eski: GERI ? { paymentOrderId: h.emir, paidAt: h.odendi } : { paymentOrderId: null, paidAt: null },
              yeni: GERI ? { paymentOrderId: null, paidAt: null } : { paymentOrderId: h.emir, paidAt: h.odendi },
              kaynak: "Excel dosya adı + TY API ReturnInvoice + PaymentOrder (26.11.2026)",
            }),
          },
          tx,
        );
      }
    },
    { timeout: 60_000, maxWait: 20_000 },
  );

  /* Kanıt izin kendisi değil, verinin geri okunmasıdır. */
  const sonra = await db.settlementItem.findMany({
    where: { id: { in: liste.map((x) => x.id) } },
    select: { rowKey: true, paymentOrderId: true, paidAt: true },
  });
  let tutan = 0;
  for (const s of sonra) {
    const h = HEDEFLER.find((x) => x.rowKey === s.rowKey)!;
    const ok = GERI
      ? s.paymentOrderId === null && s.paidAt === null
      : s.paymentOrderId === h.emir && s.paidAt?.toISOString() === h.odendi;
    if (ok) tutan++;
    console.log(`  ${ok ? "✓" : "⛔"} ${s.rowKey} · emir ${s.paymentOrderId ?? "boş"} · ödeme ${s.paidAt?.toISOString() ?? "boş"}`);
  }
  console.log(`\nGeri okuma: ${tutan}/${liste.length} beklenen hâlde.`);
  await db.$disconnect();
  process.exitCode = tutan === liste.length && sorunlu === 0 ? 0 : 1;
}

main().catch((e) => {
  console.error("HATA:", e instanceof Error ? e.stack : e);
  process.exit(1);
});
