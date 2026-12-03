/**
 * ============================================================================
 *  GİRİŞ / OTURUM DOĞRULAMA
 * ----------------------------------------------------------------------------
 *  Çalıştırma:  npm run oturum:dogrula
 *
 *  Güvenlik kodu en çok "çalışıyor gibi görünüp aslında kapıyı açık bırakan"
 *  hataya açıktır. Dört bölüm:
 *
 *  1) PAROLA — doğru/yanlış, aynı parolanın her seferinde FARKLI özet
 *     üretmesi (tuz), bozuk kaydın çökmemesi.
 *  2) JETON — imza doğrulama, kurcalanmış jetonun reddi, süresi geçmişin
 *     reddi, YANLIŞ SIRRIN reddi.
 *  3) KAPI — hangi yollar açık, hangileri kapalı. Bu bölüm asıl kritik
 *     olan: yeni eklenen bir ekranın yanlışlıkla açık kalmadığını sınar.
 *  4) KORUMASIZ UÇ TARAMASI — kaynak ağacındaki TÜM sayfa ve API uçları
 *     taranır; açık listede olmayan her yol kapalı olmalıdır.
 * ============================================================================
 */

import { readdirSync, statSync } from "node:fs";
import { kaynakOku } from "./kaynak-oku";
import { join } from "node:path";

import {
  jetonUret,
  jetonuCoz,
  OTURUM_SURESI_MS,
  oturumCereziAyarlari,
  YENILEME_ESIGI_MS,
  yenilenecekGovde,
} from "../src/lib/oturum-imza";
import { parolaDogrula, parolaOzetle, parolaYeterliMi } from "../src/lib/parola";

let basarisiz = 0;
let calisan = 0;
const BOLUM_SAYISI = 8;
const kosanBolumler: string[] = [];

function kontrol(ad: string, kosul: boolean, ayrinti?: unknown) {
  calisan++;
  if (kosul) console.log(`  OK    ${ad}`);
  else {
    basarisiz++;
    console.log(`  HATA  ${ad}`);
    if (ayrinti !== undefined) console.log("        ", ayrinti);
  }
}

const SIR = "test-sirri-cok-uzun-ve-rastgele-olmali-1234567890";
const AN = 1_770_000_000_000;

