import { KullanimIzi } from "@/components/kullanim-izi";
import { cookies, headers } from "next/headers";
import { redirect } from "next/navigation";
import type { Metadata } from "next";
import "./globals.css";
import Link from "@/components/niyetli-baglanti";
import { Rubik } from "next/font/google";
import { BookOpen, Home } from "lucide-react";
import { NextIntlClientProvider } from "next-intl";
import { getLocale, getTranslations } from "next-intl/server";

import { cn } from "@/lib/utils";
import { AltCubuk } from "@/components/alt-cubuk";
import { AppSidebar } from "@/components/app-sidebar";
import { BasariBildirimi } from "@/components/basari-bildirimi";
import {
  SidebarInset,
  SidebarProvider,
  SidebarTrigger,
} from "@/components/ui/sidebar";
import { Button } from "@/components/ui/button";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { OTURUM_CEREZI } from "@/lib/oturum-imza";
import { oturumdakiKullanici } from "@/lib/oturum";
import { menuDuzeni } from "@/lib/menu/okuma";
import { yetkiBaglami } from "@/lib/yetki";
import { BildirButonu } from "@/components/bildir-butonu";
import { SwKayit } from "@/components/sw-kayit";
import { TemaSecici } from "@/components/tema-secici";
import { KABUK_RENKLERI, KISISEL_ANAHTARI, TEMA_ANAHTARI } from "@/lib/marka/renkler";
import { DEGER_DESENI_KAYNAGI, KISISEL_DEGISKENLERI } from "@/lib/marka/kisisel-tema";
import { UyariCani } from "@/components/uyari-cani";
import { KasaSesi } from "@/components/kasa-sesi";
import { UYGULAMA } from "@/lib/uygulama";
import { CikisButonu } from "@/components/cikis-butonu";
import { HedefDugmesi } from "@/components/hedef-dugmesi";
import { ORTAK_ACILIS_SAYFASI, ortakKipindeMi } from "@/lib/ortaklik/ortak-kipi";
import { vitrinMi } from "@/lib/vitrin-kabugu";

/* Yazı: Rubik — Algoritmo referansının metrikleri (Halil'in analizi bölüm 2.2,
   8.1; Türkçe karakterler tam). Başlık aynı aile, kalınlıkla ayrışır. */
const govde = Rubik({ subsets: ["latin", "latin-ext"], weight: ["400", "500", "600", "700"], variable: "--font-sans" });

/**
 * ⚠ TEMA REACT'TEN ÖNCE UYGULANIR — yoksa sayfa bir kare AÇIK temada
 * çizilir, sonra karanlığa atlar (FOUC). Bu betik `<head>` içinde, hiçbir
 * şey boyanmadan koşar.
 *
 * ⚠ `try/catch` ŞART: gizli sekmede `localStorage` erişimi HATA FIRLATIR
 * (yalnız boş dönmez). Yakalanmazsa betik ölür ve tema hiç uygulanmaz.
 *
 * ⚠ VARSAYILAN KOBALT, ama cihaz karanlık istiyorsa GECE ile açılır:
 * kullanıcı hiç seçim yapmadıysa sistemin tercihi bir cevaptır, "hiç
 * cevap yok" değildir.
 *
 * ⚠ `.dark` SINIFI DA EKLENİR: durum renklerinin (`lib/renkler.ts`) koyu
 * varyantları Tailwind'in `dark:` önekiyle yazılı ve o önek `.dark`
 * atasına bakıyor. Yalnız `data-tema` yazsaydık yüzeyler kararır, yeşil
 * ve kırmızı rozetler açık tema tonunda kalırdı.
 *
 * ⚠ TELEFONUN SİSTEM ÇUBUĞU DA BURADA BOYANIR. PWA olarak açıldığında
 * üstteki saat/pil şeridi `<meta name="theme-color">` rengini alır. React
 * bunu sonra düzeltseydi kullanıcı her açılışta bir kare YANLIŞ renk
 * görürdü — koyu temada parlak mavi bir şerit. Meta etiketi betiğin
 * HEMEN ÜSTÜNDE duruyor ki betik onu bulabilsin.
 */
