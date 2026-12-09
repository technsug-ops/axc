/**
 * ============================================================================
 *  MUTASYON HARNESS'LERİNİN HEDEF DOSYALARI (K202 SORUN B)
 * ----------------------------------------------------------------------------
 *  ⛔ NİYE VAR: 23 mutasyon bekçisi turun %57,8'i (K202, 09.09.2026) —
 *  paralelleştirme performans için gerekliydi. Ama İKİ harness AYNI hedef
 *  dosyayı mutasyona uğratıp `finally`de geri yazıyorsa, paralel koşum
 *  YARIŞ DURUMU üretir: biri ötekinin mutantını "asıl" sanıp geri yazar —
 *  tam bugün onardığımız sıfır-bayt bozulmasının (kanal-kargo-damgasi.ts)
 *  BAŞKA bir türü, kesinti yerine eşzamanlılıkla.
 *
 *  Bu modül İKİ şeyi tek yerden sağlar:
 *  1) `gercekHedefler(harnessDosyasi)` — bir harness'in GERÇEKTE hangi
 *     dosyaları okuyup yazdığını, kaynağı TARAYARAK bulur (`readFileSync`/
 *     `writeFileSync` çağrılarının ilk argümanını takip eder — değişken adı
 *     ne olursa olsun, çünkü hedef isimlendirme harness'ten harness'e
 *     değişiyor: `GOVDE`, `KURAL`, `m.dosya` vb.)
 *  2) `SIRALI_MUTASYON_GRUP` — GERÇEK çakışmalardan BEYAN EDİLMİŞ, elle
 *     gözden geçirilmiş küme: bu npm-script adları birbirine göre SIRALI
 *     koşar, aynı dosyayı hedefliyor olabilirler.
 *
 *  ⚠ BEYAN TEK BAŞINA YETMEZ — `mutasyon-cakisma:dogrula` her koşumda GERÇEK
 *  çakışmaları yeniden tarar ve BEYANLA karşılaştırır: yarın eklenen bir
 *  harness'in undeclared bir çakışma açması SESSİZCE geçemez.
 *  _(Anayasa: "bekçi ölçütü elle tutulan liste değil, tersten kurulur" —
 *  ama BURADA liste GÜVENLİK için var, ÖLÇÜM ayrıca ona bekçilik ediyor.)_
 * ============================================================================
 */
import { readFileSync } from "node:fs";

/** npm-script adından (`xxx-mutasyon:kontrol`) harness dosya yoluna çevirir. */
export function harnessDosyaYolu(npmAdi: string): string {
  return "scripts/" + npmAdi.replace(":", "-") + ".ts";
}

export function mutasyonAdiMi(npmAdi: string): boolean {
  return /-mutasyon:kontrol$/.test(npmAdi);
}

/**
 * Bir harness dosyasının GERÇEKTE dokunduğu dosya yollarını kaynağı
 * tarayarak çıkarır. İki biçimi de yakalar:
 *   - `const GOVDE = "src/lib/x.ts"` + `readFileSync(GOVDE, ...)`
 *   - `dosya: "literal"` / `dosya: SABIT` (mutasyon nesneleri dizisinde) +
 *     `readFileSync(m.dosya, ...)` (alan erişimi — tek tek çözülemez, o
 *     yüzden TÜM `dosya:` değerleri toplanır)
 */
