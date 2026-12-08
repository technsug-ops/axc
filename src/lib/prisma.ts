/**
 * ============================================================================
 *  PRISMA CLIENT — TEKİL (SINGLETON) ÖRNEK
 * ----------------------------------------------------------------------------
 *  NEDEN GEREKLİ:
 *  Next.js geliştirme modunda her dosya değişikliğinde modüller yeniden
 *  yüklenir. Her yüklemede yeni bir PrismaClient açılırsa her biri kendi
 *  bağlantı havuzunu açar ve MySQL kısa sürede "Too many connections" hatası
 *  verir. Bu yüzden dev ortamında client globalThis üzerinde saklanır ve
 *  tekrar kullanılır. Production'da modüller bir kez yüklendiği için global'e
 *  yazmaya gerek yoktur.
 *
 *  NEDEN TEMBEL (LAZY):
 *  İstemci eskiden modül yüklenirken kuruluyordu ve DATABASE_URL yoksa
 *  IMPORT ANINDA hata fırlatıyordu. `next build` her sayfayı yüklediği için
 *  derleme, hiç sorgu yapılmasa bile veritabanına bağımlı hâle geliyordu —
 *  Vercel'deki ilk dağıtım tam olarak bunun yüzünden patladı (10.08.2026):
 *
 *      Error: DATABASE_URL tanımlı değil.
 *        at module evaluation (src/lib/prisma.ts)
 *        at module evaluation (src/app/alimlar/[id]/mal-kabul/page.tsx)
 *
 *  Artık istemci İLK KULLANIMDA kuruluyor. Bağlantı ayarı eksikse hata yine
 *  çıkar — ama derleme sırasında değil, gerçekten sorgu yapıldığı anda.
 *
 *  KULLANIM (değişmedi):
 *      import { prisma } from "@/lib/prisma";
 *      const urunler = await prisma.product.findMany();
 * ============================================================================
 */

import { PrismaMariaDb } from "@prisma/adapter-mariadb";
import { PrismaClient } from "@/generated/prisma/client";
import { havuzluAdres, uygulamaHavuzu } from "@/lib/veritabani-adresi";
import {
  ESKI_ISTEMCI_KAPATMA_MS,
  KAPANMA_GECIKMESI_MS,
  havuzTakildiMi,
  kopyaKapatilsinMi,
  onarimYapilsinMi,
  seriGuncelle,
} from "@/lib/havuz-onarimi";
import { tekBaglantiTeshisi } from "@/lib/baglanti-teshisi";

const globalForPrisma = globalThis as unknown as {
  prisma?: PrismaClient;
};

/** K389 — bu kopyada art arda kaç teşhis ZAMAN_ASIMI dedi; başarılı her sorgu sıfırlar. */
let teshisSerisi = 0;

function createPrismaClient(): PrismaClient {
  const url = process.env.DATABASE_URL;

  if (!url) {
    throw new Error(
      "DATABASE_URL tanımlı değil. .env dosyasını kontrol edin."
    );
  }

  // Prisma 7'de MySQL bağlantısı driver adapter üzerinden kurulur.
  // Havuz ayarları adrese burada eklenir — gerekçesi ve ölçülen sunucu
  // sınırları için bkz. lib/veritabani-adresi.ts. BU SARMALAYICI
  // KALDIRILMAZ: çıplak adresle sürücü varsayılanları geçerli olur
  // (connectionLimit 10, minimumIdle 10) ve havuz hiç iş yokken 10 bağlantı
  // park eder — hesabın 25'lik kotası boşuna dolar.
  /**
   * ⚡ METİN PROTOKOLÜ (K332, 12.10.2026) — sorgu başına İKİ değil BİR gidiş-dönüş.
   * Ölçüldü (yerel sorgu kaydı): panel 80 sorgu atıyordu ve HER biri önce
   * «Prepare» (ayrı gidiş-dönüş), sonra çalıştırma, sonra «Close stmt» —
   * bağdaştırıcının varsayılanı sürücünün ikili protokolü (`execute`).
   * Canlıda gidiş-dönüş ~20 ms (KAS): panelde ~80 fazladan gidiş-dönüş.
   * `useTextProtocol` bağdaştırıcının belgeli, kararlı seçeneği (`query`);
   * parametreleri sürücü kaçışlar. Açılmadan önce 14 sayfanın çıktısı eski ve
   * yeni sürümde karşılaştırıldı (rakam farkı yok — pano K332).
   */
  // Çekim uçları (`maxDuration` taşıyan) `lib/arka-plan-havuzu.ts`i içe alır ve
  // küçük havuz kurdurur (K332, 13.10.2026); sayfalar `UYGULAMA_HAVUZU`nda kalır.
  const temel = new PrismaClient({ adapter: new PrismaMariaDb(havuzluAdres(url, uygulamaHavuzu()), { useTextProtocol: true }) });
  /*
   * K359 — TAKILAN HAVUZ KENDİNİ YENİLER (`lib/havuz-onarimi.ts`). Uzantı ham sorgular
   * dahil HER sorguyu sarar (Prisma 7 belgesi: `$allOperations`); hata yine fırlatılır,
   * yalnız istemci bir sonraki istek için yenilenir.
   */
  const sarili = temel.$extends({
    query: {
      async $allOperations({ args, query }) {
        try {
          const sonuc = await query(args);
          teshisSerisi = 0;
          return sonuc;
        } catch (hata) {
          if (havuzTakildiMi(hata)) await istemciyiYenile(sarili as unknown as PrismaClient);
          throw hata;
        }
      },
    },
  });
  return sarili as unknown as PrismaClient;
}