/**
 * ⚠ ÜÇÜNCÜ TEMA BURAYA DA YAZILIR (24.08.2026). Bu betik React yüklenmeden
 * ÖNCE koşuyor ve temayı `<html>`e basıyor. Adı tanımasaydı kağıt teması
 * seçili bir kullanıcı her açılışta kobalt görürdü — seçim kaydedilmiş
 * ama uygulanmamış olurdu.
 *
 * ⚠ KABUK RENGİ DE ÜÇE ÇIKTI: telefonun sistem çubuğu bu etiketten
 * okunuyor; eksik kalsaydı kağıt temasında çubuk lacivert kalırdı.
 */
const KABUK_JSON = JSON.stringify(KABUK_RENKLERI);
/**
 * ⚠ KİŞİSEL TEMA (07.10.2026): betik HESAPLAMAZ, yalnız UYGULAR. Değişkenler
 * `lib/marka/kisisel-tema.ts`te türetilip depolamaya hazır yazılır; burada izin
 * listesindeki adlar ve desene uyan değerler `<html>`e basılır. Hesabın ikinci
 * bir kopyası (dize içinde) olsaydı iki yer ayrışırdı. Kayıtlı «gece»/«pembe»
 * (kaldırıldı) tanınmaz ve Kobalt'a düşer; koyu sistem tercihi artık tema seçmez.
 */
const TEMA_BETIGI = `(function(){var g=${KABUK_JSON};try{var t=localStorage.getItem(${JSON.stringify(TEMA_ANAHTARI)});if(!g[t]){t="kobalt";}var k=document.documentElement;k.setAttribute("data-tema",t);if(t==="kisisel"){var o=JSON.parse(localStorage.getItem(${JSON.stringify(KISISEL_ANAHTARI)})||"null");var d=o&&o.degiskenler;var a=${JSON.stringify(KISISEL_DEGISKENLERI)};var r=new RegExp(${JSON.stringify(DEGER_DESENI_KAYNAGI)});if(d){for(var i=0;i<a.length;i++){var v=d[a[i]];if(typeof v==="string"&&r.test(v)){k.style.setProperty(a[i],v);}}}}var m=document.querySelector('meta[name="theme-color"]');if(m){m.setAttribute("content",g[t]);}}catch(e){}})();`;

/**
 * Sekme başlıkları tek yerden yönetiliyor: alt sayfalar sadece kendi
 * başlığını yazar ("Ürünler"), uygulama adını şablon ekler.
 * Açıklama sözlükten gelir — ürün ADI çevrilmez, sloganı çevrilir.
 */
export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Uygulama");

  return {
    title: {
      default: UYGULAMA.ad,
      template: `%s — ${UYGULAMA.ad}`,
    },
    description: t("slogan"),
    /** Arama motorlarına kapalı (bkz. `app/robots.ts`) — sayfa başlığında da söylenir. */
    robots: { index: false, follow: false },

    /**
     * ⚠ iOS MANİFESTİ OKUMAZ. iPhone'da "Ana Ekrana Ekle" davranışı bu üç
     * etiketten gelir; manifest'teki `display: "standalone"` iOS'ta hiçbir
     * şey yapmaz. Bunlar olmadan kısayol Safari'yi adres çubuğuyla açar ve
     * kullanıcı "kurulmamış" sanır.
     */
    appleWebApp: {
      capable: true,
      title: UYGULAMA.ad,
      /* `default`: sistem çubuğu kendi rengini korur ve yazısı okunur
         kalır. `black-translucent` içeriği çubuğun ALTINA sokar ve üst
         çubuğumuz saatin arkasında kalırdı. */
      statusBarStyle: "default",
    },
  };
}

/**
 * ⚠ TİP ELLE YAZILDI — `LayoutProps<"/">` KULLANILMIYOR (30.08.2026).
 *
 * `LayoutProps` Next'in `.next/types` altına ÜRETTİĞİ bir tiptir. Kullanınca
 * `tsc --noEmit` üretilmiş yapıya BAĞIMLI hâle geliyordu: ölçüldü, `.next`
 * silinince bekçi turu 63/64'e düşüyor ve düşen tek şey `tsc:dogrula` oluyor.
 * Yani temiz bir klonda tur, bir `build`/`dev` koşulmadan kırmızı yanardı —
 * ve sebebi koddaki bir hata değil, eksik bir çıktı olurdu.
 *
 * ⭐ ÇARE BELGELEMEK DEĞİL, BAĞIMLILIĞI KALDIRMAK: kök yerleşim yalnız
 * `children` alıyor ve bu tip bir satırla yazılabiliyor. Depoda başka
 * üretilmiş tip kullanımı YOK (tarandı).
 */
