import type { Metadata } from "next";
import { getTranslations } from "next-intl/server";

import { MarkaIkonu, MarkaYazisi } from "@/lib/marka/cizim";
import { UYGULAMA } from "@/lib/uygulama";

import stil from "./vitrin.module.css";

/**
 * ============================================================================
 *  TANITIM VİTRİNİ — `/info` (K374, 08.11.2026)
 * ----------------------------------------------------------------------------
 *  Dışarıya kendimizi anlatan, HERKESE AÇIK tek sayfa. Kapı `src/proxy.ts`
 *  → `ACIK_YOLLAR` içinde beyan edilir; varsayılan KAPALI olduğu için orada
 *  yazmadan bu sayfa giriş isterdi.
 *
 *  ⛔ NİYE UYGULAMANIN İÇİNDE (kullanıcı kararı 08.11.2026):
 *  _«bunu neden bezirganın ana sayfasında yapmıyoruz? www.bezirga/info»_
 *  Önce ayrı bir statik site + ayrı Vercel projesi olarak yayımlanmıştı
 *  (K372, `tanitim.bezirga.com`); kullanıcı tek alan adını seçti ve ayrı
 *  proje kaldırıldı. ⚠ BEDELİ BEYAN EDİLDİ: vitrin metni değişince artık
 *  ERP'nin tamamı yeniden yayımlanır (K355 — sık yayın, bağlantı kotası).
 *
 *  ⛔ EKRAN GÖRÜNTÜLERİ `public/kitap-ekran/` ALTINDAN, KOPYASI YOK.
 *  O klasörü dolduran tek şey `npm run ekran:cek`tir ve o betik örnek
 *  veritabanına bağlı değilse çekim yapmayı REDDEDER. Yani buradaki her
 *  görüntü uydurma veriden gelir — gerçek müşteri, tedarikçi, SKU ve kâr
 *  rakamı içermez. Gerçek defterin fotoğrafı buraya HİÇBİR KOŞULDA konmaz:
 *  arama motoru önbelleği yüzünden silmek geri getirmez.
 *
 *  ⛔ RAKAMLAR ÖLÇÜLDÜ, uydurulmadı:
 *     11  pazaryeri → prisma/seed.ts → CHANNELS            (06.11.2026)
 *     104 ekran     → find src/app -name page.tsx | wc -l  (03.12.2026)
 *     57  bölüm     → grep -c el-kitabi/icerik.ts          (06.11.2026)
 *     172 kontrol   → package.json `:dogrula` betikleri     (03.12.2026)
 *  ⚠ 03.12.2026 (K388) yeniden ölçüldü: ekran 101 → 104; bölüm ve kontrol
 *  sayısı aynı çıktı. Pazaryeri 11 (seed CHANNELS) değişmedi.
 *
 *  ⛔ ÖNE ÇIKANLAR · TÜM ÖZELLİKLER · PAKETLER (K388, kullanıcı 03.12.2026):
 *  _«Arayüzü değişti, eskide kalmış info; ayrıca bazı özellikleri öne
 *  çıkarmamız lazım değil mi»_ · _«diğer özellikleri de görelim, ayrıca
 *  paketleri de görelim»_. Öne çıkan dördü kullanıcı seçti (buybox · alım
 *  rehberi · paket kamerası · ödeme mutabakatı). Özellik listesindeki her
 *  madde canlıda var olan bir ekrana karşılık gelir — tasarım değil.
 *  ⚠ PAKETLER FİYATSIZ VE KAYITSIZ (kullanıcı kararı): CLAUDE.md «SaaS'a
 *  özel iş (kayıt, faturalama, plan) AÇILMAZ» der; vitrin yalnız paket
 *  YAPISINI anlatır, kayıt/ödeme/abonelik yoktur ve sayfa bunu açıkça
 *  söyler (`paketNotu`). İçerikleri Claude önerdi, kullanıcı onayı bekliyor.
 *  Buraya yeni bir rakam yazan, önce onu ÖLÇER ve kaynağını bu bloğa yazar.
 *
 *  ⚠ İŞ HACMİ RAKAMI BİLEREK YOK (günlük paket, ciro, ürün adedi): gerçek
 *  iş verisidir ve kullanıcı onayı olmadan dışarı yazılmaz.
 *
 *  ⚠ METİNLER SÖZLÜKTEN (`messages/*.json` → `Tanitim`). Koda gömülü metin
 *  yasak; uygulama adı tek sabitten (`UYGULAMA.ad`), marka çizimi tek
 *  kaynaktan (`lib/marka/cizim`) gelir.
 * ============================================================================
 */