async function main() {
  // =========================================================================
  console.log("\n1) PAROLA");
  // =========================================================================
  {
    const ozet = await parolaOzetle("Selliora!2026#kasa");
    kontrol("özet scrypt biçiminde", ozet.startsWith("scrypt$"));
    kontrol("özet parolayı İÇERMEZ", !ozet.includes("Selliora!2026#kasa"));
    kontrol("doğru parola geçer", await parolaDogrula("Selliora!2026#kasa", ozet));
    kontrol("yanlış parola geçmez", !(await parolaDogrula("Selliora!2026#kas", ozet)));
    kontrol("boş parola geçmez", !(await parolaDogrula("", ozet)));

    const ikinci = await parolaOzetle("Selliora!2026#kasa");
    kontrol("aynı parola FARKLI özet üretir (tuz çalışıyor)", ozet !== ikinci);
    kontrol("ikinci özet de doğrulanır", await parolaDogrula("Selliora!2026#kasa", ikinci));

    kontrol("bozuk kayıt çökmez, false döner", !(await parolaDogrula("x", "bozuk")));
    kontrol("boş kayıt çökmez", !(await parolaDogrula("x", "")));

    kontrol("kısa parola reddedilir", !parolaYeterliMi("kisa123"));
    kontrol("yeterli parola kabul edilir", parolaYeterliMi("uzunparola1"));
    kosanBolumler.push("parola");
  }

  // =========================================================================
  console.log("\n2) JETON");
  // =========================================================================
  {
    const govde = {
      kullaniciId: "kul-1",
      oturumSurumu: 1,
      sonGecerlilik: AN + OTURUM_SURESI_MS,
    };
    const jeton = await jetonUret(govde, SIR);

    const cozulen = await jetonuCoz(jeton, SIR, AN);
    kontrol("geçerli jeton çözülür", cozulen?.kullaniciId === "kul-1", cozulen);
    kontrol("oturum sürümü taşınır", cozulen?.oturumSurumu === 1);

    kontrol(
      "YANLIŞ SIR ile çözülmez",
      (await jetonuCoz(jeton, SIR + "x", AN)) === null,
    );

    // Gövdeyi kurcala: imza tutmamalı.
    const [g, i] = jeton.split(".");
    const kurcalanmis = `${g.slice(0, -2)}AA.${i}`;
    kontrol(
      "kurcalanmış gövde reddedilir",
      (await jetonuCoz(kurcalanmis, SIR, AN)) === null,
    );
    kontrol(
      "imzası değiştirilmiş jeton reddedilir",
      (await jetonuCoz(`${g}.${i.slice(0, -2)}AA`, SIR, AN)) === null,
    );

    kontrol(
      "süresi geçmiş jeton reddedilir",
      (await jetonuCoz(jeton, SIR, AN + OTURUM_SURESI_MS + 1)) === null,
    );
    kontrol("biçimsiz jeton reddedilir", (await jetonuCoz("abc", SIR, AN)) === null);
    kontrol("boş jeton reddedilir", (await jetonuCoz("", SIR, AN)) === null);

    // Başka kullanıcının jetonu kendi kimliğini taşır — karışmaz.
    const digeri = await jetonUret(
      { ...govde, kullaniciId: "kul-2" },
      SIR,
    );
    kontrol(
      "farklı kullanıcı farklı jeton",
      jeton !== digeri &&
        (await jetonuCoz(digeri, SIR, AN))?.kullaniciId === "kul-2",
    );
    kosanBolumler.push("jeton");
  }

  // =========================================================================
  console.log("\n3) KAPI — hangi yol açık, hangisi kapalı");
  // =========================================================================
  const ACIK = ["/giris", "/cikis", "/api/yedek/otomatik"];
  function acikMi(yol: string) {
    return ACIK.some((a) => yol === a || yol.startsWith(`${a}/`));
  }
  {
    for (const yol of ACIK) {
      kontrol(`açık: ${yol}`, acikMi(yol));
    }
    for (const yol of [
      "/",
      "/urunler",
      "/satislar",
      "/rapor",
      "/giderler",
      "/kanal-sku",
      "/ayarlar/disa-aktarma",
      "/api/yedek",
      "/api/yedek/indir",
      "/api/disa-aktarma/urunler",
      "/api/ice-aktarma",
      "/api/ice-aktarma/sablon",
    ]) {
      kontrol(`kapalı: ${yol}`, !acikMi(yol));
    }
    // Benzer ada sahip yol kazara açılmasın.
    kontrol("/girisimci açık DEĞİL", !acikMi("/girisimci"));
    kontrol("/api/yedek/otomatikx açık DEĞİL", !acikMi("/api/yedek/otomatikx"));
    kosanBolumler.push("kapi");
  }

  // =========================================================================
  console.log("\n4) KORUMASIZ UÇ TARAMASI");
  // =========================================================================
  {
    /** src/app altındaki tüm page.tsx ve route.ts yollarını çıkarır. */
    function yollariTopla(kok: string, onek = ""): string[] {
      const sonuc: string[] = [];
      for (const ad of readdirSync(kok)) {
        const tam = join(kok, ad);
        if (statSync(tam).isDirectory()) {
          // (grup) klasörleri adrese girmez
          const parca = ad.startsWith("(") ? "" : `/${ad}`;
          sonuc.push(...yollariTopla(tam, onek + parca));
        } else if (ad === "page.tsx" || ad === "route.ts") {
          sonuc.push(onek === "" ? "/" : onek);
        }
      }
      return sonuc;
    }

    const yollar = yollariTopla("src/app");
    const kapali = yollar.filter((y) => !acikMi(y));
    const acik = yollar.filter((y) => acikMi(y));

    console.log(`  Toplam yol: ${yollar.length}`);
    console.log(`  Açık: ${acik.join(", ") || "(yok)"}`);

    kontrol("en az 20 yol bulundu (tarama çalışıyor)", yollar.length >= 20, yollar.length);
    kontrol(
      "AÇIK yollar yalnız beklenen üçü",
      acik.length === 3 && acik.every((y) => ACIK.includes(y)),
      acik,
    );
    kontrol(
      "tüm veri döken uçlar KAPALI",
      ["/api/yedek", "/api/disa-aktarma/[liste]", "/api/ice-aktarma"].every(
        (y) => kapali.includes(y),
      ),
      kapali.filter((y) => y.startsWith("/api")),
    );
    kosanBolumler.push("tarama");
  }

  {
    /**
     * ⑤ PAROLA DEĞİŞİMİ ÇIKIŞ GİBİ BİTER (05.10.2026, kullanıcı bulgusu).
     * Sürüm artışı jetonu geçersiz kılıyordu ama çerez duruyordu; Next.js
     * çerez değişmeyen eylemden sonra layout'u yeniden çizmediği için giriş
     * formu ESKİ MENÜNÜN içinde açıldı. Ve eylemin gönderdiği `?parola=degisti`
     * bilgisini okuyan yer yoktu.
     * Sunucu eylemi buradan çağrılamaz → kaynak taranır (son çare): YORUMSUZ
     * kod, eylemin KENDİ gövdesine daraltılmış, sıra ölçülmeden önce iki
     * parçanın VARLIĞI ayrı kapılanır (`indexOf` -1 tuzağı).
     */
    console.log("\n⑤ PAROLA DEĞİŞİMİ ÇIKIŞ GİBİ BİTER");
    const yorumsuz = (k: string) =>
      k.replace(/\r/g, "").replace(/\/\*[\s\S]*?\*\//g, "").replace(/^\s*\/\/.*$/gm, "");
    const eylem = yorumsuz(kaynakOku("src/app/parola-degistir/actions.ts"));
    const bas = eylem.indexOf("export async function parolamiDegistir(");
    const govde = bas >= 0 ? eylem.slice(bas) : "";
    const iKapat = govde.indexOf("await oturumKapat();");
    const iYonlen = govde.indexOf('redirect("/giris?parola=degisti");');
    kontrol("eylem gövdesi bulundu", bas >= 0);
    kontrol("  ...çerezi siler (`await oturumKapat();`)", iKapat >= 0);
    kontrol("  ...giriş ekranına bilgiyle döner", iYonlen >= 0);
    kontrol("  ...çerez YÖNLENDİRMEDEN ÖNCE silinir", iKapat >= 0 && iYonlen >= 0 && iKapat < iYonlen);
    const giris = yorumsuz(kaynakOku("src/app/giris/page.tsx"));
    kontrol(
      "giriş ekranı `?parola=degisti`yi okur ve bilgiyi yazar",
      /parola === "degisti" \? \([\s\S]{0,400}?t\("parolaDegistiBilgi"\)/.test(giris),
    );
    kosanBolumler.push("parola-degisimi");
  }

  /* ═══ KULLANICI SATIRI İSTEK BAŞINA BİR KEZ (K332, 11.10.2026) ═══
     Yerleşim, yetki bağlamı ve parola kapısı aynı satırı ayrı ayrı okuyordu
     (sorgu günlüğü: her sayfada 3 okuma). Geri dönerse oturum DOĞRU kalır,
     yalnız her sayfa iki gidiş-dönüş yavaşlar — kalıp ölçülür. */
  {
    const yorumsuz5 = (k: string) => k.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
    const oturum = yorumsuz5(kaynakOku("src/lib/oturum.ts"));
    const yetki = yorumsuz5(kaynakOku("src/lib/yetki/index.ts"));
    kontrol("kullanıcı satırı istek önbelleğinde (`cache`)", /export const kullaniciSatiri = cache\(\(id: string\) =>/.test(oturum));
    const govdeBas = oturum.indexOf("export async function oturumdakiKullanici(");
    const govde = govdeBas >= 0 ? oturum.slice(govdeBas, oturum.indexOf("\n}", govdeBas)) : "";
    kontrol("oturum okuması önbellekten", govde.includes("await kullaniciSatiri(govde.kullaniciId)") && !govde.includes("prisma.user.findUnique"));
    const parolaBas = yetki.indexOf("export const parolaDegismeliMi = cache(");
    const parola = parolaBas >= 0 ? yetki.slice(parolaBas, yetki.indexOf("});", parolaBas)) : "";
    kontrol("parola kapısı AYNI satırı kullanır (ek okuma yok)", parola.includes("await kullaniciSatiri(kullanici.id)") && !parola.includes("prisma.user.findUnique"));
    kosanBolumler.push("tek-okuma");
  }

  // =========================================================================
  console.log("\n7) KAYAN OTURUM — kullanıldıkça uzar, iptal bozulmaz (22.10.2026)");
  // =========================================================================
  /* Kullanıcı 22.10 gece telefonda habersiz dışarı atıldı: süre girişten
     sayılıyor, kullanılsa da uzamıyordu. Saf karar DEĞERLE, kapıdaki bağı
     kaynakla sınanır (yalnız sayfa açılışı yeniler — çıkış yarışı). */
  {
    const GUN = 24 * 60 * 60 * 1000;
    const govde = (kalan: number, surum = 7) => ({ kullaniciId: "kul-1", oturumSurumu: surum, sonGecerlilik: AN + kalan });
    kontrol("yeni jeton YENİLENMEZ (kalan tam 30 gün)", yenilenecekGovde(govde(OTURUM_SURESI_MS), AN) === null);
    kontrol("bir günden genç jeton YENİLENMEZ (günde en çok bir kez)", yenilenecekGovde(govde(OTURUM_SURESI_MS - YENILEME_ESIGI_MS + 1), AN) === null);
    const birGunluk = yenilenecekGovde(govde(OTURUM_SURESI_MS - YENILEME_ESIGI_MS), AN);
    kontrol("tam bir günlük jeton yenilenir", birGunluk !== null);
    const sonGun = yenilenecekGovde(govde(GUN / 2), AN);
    kontrol("son gündeki jeton yenilenir, süre yeniden 30 gün", sonGun?.sonGecerlilik === AN + OTURUM_SURESI_MS, sonGun);
    kontrol("  ...aynı kullanıcı", sonGun?.kullaniciId === "kul-1");
    kontrol("  ...oturum sürümü KOPYALANIR, artırılmaz (iptal bozulmaz)", sonGun?.oturumSurumu === 7);
    const yenilenmisJeton = sonGun ? await jetonUret(sonGun, SIR) : "";
    const ileride = await jetonuCoz(yenilenmisJeton, SIR, AN + 29 * GUN);
    kontrol("yenilenen jeton 29 gün sonra hâlâ geçerli (eskisi yarım günde ölürdü)", ileride?.kullaniciId === "kul-1" && ileride.oturumSurumu === 7);
    const ayar = oturumCereziAyarlari(AN + OTURUM_SURESI_MS);
    kontrol("çerez ayarları: httpOnly · lax · kök yol · bitiş", ayar.httpOnly === true && ayar.sameSite === "lax" && ayar.path === "/" && ayar.expires.getTime() === AN + OTURUM_SURESI_MS);

    const yorumsuz7 = (k: string) => k.replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
    const kapi = yorumsuz7(kaynakOku("src/proxy.ts"));
    kontrol("kapı yalnız SAYFA AÇILIŞINDA yeniler (belge isteği şartı aynı ifadede)",
      /const yeni = istek\.headers\.get\("sec-fetch-dest"\) === "document" \? yenilenecekGovde\(govde, an\) : null;/.test(kapi));
    kontrol("  ...yeni jetonu ortak çerez ayarlarıyla yazar",
      /if \(yeni\) \{\s*cevap\.cookies\.set\(OTURUM_CEREZI, await jetonUret\(yeni, sir\), oturumCereziAyarlari\(yeni\.sonGecerlilik\)\);\s*\}\s*return cevap;/.test(kapi));
    const giris = yorumsuz7(kaynakOku("src/lib/oturum.ts"));
    kontrol("giriş de AYNI çerez ayarlarını kullanır (iki yerde iki ayar yok)",
      /cerezler\.set\(OTURUM_CEREZI, jeton, oturumCereziAyarlari\(sonGecerlilik\)\);/.test(giris) && !/httpOnly:/.test(giris));
    kosanBolumler.push("kayan-oturum");
  }

  // =========================================================================
  console.log("\n8) VERİTABANI HATASI ÇIKIŞ YAPTIRMAZ (22.10.2026)");
  // =========================================================================
  /* Kullanıcı: «bir süre sonra çıkış yapıp şifre sayfasına atıyor». Yerleşim oturum
     okumasının HATASINI `.catch(() => null)` ile «kullanıcı yok» sayıyor, çerez de
     olduğu için /cikis'e yollayıp çerezi siliyordu. */
  {
    const yorumsuz8 = (k: string) => k.replace(/\{\/\*[\s\S]*?\*\/\}/g, " ").replace(/\/\*[\s\S]*?\*\//g, " ").replace(/(^|[^:"'`])\/\/[^\n]*/g, "$1");
    const duzen = yorumsuz8(kaynakOku("src/app/layout.tsx"));
    kontrol("oturum okumasının hatası YUTULMAZ (`.catch` yok)", !/oturumdakiKullanici\(\)\s*\.catch\(/.test(duzen));
    /**
     * ⚠ ÖLÇÜT 03.12.2026'DA GÜNCELLENDİ (K388) — iki satıra `!vitrin` eklendi:
     * tanıtım sayfası (`/info`) oturumu hiç okumaz ve `/cikis`'e atmaz. Eski
     * ölçüt koşulun tam hâlini arıyordu ve kırmızı yandı; kod doğruydu, ölçüt
     * eskimişti. Koruduğu söz AYNI: çerez yoksa veritabanına gidilmez; /cikis
     * yalnız çerez VAR + oturum GEÇERSİZ iken (vitrin dışında) çalışır.
     */
    kontrol("  ...çerez yoksa veritabanına gidilmez (giriş ekranı veritabanı kapalıyken de çizilir)",
      /const kullanici = oturumCerezi && !vitrin \? await oturumdakiKullanici\(\) : null;/.test(duzen));
    kontrol("  .../cikis yalnız çerez VAR + oturum GEÇERSİZ iken", (duzen.match(/redirect\("\/cikis"\)/g) ?? []).length === 1 &&
      /if \(oturumCerezi && !kullanici && !vitrin\) redirect\("\/cikis"\);/.test(duzen));
    kosanBolumler.push("veritabani-hatasi");
  }

  console.log("");
  if (kosanBolumler.length !== BOLUM_SAYISI) {
    console.log(`KOŞUM YARIM KALDI — sonuç GEÇERSİZ (${kosanBolumler.length}/${BOLUM_SAYISI})`);
    process.exit(1);
  } else if (basarisiz === 0) {
    console.log(`TÜM KONTROLLER GEÇTİ (${calisan})`);
    process.exit(0);
  } else {
    console.log(`${basarisiz} KONTROL BAŞARISIZ (${calisan} kontrol içinde)`);
    process.exit(1);
  }
}

main();
