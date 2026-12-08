import { readFileSync } from "node:fs";
import { spawnSync } from "node:child_process";

import { dayanikliYaz, desenNormalle } from "./mutasyon-deseni";

/**
 * ============================================================================
 *  BAĞLANAMAYAN KOPYA — MUTASYON HARNESS'İ (K389, 09.12.2026)
 * ----------------------------------------------------------------------------
 *      npm run kopya-yenileme-mutasyon:kontrol
 *
 *  Üç kapı (öteki harness'lerle aynı gövde):
 *    ① desen kaynakta TAM BİR KEZ geçmeli
 *    ② mutasyon diskten okunarak UYGULANDIĞI doğrulanır
 *    ③ hüküm ÇIKIŞ KODUNDAN — bekçinin başlığı yoksa "ÇÖKTÜ"
 *  ⛔ ZARARSIZ SAĞLAMA ÖNCE KOŞAR (yalancı kırmızıya karşı).
 * ============================================================================
 */

const BEKCI = "scripts/kopya-yenileme-dogrula.ts";
const BEKCI_BASLIGI = "BAĞLANAMAYAN KOPYA BEKÇİSİ";

const PRISMA = "src/lib/prisma.ts";
const KARAR = "src/lib/havuz-onarimi.ts";

type Mutasyon = {
  ad: string;
  yon: "KALDIRAN" | "FAZLADAN";
  dosya: string;
  bul: string;
  koy: string;
  bozdugu: string;
};

const MUTASYONLAR: Mutasyon[] = [
  {
    ad: "SURECI KAPATMA satiri silindi",
    yon: "KALDIRAN",
    dosya: PRISMA,
    bul: "    setTimeout(() => process.exit(1), KAPANMA_GECIKMESI_MS);\n",
    koy: "",
    bozdugu: "kesinti yine 70 dk surer; gunluk kapandi der ama kopya yasamaya devam eder",
  },
  {
    ad: "SERI teshisten sonra guncellenmiyor",
    yon: "KALDIRAN",
    dosya: PRISMA,
    bul: "  teshisSerisi = seriGuncelle(teshisSerisi, teshis.sinif);\n",
    koy: "",
    bozdugu: "seri hic buyumez, kopya hic kapanmaz",
  },
  {
    ad: "BASARILI SORGU seriyi sifirlamiyor",
    yon: "FAZLADAN",
    dosya: PRISMA,
    bul: "          teshisSerisi = 0;\n",
    koy: "",
    bozdugu: "gunler icine dagilmis uc takilma calisan kopyayi kapatir",
  },
  {
    ad: "SUREC kapisiz kapaniyor",
    yon: "FAZLADAN",
    dosya: PRISMA,
    bul: "  teshisSerisi = seriGuncelle(teshisSerisi, teshis.sinif);\n",
    koy: "  teshisSerisi = seriGuncelle(teshisSerisi, teshis.sinif);\n  setTimeout(() => process.exit(1), KAPANMA_GECIKMESI_MS);\n",
    bozdugu: "her teshiste (kota dolu bile olsa) kopya kapanir",
  },
  {
    ad: "VERCEL kapisi kalkti",
    yon: "FAZLADAN",
    dosya: KARAR,
    bul: 'return ortam.VERCEL === "1" && seri >= KAPANMA_SERISI;',
    koy: "return seri >= KAPANMA_SERISI;",
    bozdugu: "bilgisayardaki betik canliya yazarken yarida kendini kapatir",
  },
  {
    ad: "KOTA_DOLU da seriyi buyutuyor",
    yon: "FAZLADAN",
    dosya: KARAR,
    bul: 'return sinif === "ZAMAN_ASIMI" ? seri + 1 : 0;',
    koy: 'return sinif === "ZAMAN_ASIMI" || sinif === "KOTA_DOLU" ? seri + 1 : 0;',
    bozdugu: "kota doluyken kopya kapanir, yenisi bir baglanti daha acar - sikisma buyur",
  },
  {
    ad: "BAGLANDI seriyi sifirlamiyor",
    yon: "FAZLADAN",
    dosya: KARAR,
    bul: 'return sinif === "ZAMAN_ASIMI" ? seri + 1 : 0;',
    koy: 'return sinif === "ZAMAN_ASIMI" ? seri + 1 : seri;',
    bozdugu: "yolu acik kopya eski takilmalar yuzunden kapanir",
  },
  {
    ad: "ESIK 1'e indi",
    yon: "FAZLADAN",
    dosya: KARAR,
    bul: "export const KAPANMA_SERISI = 3;",
    koy: "export const KAPANMA_SERISI = 1;",
    bozdugu: "tek bir takilma kopyayi kapatir",
  },
  {
    ad: "BASKA DOSYADA surec kapaniyor",
    yon: "FAZLADAN",
    dosya: KARAR,
    bul: "export const KAPANMA_GECIKMESI_MS = 1000;",
    koy: "export const KAPANMA_GECIKMESI_MS = 1000;\nexport function kapat(): void { process.exit(1); }",
    bozdugu: "karar kapisini atlayan ikinci bir kapanma yolu acilir",
  },
];