/** Ölçülen rakamlar — kaynakları yukarıdaki blokta satır satır yazılı. */
const RAKAMLAR = [
  { deger: "11", anahtar: "sistemRakam1" },
  { deger: "104", anahtar: "sistemRakam2" },
  { deger: "57", anahtar: "sistemRakam3" },
  { deger: "172", anahtar: "sistemRakam4" },
] as const;

/** Masaüstü ekran görüntüleri — dosyalar `public/kitap-ekran/` altında. */
const EKRANLAR = [
  { dosya: "satislar.jpg", ad: "Satislar" },
  { dosya: "urunler.jpg", ad: "Urunler" },
  { dosya: "stok.jpg", ad: "Stok" },
  { dosya: "alimlar.jpg", ad: "Alimlar" },
  { dosya: "rapor.jpg", ad: "Rapor" },
  { dosya: "envanter.jpg", ad: "Envanter" },
] as const;

/** Telefon görüntüleri — depo akışının birincil cihazı. */
const TELEFONLAR = [
  { dosya: "panel-telefon.jpg", sira: "1" },
  { dosya: "okut.jpg", sira: "2" },
  { dosya: "paketle.jpg", sira: "3" },
] as const;

const MENU = [
  { hedef: "#biz", anahtar: "menuBiz" },
  { hedef: "#sistem", anahtar: "menuSistem" },
  { hedef: "#one-cikanlar", anahtar: "menuOneCikanlar" },
  { hedef: "#ekranlar", anahtar: "menuEkranlar" },
  { hedef: "#paketler", anahtar: "menuPaketler" },
  { hedef: "#kimlere", anahtar: "menuKimlere" },
] as const;

/**
 * Öne çıkan dört özellik — kullanıcının seçtiği sırayla (K388). Görseller
 * `npm run ekran:cek` → `VITRIN_EKRANLARI` (kart kenarından kırpılmış, örnek veri).
 * Boyutlar dosyanın kendisinden ölçüldü — yer kayması olmasın.
 */
const ONE_CIKANLAR = [
  { n: 1, dosya: "vitrin-buybox.jpg", en: 352, boy: 385 },
  { n: 2, dosya: "vitrin-rehber.jpg", en: 1064, boy: 415 },
  { n: 3, dosya: "vitrin-paket-kamerasi.jpg", en: 1112, boy: 262 },
  { n: 4, dosya: "vitrin-odeme.jpg", en: 1112, boy: 840 },
] as const;

/** Paketleme akışının adımları — `/paketle` ekranının gerçek sırası (K385). */
const PAKETLEME_ADIMLARI = [1, 2, 3, 4, 5] as const;

/** Özellik grupları ve madde sayıları — her madde canlıdaki bir ekrana karşılık gelir. */
const OZELLIK_GRUPLARI = [
  { n: 1, madde: 5 },
  { n: 2, madde: 5 },
  { n: 3, madde: 4 },
  { n: 4, madde: 4 },
  { n: 5, madde: 4 },
  { n: 6, madde: 4 },
  { n: 7, madde: 5 },
] as const;

/** Paketler — fiyat YOK, teklif e-postayla (bkz. dosya başı). */
const PAKETLER = [1, 2, 3] as const;

export async function generateMetadata(): Promise<Metadata> {
  const t = await getTranslations("Tanitim");
  /**
   * ⚠ BAŞLIK AYRI BİR ANAHTAR. İlk yazımda menü bağlantısı (`menuBiz`)
   * başlık olarak kullanılmıştı ve sekmede «Biz kimiz — Bezirga» yazıyordu —
   * ekrana bakılınca görüldü. Uygulama adını şablon ekliyor (`layout.tsx`).
   */
  return {
    title: t("sayfaBasligi"),
    description: t("sayfaAciklamasi"),
  };
}

