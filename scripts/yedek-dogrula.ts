/**
 * ============================================================================
 *  YEDEK VE GERİ YÜKLEME DOĞRULAMA
 * ----------------------------------------------------------------------------
 *  Çalıştırma:  npm run yedek:dogrula
 *
 *  DÖRT BÖLÜM:
 *  1) KAPSAM BEKÇİSİ — şemadaki her model yedek listesinde mi?
 *     12.08.2026'da beş tablo (Supplier, Settlement, SettlementItem,
 *     Compensation, User) listeye eklenmemişti ve gece yedekleri aylardır
 *     eksik alınıyordu. Bu bölüm o hatayı bir daha sessiz bırakmaz.
 *  2) SIRA BEKÇİSİ — liste gerçekten bağımlılık sırasında mı?
 *  3) ÇÖZÜMLEME — bozuk/eski/yeni dosyalar doğru reddediliyor mu.
 *  4) GERÇEK TUR — YEREL veritabanında yedek al, boz, geri yükle, doğrula.
 *     Bu bölüm veritabanına YAZAR; yalnızca yerel adreste çalışır.
 * ============================================================================
 */

import "dotenv/config";
import { readdirSync } from "node:fs";
import { kaynakOku } from "./kaynak-oku";

import {
  farkRaporu,
  onayGecerliMi,
  yedegiCoz,
  ONAY_METNI,
} from "../src/lib/geri-yukle";
import { geriYukle, mevcutSatirSayilari } from "../src/lib/geri-yukle-calistir";
import { prisma } from "../src/lib/prisma";
import { dbAdresiAyikla, dbSaglikliMi } from "../src/lib/db-saglik";
import { canliYedekUretilebilirMi } from "../src/lib/yedek-bicim";

/**
 * ⚠ ŞEMA SATIR SONUNDAN BAĞIMSIZ OKUNUR (24.08.2026).
 *
 * `npx prisma format` dosyayı CRLF'e çevirdi ve enum ayrıştıran kontrol
 * SESSİZCE 0 değer buldu: `split("
")` sonrası satırlar `` ile
 * bitiyor, `/\/\/.*$/` deseni `$`i bulamadığı için yorum SİLİNMİYOR ve
 * `^[A-Z_]+$` testi düşüyor.
 *
 * Kontrol yanlış değildi — okuduğu METİN değişmişti. Windows'ta çalışan
 * her checkout'ta aynı tuzak var; bu yüzden düzeltme tek satırda değil,
 * OKUMA KAPISINDA yapılıyor.
 */
function semaMetni(): string {
  return kaynakOku("prisma/schema.prisma")
    .split("\r\n")
    .join("\n");
}
import {
  YEDEK_SURUMU,
  YEDEK_TABLOLARI,
  yedegiMetneCevir,
  yedekUret,
} from "../src/lib/yedek";
import {
  GERI_YUKLENEBILIR_YEDEK_KALIBI,
  INDIRILEBILIR_YEDEK_KALIBI,
  TANINAN_YEDEK_BICIMLERI,
  YEDEK_BICIMI,
  gunlukYedekAdi,
  gunlukYedekMi,
} from "../src/lib/yedek-bicim";
import { UYGULAMA } from "../src/lib/uygulama";

let basarisiz = 0;
let calisan = 0;
/**
 * ⚠ GÖRÜNÜR ATLAMA (K202 SORUN A). GERÇEK TUR sağlık sondasında ELENDİYSE
 * bu bayrak true olur ve TÜM KONTROLLER GEÇTİ satırının KENDİSİNE eklenir —
 * yalnız bu fonksiyonun kendi konsoluna değil, `bekci.ts`'in tek satırlık
 * özetine de ulaşması ŞART: `ozetle()` en sonda "KONTROL"/"GEÇTİ" geçen
 * satırı seçiyor, yani atlama bu satırın DIŞINDA kalırsa görünmez olur.
 */
let gercekTurAtlandi = false;

function kontrol(ad: string, kosul: boolean, ayrinti?: unknown) {
  calisan++;
  if (kosul) console.log(`  OK    ${ad}`);
  else {
    basarisiz++;
    console.log(`  HATA  ${ad}`);
    if (ayrinti !== undefined) console.log("        ", ayrinti);
  }
}