export default async function RootLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  const dil = await getLocale();
  const ortak = await getTranslations("Ortak");

  /**
   * İKİNCİ KAPI — İPTAL EDİLMİŞ OTURUMLAR.
   *
   * `proxy.ts` jetonun imzasına ve süresine bakar; veritabanına bakamaz
   * (her istekte çalışıyor). İptal buradan işler: kullanıcı pasife
   * alındıysa ya da parola değiştiği için `sessionVersion` arttıysa,
   * jeton hâlâ geçerli imzalı olsa bile içeri alınmaz.
   *
   * Çerez VARSA ama kullanıcı çözülemiyorsa → çerezi silen /cikis yoluna
   * gidilir. Çerez YOKSA hiçbir şey yapılmaz; giriş ekranı böyle çizilir
   * ve sonsuz yönlendirme oluşmaz.
   */
  const cerezler = await cookies();
  const oturumCerezi = cerezler.get(OTURUM_CEREZI)?.value;
  /*
   * ⛔ VERİTABANI HATASI «OTURUM YOK» DEĞİLDİR (kullanıcı 22.10.2026: «bir süre
   * sonra çıkış yapıp şifre sayfasına atıyor»). Eskiden `.catch(() => null)`
   * vardı: veritabanı bir an yanıt vermeyince (soğuk başlangıç · bağlantı
   * zaman aşımı) okuma HATASI «kullanıcı yok» sayılıyor, çerez de olduğu için
   * aşağıdaki satır /cikis'e yollayıp çerezi SİLİYORDU — geçici yavaşlık
   * kalıcı çıkışa dönüyordu. Artık:
   *   · çerez YOKSA veritabanına hiç gidilmez → giriş ekranı veritabanı
   *     kapalıyken de çizilir (30.08 vakasının sözü korunuyor);
   *   · çerez VARSA hata YUTULMAZ → kök hata ekranı «veritabanına
   *     ulaşılamıyor · tekrar dene» der, oturum yerinde kalır.
   * /cikis yalnız GERÇEKTEN geçersiz oturumda (null) çalışır.
   */
  /**
   * K388 — VİTRİN (`/info`) HERKESE AYNI ÇİZİLİR. Giriş yapmış kullanıcı da
   * tanıtım sayfasını menüsüz görür; ziyaretçinin gördüğü budur. İşareti
   * yalnız kapı koyar (`lib/vitrin-kabugu.ts`). Vitrinde oturum hiç okunmaz:
   * sayfa veritabanına gitmez ve aşağıdaki /cikis yönlendirmesi çalışmaz.
   */
  const vitrin = vitrinMi(await headers());
  const kullanici = oturumCerezi && !vitrin ? await oturumdakiKullanici() : null;

  /**
   * MENÜ DÜZENİ — SUNUCUDA ÇÖZÜLÜR (K51, 25.08.2026).
   *
   * ⚠ İSTEMCİDE ÇÖZÜLSEYDİ menü ilk boyamada varsayılan sırayla çizilir,
   * sonra kullanıcının sırasına ATLARDI: her sayfa açılışında gözle görülür
   * bir zıplama.
   *
   * ⚠ HATA MENÜYÜ DÜŞÜREMEZ — `menuDuzeni` kendi içinde geri çekiliyor ve
   * varsayılan düzenle dönüyor. Menü her sayfada çiziliyor; bir okuma
   * hatasının bütün uygulamayı 500'e düşürmesi kabul edilemez.
   */
  const baglam = kullanici ? await yetkiBaglami().catch(() => null) : null;
  const duzen = await menuDuzeni(baglam?.companyId ?? null);

  if (oturumCerezi && !kullanici && !vitrin) redirect("/cikis");

  /**
   * GİRİŞ YAPMAMIŞ KULLANICIYA KABUK GÖSTERİLMEZ.
   *
   * Menü, uygulamanın tüm yapısını (hangi ekranlar var, neler yönetiliyor)
   * ele verir. Giriş ekranında görünmesi hem bilgi sızdırır hem de kırık
   * durur: tıklanan her başlık aynı ekrana geri atardı.
   * _Kullanıcı 10.08.2026'da canlıda fark etti._
   */
  if (!kullanici) {
    return (
      <html
        lang={dil}
        className={cn("font-sans", govde.variable)}
        /* Tema betiği `data-tema` ve `.dark` ekliyor; sunucu çıktısıyla
           istemci ilk karesi bu yüzden AYRIŞIR ve bu beklenen hâldir. */
        suppressHydrationWarning
      >
        <head>
          {/* ⚠ BETİKTEN ÖNCE: yukarıdaki betik bu etiketi arayıp içeriğini
              temaya göre değiştiriyor. Sonra gelseydi bulamazdı. */}
          <meta name="theme-color" content={KABUK_RENKLERI.kobalt} />
          {/*
            ⚠ ESKİ iOS ETİKETİ — ELLE, ÇÜNKÜ NEXT BASMIYOR.

            `appleWebApp.capable` yalnız YENİ standardı basıyor
            (`mobile-web-app-capable`; ölçüldü:
            `node_modules/next/dist/lib/metadata/metadata.js:606`). Safari o
            adı geç tanıdı; ondan önceki sürümler SADECE aşağıdaki eski ada
            bakar ve bulamazsa kısayolu ADRES ÇUBUĞUYLA açar — yani "kurulmuş"
            görünmez.

            ⚠ BU YOL ÖLÇÜLMEDİ: elde iPhone yok (Halil testi 22.08.2026,
            madde 4 "denenemedi"). Etiketin kendisi bir iddia değil sigorta:
            gerekmediği sürümde etkisiz, gerektiği sürümde tek çare. Bir
            iPhone eline geçtiğinde ölçülecek (bkz. BEKLEYENLER → K30).
          */}
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <script dangerouslySetInnerHTML={{ __html: TEMA_BETIGI }} />
        </head>
        <body>
          {/* ⚠ GİRİŞ EKRANINDA DA KAYIT YAPILIR. Kullanıcı uygulamayı
              telefona kurmadan önce zaten giriş ekranını görüyor; kayıt
              yalnız içeride yapılsaydı "kur" teklifi ilk girişten sonra
              çıkardı ve çoğu kişi o anı kaçırırdı. Servis çalışanı veri
              taşımadığı için burada olması bir şey sızdırmaz. */}
          <SwKayit />
          <NextIntlClientProvider>{children}</NextIntlClientProvider>
        </body>
      </html>
    );
  }

  /**
   * K347 · 5 — ORTAK KİPİ KABUĞU. Dış ortağa yan menü (uygulamanın bütün yapısı), uyarı çanı
   * (firmanın uyarıları) ve alt çubuk ÇİZİLMEZ; yalnız kendi hesabı, parola ve çıkış.
   * Sayfaların kendi kapıları (sayfaIzni/sayfaGirisi) ayrıca kapalıdır — kabuk İKİNCİ kat.
   */
  if (baglam && ortakKipindeMi(baglam.izinler)) {
    const to = await getTranslations("Ortaklik");
    return (
      <html lang={dil} className={cn("font-sans", govde.variable)} suppressHydrationWarning>
        <head>
          <meta name="theme-color" content={KABUK_RENKLERI.kobalt} />
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <script dangerouslySetInnerHTML={{ __html: TEMA_BETIGI }} />
        </head>
        <body>
          <SwKayit />
          <NextIntlClientProvider>
            <header data-kabuk="ortak" className="bg-background sticky top-0 z-10 flex min-h-14 flex-wrap items-center gap-3 border-b px-3 py-2 md:px-4 print:hidden">
              <span className="font-semibold">{UYGULAMA.ad}</span>
              <Link href={ORTAK_ACILIS_SAYFASI} className="text-primary hover:text-primary/80 inline-flex min-h-11 items-center text-sm">{to("kabukHesabim")}</Link>
              <Link href="/parola-degistir" className="text-primary hover:text-primary/80 inline-flex min-h-11 items-center text-sm">{to("kabukParola")}</Link>
              <span className="ml-auto"><CikisButonu eposta={kullanici.email} /></span>
            </header>
            <main className="min-w-0 p-3 md:p-6">{children}</main>
          </NextIntlClientProvider>
        </body>
      </html>
    );
  }

  return (
    <html
        lang={dil}
        className={cn("font-sans", govde.variable)}
        /* Tema betiği `data-tema` ve `.dark` ekliyor; sunucu çıktısıyla
           istemci ilk karesi bu yüzden AYRIŞIR ve bu beklenen hâldir. */
        suppressHydrationWarning
      >
        <head>
          {/* ⚠ BETİKTEN ÖNCE: yukarıdaki betik bu etiketi arayıp içeriğini
              temaya göre değiştiriyor. Sonra gelseydi bulamazdı. */}
          <meta name="theme-color" content={KABUK_RENKLERI.kobalt} />
          {/*
            ⚠ ESKİ iOS ETİKETİ — ELLE, ÇÜNKÜ NEXT BASMIYOR.

            `appleWebApp.capable` yalnız YENİ standardı basıyor
            (`mobile-web-app-capable`; ölçüldü:
            `node_modules/next/dist/lib/metadata/metadata.js:606`). Safari o
            adı geç tanıdı; ondan önceki sürümler SADECE aşağıdaki eski ada
            bakar ve bulamazsa kısayolu ADRES ÇUBUĞUYLA açar — yani "kurulmuş"
            görünmez.

            ⚠ BU YOL ÖLÇÜLMEDİ: elde iPhone yok (Halil testi 22.08.2026,
            madde 4 "denenemedi"). Etiketin kendisi bir iddia değil sigorta:
            gerekmediği sürümde etkisiz, gerektiği sürümde tek çare. Bir
            iPhone eline geçtiğinde ölçülecek (bkz. BEKLEYENLER → K30).
          */}
          <meta name="apple-mobile-web-app-capable" content="yes" />
          <script dangerouslySetInnerHTML={{ __html: TEMA_BETIGI }} />
        </head>
      <body>
        <SwKayit />
        {/* Sözlük ve biçimler istemci bileşenlerine buradan akıyor. */}
        <NextIntlClientProvider>
          <TooltipProvider delayDuration={0}>
            <SidebarProvider>
              <AppSidebar eposta={kullanici.email} duzen={duzen} />
              {/*
                `min-w-0` ZORUNLU — yoksa SAYFA yana kayar.
                _Kullanıcı 14.08.2026'da canlıda yakaladı: /alimlar,
                /satislar ve /urunler ekranlarında pencerenin altında yatay
                kaydırma çubuğu çıkıyordu._

                Sebep: SidebarInset bir flex öğesi ve flex öğelerinin
                varsayılan `min-width` değeri `auto`'dur — yani içeriğinden
                DAHA KÜÇÜK olamaz. Geniş bir tablo öğeyi viewport'un dışına
                itiyor, kaydırma da tablonun kabında değil SAYFADA oluşuyor:
                menü ve üst çubuk dahil her şey kayıyor.

                `min-w-0` öğenin küçülmesine izin verir; böylece tablolar
                KENDİ `overflow-x-auto` kaplarında kayar — istenen davranış
                budur.
              */}
              <SidebarInset className="min-w-0">
                {/* ⚠ `data-kabuk` bir SÜS DEĞİL: globals.css'te bu çubuğa yerel
                    token devri bağlı (üst çubuk kabuk renginde). Kaldırılırsa
                    çubuk sessizce beyaza döner — bekçi bunu yakalıyor. */}
                <header
                  data-kabuk="ust"
                  className="bg-background sticky top-0 z-10 flex h-14 shrink-0 items-center gap-3 border-b px-3 md:px-4 print:hidden"
                >
                  {/*
                    Menü tetikleyicisi.
                    shadcn varsayılanı size="icon-sm" (28px) ve variant="ghost"
                    (durağan halde görünmez). Telefonda bu hem çok küçük bir
                    dokunma hedefi (Android asgarisi 48dp) hem de görünmez bir
                    düğme. Mobilde 44px + çerçeveli, masaüstünde eski boyutunda.

                    ⚠ TELEFONDA ÇİZİLMEZ — bu düğme ve «Bezirga» ev bağlantısı
                    (kullanıcı ekran görüntüsü 22.10.2026): ikisi + altı düğme
                    ~500 px tutuyordu, ekran 360 px; çan dışarıda kalıyor, taşan
                    çubuk sayfayı genişletip telefonu UZAKLAŞTIRIYORDU («ekran
                    yarım çıkıyor»). İkisi telefonda alt çubukta zaten var:
                    «Menü» ve «Panel» (`AltCubuk`, yalnız telefonda). Kalan altı
                    düğme 6×44 + 5×6 = 294 px — 320 px telefona da sığar.
                    Bekçi: `yerlesim:dogrula` (3. bölüm).
                  */}
                  <SidebarTrigger
                    variant="outline"
                    aria-label={ortak("menuyuAc")}
                    className="hidden shrink-0 md:inline-flex md:size-8"
                  />
                  <Link
                    href="/"
                    className="hover:bg-accent hidden items-center gap-2 rounded-md px-2 py-2 font-semibold transition-colors md:inline-flex"
                  >
                    <Home className="size-4" />
                    {UYGULAMA.ad}
                  </Link>
                  {/*
                    UYARI ÇANI — sağa yaslı, her ekranda görünür.
                    `ms-auto` ile: marka solda kalsın, çan sağ uçta dursun.
                    Kendi verisini bağlandıktan sonra çekiyor; kök layout'a
                    sorgu koymak uygulamadaki her sayfayı bekletirdi.
                  */}
                  <div className="ms-auto flex items-center gap-1.5 md:gap-2">
                    {/* HEDEFLER (K349-③, kullanıcı 21.10.2026): panelde kart değil, üst çubukta
                        düğme → /hedefler; hedef geçilince kutlama penceresi. Ciroyu görmeyene çizilmez. */}
                    {baglam?.izinler.has("satis.gor") ? <HedefDugmesi /> : null}
                    {/* TEMA — Kobalt / Gece. Ayarlara gömülmedi: tema bir
                        AYAR değil TERCİHTİR ve gün içinde değişir. */}
                    <TemaSecici />
                    {/* EL KİTABI — üst çubukta kısayol (kullanıcı 22.08.2026).
                        Menüde de var ama menü kapalıyken ve mobilde görünmez;
                        oysa kılavuza tam olarak "bir şeyi bilmediğin anda"
                        ihtiyaç duyulur ve o an menüyü açıp aramak, kılavuza
                        hiç bakmamakla aynı kapıya çıkar (İlke #9: az tıkla).

                        ⚠ İKON TEK BAŞINA KONUŞMAZ (renk/ikon kısıtı): hem
                        `aria-label` hem ipucu var, ikisi de sözlükten. */}
                    <Tooltip>
                      <TooltipTrigger asChild>
                        <Button
                          asChild
                          variant="outline"
                          size="icon"
                          className="size-11 shrink-0 md:size-8"
                        >
                          <Link href="/el-kitabi" aria-label={ortak("elKitabiKisayolu")}>
                            <BookOpen className="size-4" />
                          </Link>
                        </Button>
                      </TooltipTrigger>
                      <TooltipContent>{ortak("elKitabiKisayolu")}</TooltipContent>
                    </Tooltip>
                    {/* BİLDİR — her ekranda, izinsiz. Sorunun yaşandığı anda
                        bildirilmesi esas; menü zinciri kurulunca kimse
                        bildirmez ve bildirim Telegram'a kaçar. */}
                    <BildirButonu />
                    {/* KASA SESİ (15.10.2026): yeni sipariş gelince ses + bildirim; aç/kapa cihazda. */}
                    <KasaSesi />
                    <UyariCani />
                  </div>
                </header>
                {/*
                  Burada <main> KULLANILMAZ: SidebarInset zaten <main> üretiyor,
                  iç içe main geçersiz HTML olur.
                */}
                {/*
                  `min-w-0` yukarıdakinin ikizi (bu da flex öğesi),
                  `overflow-x-clip` ise EMNİYET KEMERİ: yarın bir ekran
                  kendi kabına almadığı geniş bir öğe koyarsa sayfa yine
                  kaymaz, o öğe kırpılır. Kırpmak, tüm arayüzün yana
                  kaymasından iyidir — ama asıl çözüm her zaman geniş
                  içeriği kendi `overflow-x-auto` kabına koymaktır.
                  `clip` seçildi, `hidden` değil: `hidden` yeni bir kaydırma
                  bağlamı açar ve içteki `sticky` başlıkları bozar.
                */}
                <div className="min-w-0 flex-1 overflow-x-clip p-4 pb-24 md:p-6 md:pb-6 print:p-0">
                  {/* Basari mesaji TEK YERDE: her ekranda ayni yerde,
                      ayni gorunumde cikar (Kullanici Kolayligi #10). */}
                  <BasariBildirimi />
                  {children}
                </div>
                {/* TELEFON ALT BARI (K270): sabit, beş sekme; `pb-24` yukarıda onun
                    içindir — içerik barın arkasına kaymaz. Masaüstünde yok (`md:hidden`). */}
                <AltCubuk />
                {/* KULLANIM İZİ (13.10.2026): hiçbir şey çizmez; sayfa açılışı + tıklama → `/api/kullanim`. */}
                <KullanimIzi />
              </SidebarInset>
            </SidebarProvider>
          </TooltipProvider>
        </NextIntlClientProvider>
      </body>
    </html>
  );
}