export function gercekHedefler(harnessYolu: string): string[] {
  const metin = readFileSync(harnessYolu, "utf8");

  const sabitler = new Map<string, string>();
  for (const m of metin.matchAll(/^const\s+([A-Za-z_]+)\s*=\s*"([^"]+)"\s*;/gm)) {
    sabitler.set(m[1]!, m[2]!);
  }

  const hedefler = new Set<string>();
  for (const m of metin.matchAll(
    /(?:readFileSync|writeFileSync|dayanikliYaz)\(\s*([A-Za-z_.]+|"[^"]+")\s*,/g,
  )) {
    const arg = m[1]!;
    if (arg.startsWith('"')) {
      hedefler.add(JSON.parse(arg));
      continue;
    }
    if (arg.includes(".")) {
      // per-mutasyon alan erişimi (örn. `m.dosya`) — dizideki TÜM dosya:
      // değerlerini topla (hangi mutasyonun hangisine denk geldiğini ayırt
      // etmiyoruz; güvenlik amaçlı taramada bu FAZLA-KAPSAMA sorun değil).
      for (const mm of metin.matchAll(/\bdosya:\s*(?:([A-Za-z_]+)|"([^"]+)")/g)) {
        if (mm[2]) hedefler.add(mm[2]);
        else if (mm[1] && sabitler.has(mm[1])) hedefler.add(sabitler.get(mm[1])!);
      }
      continue;
    }
    if (sabitler.has(arg)) hedefler.add(sabitler.get(arg)!);
  }
  return [...hedefler];
}

/**
 * Verilen npm-script adları arasında GERÇEK (kaynaktan taranmış) dosya
 * çakışmalarını bulur. Birbirine bağlı harness'leri BİRLİKTE gruplar
 * (A↔B ve B↔C çakışıyorsa, A/B/C aynı grupta — transitiflik).
 */
export function gercekCakismaGruplari(npmAdlari: string[]): string[][] {
  const hedeflerHarita = new Map<string, string[]>();
  for (const ad of npmAdlari) {
    hedeflerHarita.set(ad, gercekHedefler(harnessDosyaYolu(ad)));
  }

  // union-find
  const ebeveyn = new Map<string, string>(npmAdlari.map((a) => [a, a]));
  function bul(x: string): string {
    while (ebeveyn.get(x) !== x) x = ebeveyn.get(x)!;
    return x;
  }
  function birlestir(a: string, b: string) {
    const ka = bul(a);
    const kb = bul(b);
    if (ka !== kb) ebeveyn.set(ka, kb);
  }

  const dosyaSahipleri = new Map<string, string[]>();
  for (const ad of npmAdlari) {
    for (const dosya of hedeflerHarita.get(ad)!) {
      if (!dosyaSahipleri.has(dosya)) dosyaSahipleri.set(dosya, []);
      dosyaSahipleri.get(dosya)!.push(ad);
    }
  }
  for (const sahipler of dosyaSahipleri.values()) {
    for (let i = 1; i < sahipler.length; i++) birlestir(sahipler[0]!, sahipler[i]!);
  }

  const gruplar = new Map<string, string[]>();
  for (const ad of npmAdlari) {
    const kok = bul(ad);
    if (!gruplar.has(kok)) gruplar.set(kok, []);
    gruplar.get(kok)!.push(ad);
  }
  return [...gruplar.values()].filter((g) => g.length > 1).map((g) => g.sort());
}

/**
 * ⭐ BEYAN (K202 SORUN B, 09.09.2026 ölçümü) — GERÇEK ÇAKIŞMA GRUBU.
 *
 * Bu 7 harness aşağıdaki 4 dosyayı paylaşıyor ve bu yüzden birbirlerine
 * göre SIRALI koşar (paralel havuza girmezler):
 *   messages/tr.json           ← kare-tanisi · mal-kabul · toplu-kargo
 *   src/app/page.tsx           ← mal-kabul · panel · urun-analizi
 *   src/app/satislar/page.tsx  ← liste-hafizasi · toplu-kargo
 *   src/lib/panel.ts           ← aylik-marj · panel
 *
 * `mal-kabul` ve `panel` köprü görevi görüyor, bu yüzden tek bir bağlı
 * küme oluşuyor (transitif olarak hepsi birbirine bağlı).
 *
 * ⚠ BU LİSTE ELLE TUTULUYOR AMA KENDİ BAŞINA GÜVENİLMEZ — her koşumda
 * `mutasyon-cakisma:dogrula` gerçek taramayla karşılaştırır. Liste yanlış
 * çıkarsa (ör. yeni bir harness undeclared bir çakışma açtıysa) o bekçi
 * KIRMIZI yanar.
 */