function bekciyiKostur() {
  const r = spawnSync("npx tsx " + BEKCI, {
    shell: true,
    encoding: "utf8",
    maxBuffer: 40 * 1024 * 1024,
  });
  const cikti = (r.stdout ?? "") + (r.stderr ?? "");
  return { kod: r.status ?? 1, ciktiVar: cikti.includes(BEKCI_BASLIGI) };
}

console.log("");
console.log("BAĞLANAMAYAN KOPYA — K389 MUTASYON TURU");
console.log("");

let yakalanan = 0;
const kacan: string[] = [];
const bozuk: string[] = [];

/* ── ZARARSIZ SAĞLAMA ÖNCE ───────────────────────────────────────────── */
{
  const asil = readFileSync(PRISMA, "utf8");
  let s: { kod: number; ciktiVar: boolean };
  try {
    dayanikliYaz(
      PRISMA,
      asil.replace("function istemciyiAl(", desenNormalle(asil, "/* zararsiz */\nfunction istemciyiAl(")),
    );
    s = bekciyiKostur();
  } finally {
    dayanikliYaz(PRISMA, asil);
  }
  if (s.kod === 0 && s.ciktiVar) {
    console.log("  OK  = ZARARSIZ mutasyon (yorum) YEŞİL kaldı — harness ölçüyor");
  } else {
    bozuk.push("ZARARSIZ SAĞLAMA DÜŞTÜ — harness her şeyi kırmızı yakıyor, sonuçlar GEÇERSİZ");
  }
}

/* ── GERÇEK MUTASYONLAR ──────────────────────────────────────────────── */
for (const m of MUTASYONLAR) {
  const asil = readFileSync(m.dosya, "utf8");
  let sonuc: { kod: number; ciktiVar: boolean } | null = null;

  try {
    const bul = desenNormalle(asil, m.bul);
    const adet = asil.split(bul).length - 1;
    if (adet !== 1) {
      bozuk.push(m.ad + "\n       çapa " + adet + " kez geçiyor (1 olmalı)");
      continue;
    }
    const yeni = asil.replace(bul, desenNormalle(asil, m.koy));
    dayanikliYaz(m.dosya, yeni);

    if (readFileSync(m.dosya, "utf8") === asil) {
      bozuk.push(m.ad + "\n       mutasyon diske UYGULANMADI — ölçüm geçersiz");
    } else {
      sonuc = bekciyiKostur();
    }
  } catch (e) {
    bozuk.push(m.ad + "\n       mutasyon kurulamadı: " + (e as Error).message);
  } finally {
    dayanikliYaz(m.dosya, asil);
  }

  if (!sonuc) continue;

  const isaret = m.yon === "KALDIRAN" ? "-" : "+";
  if (sonuc.kod !== 0 && sonuc.ciktiVar) {
    yakalanan++;
    console.log("  OK  " + isaret + " " + m.ad);
  } else if (sonuc.kod !== 0) {
    bozuk.push(m.ad + "\n       bekçi ÇÖKTÜ (başlık basılmadı) — ölçüm geçersiz");
  } else {
    kacan.push(m.ad + "\n       KORUMASIZ: " + m.bozdugu);
  }
}

/* ── GERİ ALMA DOĞRULANIR ────────────────────────────────────────────── */
{
  const son = bekciyiKostur();
  if (son.kod !== 0) {
    bozuk.push("GERİ ALMA EKSİK — tur sonunda bekçi hâlâ KIRMIZI; çalışma ağacı mutasyonlu kalmış olabilir");
  } else {
    console.log("  OK  = tur sonrası bekçi yeniden YEŞİL — geri alma tam");
  }
}

console.log("");
if (kacan.length) {
  console.log("  KAÇAN MUTASYONLAR — bekçi bunları GÖRMEDİ:\n");
  for (const k of kacan) console.log("  X  " + k);
  console.log("");
}
if (bozuk.length) {
  console.log("  ÖLÇÜLEMEYEN MUTASYONLAR — sonuç GEÇERSİZ:\n");
  for (const b of bozuk) console.log("  ?  " + b);
  console.log("");
}

const kaldiran = MUTASYONLAR.filter((m) => m.yon === "KALDIRAN").length;
const fazladan = MUTASYONLAR.length - kaldiran;
console.log(
  `  ${yakalanan}/${MUTASYONLAR.length} mutasyon yakalandı   (- kaldıran ${kaldiran} · + fazladan ${fazladan})`,
);

if (kacan.length || bozuk.length) {
  console.log("  ⛔ TUR GEÇERSİZ — düzeltilmeden teslim edilmez.");
  process.exitCode = 1;
} else {
  console.log("  OK  K389 kopya kapanması İKİ YÖNDEN de sınandı ve kırmızı yandığı GÖRÜLDÜ");
}