export default async function TanitimSayfasi() {
  const t = await getTranslations("Tanitim");
  const ad = UYGULAMA.ad;

  return (
    <div className={stil.vitrin}>
      <header className={stil.ust}>
        <div className={stil.kap}>
          <a className={stil.marka} href="#" aria-label={ad}>
            <MarkaIkonu className={stil.ikon} />
            <MarkaYazisi className={stil.yazi} etiket={ad} />
          </a>

          <nav>
            {MENU.map((m) => (
              <a key={m.hedef} href={m.hedef}>
                {t(m.anahtar)}
              </a>
            ))}
            <a className={stil.dugme} href="#iletisim">
              {t("menuIletisim")}
            </a>
          </nav>
        </div>
      </header>

      <main>
        {/* ================= KAHRAMAN ================= */}
        <section className={stil.kahraman}>
          <div className={stil.kap}>
            <span className={stil.rozet}>
              <span className={stil.nokta} />
              {t("kahramanRozet")}
            </span>

            <h1>
              {t("kahramanBaslikOnce")}
              <em>{t("kahramanBaslikVurgu")}</em>
              {t("kahramanBaslikSonra")}
            </h1>

            <p className={stil["giris-metni"]}>{t("kahramanGiris", { ad })}</p>

            <div className={stil["kahraman-dugmeler"]}>
              <a
                className={`${stil.dugme} ${stil["dugme-asil"]}`}
                href="#ekranlar"
              >
                {t("kahramanDugmeGor")}
              </a>
              <a
                className={`${stil.dugme} ${stil["dugme-cizgi"]}`}
                href="#iletisim"
              >
                {t("kahramanDugmeUlas")}
              </a>
            </div>

            {/* ⚠ ÖRNEK VERİ BEYANI — kahramanda, yani ilk ekranda. */}
            <p className={stil["kahraman-not"]}>{t("kahramanNot")}</p>

            <div className={stil["kahraman-gorsel"]}>
              <img
                src="/kitap-ekran/vitrin-panel.jpg"
                width={1440}
                height={861}
                alt={t("kahramanGorselAlt")}
              />
            </div>
          </div>
        </section>

        {/* ================= BİZ KİMİZ ================= */}
        <section id="biz">
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("bizEtiket")}</span>
              <h2>{t("bizBaslik")}</h2>
              <p>{t("bizMetin")}</p>
            </div>

            <div className={`${stil.izgara} ${stil["izgara-4"]}`}>
              {[1, 2, 3, 4].map((n) => (
                <article key={n} className={stil.kart}>
                  <h3>{t(`bizKart${n}Baslik`)}</h3>
                  <p>{t(`bizKart${n}Metin`, { ad })}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= SİSTEM ================= */}
        <section id="sistem" className={stil["alt-zemin"]}>
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("sistemEtiket")}</span>
              <h2>{t("sistemBaslik", { ad })}</h2>
              <p>{t("sistemMetin")}</p>
            </div>

            <div className={stil.rakamlar}>
              {RAKAMLAR.map((r) => (
                <div key={r.anahtar} className={stil.rakam}>
                  <b>{r.deger}</b>
                  <span>{t(r.anahtar)}</span>
                </div>
              ))}
            </div>

            <div
              className={`${stil.izgara} ${stil["izgara-3"]}`}
              style={{ marginTop: 28 }}
            >
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <article key={n} className={stil.kart}>
                  <h3>{t(`sistemKart${n}Baslik`)}</h3>
                  <p>{t(`sistemKart${n}Metin`)}</p>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= ÖNE ÇIKANLAR (K388) ================= */}
        <section id="one-cikanlar">
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("oneEtiket")}</span>
              <h2>{t("oneBaslik")}</h2>
              <p>{t("oneMetin", { ad })}</p>
            </div>

            {/* Görsel ÜSTTE ve kart genişliğinde, metin altta iki sütun. Dörtlü ızgarada
                da yan yana dizilişte de geniş ekran görüntüleri küçülüp okunmuyordu
                (04.12 ölçüldü: rehber tablosu ~%55'e iniyordu). */}
            <div className={stil["one-liste"]}>
              {ONE_CIKANLAR.map(({ n, dosya, en, boy }) => (
                <article key={n} className={stil["one-satir"]}>
                  {/* İlke #2 — görsel tam boy açılır; tıklanabilir görünür. */}
                  <a className={stil["one-gorsel"]} href={`/kitap-ekran/${dosya}`} target="_blank" rel="noopener">
                    <img src={`/kitap-ekran/${dosya}`} width={en} height={boy} alt={t(`one${n}GorselAlt`)} loading="lazy" />
                    <span className={stil["tam-boy"]}>{t("tamBoy")}</span>
                  </a>
                  <div className={stil["one-metin"]}>
                    <div>
                      <span className={stil.sira}>{n}</span>
                      <h3>{t(`one${n}Baslik`)}</h3>
                      <p>{t(`one${n}Metin`)}</p>
                    </div>
                    <ul className={stil.tikli}>
                      {[1, 2, 3].map((m) => (
                        <li key={m}>{t(`one${n}Madde${m}`)}</li>
                      ))}
                    </ul>
                  </div>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PAKETLEME AKIŞI (K388) ================= */}
        <section id="paketleme" className={stil["alt-zemin"]}>
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("paketlemeEtiket")}</span>
              <h2>{t("paketlemeBaslik")}</h2>
              <p>{t("paketlemeMetin")}</p>
            </div>

            <ol className={stil.adimlar}>
              {PAKETLEME_ADIMLARI.map((n) => (
                <li key={n} className={stil.adim}>
                  <span className={stil.sira}>{n}</span>
                  <h3>{t(`paketlemeAdim${n}Baslik`)}</h3>
                  <p>{t(`paketlemeAdim${n}Metin`)}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        {/* ================= İLKELER ================= */}
        <section id="ilkeler">
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("ilkelerEtiket")}</span>
              <h2>{t("ilkelerBaslik")}</h2>
              <p>{t("ilkelerMetin", { ad })}</p>
            </div>

            <div className={`${stil.izgara} ${stil["izgara-2"]}`}>
              {[1, 2, 3, 4, 5, 6].map((n) => (
                <div key={n} className={stil.ilke}>
                  <h3>{t(`ilke${n}Baslik`)}</h3>
                  <p>{t(`ilke${n}Metin`)}</p>
                </div>
              ))}
            </div>

            <div className={stil.formul}>
              {t("formul1")}
              <br />
              <b>{t("formul2")}</b>
            </div>

            {/* ⚠ ELİMİZDE OLMAYAN ÖZELLİK VARMIŞ GİBİ ANLATILMAZ. */}
            <div className={stil.durustluk}>
              <h3>{t("durustlukBaslik")}</h3>
              <p>{t("durustlukMetin", { ad })}</p>
            </div>
          </div>
        </section>

        {/* ================= EKRANLAR ================= */}
        <section id="ekranlar" className={stil["alt-zemin"]}>
          <div className={stil.kap}>
            <div className={`${stil["bolum-basi"]} ${stil.orta}`}>
              <span className={stil.etiket}>{t("ekranlarEtiket")}</span>
              <h2>{t("ekranlarBaslik")}</h2>
              {/* ⚠ İKİNCİ BEYAN: galeri, gerçek defteri göstermediğini
                  kendi başlığında da söyler. */}
              <p>{t("ekranlarMetin")}</p>
            </div>

            <div className={`${stil.izgara} ${stil["izgara-2"]}`}>
              {EKRANLAR.map((e) => (
                <figure key={e.dosya} className={stil.ekran}>
                  {/* İlke #2 — tıklanabilir öğe tıklanabilir görünür. */}
                  <a
                    className={stil.buyut}
                    href={`/kitap-ekran/${e.dosya}`}
                    target="_blank"
                    rel="noopener"
                  >
                    <img
                      src={`/kitap-ekran/${e.dosya}`}
                      width={1366}
                      height={820}
                      alt={t(`ekran${e.ad}Alt`)}
                      loading="lazy"
                    />
                  </a>
                  <figcaption>
                    <b>{t(`ekran${e.ad}Baslik`)}</b>
                    {t(`ekran${e.ad}Metin`)}
                    <a
                      className={stil["tam-boy"]}
                      href={`/kitap-ekran/${e.dosya}`}
                      target="_blank"
                      rel="noopener"
                    >
                      {t("tamBoy")}
                    </a>
                  </figcaption>
                </figure>
              ))}
            </div>

            <div
              className={`${stil["bolum-basi"]} ${stil.orta}`}
              style={{ margin: "64px auto 32px" }}
            >
              <h2>{t("telefonBaslik")}</h2>
              <p>{t("telefonMetin")}</p>
            </div>

            <div className={stil.telefonlar}>
              {TELEFONLAR.map((f) => (
                <figure key={f.dosya} className={stil.telefon}>
                  <img
                    src={`/kitap-ekran/${f.dosya}`}
                    width={390}
                    height={844}
                    alt={t(`telefon${f.sira}Alt`)}
                    loading="lazy"
                  />
                  <p>{t(`telefon${f.sira}Metin`)}</p>
                </figure>
              ))}
            </div>
          </div>
        </section>

        {/* ================= TÜM ÖZELLİKLER (K388) ================= */}
        <section id="ozellikler">
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("ozelliklerEtiket")}</span>
              <h2>{t("ozelliklerBaslik")}</h2>
              <p>{t("ozelliklerMetin")}</p>
            </div>

            <div className={`${stil.izgara} ${stil["izgara-3"]}`}>
              {OZELLIK_GRUPLARI.map((g) => (
                <div key={g.n} className={stil["ozellik-grubu"]}>
                  <h3>{t(`ozellikGrup${g.n}`)}</h3>
                  <ul className={stil.tikli}>
                    {Array.from({ length: g.madde }, (_, i) => i + 1).map((m) => (
                      <li key={m}>{t(`ozellikGrup${g.n}Madde${m}`)}</li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ================= PAKETLER (K388) — fiyatsız, kayıtsız ================= */}
        <section id="paketler" className={stil["alt-zemin"]}>
          <div className={stil.kap}>
            <div className={`${stil["bolum-basi"]} ${stil.orta}`}>
              <span className={stil.etiket}>{t("paketlerEtiket")}</span>
              <h2>{t("paketlerBaslik")}</h2>
              <p>{t("paketlerMetin")}</p>
            </div>

            <div className={`${stil.izgara} ${stil["izgara-3"]}`}>
              {PAKETLER.map((n) => (
                <article key={n} className={stil.paket}>
                  <h3>{t(`paket${n}Ad`)}</h3>
                  <span className={stil.kime}>{t(`paket${n}Kime`)}</span>
                  <ul className={stil.tikli}>
                    {n > 1 ? <li className={stil.onceki}>{t("paketHepsi")}</li> : null}
                    {[1, 2, 3, 4].map((m) => (
                      <li key={m}>{t(`paket${n}Madde${m}`)}</li>
                    ))}
                  </ul>
                  <a
                    className={`${stil.dugme} ${stil["dugme-cizgi"]}`}
                    href={`mailto:${UYGULAMA.eposta}?subject=${encodeURIComponent(t(`paket${n}Ad`))}`}
                  >
                    {t("paketTeklif")}
                  </a>
                </article>
              ))}
            </div>

            {/* ⛔ KAYIT/ÖDEME YOK BEYANI — elimizde olmayan özellik varmış gibi anlatılmaz. */}
            <p className={stil["paket-notu"]}>{t("paketNotu", { ad })}</p>
          </div>
        </section>

        {/* ================= KİMLERE ================= */}
        <section id="kimlere">
          <div className={stil.kap}>
            <div className={stil["bolum-basi"]}>
              <span className={stil.etiket}>{t("kimlereEtiket")}</span>
              <h2>{t("kimlereBaslik")}</h2>
              <p>{t("kimlereMetin")}</p>
            </div>

            <div className={`${stil.izgara} ${stil["izgara-2"]}`}>
              {[1, 2, 3, 4].map((n) => (
                <article key={n} className={stil.kitle}>
                  <span className={stil.kime}>{t(`kitle${n}Kime`)}</span>
                  <h3>{t(`kitle${n}Baslik`)}</h3>
                  <p>{t(`kitle${n}Metin`, { ad })}</p>
                  <ul>
                    {[1, 2, 3, 4].map((m) => (
                      <li key={m}>{t(`kitle${n}Madde${m}`)}</li>
                    ))}
                  </ul>
                </article>
              ))}
            </div>
          </div>
        </section>

        {/* ================= İLETİŞİM ================= */}
        <section id="iletisim" className={stil.iletisim}>
          <div className={stil.kap}>
            <div className={`${stil["bolum-basi"]} ${stil.orta}`}>
              <h2>{t("iletisimBaslik")}</h2>
              <p>{t("iletisimMetin")}</p>
            </div>
            {/* ⚠ ADRES SÖZLÜKTEN DEĞİL KİMLİKTEN (`UYGULAMA.eposta`):
                markanın alan adını taşıyor, yani çevrilecek bir metin
                değil. Gerekçesi `lib/uygulama.ts`te. */}
            <a
              className={`${stil.dugme} ${stil["dugme-asil"]}`}
              href={`mailto:${UYGULAMA.eposta}`}
            >
              {UYGULAMA.eposta}
            </a>
          </div>
        </section>
      </main>

      <footer>
        <div className={stil.kap}>
          <span>{t("altbilgiMetin", { ad })}</span>
          <span>
            <a href="/giris">{t("altbilgiGiris")}</a>
          </span>
        </div>
      </footer>
    </div>
  );
}