export const SIRALI_MUTASYON_GRUP: readonly string[] = [
  /* 15.11.2026 (K379): yerlestirme ekrani artik okutulan urunun STOK ADEDINI
     ve rafin TOPLAM adedini gosteriyor. Harness bu yuzden `src/lib/stok.ts`i
     (raf toplami gövdesi) ve `src/lib/depo/yerlestirme.ts` · `src/app/
     yerlestir/actions.ts` · `src/app/yerlestir/yerlestirici.tsx` dosyalarini
     mutasyona ugratiyor. `stok.ts` neredeyse her liste/panel denetiminin
     hedefinde, yerlestirme dosyalari da `kod-cozumu` ve `okuyucu-duzeltme`
     harness'lerinin hedefinde — paralel kosarlarsa biri otekinin MUTANTINI
     "asil" sanip geri yazar ve iki olcum birden sessizce anlamsizlasir.
     ⚠ Bedeli olculdu ve kucuk: bekci 3 sn, tur 17 mutasyonla ~1 dk. */
  "depo-formu-mutasyon:kontrol",
  /* 12.11.2026 (K378): maliyeti bilinmeyen partiye maliyet girme yolu acildi.
     Harness DORT dosyayi mutasyona ugratiyor: `messages/tr.json` (uyari eylem
     metni) · `src/app/kart/[variantId]/page.tsx` (karttaki yeni kapi) ·
     `src/app/satislar/[id]/parti-maliyet-duzelt.tsx` · `src/app/stok/
     parti-maliyet-actions.ts`. Sozluk neredeyse her harness'in hedefinde, kart
     sayfasi da kart/panel denetimleriyle ayni kumede. Paralel kosarlarsa biri
     otekinin MUTANTINI "asil" sanip geri yazar ve iki olcum birden sessizce
     anlamsizlasir — hata vermeden.
     ⚠ Bu beyan da sonradan degil, push kapisinda ZORLANDI: olcum yazilmamis
     beyani kirmizi yakti. */
  "parti-maliyeti-mutasyon:kontrol",
  /* 10.11.2026 (K376): satisin parti bagini degistirme ekrani `satis
     detayina` eklendi, bu yuzden harness `src/app/satislar/[id]/page.tsx`i
     mutasyona ugratiyor — AYNI dosyayi `kargo-kaynagi-mutasyon:kontrol` ve
     `liste-hafizasi-mutasyon:kontrol` da hedefliyor; ikincisi
     `src/app/satislar/page.tsx` uzerinden buyuk bagli kumeye kopru oluyor.
     Paralel kosarlarsa birbirinin mutasyonunu ezerler (sessiz yaris). */
  "parti-bagi-degisimi-mutasyon:kontrol",
  /* 08.11.2026 (K374): vitrin ayri statik siteden uygulamanin icine tasindi
     (`/info`). Harness artik `src/proxy.ts` (kapi) ve `messages/tr.json`
     (beyan metni) dosyalarini mutasyona ugratiyor — ikisi de baska
     harness'lerin hedefinde. Paralel kosarlarsa birbirinin mutasyonunu
     ezerler ve iki olcum birden sessizce anlamsizlasir. */
  "tanitim-mutasyon:kontrol",
  /* 09.12.2026 (K389): kopya kapanması `src/lib/prisma.ts` ve `src/lib/havuz-onarimi.ts`
     dosyalarını mutasyona uğratıyor — `uyari-cron-mutasyon:kontrol` da prisma.ts'i
     hedefliyor. Paralel koşsalardı birbirinin mutasyonunu ezerlerdi (sessiz yarış). */
  "kopya-yenileme-mutasyon:kontrol",
  /* 08.11.2026 (K373): deneme maliyeti düzeltmesi tarife aynasını da aynı
     gövdeye bağladı (İlke #10), bu yüzden harness artık
     `src/app/ayarlar/tarife/[id]/eylemler.ts` dosyasını da mutasyona
     uğratıyor — `teklif-tanima-mutasyon:kontrol` de AYNI dosyayı hedefliyor.
     Paralel koşsalardı birbirinin mutasyonunu ezerlerdi (sessiz yarış). */
  "simulasyon-mutasyon:kontrol",
  /* 06.11.2026 (K371): ORTAK diyalog bileşenlerini (`alert-dialog.tsx` ·
     `dialog.tsx`) bozar — bu ikisini neredeyse her ekran dosyası içeri alır,
     ayrıca satış onayı, buybox penceresi ve aranabilir seçim dosyalarına
     dokunur; liste/panel/kart denetimleriyle aynı kümeye düşüyor. */
  "diyalog-boyu-mutasyon:kontrol",
  /* 17.10.2026 (K344): grafik penceresi artık kaynak bağlantısını da bozar —
     liste-suzgeci + satış listesi + kart grafikleri; liste ve kart denetimleriyle aynı dosyalar. */
  "grafik-nokta-mutasyon:kontrol",
  /* 15.10.2026: gece turu GitHub geçişi — `scripts/gece-turu.ts`i tur-secimi denetimiyle birlikte bozar. */
  "gece-turu-sonuc-mutasyon:kontrol",
  "tur-secimi-mutasyon:kontrol",
  /* 15.10.2026: okuma sinyali + kasa sesi — paketleyici ve kök yerleşimi (layout) bozar;
     paketleme denetimiyle aynı dosya, layout üzerinden büyük kümeye bağlanır. */
  "okuma-sinyali-mutasyon:kontrol",
  "paketleme-mutasyon:kontrol",
  /* 07.10.2026: ürün listesi + kanal yazıcıları + N11 betiği — n11-listeleme,
     kdv-uyusmazligi ve vitrin denetimleriyle aynı dosyaları bozar. */
  "ilan-adresi-mutasyon:kontrol",
  /* 09.10.2026: satış/alım listesi + liste-suzgeci + Excel listesi + liste kartı — liste denetimleriyle aynı dosyalar. */
  "iptal-gorunurluk-mutasyon:kontrol",
  /* 09.10.2026: panel-bi + ürünler sayfası + Excel listesi — panel ve liste denetimleriyle aynı dosyalar. */
  "abc-listesi-mutasyon:kontrol",
  /* 07.10.2026: ürün listesi + Excel listesi + stok gövdesi — ilan-adresi ve liste denetimleriyle aynı dosyalar. */
  "stok-suzgeci-mutasyon:kontrol",
  /* 07.10.2026: layout.tsx (başlık betiği) + globals.css + tema-secici — panel ve kabuk denetimleriyle aynı dosyalar. */
  "kisisel-tema-mutasyon:kontrol",
  /* 11.10.2026 (K332): panel (`page.tsx`) + iş zekası (`panel-bi.tsx`) — panel, abc-listesi ve vitrin denetimleriyle aynı dosyalar. */
  "kisa-onbellek-mutasyon:kontrol",
  "aylik-marj-mutasyon:kontrol",
  /**
   * K236 (22.09.2026) — `kamera` ve `kare-tanisi` İKİSİ DE
   * `src/components/barkod-okuyucu.tsx`i mutasyona uğratıyor: `kamera`
   * tarama hâli satırının ÇİZİLDİĞİNİ, `kare-tanisi` kare çözümünün
   * bağlarını sınıyor. Paralel koşsalardı biri ötekinin MUTANTINI "asıl"
   * sanıp geri yazardı ve bozulma SESSİZ olurdu.
   * ⚠ Bekçi bunu push kapısında yakaladı — beyan sonradan yazılmadı,
   * ölçüm zorladı. Liste elle tutuluyor ama her koşumda gerçek taramayla
   * karşılaştırılıyor.
   */
  "kamera-mutasyon:kontrol",
  "kare-tanisi-mutasyon:kontrol",
  /*
   * K368 (02.11.2026): bitmis tarife/teklif penceresi — `tarife-eslesme.ts` +
   * `fiyatlama/simulasyon.ts` + Buybox fiyat penceresini bozar. Fiyat motoru
   * (`simulasyon.ts`) kupon · kart-analizi · parti-secimi gibi uyelerle,
   * pencere ise buybox ailesiyle ortak; paralel kossalardi biri otekinin
   * MUTANTINI "asil" sanip geri yazardi. Bekci push kapisinda yakaladi.
   */
  "bitmis-tarife-mutasyon:kontrol",
  /*
   * K369 (04.11.2026): kart panosu ve kart sayfasi `kart-analizi-mutasyon`,
   * `urun-analizi-mutasyon` ve `satir-karti-mutasyon` ile ORTAK; saf govde
   * (`urun-karti.ts`) ise daha genis bir aileyle. Paralel kossalardi biri
   * otekinin MUTANTINI asil sanip geri yazardi.
   */
  "bos-donem-mutasyon:kontrol",
  "liste-hafizasi-mutasyon:kontrol",
  "mal-kabul-mutasyon:kontrol",
  "panel-mutasyon:kontrol",
  "toplu-kargo-mutasyon:kontrol",
  "urun-analizi-mutasyon:kontrol",
  /**
   * K226 — İKİSİ DE `src/lib/komisyon/yukle.ts`i mutasyona uğratıyor:
   * `tablo-oku` okuma kapısının çağrıldığını, `teklif-tanima` kampanya
   * tanımasının o dosyadaki bağını sınıyor. Paralel koşsalardı biri
   * ötekinin MUTANTINI "asıl" sanıp geri yazardı — ve bozulma sessiz
   * olurdu. Bekçi bunu push kapısında yakaladı; liste elle tutuluyor ama
   * gerçek taramayla her koşumda karşılaştırılıyor.
   */
  "tablo-oku-mutasyon:kontrol",
  "teklif-tanima-mutasyon:kontrol",
  /**
   * K195-② (02.10.2026) — `teslim-durumu` artık PANEL sayfasını
   * (`src/app/page.tsx`: kutucuk sayıları ve adresleri) ve
   * `liste-suzgeci.ts`i (teslim ekseni) mutasyona uğratıyor; ikisine de
   * `panel` · `kargosuz` ve başka üyeler dokunuyor. Bekçi push öncesi
   * yakaladı.
   */
  "teslim-durumu-mutasyon:kontrol",
  /** 02.10.2026 — `iade-kdv` `src/lib/iade.ts`i mutasyona uğratıyor; `iade-duzenle` ve `iade-gecerli` de aynı dosyaya dokunuyor. */
  "iade-kdv-mutasyon:kontrol",
  /** 02.10.2026 — `urun-aktiflik` `src/app/urunler/actions.ts`i mutasyona uğratıyor; `kod-cozumu` · `marka-kodu` da aynı dosyaya dokunuyor. */
  "urun-aktiflik-mutasyon:kontrol",
  /**
   * K314 (02.10.2026) — `aktarilan-siparis` `src/lib/stok.ts` ve
   * `src/lib/satis.ts`i mutasyona uğratıyor: `parti-secimi` stok.ts'e,
   * `donem` satis.ts'e dokunuyor. ⛔ Push turunda paralel koştular ve bir
   * mutant (`ILK CEKIM GUNU KAPISI YOK`) stok.ts'te KALDI; parti-secimi'nin
   * 4 «kaçan» mutasyonu da bu yarıştan doğdu. Çakışma bekçisi yakaladı.
   */
  "aktarilan-siparis-mutasyon:kontrol",
  "parti-secimi-mutasyon:kontrol",
  "donem-mutasyon:kontrol",
  /**
   * K367 (02.11.2026) — `donem-varsayilani` PANEL sayfasini
   * (`src/app/page.tsx`), ortak suzgec cubugunu ve `src/lib/suzgec.ts`i
   * mutasyona ugratiyor: varsayilan donemin adrese YAZILMADIGINI siniyor.
   * Ayni dosyalara `panel` · `kargosuz` · `abc-listesi` · `kisa-onbellek` ·
   * `teslim-durumu` ve baskalari da dokunuyor — paralel kossalardi biri
   * otekinin MUTANTINI "asil" sanip geri yazardi.
   */
  "donem-varsayilani-mutasyon:kontrol",
  /**
   * K243 (23.09.2026) — `kargo-kaynagi` artık SATIŞ DETAY ekranını da
   * mutasyona uğratıyor (`satislar/[id]/page.tsx`): desi ve kanal kargo
   * firması satırlarının ÇİZİLDİĞİNİ sınıyor. O dosyaya yukarıdaki grubun
   * birçok üyesi de dokunuyor — paralel koşarlarsa biri ötekinin MUTANTINI
   * "asıl" sanıp geri yazardı.
   */
  "kargo-kaynagi-mutasyon:kontrol",
  /**
   * K243 — İKİSİ DE `scripts/canli-hb-ice-aktar.ts`i mutasyona uğratıyor:
   * `ice-aktarma` geri doldurma SEÇİMİNİ, `kargo-damgasi` kargo/teslim
   * damgalarını sınıyor. Bekçi bunu ilk koşumda yakaladı — beyan sonradan
   * hatırlanmadı, ölçüm zorladı.
   */
  "ice-aktarma-mutasyon:kontrol",
  "kargo-damgasi-mutasyon:kontrol",
  /**
   * K244 (23.09.2026) — `vitrin` harness'i PANELİ (`src/app/page.tsx`)
   * mutasyona uğratıyor: dökümün paneli terk ettiğini ve şerhin çizildiğini
   * sınıyor. Panele dokunan öteki harness'lerle paralel koşarsa biri
   * ötekinin MUTANTINI "asıl" sanıp geri yazar.
   */
  "vitrin-mutasyon:kontrol",
  /**
   * K329 (10.10.2026) — `yayin-boslugu` uyarı toplayıcısını (`uyari/topla.ts`)
   * mutasyona uğratıyor; o dosyaya dokunan öteki harness'lerle paralel
   * koşarsa biri ötekinin MUTANTINI asıl sanıp geri yazar.
   * `mutasyon-cakisma:dogrula` push turunda yakaladı.
   */
  "yayin-boslugu-mutasyon:kontrol",
  /**
   * K330 (10.10.2026) — `kart-analizi` kart sayfasını, resim kurallarını ve N11
   * senkronunu mutasyona uğratıyor; `kart-partileri` · `stok-siralama` ·
   * `urun-gorseli` aynı dosyalara dokunuyor.
   */
  "kart-analizi-mutasyon:kontrol",
  /** K330 — `kart-analizi` N11 senkronuna da dokunuyor → N11 harness'i sıraya girer. */
  "n11-listeleme-mutasyon:kontrol",
  /** K330-③ — `kutu-bicimi` temayı (`globals.css`), liste kartını ve hakediş/iade/nakit ekranlarını mutasyona uğratıyor. */
  "kutu-bicimi-mutasyon:kontrol",
  /**
   * K273 (25.09.2026) — `urun-gorseli` ortak liste bileşenini (`liste-karti.tsx`)
   * ve `/stok` sayfasını mutasyona uğratıyor. `satir-karti` aynı kartı,
   * `stok-siralama` aynı sayfayı hedefliyor; üçü paralel koşsa biri ötekinin
   * MUTANTINI asıl sanıp geri yazabilirdi. Beyan unutulmuştu —
   * `mutasyon-cakisma:dogrula` push turunda yakaladı.
   */
  "satir-karti-mutasyon:kontrol",
  "stok-siralama-mutasyon:kontrol",
  "urun-gorseli-mutasyon:kontrol",
  /**
   * K283 (26.09.2026) — `kategori-eslesme` Trendyol listeleme senkronunu
   * (`urun-gorseli` ile ortak) ve uyarı toplayıcısını (`uyari-cron` ile ortak)
   * mutasyona uğratıyor; paralel koşsalar biri ötekinin mutantını asıl sanırdı.
   */
  "kategori-eslesme-mutasyon:kontrol",
  "uyari-cron-mutasyon:kontrol",
  /**
   * K284 (26.09.2026) — `supheli-urun` Ürünler listesindeki şüpheli
   * bağlantısını (`src/app/urunler/page.tsx`) mutasyona uğratıyor; aynı dosyayı
   * `kod-cozumu` da bozuyor. Paralel koşsalar biri ötekinin mutantını asıl
   * sanıp geri yazardı. ⚠ Beyan ölçümle zorlandı (`mutasyon-cakisma:dogrula`).
   */
  "kod-cozumu-mutasyon:kontrol",
  "supheli-urun-mutasyon:kontrol",
  /**
   * K285 (26.09.2026) — `marka-kodu` ürün kaydını (`src/app/urunler/actions.ts`,
   * `kod-cozumu` ile ortak) ve dışa aktarma listesini (`listeler.ts`,
   * `supheli-urun` ile ortak) mutasyona uğratıyor. ⚠ Ölçümle zorlandı.
   */
  "marka-kodu-mutasyon:kontrol",
  /**
   * K286 (26.09.2026) — `sku-onizleme` dışa aktarma listesini (`listeler.ts`,
   * `supheli-urun` ve `marka-kodu` ile ortak) mutasyona uğratıyor. ⚠ Ölçümle zorlandı.
   */
  "sku-onizleme-mutasyon:kontrol",
  /**
   * K287 (27.09.2026) — `eski-kod` ortak kod kuralını (`varyant-arama-kurali.ts`),
   * ürün formunu, önizleme gövdesini ve yedek listesini mutasyona uğratıyor —
   * sıralı gruptaki pek çok harness'le ortak dosyalar. ⚠ Ölçümle zorlandı.
   */
  "eski-kod-mutasyon:kontrol",
  /**
   * K288 (27.09.2026) — `marka-yukleme` Markalar ve SKU önizlemesi ekranlarını
   * (`marka-kodu` · `sku-onizleme` ile ortak) mutasyona uğratıyor. ⚠ Ölçümle zorlandı.
   */
  "marka-yukleme-mutasyon:kontrol",
  /**
   * K289 (27.09.2026) — `liste-aramasi` hakediş sayfasını (`hakedis-ozeti` ile
   * ortak) ve dışa aktarma listesini (`listeler.ts`) mutasyona uğratıyor;
   * `hakedis-ozeti` bu yüzden ilk kez bir çakışma kümesine girdi. ⚠ Ölçümle zorlandı.
   */
  "liste-aramasi-mutasyon:kontrol",
  "hakedis-ozeti-mutasyon:kontrol",
  /**
   * K298 (28.09.2026) — `tarife-eslesme` ve `teklif-tanima` İKİSİ DE
   * `src/lib/komisyon/tarife-eslesme.ts`i mutasyona uğratıyor (eşleşme kuralı
   * `tarife-yaz.ts`ten ortak gövdeye çıkınca `teklif-tanima`nın çapaları da oraya
   * taşındı). ⚠ Push kapısında ölçümle zorlandı.
   */
  "tarife-eslesme-mutasyon:kontrol",
  /**
   * K300 (28.09.2026) — `okuyucu-duzeltme` arama kuralını, `/okut` ve
   * `/yerlestir` eylemlerini ve raf aramasını mutasyona uğratıyor; hepsi başka
   * denetimlerle ortak (`eski-kod` · `paketleme` · `kod-cozumu` · `liste-aramasi`).
   */
  "okuyucu-duzeltme-mutasyon:kontrol",
  /**
   * K302 (28.09.2026) — `urun-arama` Ürünler ekranını (`kategori-eslesme` ·
   * `supheli-urun` · `kod-cozumu` ile ortak) ve dışa aktarma listesini
   * (`liste-aramasi` · `sku-onizleme` ile ortak) mutasyona uğratıyor.
   */
  "urun-arama-mutasyon:kontrol",
  /**
   * K304 (28.09.2026) — `finansman` nakit takvimi verisini (`panel` ile ortak)
   * ve yetki tohumunu mutasyona uğratıyor.
   */
  "finansman-mutasyon:kontrol",
  /**
   * K305 (29.09.2026) — `kart-iadesi` nakit takvimi verisini, panel kart
   * özetini ve rapor gövdesini mutasyona uğratıyor (panel · finansman ile ortak).
   */
  "kart-iadesi-mutasyon:kontrol",
  /**
   * K112b (30.09.2026) — `ty-sayfa-gezici` TY sipariş içe aktarmasını
   * (`canli-ty-ice-aktar.ts`, içe aktarma harness'leriyle ortak) ve ortak
   * TY istemcisini mutasyona uğratıyor.
   */
  "ty-sayfa-gezici-mutasyon:kontrol",
  /**
   * K44 (30.09.2026) — `iade-duzenle` ve `iade-gecerli` İKİSİ DE
   * `src/lib/iade.ts`i mutasyona uğratıyor (para gövdesi · önceki iade süzgeci).
   */
  "iade-duzenle-mutasyon:kontrol",
  "iade-gecerli-mutasyon:kontrol",
  /**
   * K19-② (30.09.2026) — `kupon` sözlüğü (`messages/tr.json`, birçok
   * harness'le ortak) ve fiyat deneme ekranını mutasyona uğratıyor.
   */
  "kupon-mutasyon:kontrol",
  /**
   * K309 (30.09.2026) — `alim-maliyeti` alım eylemlerini ve mal kabulü
   * (içe aktarma · mal kabul harness'leriyle ortak) mutasyona uğratıyor.
   */
  "alim-maliyeti-mutasyon:kontrol",
  /**
   * 30.09.2026 — `kdv-uyusmazligi` çan toplayıcısını (`uyari/topla.ts`, uyarı
   * harness'leriyle ortak), listeleme yazıcısını ve kanal SKU ekranını
   * mutasyona uğratıyor.
   */
  "kdv-uyusmazligi-mutasyon:kontrol",
  /**
   * 30.09.2026 — `tazminat` artık kart iadesi veri gövdesini
   * (`kart-iadesi-veri.ts`, kart-iadesi harness'iyle ortak) de mutasyona uğratıyor.
   */
  "tazminat-mutasyon:kontrol",
  /**
   * K141 (30.09.2026) — `kargosuz` paneli, raporu, satış listesini ve süzgeç
   * gövdesini mutasyona uğratıyor (panel · süzgeç harness'leriyle ortak).
   */
  "kargosuz-mutasyon:kontrol",
  /**
   * K318 (04.10.2026) — `uygulama-adi` adın okunduğu ortak dosyaları
   * mutasyona uğratıyor: `layout.tsx` · `app-sidebar.tsx` · `giris/page.tsx`
   * · `oturum-imza.ts` · `messages/tr.json` · `public/sw.js` · `uygulama.ts`.
   * İlk turda paralel havuza düştü ve `mutasyon-cakisma` yakaladı.
   */
  "uygulama-adi-mutasyon:kontrol",
];