async function main() {
  // =========================================================================
  console.log("\n1) KAPSAM BEKÇİSİ — şemadaki her model yedekte mi");
  // =========================================================================
  {
    const sema = semaMetni();
    const modeller = [...sema.matchAll(/^model\s+(\w+)\s*\{/gm)].map((m) => m[1]);
    const liste = YEDEK_TABLOLARI as readonly string[];

    const eksik = modeller.filter((m) => !liste.includes(m));
    kontrol(
      `şemadaki ${modeller.length} modelin hepsi yedek listesinde`,
      eksik.length === 0,
      eksik.length ? `EKSİK: ${eksik.join(", ")}` : undefined,
    );

    const fazla = liste.filter((t) => !modeller.includes(t));
    kontrol(
      "yedek listesinde şemada olmayan tablo yok",
      fazla.length === 0,
      fazla.length ? `FAZLA: ${fazla.join(", ")}` : undefined,
    );

    kontrol(
      "liste tekrarsız",
      new Set(liste).size === liste.length,
      `${liste.length} girdi, ${new Set(liste).size} benzersiz`,
    );
  }

  // =========================================================================
  console.log("\n1b) ÜRETİCİ BEKÇİSİ — listedeki tablo yedeğe YAZILIYOR mu");
  // =========================================================================
  {
    /**
     * ⚠ BU KONTROL 22.08.2026'DA EKLENDİ VE HEMEN GEREKLİ OLDUĞU GÖRÜLDÜ.
     *
     * Kapsam bekçisi (1) şemayı LİSTEYLE karşılaştırıyor. Ama yedeği üreten
     * kod bir DÖNGÜ DEĞİL, elle yazılmış bir nesne (`yedek.ts`): her tablo
     * için ayrı bir `findMany()` satırı var. Yani listeye tablo eklemek, o
     * tablonun dosyaya GİRDİĞİ anlamına gelmiyor.
     *
     * `KomisyonTarifesi` eklenirken tam bu tuzağa düşüldü: kapsam bekçisi
     * yeşile döndü, üretici hâlâ o tabloyu çekmiyordu. Liste ile üretici
     * ayrışabildiği sürece "yedek:dogrula geçti" cümlesi hiçbir şey
     * garanti etmez.
     */
    const uretici = kaynakOku("src/lib/yedek.ts");
    const bas = uretici.indexOf("const tablolar: Record<string, unknown[]> = {");
    const govde = uretici.slice(bas, uretici.indexOf("return {", bas));
    kontrol("üretici gövdesi bulundu", bas >= 0 && govde.length > 500, govde.length);

    const liste = YEDEK_TABLOLARI as readonly string[];
    const cekilmeyen = liste.filter(
      (t) => !new RegExp(`^\\s{4}${t}:`, "m").test(govde),
    );
    kontrol(
      "listedeki her tablo üreticide ÇEKİLİYOR",
      cekilmeyen.length === 0,
      cekilmeyen,
    );

    /** Ters yön: üreticide olup listede olmayan tablo geri yüklemede kaybolur. */
    const uretilenler = [...govde.matchAll(/^\s{4}([A-Z][A-Za-z]+):/gm)].map(
      (m) => m[1]!,
    );
    const listedeYok = uretilenler.filter((t) => !liste.includes(t));
    kontrol("üreticideki her tablo LİSTEDE var", listedeYok.length === 0, listedeYok);
  }

  // =========================================================================
  console.log("\n2) SIRA BEKÇİSİ — bağımlılık sırası doğru mu");
  // =========================================================================
  {
    const sema = semaMetni();
    const liste = YEDEK_TABLOLARI as readonly string[];
    const sira = new Map(liste.map((t, i) => [t, i]));

    const ihlaller: string[] = [];
    for (const model of liste) {
      const bas = sema.indexOf(`model ${model} {`);
      if (bas < 0) continue;
      const govde = sema.slice(bas, sema.indexOf("\n}", bas));

      for (const satir of govde.split("\n")) {
        // "alan Tip @relation(fields: [...])" — bu model ÖTEKİNE bağlıdır.
        const m = /^\s*\w+\s+(\w+)\??\s+@relation\(fields:/.exec(satir);
        if (!m) continue;
        const hedef = m[1];
        if (hedef === model) continue; // kendine bakan alan (stok defteri)
        const hedefSira = sira.get(hedef);
        if (hedefSira !== undefined && hedefSira > sira.get(model)!) {
          ihlaller.push(`${model} -> ${hedef} (hedef sonra geliyor)`);
        }
      }
    }
    kontrol(
      "bağlı olunan tablo her zaman ÖNCE geliyor",
      ihlaller.length === 0,
      ihlaller.length ? ihlaller.join(" · ") : undefined,
    );
  }

  // =========================================================================
  console.log("\n3) ÇÖZÜMLEME — bozuk dosya sessizce kabul edilmiyor");
  // =========================================================================
  {
    const bozuk = yedegiCoz("{ bu json değil");
    kontrol("JSON olmayan reddedilir", !bozuk.tamam && bozuk.hata.kod === "JSON_DEGIL");

    const yabanci = yedegiCoz(JSON.stringify({ bicim: "baska-program" }));
    kontrol("başka program dosyası reddedilir", !yabanci.tamam && yabanci.hata.kod === "YEDEK_DEGIL");

    const yeni = yedegiCoz(
      JSON.stringify({ bicim: YEDEK_BICIMI, surum: YEDEK_SURUMU + 5, tablolar: {} }),
    );
    kontrol(
      "GELECEKTEN gelen sürüm reddedilir",
      !yeni.tamam && yeni.hata.kod === "SURUM_YENI",
      "yeni sürümü 'elimden geldiğince okurum' demek sessiz veri kaybıdır",
    );

    const tablosuz = yedegiCoz(JSON.stringify({ bicim: YEDEK_BICIMI, surum: 2 }));
    kontrol("tablosuz dosya reddedilir", !tablosuz.tamam && tablosuz.hata.kod === "TABLO_YOK");

    const dizisiz = yedegiCoz(
      JSON.stringify({ bicim: YEDEK_BICIMI, surum: 2, tablolar: { Sale: "olmaz" } }),
    );
    kontrol("dizi olmayan tablo reddedilir", !dizisiz.tamam && dizisiz.hata.kod === "TABLO_BOZUK");

    // ESKİ SÜRÜM KABUL EDİLİR ama eksikleri SAYILIR. Bilerek ESKİ ADLA
    // (`selliora-yedek`, 04.10.2026 öncesi): eski dosya hem eski sürüm hem
    // eski ad taşır; ikisi birlikte okunabilmeli.
    const eski = yedegiCoz(
      JSON.stringify({
        bicim: "selliora-yedek",
        surum: 1,
        olusturulmaAni: "2026-08-10T00:00:00.000Z",
        tablolar: { Category: [{ id: "a" }], Sale: [] },
      }),
    );
    kontrol("eski sürüm OKUNUR", eski.tamam);
    if (eski.tamam) {
      const rapor = farkRaporu(eski.yedek, { Category: 1, Sale: 5, Supplier: 3 });
      kontrol(
        "dosyada olmayan tablolar sayıldı",
        rapor.eksikTablolar.includes("Supplier") && rapor.eksikTablolar.includes("User"),
        `${rapor.eksikTablolar.length} eksik tablo`,
      );
      kontrol("VERİ KAYBI uyarısı açık", rapor.kayipVar);
      const supplier = rapor.satirlar.find((s) => s.tablo === "Supplier")!;
      kontrol(
        "eksik tablo BOŞALACAK olarak raporlanır (3 -> 0)",
        supplier.mevcut === 3 && supplier.gelecek === 0 && supplier.dosyadaYok,
      );
    }

    // Kayıp yoksa uyarı da olmamalı — her seferinde kırmızı yanan uyarı
    // kısa sürede görünmez olur.
    const esit = yedegiCoz(
      JSON.stringify({
        bicim: YEDEK_BICIMI,
        surum: YEDEK_SURUMU,
        tablolar: Object.fromEntries(YEDEK_TABLOLARI.map((t) => [t, [{ id: "x" }]])),
      }),
    );
    if (esit.tamam) {
      const r = farkRaporu(esit.yedek, Object.fromEntries(YEDEK_TABLOLARI.map((t) => [t, 1])));
      kontrol("birebir aynı veride kayıp uyarısı YOK", !r.kayipVar);
    }

    // =======================================================================
    // AD DEĞİŞİKLİĞİ (04.10.2026, Selliora → Bezirga): YAZAN güncel ad,
    // OKUYAN bütün adlar. Eski adlı yedek "bu bir yedek değil" sayılırsa
    // felaket anında elimizdeki dosya işe yaramaz.
    // =======================================================================
    const ESKI_GUN = "selliora-2026-08-10.json";
    const YENI_GUN = gunlukYedekAdi("2026-10-05");
    kontrol(
      "gece yedeği GÜNCEL adla yazılır",
      YENI_GUN === `${UYGULAMA.teknikAd}-2026-10-05.json` &&
        !UYGULAMA.eskiTeknikAdlar.some((a) => YENI_GUN.startsWith(`${a}-`)),
      YENI_GUN,
    );
    kontrol(
      "yedek biçimi GÜNCEL adla yazılır",
      YEDEK_BICIMI === `${UYGULAMA.teknikAd}-yedek`,
      YEDEK_BICIMI,
    );
    for (const bicimAdi of ["selliora-yedek", YEDEK_BICIMI]) {
      const c = yedegiCoz(JSON.stringify({ bicim: bicimAdi, surum: 2, tablolar: { Sale: [] } }));
      kontrol(`"${bicimAdi}" biçimli yedek OKUNUR`, c.tamam && c.yedek.bicim === bicimAdi);
    }
    kontrol(
      "tanınan biçimler eski adı içerir",
      TANINAN_YEDEK_BICIMLERI.includes("selliora-yedek"),
    );
    const benzer = yedegiCoz(JSON.stringify({ bicim: "selliora-yedekx", surum: 2, tablolar: {} }));
    kontrol("benzer ama tanınmayan biçim reddedilir", !benzer.tamam && benzer.hata.kod === "YEDEK_DEGIL");

    kontrol("gece yedeği sayılır: eski ad", gunlukYedekMi(ESKI_GUN));
    kontrol("gece yedeği sayılır: güncel ad", gunlukYedekMi(YENI_GUN));
    kontrol(
      "güvenlik yedeği gece yedeği SAYILMAZ",
      !gunlukYedekMi("guvenlik-2026-08-12T09-30-00-000Z.json"),
    );

    const indirilir: [string, boolean][] = [
      [ESKI_GUN, true],
      [YENI_GUN, true],
      ["guvenlik-2026-08-12T09-30-00-000Z.json", true],
      ["baska-2026-08-10.json", false],
      [`${YENI_GUN}.exe`, false],
      [`../${YENI_GUN}`, false],
      [`${UYGULAMA.teknikAd}-yedek-2026-10-05.json`, false],
    ];
    for (const [ad, beklenen] of indirilir) {
      kontrol(
        `indirme kalıbı ${beklenen ? "kabul" : "RET"}: ${ad}`,
        INDIRILEBILIR_YEDEK_KALIBI.test(ad) === beklenen,
      );
    }
    const yuklenir: [string, boolean][] = [
      [ESKI_GUN, true],
      [YENI_GUN, true],
      ["guvenlik-2026-08-12T09-30-00-000Z.json", true],
      ["baska-2026-08-10.json", false],
      [`${UYGULAMA.teknikAd}/../x.json`, false],
    ];
    for (const [ad, beklenen] of yuklenir) {
      kontrol(
        `geri yükleme kalıbı ${beklenen ? "kabul" : "RET"}: ${ad}`,
        GERI_YUKLENEBILIR_YEDEK_KALIBI.test(ad) === beklenen,
      );
    }

    kontrol("onay metni doğru kabul edilir", onayGecerliMi(ONAY_METNI));
    kontrol("  ...boşluklu hâli de", onayGecerliMi("  GERİ  YÜKLE "));
    kontrol("yanlış metin reddedilir", !onayGecerliMi("geri"));
    kontrol("  ...boş metin reddedilir", !onayGecerliMi(""));
    kontrol("  ...noktalı i tuzağı: 'GERI YUKLE' reddedilir", !onayGecerliMi("GERI YUKLE"));
  }

  // =========================================================================
  console.log("\n4) GERÇEK TUR — yerel veritabanında yedek → boz → geri yükle");
  // =========================================================================
  {
    const adres = process.env.DATABASE_URL ?? "";
    const yerelMi = /@(localhost|127\.0\.0\.1|::1)[:/]/.test(adres);
    if (!yerelMi) {
      console.log("  ATLANDI — DATABASE_URL yerel değil. Bu bölüm veritabanına YAZAR.");
    } else if (!(await dbSaglikliMi(adres))) {
      /**
       * ⛔ SAĞLIK SONDASI (K202 SORUN A) — 47 tabloyu tek tek 10s Prisma
       * havuz zaman aşımına çarptırıp 8+ dakika kaybetmek yerine TEK hızlı
       * TCP denemesi. DB kapalıysa bu dal ~2 saniyede biter, öncesi 493,8
       * saniye sürüyordu (09.09.2026 ölçümü).
       */
      const parcalar = dbAdresiAyikla(adres);
      const hedefMetni = parcalar ? `${parcalar.host}:${parcalar.port}` : adres;
      gercekTurAtlandi = true;
      console.log(
        `  ⚠ GERÇEK TUR ATLANDI — veritabanına erişilemedi (${hedefMetni}, 2000ms'de yanıt yok).`,
      );
      console.log(
        "     Yedek al→boz→geri yükle turu KOŞULMADI. Yerel MySQL'i başlatıp yeniden koşun.",
      );
    } else {
      const oncekiSayimlar = await mevcutSatirSayilari();
      const yedek = await yedekUret(new Date(), true);

      // Dosyaya çevirip geri okumak ŞART: gerçek akışta veri JSON'dan
      // geçiyor ve Decimal/Date orada metne dönüyor. Bellekteki nesneyi
      // doğrudan yazmak, asıl riskli adımı atlamak olurdu.
      const cozum = yedegiCoz(yedegiMetneCevir(yedek));
      kontrol("üretilen yedek kendi çözümleyicisinden geçer", cozum.tamam);
      if (!cozum.tamam) return;

      const urunOnce = await prisma.product.count();
      const hareketOnce = await prisma.stockMovement.count();

      // Tur ÖNCESİ örnek değerler — sonra birebir karşılaştırılacak.
      // Değerin BİÇİMİNE değil KENDİSİNE bakılır: Decimal "151.8300"ü
      // "151.83" diye yazar, bu kayıp değildir; kayıp, sayının DEĞİŞMESİDİR.
      const ornekSatis = await prisma.sale.findFirst({
        where: { net1Amount: { not: null } },
        orderBy: { soldAt: "asc" },
      });
      const oncekiNet1 = ornekSatis?.net1Amount?.toString() ?? null;
      const oncekiTarih = ornekSatis?.soldAt.toISOString() ?? null;
      const oncekiMaliyet = (
        await prisma.stockMovement.findFirst({
          where: { unitCostAmount: { not: null } },
          orderBy: { occurredAt: "asc" },
        })
      )?.unitCostAmount?.toString() ?? null;

      // --- BOZ: bir ürün sil (ledger'a kadar zincirleme etkisi olsun) ---
      const kurban = await prisma.product.findFirst({ orderBy: { name: "asc" } });
      if (kurban) {
        await prisma.$transaction(async (tx) => {
          await tx.$executeRawUnsafe("SET FOREIGN_KEY_CHECKS = 0");
          await tx.$executeRawUnsafe(`DELETE FROM \`Product\` WHERE id = ?`, kurban.id);
          await tx.$executeRawUnsafe("SET FOREIGN_KEY_CHECKS = 1");
        });
      }
      const urunBozuk = await prisma.product.count();
      kontrol("bozma adımı gerçekten sildi", urunBozuk === urunOnce - (kurban ? 1 : 0), `${urunOnce} -> ${urunBozuk}`);

      // --- GERİ YÜKLE ---
      const sonuc = await geriYukle(cozum.yedek);
      kontrol(
        "geri yükleme başarılı",
        sonuc.tamam,
        sonuc.tamam ? `${sonuc.toplam} satır yazıldı` : JSON.stringify(sonuc.hata),
      );

      if (sonuc.tamam) {
        const sonrakiSayimlar = await mevcutSatirSayilari();
        const farklar: string[] = [];
        for (const tablo of YEDEK_TABLOLARI) {
          // Kargo tarifesi hariç tutulmuştu; o tablo boşalır, beklenen budur.
          if (tablo === "CargoTariff") continue;
          if (oncekiSayimlar[tablo] !== sonrakiSayimlar[tablo]) {
            farklar.push(`${tablo}: ${oncekiSayimlar[tablo]} -> ${sonrakiSayimlar[tablo]}`);
          }
        }
        kontrol(
          "bütün tablolar eski hâline döndü",
          farklar.length === 0,
          farklar.length ? farklar.join(" · ") : undefined,
        );
        kontrol("ürün sayısı geri geldi", (await prisma.product.count()) === urunOnce);
        kontrol("stok defteri bozulmadı", (await prisma.stockMovement.count()) === hareketOnce);

        // --- METİN TURUNDAN SAĞ ÇIKTI MI: aynı kayıt, aynı değer mi? ---
        if (ornekSatis) {
          const sonra = await prisma.sale.findUnique({
            where: { id: ornekSatis.id },
            select: { net1Amount: true, soldAt: true },
          });
          kontrol("örnek satış geri geldi", sonra !== null);
          kontrol(
            "NET-1 birebir aynı (kuruş kaybı yok)",
            (sonra?.net1Amount?.toString() ?? null) === oncekiNet1,
            `önce ${oncekiNet1} · sonra ${sonra?.net1Amount?.toString()}`,
          );
          kontrol(
            "satış tarihi birebir aynı (gün kaymadı)",
            (sonra?.soldAt.toISOString() ?? null) === oncekiTarih,
            `önce ${oncekiTarih} · sonra ${sonra?.soldAt.toISOString()}`,
          );
        }
        if (oncekiMaliyet !== null) {
          const sonraMaliyet = (
            await prisma.stockMovement.findFirst({
              where: { unitCostAmount: { not: null } },
              orderBy: { occurredAt: "asc" },
            })
          )?.unitCostAmount?.toString() ?? null;
          kontrol(
            "birim maliyet birebir aynı",
            sonraMaliyet === oncekiMaliyet,
            `önce ${oncekiMaliyet} · sonra ${sonraMaliyet}`,
          );
        }

        // Kargo tarifesi seed'den tamamlanacak: geri yükleme sonrası boş.
        kontrol(
          "hafif yedekte tarife tablosu boşaldı (beklenen)",
          (await prisma.cargoTariff.count()) === 0,
        );
        console.log("        NOT: tarifeleri geri getirmek için:  npx prisma db seed");
      }
    }
  }

  /* === 5) HEDEF VE GERI OKUMA — YALANCI YESIL YASAGI (K119b) ======== */
  /**
   * ⛔ NİYE VAR (08.09.2026): 31.08'de Blob askıya alındı; YAZMA ve LİSTELEME
   * çalışmaya devam etti, kırılan OKUMAYDI ve o gün kullanılabilir yedek
   * sayısı SIFIRDI. Yazma sonucuna bakan hiçbir kontrol bunu göremezdi.
   *
   * ⭐ ÖLÇÜTLER GÖVDEYİ ÇAĞIRIR, KAYNAK TARAMAZ — `yedegiHedefeYaz` bilerek
   * veritabanından bağımsız yazıldı ki sahte hedeflerle sınanabilsin.
   * _(Anayasa: "saf hesap katmanı, desen tarayan bekçiye muhtaç olmaz".)_
   *
   * ⚠ VE BU BLOKTA BİLEREK HİÇ DÜZENLİ İFADE YOK: ölçütler betikle yazıldı ve
   * bu depoda ters bölülü desenler üretilirken İKİ KEZ bozuldu (görünmez
   * karakter · yutulan kaçış). Metin araması `includes` ile yapılıyor —
   * bozulamayacak biçim. _(Anayasa: "kod üreten araç, kaçış dizilerini bozuk
   * yazabilir".)_
   */
  console.log("");
  console.log("5) HEDEF VE GERİ OKUMA — yazmak yetmez, geri okunur");
  {
    const { yedegiHedefeYaz } = await import("../src/lib/yedek-yaz");
    const { varsayilanYedekHedefi } = await import("../src/lib/yedek-hedefi");
    type Hedef = Parameters<typeof yedegiHedefeYaz>[0];

    /** Sahte hedef: `oku` davranışı dışarıdan verilir. */
    const sahte = (oku: () => Promise<string | null>): Hedef => ({
      tur: "DOSYA",
      aciklama: "sahte hedef (bekçi)",
      async yaz(_ad, icerik) {
        return { adres: "sahte://" + icerik.length };
      },
      async listele() {
        return [];
      },
      oku,
      async sil() {
        return 0;
      },
    });

    const ICERIK = '{"surum":1,"veri":"bekci"}';

    /** ① SAĞLAM HEDEF → başarı. (Yanlış YANMA yönü: doğruyu reddetmesin.) */
    const iyi = await yedegiHedefeYaz(sahte(async () => ICERIK), "a.json", ICERIK);
    kontrol("sağlam hedef başarı döner", iyi.tamam === true, iyi);
    kontrol(
      "başarıda doğrulama süresi ölçülür",
      iyi.tamam === true && typeof iyi.dogrulamaMs === "number",
    );

    /** ② GERİ OKUMA BOŞ → OKUNAMADI. Yazma başarılıydı; başarı SAYILMAZ. */
    const bos = await yedegiHedefeYaz(sahte(async () => null), "a.json", ICERIK);
    kontrol(
      "geri okuma boşsa OKUNAMADI (yazma başarılı olsa bile)",
      bos.tamam === false && bos.kod === "OKUNAMADI",
      bos,
    );

    /**
     * ③ GERİ OKUNAN FARKLI → OKUNAMADI.
     * ⚠ ÖRNEK VERİ AYRIMI GÖSTERİR: bozuk metin yazılanla **AYNI UZUNLUKTA**
     * seçildi. Uzunluk karşılaştıran bir gövde bu satırı GEÇERDİ; sha256
     * geçmez. _(Anayasa: "örnek veri ayrımın iki yakasını göstermeli".)_
     */
    const bozuk = ICERIK.replace("bekci", "BEKCI");
    kontrol("bozuk örnek yazılanla aynı uzunlukta", bozuk.length === ICERIK.length);
    const fark = await yedegiHedefeYaz(sahte(async () => bozuk), "a.json", ICERIK);
    kontrol(
      "geri okunan farklıysa OKUNAMADI",
      fark.tamam === false && fark.kod === "OKUNAMADI",
      fark,
    );

    /** ④ OKUMA FIRLATIRSA YUTULMAZ — 403 "yedek yok"a çevrilemez. */
    let firladi = false;
    try {
      await yedegiHedefeYaz(
        sahte(async () => {
          throw new Error("403 Forbidden");
        }),
        "a.json",
        ICERIK,
      );
    } catch {
      firladi = true;
    }
    kontrol("okuma hatası yutulmaz (fırlatılır)", firladi);

    /* -- HEDEF SECIMI: SESSIZ YEREL YEDEK OLAMAZ ---------------------- */
    /**
     * ⛔ EN KRİTİK ÖLÇÜT: üretimde (Vercel) kalıcı disk YOK. Blob düşünce
     * kendiliğinden yerele düşen bir seçici, "yedek alındı" yazıp bir saat
     * sonra var olmayan bir dosya üretirdi.
     */
    const bosSecim = varsayilanYedekHedefi({});
    kontrol(
      "hedef yoksa DEPO_YOK (sessiz hedef yok)",
      bosSecim.tamam === false && bosSecim.kod === "DEPO_YOK",
      bosSecim,
    );
    const blobSecim = varsayilanYedekHedefi({ BLOB_READ_WRITE_TOKEN: "x" });
    kontrol(
      "jeton varsa BLOB seçilir",
      blobSecim.tamam === true && blobSecim.hedef.tur === "BLOB",
    );
    const dosyaSecim = varsayilanYedekHedefi({
      YEDEK_HEDEFI: "DOSYA",
      YEDEK_KOK: "veri/yedek-yerel",
    });
    kontrol(
      "beyan edilirse DOSYA seçilir",
      dosyaSecim.tamam === true && dosyaSecim.hedef.tur === "DOSYA",
    );
    const koksuz = varsayilanYedekHedefi({
      YEDEK_HEDEFI: "DOSYA",
      BLOB_READ_WRITE_TOKEN: "x",
    });
    kontrol(
      "DOSYA beyanı köksüzse DEPO_YOK — sessizce BLOB'a düşmez",
      koksuz.tamam === false && koksuz.kod === "DEPO_YOK",
      koksuz,
    );
    /**
     * ⚠ TERS YÖN: beyan YOKKEN hiçbir koşulda DOSYA seçilmemeli. Bu ölçüt
     * olmasaydı, seçiciyi "jeton yoksa yerele düş" yapan mutasyon yeşil
     * geçerdi — ve arıza tam orada doğardı.
     */
    const beyansiz = varsayilanYedekHedefi({ YEDEK_KOK: "veri/yedek-yerel" });
    kontrol(
      "beyansız YEDEK_KOK tek başına DOSYA seçtirmez",
      beyansiz.tamam === false && beyansiz.kod === "DEPO_YOK",
      beyansiz,
    );

    /* -- DESEN YASAGI: YEDEK GOVDELERI KUTUPHANEYE KILITLENEMEZ ------ */
    /**
     * ⛔ DOSYA LİSTESİ DEĞİL DESEN — VE BU BİR DÜZELTMEDİR.
     *
     * Ölçüt önce YALNIZ `yedek-yaz.ts`ye bakıyordu: yani bir dosyalık liste.
     * Yarın açılan `yedek-arsiv.ts` deposu doğrudan çağırsa hiçbir şey
     * söylemezdi — K119a'nın soyutlamayı kurup gövdeyi bağlamayı unutması
     * tam bu sınıftan bir hataydı. Şimdi `src/lib/yedek*.ts`in TAMAMI
     * taranıyor ve tek muafiyet ADIYLA beyan ediliyor.
     * _(Anayasa: "düzeltmenin çaresi dosya listesi değil, desen yasağıdır"
     * ve "bekçi ölçütü elle tutulan liste değil, tersten kurulur".)_
     *
     * ⚠ MUAFİYET GEREKÇELİDİR: `yedek-hedefi.ts` soyutlamanın KENDİSİDİR —
     * kütüphaneyi çağıran tek yer orası olmalı, yasak zaten onu korumak için
     * var.
     */
    const MUAF = "yedek-hedefi.ts";
    const yedekGovdeleri = readdirSync("src/lib")
      .filter((a) => a.startsWith("yedek") && a.endsWith(".ts"));
    kontrol(
      "taranan yedek gövdesi bulundu (taban DOLU)",
      yedekGovdeleri.length >= 4,
      yedekGovdeleri,
    );
    const kilitli = yedekGovdeleri.filter(
      (a) =>
        a !== MUAF &&
        kaynakOku("src/lib/" + a).includes('from "@vercel/blob"'),
    );
    kontrol(
      "hiçbir yedek gövdesi @vercel/blob'a doğrudan bağlı değil (muaf: " +
        MUAF +
        ")",
      kilitli.length === 0,
      kilitli,
    );
    kontrol(
      "yazma çekirdeği hedef soyutlamasını kullanır",
      kaynakOku("src/lib/yedek-yaz.ts").includes(
        'from "@/lib/yedek-hedefi"',
      ),
    );

    /* -- K382 (21.11.2026): GECE BULUT YEDEGI VERCEL'DEN GITHUB ACTIONS'A -------- */
    /**
     * ⛔ ESKİ ÖLÇÜT («rotada başarısızlık dalı 503/500 ayırır») KALDIRILDI — gerekçesiyle:
     * rota artık yedek ALMIYOR. Ölçüldü: yedek 220 MB'ı aşınca (06.11) Vercel fonksiyonu her
     * gece bellekten öldü; bilgisayardan 273 MB · 232 sn, 60 sn tavanının çok üstünde. İş
     * GitHub Actions'a taşındı (aynı `gunlukYedekYaz`), uç 410 TASINDI döner, Vercel cron'u
     * silindi. Ölçütler KULLANIMA bağlı: rota çağırmıyor · iş akışı sırları ADIYLA bağlıyor ve
     * betiği çağırıyor · cron listesinde yedek yok · manifest okuması önbelleği aşıyor (20.11'de
     * önbellekten gelen eski manifest günün kaydını düşürdü — ölçüldü, uydurma değil).
     */
    const rota = kaynakOku("src/app/api/yedek/otomatik/route.ts");
    kontrol("K382 rota artık yedek ALMAZ (gunlukYedekYaz çağrısı yok)", !/gunlukYedekYaz\(/.test(rota));
    kontrol("  ...yetkili çağrıya 410 TASINDI döner (sessiz 404 değil, iş de yapmaz)",
      /durum: "TASINDI"[\s\S]{0,300}status: 410/.test(rota));
    const vercelYapiK382 = JSON.parse(kaynakOku("vercel.json")) as { crons?: { path: string }[] };
    kontrol("  ...Vercel cron listesinde yedek ucu YOK (ölen zamanlayıcı kaldırıldı; liste dolu)",
      Array.isArray(vercelYapiK382.crons) && vercelYapiK382.crons.length >= 5
        && !vercelYapiK382.crons.some((c) => c.path === "/api/yedek/otomatik"));
    const akis = kaynakOku(".github/workflows/gece-yedek.yml");
    kontrol("  ...iş akışı zamanlı + elle tetiklenebilir",
      /schedule:\s*- cron: "0 1 \* \* \*"/.test(akis) && /workflow_dispatch:/.test(akis));
    kontrol("  ...iki sır ADIYLA bağlı, değer YOK",
      /CANLI_DATABASE_URL: \$\{\{ secrets\.CANLI_DATABASE_URL \}\}/.test(akis)
        && /BLOB_READ_WRITE_TOKEN: \$\{\{ secrets\.BLOB_READ_WRITE_TOKEN \}\}/.test(akis)
        && !/mysql:\/\/[^$\s]+@/.test(akis));
    kontrol("  ...sır yoksa KIRMIZI biter (sessiz atlama yok)",
      /if \[ -z "\$CANLI_DATABASE_URL" \]; then[^\n]*exit 1/.test(akis) && /if \[ -z "\$BLOB_READ_WRITE_TOKEN" \]; then[^\n]*exit 1/.test(akis));
    kontrol("  ...betiği çağırır", /npx tsx scripts\/canli-yedek-bulut\.ts/.test(akis));
    const bulutBetigi = kaynakOku("scripts/canli-yedek-bulut.ts");
    kontrol("  ...bulut betiği üretim gövdesini kullanır (gunlukYedekYaz + blobHedefi), kütüphaneyi doğrudan çağırmaz",
      /gunlukYedekYaz\(new Date\(\), hedef\)/.test(bulutBetigi) && /blobHedefi\(y\.jeton\)/.test(bulutBetigi)
        && !/from "@vercel\/blob"/.test(bulutBetigi));
    kontrol("  ...başarısızlıkta çıkış kodu 1 ve «hüküm» cümlesi", /process\.exitCode = 1;/.test(bulutBetigi) && /doğrulanmış bulut yedeği YOK/.test(bulutBetigi));
    kontrol("  ...başarıda YEDEK_UCU_KOSTU izi (ekran «en son koştu» okumaya devam eder)",
      /action: YEDEK_UCU_KOSTU,/.test(bulutBetigi) && /export const YEDEK_UCU_KOSTU = "YEDEK_UCU_KOSTU";/.test(kaynakOku("src/lib/yedek-yaz.ts")));
    const hedefKodK382 = kaynakOku("src/lib/yedek-hedefi.ts");
    kontrol("  ...manifest okuması CDN önbelleğini AŞAR (useCache: false)",
      /get\(MANIFEST, \{ access: "private", token, useCache: false \}\)/.test(hedefKodK382));
    kontrol("  ...manifest yazımı en kısa önbellek ömrüyle (cacheControlMaxAge: 60)",
      /put\(MANIFEST, JSON\.stringify\(kayitlar\), \{[\s\S]{0,260}cacheControlMaxAge: 60,/.test(hedefKodK382));
    /* K382-②: aynı gün ikinci yazımda geri okuma önbellekten sabahki içeriği aldı → yalancı OKUNAMADI (ölçüldü 20.11 23:31Z). */
    kontrol("  ...geri okuma (oku) da önbelleği AŞAR — doğrulama depodaki içeriği ölçer",
      /const sonuc = await get\(ad, \{ access: "private", token, useCache: false \}\);/.test(hedefKodK382));
    kontrol("  ...«Şimdi yedek al» düğmesi aynı gövdeyi kullanmaya devam eder",
      kaynakOku("src/app/ayarlar/disa-aktarma/yedek-al-actions.ts").includes("gunlukYedekYaz("));

    /* -- K390 (09.12.2026): CANLIDA TAM YEDEK ÜRETİLMEZ --------------------------------- */
    /**
     * Ölçüldü 09.12 17:50–17:51 UTC: `/api/yedek` dört kez «ran out of memory», aynı kopyadaki
     * `hb-cekim` de düştü. Yedek 346 MB. Üç giriş (indir · hafif indir · şimdi al) canlıda kapılı.
     * Saf karar ÇAĞRILARAK, bağ yorumsuz kodda ve KULLANIM bloğunda sınanır.
     */
    const yorumsuzK390 = (m: string) => m.replace(/\/\*[\s\S]*?\*\//g, "").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
    kontrol("K390 karar: VERCEL=1 → üretilmez", canliYedekUretilebilirMi({ VERCEL: "1" }) === false);
    kontrol("K390 karar: bilgisayarda (VERCEL yok) → üretilir", canliYedekUretilebilirMi({}) === true);
    kontrol("K390 karar: VERCEL=0 → üretilir", canliYedekUretilebilirMi({ VERCEL: "0" }) === true);
    const indirRota = yorumsuzK390(kaynakOku("src/app/api/yedek/route.ts"));
    const iKapiR = indirRota.indexOf("if (!canliYedekUretilebilirMi({ VERCEL: process.env.VERCEL })) {");
    const iUretR = indirRota.indexOf("await yedekUret(");
    kontrol("K390 /api/yedek: kapı var", iKapiR >= 0);
    kontrol("K390 /api/yedek: yedek üretimi var", iUretR >= 0);
    kontrol("K390 /api/yedek: kapı üretimden ÖNCE ve 410 döner",
      iKapiR >= 0 && iUretR > iKapiR && /status: 410,/.test(indirRota.slice(iKapiR, iUretR)));
    const eylem = yorumsuzK390(kaynakOku("src/app/ayarlar/disa-aktarma/yedek-al-actions.ts"));
    const iKapiE = eylem.indexOf("if (!canliYedekUretilebilirMi({ VERCEL: process.env.VERCEL })) {");
    const iYazE = eylem.indexOf("await gunlukYedekYaz(");
    kontrol("K390 «Şimdi yedek al» eylemi: kapı yazımdan ÖNCE ve geri döner",
      iKapiE >= 0 && iYazE > iKapiE && /return \{ tamam: false, hata: t\("sunucudaUretilmez"\) \};/.test(eylem.slice(iKapiE, iYazE)));
    const sayfa = yorumsuzK390(kaynakOku("src/app/ayarlar/disa-aktarma/page.tsx"));
    const iKosul = sayfa.indexOf("{uretilebilir ? (");
    const iIndir = sayfa.indexOf('<a href="/api/yedek">');
    const iHafif = sayfa.indexOf('<a href="/api/yedek?tarifesiz=1">');
    const iYerine = sayfa.indexOf('{t("sunucudaUretilmez")}');
    kontrol("K390 sayfa: koşul = karar gövdesi", /const uretilebilir = canliYedekUretilebilirMi\(\{ VERCEL: process\.env\.VERCEL \}\);/.test(sayfa));
    kontrol("K390 sayfa: iki indir bağlantısı koşulun İÇİNDE, açıklama else dalında",
      iKosul >= 0 && iIndir > iKosul && iHafif > iIndir && iYerine > iHafif && sayfa.slice(iHafif, iYerine).includes(") : ("));
    const durum = yorumsuzK390(kaynakOku("src/app/ayarlar/disa-aktarma/otomatik-durum.tsx"));
    kontrol("K390 «Şimdi yedek al» düğmesi yalnız kapı içinde çiziliyor",
      /\{canliYedekUretilebilirMi\(\{ VERCEL: process\.env\.VERCEL \}\) \? <YedekAlButonu \/> : null\}/.test(durum)
        && (durum.match(/<YedekAlButonu/g) ?? []).length === 1);
  }


  /* -- KOTA YASAGI: @vercel/blob list() CAGRILAMAZ (K192) ----------- */
  /**
   * ⛔ NİYE (08.09.2026): Blob deposunun askıya alınmasının SEBEBİ ölçüldü —
   * **advanced operations 2000/2000 DOLU.** Storage 217 MB/1 GB, simple ops
   * 10/10k, transfer 2,38 MB/10 GB; hepsi bol. Depoyu dolduran VERİ değil,
   * ÇAĞRI SAYISIYDI ve o çağrı `list()` idi.
   *
   * ⚠ EN PAHALISI ÇANDI: `uyari/topla.ts` HER PANEL ÇİZİMİNDE bir `list()`
   * atıyordu. `otomatik-durum.tsx` her açılışta İKİ (aynı sorguyu iki kez).
   * `yedek-hedefi.oku()` her okumada bir, `sil()` her silmede bir. Hatta
   * teşhis betiğinin kendisi de koşum başına bir tane harcıyordu —
   * **teşhis aracı, teşhis ettiği arızayı besliyordu.**
   *
   * ⭐ ÇARE ÖLÇÜLDÜ, VARSAYILMADI: `@vercel/blob` tip bildirimine bakıldı —
   * `del(urlOrPathname)` ve `get(urlOrPathname)` PATHNAME kabul ediyor,
   * yani okuma ve silme için `list()` hiç gerekmiyormuş. Geriye yalnız
   * "hangi yedekler var" sorusu kaldı ve o bir MANIFEST dosyasından
   * (`yedek/index.json`, `get` ile) cevaplanıyor.
   *
   * ⚠ YASAK DOSYA LİSTESİ DEĞİL DESENDİR: `src/` ve `scripts/` altındaki
   * HER dosya taranıyor. Yarın açılan bir ekran `list` içeri alırsa kotayı
   * yeniden doldurur ve bunu kimse fark etmez — depo askıya alınana kadar.
   * _(Anayasa: "düzeltmenin çaresi dosya listesi değil, desen yasağıdır".)_
   */
  {
    const koklar = ["src", "scripts"];
    const dosyalar: string[] = [];
    for (const kok of koklar) {
      for (const p of readdirSync(kok, { recursive: true, encoding: "utf8" })) {
        if (typeof p !== "string") continue;
        if (!p.endsWith(".ts") && !p.endsWith(".tsx")) continue;
        dosyalar.push(kok + "/" + p);
      }
    }
    /** ⚠ TABAN DOLULUĞU: boş tarama her yasağı sessizce geçirir. */
    kontrol("kota taraması dosya buldu", dosyalar.length > 200, dosyalar.length);

    const blobKullanan: string[] = [];
    const listCagiran: string[] = [];
    for (const d of dosyalar) {
      const metin = kaynakOku(d);
      if (!metin.includes("@vercel/blob")) continue;
      blobKullanan.push(d);
      /**
       * ⚠ ARANAN AD PARÇALI KURULUYOR — VE BU BİR MUTASYON BULGUSUDUR.
       * Ölçüt ilk yazıldığında dizeyi düz yazıyordu ve **kendi kaynağında**
       * geçtiği için bu bekçiyi suçlu ilan etti. Çare dosya istisnası yazmak
       * DEĞİL (o, yasağı listeye çevirirdi); aranan adı parçalayıp kaynakta
       * hiç geçmemesini sağlamak.
       * _(Anayasa: "ÖNCE DESENİ SAY" — ve ölçütün kendisi de bir dosyadır.)_
       *
       * İki biçim de yakalanır: statik `import { … } from "@vercel/blob"` ve
       * dinamik `const { … } = await import("@vercel/blob")`. İkincisi
       * kotayı yakan gövdelerin TAMAMINDA kullanılan biçimdi.
       */
      const AD = "l" + "ist";
      const bicimler = ["{ " + AD + " }", ", " + AD + " }", "{ " + AD + ","];
      if (bicimler.some((b) => metin.includes(b))) {
        listCagiran.push(d);
      }
    }
    kontrol(
      "@vercel/blob kullanan dosya bulundu (taban DOLU)",
      blobKullanan.length >= 5,
      blobKullanan.length,
    );
    kontrol(
      "hiçbir dosya @vercel/blob'dan list() almıyor (kota kök sebebi)",
      listCagiran.length === 0,
    );
    if (listCagiran.length > 0) {
      console.log("        list() ALAN: " + listCagiran.join(" · "));
      console.log("        ⛔ Bu cagri advanced operation harcar ve kotayi doldurur.");
      console.log("           Okuma/silme icin get()/del() PATHNAME kabul eder;");
      console.log("           'hangi yedekler var' sorusu MANIFEST'ten cevaplanir.");
    }

    /** ⭐ VE MANİFEST GERÇEKTEN KULLANILIYOR MU — yasak tek başına yetmez. */
    const hedef = kaynakOku("src/lib/yedek-hedefi.ts");
    kontrol(
      "blob hedefi kayıtları MANİFEST'ten okuyor",
      hedef.includes("yedek/index.json"),
    );
    kontrol(
      "blob hedefi silmede pathname kullanıyor (list yok)",
      hedef.includes("await del(adlar, { token })"),
    );
  }

  await prisma.$disconnect();

  console.log("\n" + "=".repeat(70));
  /**
   * ⚠ ATLAMA UYARISI BU SATIRA EKLENİR — sessizce değil. `bekci.ts`'in
   * `ozetle()` fonksiyonu tek satırlık özeti "KONTROL"/"GEÇTİ" geçen SON
   * satırdan çıkarır; atlama bu satırın dışına yazılırsa `npm run bekci`
   * çıktısında hiç görünmez ve "GERÇEK TUR koştu" sanılır.
   */
  const atlamaEki = gercekTurAtlandi
    ? " — ⚠ GERÇEK TUR ATLANDI (DB erişilemedi, bkz. yukarı)"
    : "";
  if (basarisiz === 0) console.log(`TÜM KONTROLLER GEÇTİ (${calisan})${atlamaEki}`);
  else {
    console.log(`${basarisiz} KONTROL BAŞARISIZ (${calisan} kontrolden)${atlamaEki}`);
    process.exitCode = 1;
  }
  console.log("");
}

main().catch(async (e) => {
  console.error("BEKLENMEYEN HATA:", e);
  await prisma.$disconnect();
  process.exitCode = 1;
});