let istemci: PrismaClient | undefined;
let sonOnarim: number | null = null;

/** K359 — bozuk istemciyi bırakır; sonraki erişim yenisini kurar. En çok 30 sn'de bir. */
async function istemciyiYenile(bozuk: PrismaClient): Promise<void> {
  const simdi = Date.now();
  if (istemci !== bozuk || !onarimYapilsinMi(sonOnarim, simdi)) return;
  sonOnarim = simdi;
  istemci = undefined;
  if (globalForPrisma.prisma === bozuk) globalForPrisma.prisma = undefined;
  /*
   * K381 (20.11.2026) — SEBEP SÜRÜCÜDEN DEĞİL SUNUCUDAN SORULUR. Havuzun hata metni ret ile
   * kara deliği AYIRMIYOR (yerel deneyle ölçüldü; gerekçe `lib/baglanti-teshisi.ts`). Bu kapı
   * 30 sn'de bir açılır; tek bağlantı denenir, ham cevap günlüğe. Bedeli: düşmüş isteğe ≤ ~7,5 sn
   * (K381-② 02.12: bağlanamayınca kopyanın çıkış adresi de sorulur, en çok 2 sn).
   */
  console.error("[prisma] havuz takıldı (pool timeout · active=0 idle=0) — istemci yenileniyor");
  const teshis = await tekBaglantiTeshisi(process.env.DATABASE_URL);
  console.error("[prisma] tek bağlantı teşhisi:", JSON.stringify(teshis));
  setTimeout(() => void bozuk.$disconnect().catch(() => {}), ESKI_ISTEMCI_KAPATMA_MS);
  /*
   * K389 (09.12.2026) — bu adresten yol kapalıysa yeni havuz da aynı adresten dener; kopya
   * kendini kapatır, Vercel yenisini açar. Gerekçe ve sınırlar `lib/havuz-onarimi.ts`.
   */
  teshisSerisi = seriGuncelle(teshisSerisi, teshis.sinif);
  if (kopyaKapatilsinMi(teshisSerisi, { VERCEL: process.env.VERCEL })) {
    console.error("[prisma] kopya kendini kapatıyor:", JSON.stringify({ seri: teshisSerisi, cikisIp: teshis.cikisIp }));
    setTimeout(() => process.exit(1), KAPANMA_GECIKMESI_MS);
  }
}

function istemciyiAl(): PrismaClient {
  if (istemci) return istemci;

  istemci = globalForPrisma.prisma ?? createPrismaClient();
  if (process.env.NODE_ENV !== "production") {
    globalForPrisma.prisma = istemci;
  }
  return istemci;
}

/**
 * Dışarıya istemcinin kendisi değil, ilk erişimde onu kuran bir vekil
 * (proxy) veriliyor. Çağrı yerleri değişmedi: `prisma.product.findMany()`
 * aynen çalışır.
 */
export const prisma = new Proxy({} as PrismaClient, {
  get(_hedef, ozellik) {
    const gercek = istemciyiAl() as unknown as Record<
      string | symbol,
      unknown
    >;
    const deger = gercek[ozellik];
    // Metotların `this` bağı korunmalı ($transaction, $disconnect...).
    return typeof deger === "function" ? deger.bind(gercek) : deger;
  },
});

/**
 * İnteraktif transaction içindeki istemci:
 *   await prisma.$transaction(async (tx) => { ... })
 *
 * Prisma 7'nin yeni `prisma-client` jeneratörü `TransactionClient` tipini dışa
 * açmıyor; `$` ile başlayan yönetim metotlarını çıkararak türetiyoruz. Böylece
 * transaction içinde çalışan yardımcılar hem `prisma` hem `tx` kabul edebilir.
 */
export type IslemIstemcisi = Omit<PrismaClient, `$${string}`>;
