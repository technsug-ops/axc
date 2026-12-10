# Bekleyen İşler

> **Yalnız AÇIK kalemler.** Kapanan iş buradan **silinir**, gerekçesiyle
> birlikte → **[ARSIV.md](ARSIV.md)**'e geçer.
>
> **Durum etiketi zorunlu:** `[KOMUT]` verildi/taşınmadı ·
> `[YAZILDI]` betik var/koşmadı · `[KOŞTU]` ölçüm yapıldı ·
> `[BEKLİYOR]` dış bir şeye bağlı.
> _Pano işin DURUMUNU değil NİYETİNİ kaydederse zamanla kurgu üretir._
>
> **Kimlik tekildir.** Aynı kod ikinci kez kullanılmaz; aciliyet ayrı
> sütunda yaşar, kodun içinde değil.

---

## 🟡 K388 — TANITIM SAYFASI YENİLENDİ: MENÜSÜZ KABUK · ÖNE ÇIKANLAR · TÜM ÖZELLİKLER · PAKETLER · YENİ EKRAN GÖRÜNTÜLERİ · 03.12.2026 · [YAZILDI — YAYIN VE HALİL TESTİ BEKLİYOR]

**Kullanıcı 03.12.2026:** _«Info sayfasında problem vardı»_ → (ekran görüntüsü) _«buraların olması normal mi? info sayfası tanıtım olmayacak mı»_ → _«arayüzü değişti, eskide kalmış info; ayrıca bazı özellikleri öne çıkarmamız lazım değil mi»_ → _«diğer özellikleri de görelim, ayrıca paketleri de görelim»_.

**ÖLÇÜLDÜ (canlı, oturumsuz, Playwright 1366 + 390):** `/info` 200 · konsol hatası 0 · kırık görsel 0 · yatay kayma 0. Sorun oturumsuz ziyaretçide YOKTU; **giriş yapmış kullanıcı** sayfayı programın menüsü ve üst çubuğuyla görüyordu (kök yerleşim yalnız «oturum var mı»ya bakıyordu). İkincisi: ekran görüntüleri **21.10.2026**'dan, metin **08.11**'den — sonrasında gelen buybox, alım rehberi, paket kamerası, ödeme mutabakatı, sipariş değeri, tedarikçiye iade sayfada hiç yoktu; ekran sayısı 101 yazıyordu, bugün **104**.

**KULLANICI KARARLARI (03.12):** ① öne çıkan dört: **buybox + otomatik fiyat · alım rehberi · paket kamerası · ödeme mutabakatı** ② yerleşim: öne çıkan 4 kart + **bütün özelliklerin gruplu listesi** ③ «paketler» = **ikisi de** (paketleme akışı + üyelik paketleri) ④ üyelik paketleri **FİYATSIZ, «teklif isteyin»** — kayıt, ödeme, abonelik AÇILMAZ (CLAUDE.md «SaaS'a özel iş açılmaz» kuralı korunuyor; vitrin yalnız paket YAPISINI anlatır ve sayfa bunu kendisi söyler).

**TESLİM:**
· **Menüsüz kabuk** — `src/lib/vitrin-kabugu.ts` (işaret + iki saf gövde) · `src/proxy.ts` her istekte dışarıdan gelen işareti SİLER, yalnız `/info`da koyar; iki `next` çağrısı da temizlenmiş başlıkla geçer · `src/app/layout.tsx` işaretli istekte oturumu hiç okumaz (veritabanına gitmez) ve `/cikis`'e atmaz. ⚠ Eski hâlde bayat çerezli biri `/info`yu açınca `/cikis`'e gidiyordu; artık gitmiyor (yerelde sahte çerezle ölçüldü: adres `/info`da kaldı, `/satislar` aynı çerezle `/giris`e 307).
· **Yeni bölümler** (`src/app/info/page.tsx` + `vitrin.module.css`): Öne çıkanlar (4 kart × 3 madde) · Paketleme akışı (5 adım, `/paketle`in K385 sırası) · Tüm özellikler (7 grup, 31 madde — her madde canlıda var olan bir rotaya karşılık gelir, rota listesiyle karşılaştırıldı) · Paketler (Başlangıç / Büyüyen / Depo, «Teklif isteyin» → e-posta, altında «kayıt ya da ödeme yok» notu). Üst menüye «Öne çıkanlar» ve «Paketler» eklendi («İlkeler» bağlantısı çıktı, bölüm yerinde).
· **Rakam yeniden ölçüldü:** ekran 101 → **104** (`find src/app -name page.tsx`) · el kitabı **57** bölüm (`BOLUMLER.length`) · **172** kontrol (`package.json` `:dogrula` betikleri) · 11 pazaryeri değişmedi.
· **Düğme rengi kusuru:** `.vitrin a` kuralı çerçeveli düğmenin rengini eziyordu — kahramandaki «Bize ulaşın» koyu zeminde soluk maviydi (kullanıcının ekran görüntüsünde de öyle). Düzeltildi, hesaplanmış renk ölçüldü (beyaz; paket kartında kobalt çerçeve, 48 px).
· 103 yeni sözlük anahtarı (`Tanitim`), `en.json`'da boş iskelet.

**BEKÇİ `tanitim:dogrula` 13 → 27 kontrol, 4 → 6 bölüm:** ⑤ KABUK — işaret gövdesi ÇAĞRILARAK (dışarıdan gelen işaret `/satislar` ve `/`de siliniyor, `/info`da konuyor, alt yol vitrin değil) + kapıda işaret açık yol kontrolünden ÖNCE kuruluyor + her `next` çağrısı temizlenmiş başlığı taşıyor + yerleşimde üç satır · ⑥ SÖZLÜK — sayfa anahtarları diziden üretiyor ve i18n bekçisi dinamik çağrıyı sınayamıyor (358 dinamik çağrı «SINANMADI»); diziler sayfadan okunup 91 anahtar türetiliyor, hepsi tr'de dolu + en'de var. ③'e paket notu çizimi + metni eklendi. ⚠ Eski «kapı varsayılan KAPALI» ölçütü `return NextResponse.next();` arıyordu ve kırmızı yandı — kod doğruydu, ölçüt eskimişti; yeni biçime çevrildi, gerekçesi dosyada.
**MUTASYON 19/19** (10 eski + 9 yeni; kaldıran 12 · fazladan 7) + zararsız sağlama YEŞİL + geri alma doğrulandı. Yeniler: işaret konmuyor · dışarıdan gelen işaret silinmiyor · kapı işaretsiz başlık geçiriyor · yerleşim vitrinde oturum okuyor · vitrinde `/cikis` · paket notu çizilmiyor · paket notu metni değişti · sözlükte boş madde · sayfa olmayan anahtarı istiyor.

**─── ② EKRAN GÖRÜNTÜLERİ (04.12.2026) — kullanıcı: _«yarım olması mantıksız, düzgün iş çıkar»_.** Ana bölümdeki panel görseli pencere boyunda (1366×820) çekiliyordu; kesim çizgisi «Pazaryeri performansı» kartının ve halka grafiğin ORTASINA düşüyordu, kutu da altı açık çiziliyordu.
· **Örnek veritabanı sıfırdan kuruldu** (kullanıcı onayı 03.12 — yalnız yerel `axcali_ekran`): 21.10 verisi bugünden 43 gün eskiydi, panel «Bugün/Son 30 gün» boştu. 8 eksik migration + temel kayıt + örnek kullanıcı (rastgele parola, depoya girmedi) + örnek veri.
· **`ekran-ornek-veri.ts` K388 ek aşaması** (ikinci koşum zararsız): örnek hesaplar `satisIcin` (yoksa panel buybox kutusu boş), 2 kanal × 48 saat buybox ölçümü + bugünkü el değiştirmeler, teslim edilmiş satışlardan TÜRETİLEN hakediş (biri ödendi, biri bekliyor; 80 satır), 3 özel gün, 3 hedef alış fiyatı, 6 paket videosu izi. **Her koşumda taze sipariş çekimi izi** — yoksa panel köşesinde kırmızı «TY çekimi: hiç iz yok» sahte arızası duruyordu; `ekran:cek` 20 dk içinde koşulur.
· **Buybox listesi ekranı bilerek ÇEKİLMEDİ:** kanala anlık soruyor — örnek veriyle «sorgulanamadı», gerçek anahtarla çekilse gerçek ürün/fiyat sızar. Panelin «Buybox savaşları» kutusu veritabanından okur; o çekildi.
· **`el-kitabi-ekran-cek.ts` KIRPMA:** `VITRIN_EKRANLARI` (`lib/el-kitabi/ekranlar.ts`) — KART: başlıkların hepsini içeren en küçük kart; UST: sayfa tepesinden o kartın satırının alt kenarına. Başlık bulunamazsa çekim DURUR. Kart görselleri 1440 × 2 çözünürlük. ⚠ 1100 genişlik DENENDİ ve bırakıldı: programın dar düzeni rehber düğmelerini kesiyor, buybox etiketlerini «Kaybe…» diye kısaltıyordu. ⚠ `tsx` iç fonksiyonlara `__name` ekliyor ve tarayıcıda yok — kırpma kodu düz metin gönderiliyor.
· **Vitrin:** ana bölüm `vitrin-panel.jpg` (rakam kartları + huni + «Bugün ne yapmalıyım» + Buybox satırının alt kenarında biter; kutu dört kenardan kapalı) · öne çıkan dört kartın her biri kendi görseliyle, görsel ÜSTTE kart genişliğinde (dörtlü ızgara ve yan yana diziliş denendi — geniş görüntüler %55'e inip okunmuyordu) · galerinin 16 görüntüsü bugünkü arayüzle yeniden çekildi; panel görüntüleri «Son 30 gün» (Bugün çekim saatine bağlı).
· **PROGRAMIN KENDİ KUSURU DÜZELTİLDİ — büyük rakam kutuya sığmıyordu:** panel NET-2 «₺15.054,2» kesik, hakediş «₺15.136, / 75» iki satır (1366 ve 1440'ta ölçüldü). `IstatistikKutusu` (22 ekranda kullanılıyor) ve hakediş `OzetKutusu`: rakam boyu PENCEREYE değil KUTUYA göre (`@container` + `cqi`; üst sınır eski boy, alt sınır K270 telefon boyu). Ölçü kabı kutuda değil rakamın sarmalayıcısında — içeriğe göre genişleyen tek yerleşim (Mal kabul, `sm:flex-wrap`) bozulmasın diye; görüntüsüne bakıldı, bozulmadı. Telefon panel görüntüsü de kontrol edildi.
· Bekçi: `tanitim:dogrula` öne çıkan dizisini `{ n, dosya, en, boy }` nesnelerinden okuyor + her görselin açıklama metni sözlükte (95 anahtar) · harness'te «başka klasörden görüntü» denemesinin çapası `vitrin-panel.jpg`ye taşındı (harness «ölçülemedi» dedi, «geçti» demedi) · **19/19** · `mutasyon-capa` 1371/1371.
**─── ③ SAYFA KAPATILDI (04.12.2026) — kullanıcı: _«tanıtımdan ziyade her şeyi açıklığıyla göstermiş, çalınır bu bilgiler»_ · _«sayfa çok uzun olmuş, kimse aşağı kadar inmez»_.** Karar: **önce kapat, sonra sadeleştir.** `/info` ve `/kitap-ekran` `ACIK_YOLLAR`dan çıktı — oturumsuz ziyaretçi girişe gider, giriş yapmış kullanıcı (el kitabı dahil) görmeye devam eder. `robots.ts` zaten `disallow: "/"` (02.10'dan beri) — sayfa arama motorlarına girmemiş olmalı; adresi bilen herkes açabiliyordu. Açılış ŞARTI: kısa, sonuç dilinde, ilke/formül/ekran haritası/adım adım akış İÇERMEYEN yeni içerik, kullanıcı onayıyla. Bekçi ters çevrildi (`tanitim:dogrula` «KAPALI» ölçer; eski «açık olmalı» gerekçesi dosyada) · harness'te iki mutasyon ters yöne: onaysız yeniden açılış KIRMIZI · 19/19.
**─── ④ TAŞMALAR (04.12.2026) — kullanıcı: _«ayrıca hatalar var, taşmalar var»_ (Dönem raporu görüntüsü).** Nakit özeti ve hakediş özeti kartlarında rakam boyu pencereye (`2.1vw`) bağlıydı: «₺57.854,00» çerçeveden taşıyor, «−₺42.717,25» eksi işaretinden bölünüyordu → kutuya göre (`@container` + `cqi`). Sonra **25 ekran × 2 genişlik (1366 · 390) otomatik taşma taraması** (örnek veri): kalan GERÇEK kusur telefonda sipariş detayı parti kodu «ALM-2026-» diye kırpılıyordu (ortak `ListeKarti` değeri `truncate`) → satır kaydırır (`break-words`), İlke #3. İki bulgu gözle bakılıp kusur SAYILMADI: panel rakamı sağdaki çubuk payına uzanıyor ama çubuklarla çakışmıyor; telefonda «Kârı hesaplanamayan» iki satır, kutunun içinde. `satir-karti:dogrula` ölçütü «`truncate` var» yerine «`break-words` var, `truncate` yok» — ⚠ betikle yazılırken `\b` görünmez backspace'e döndü (anayasadaki tuzak), baytlar `cat -A` ile görülüp düzeltildi; mutasyon 4/4 (zararsız yeşil · kırpma · kaydırmasız · ikisi birden kırmızı). El kitabı görüntüleri düzeltilmiş hâlden yeniden çekildi.
⚠ «1 gecikmiş kalem • ₺57.854,00» rapor görüntüsünde kırmızı: örnek verideki kart ekstresi — program hatası değil, örnek veri.
**AÇIK — ③ PAKET İÇERİKLERİ ONAY BEKLİYOR.** Paket adları ve hangi pakette ne olduğu Claude'un önerisi; kullanıcı değiştirebilir (veri sözlükte, `paket1Ad`… `paket3Madde4`).

**Halil test listesi (yayından sonra, gerçek cihaz + canlı adres):** ⓪ **giriş yapmadan** (gizli sekme) `bezirga.com/info` → **giriş ekranına gider** (sayfa KAPALI, 04.12) · `bezirga.com/kitap-ekran/panel.jpg` → giriş ekranı · Dönem raporu → Nakit özeti üç kutuda rakamlar çerçevenin İÇİNDE, tek satır · telefonda bir sipariş detayında parti kodu TAM (ör. `ALM-2026-0001`) ① **giriş yapmışken** `bezirga.com/info` aç → sol menü, üst çubuk ve çan **YOK**; sayfa tek başına tanıtım ② aynı sekmede programa dön (`bezirga.com`) → **oturum düşmemiş**, menü yerinde ③ üst menüde **Biz kimiz · Sistem · Öne çıkanlar · Ekranlar · Paketler · Kimlere · İletişim** ④ ana bölümdeki «Bize ulaşın» düğmesi **beyaz yazı**, okunuyor ⑤ Sistem bölümündeki kutucuklar **11 · 104 · 57 · 172** ⑤b ana bölümdeki panel görseli **«Buybox savaşları» kartının alt kenarında bitiyor**, hiçbir kart ortadan kesik değil, görselin dört kenarı çerçeveli ⑤c öne çıkan dört özelliğin her birinin üstünde kendi ekran görüntüsü; «Tam boy aç ↗» görseli yeni sekmede açar ⑤d programda **Panel → Son 30 gün**: NET-2 kutusundaki rakam kesik DEĞİL · **Hakediş**: «Bekleyen toplam» rakamı tek satırda ⑥ «Öne çıkanlar»a dokun → 4 kart: Buybox ve otomatik fiyat · Alım rehberi · Paket kamerası · Ödeme mutabakatı, her birinde 3 madde ⑦ «Bir paket, üç okutmayla kapanır» bölümünde **5 adım**; telefonda alt alta ⑧ «Sistemde bugün çalışan her şey»de **7 grup** ⑨ «Paketler»e dokun → **3 paket, fiyat yok**; her birinde çerçeveli **«Teklif isteyin»** → dokununca posta uygulaması konu satırında paket adıyla açılır ⑩ paketlerin altında «Sitede kayıt ya da ödeme yok» cümlesi ⑪ telefonda sayfa yana **kaymıyor** ⑫ paket içeriklerini okuyun — değiştirmek istediğiniz varsa yazın.

---
## 🟡 K387 — SİPARİŞ DEĞERİ: ORTALAMA SİPARİŞ TUTARI VE SEPET GİDİŞATI · 03.12.2026 · [YAZILDI 03.12 — YAYIN VE HALİL TESTİ BEKLİYOR]

**Kullanıcı 03.12.2026:** _«Ortalama sipariş değerini üzerine tıkladığımızda grafik olarak göstersin, değişimlerini görelim. Sepette kaç ürün var onu da görelim.»_ Panelde «Ortalama sipariş tutarı» seçilen dönemin TEK rakamıydı; gidişat ve sepet büyüklüğü yoktu.

**[YAZILDI]** Yeni sayfa `/rapor/siparis-degeri` (menü: Fiyatlandırma ve analiz → «Sipariş değeri»; izin `rapor.gor`, yeni izin YOK). Gün (son 30 gün) · hafta (son 12 hafta, pazartesi başlar) · ay (son 12 ay) sekmeleri + kanal sekmeleri; iki çizgi grafik (ortalama sipariş tutarı · sipariş başına ürün) + dönem dönem tablo ve toplam satırı. Panelde «Ortalama sipariş tutarı» rakamı ve altındaki yeni «sipariş başına N ürün · gidişat» satırı bu sayfayı açar (kanal ve para birimi taşınır). Hesap saf gövdede `src/lib/siparis-degeri.ts`; küme panelle aynı (iptalsiz satış · geçerli kalem · seçili para birimi · kanal). Boş dönem «—» (sıfır çizilmez); toplam = toplam ciro ÷ toplam sipariş (ortalamaların ortalaması DEĞİL). Tablodaki sipariş sayısı o dönemin Satışlar listesini özel aralıkla açar. Bekçi `siparis-degeri:dogrula` 51 kontrol · mutasyon 23/23 (2 zararsız yeşil, 21 bozma kırmızı; ilk turda panel sepet satırının koşulunu öldüren mutasyon KAÇTI, ölçüt koşul+sonuç tek desene daraltıldı).

**Ölçüm (03.12.2026, canlı, salt okuma, ₺, tüm kanallar — aynı gövde):** Kasım 2026 → 572 sipariş · ciro ₺2.497.561,93 · ortalama ₺4.366,37 · 575 adet · sepet 1,01. 02.12.2026 → 17 sipariş · ₺148.725,99 · ortalama ₺8.748,59 · sepet 1,00. Son 12 ay → 4.873 sipariş · sepet 1,02: siparişlerin neredeyse tamamı tek ürünlü. ⚠ Geçmiş günler sonradan düşen sipariş/iptalle oynayabilir — rakam bu ölçüm anının fotoğrafıdır.

**Halil test listesi:**
① Panel → kâr görünür hesapla gir → «Stok verimi» kartında «Ortalama sipariş tutarı» rakamı mavi/bağlantı görünmeli; altında «N sipariş» ve «sipariş başına X ürün · gidişat» iki satır.
② Rakama bas → «Sipariş değeri» sayfası açılmalı; üstte «Gün gün (son 30 gün)» seçili.
③ «Ay ay (son 12 ay)» sekmesine bas → tabloda «Kasım 2026» satırı: Sipariş **572** · Ortalama **₺4.366,37** · Sepet **1,01** · Adet **575** · Ciro **₺2.497.561,93** (yukarıdaki ölçümle birebir; tutmayan tek rakam testi düşürür).
④ İki grafik de 12 nokta çizmeli; bir noktaya dokununca o ayın adı ve rakamı çıkmalı.
⑤ «Gün gün» sekmesinde 02.12.2026 satırı: Sipariş **17** · Ortalama **₺8.748,59** · Sepet **1,00**.
⑥ O satırdaki **17**'ye bas → Satışlar listesi 02.12–02.12 aralığıyla açılmalı ve **17** sipariş göstermeli (o gün iptal yok). ⚠ Kasım satırından açılırsa liste **615** satır gösterir: 43'ü iptal edilmiş, üstü çizili durur ve toplam kutusuna girmez — kutu **572** der (ölçüldü 03.12, canlı).
⑦ «Hafta hafta» sekmesinde son satırın etiketi «30.11.2026 – 06.12.2026» olmalı (hafta pazartesi başlar).
⑧ Bir kanal sekmesine (ör. Trendyol) bas → rakamlar yalnız o kanalınki olmalı; toplam satırı da değişmeli.
⑨ Telefonda: sekmeler yana kaydırılabilmeli, tablo yatay kayabilmeli, grafikler taşmamalı.

## 🔴 K386 — TEDARİKÇİYE İADE: STOKTAKİ MAL ALINDIĞI YERE, PARA O PARTİNİN KARTINA · 02.12.2026 · [EKRANLAR YAZILDI 03.12 — HALİL TESTİ BEKLİYOR]

**İstek (kullanıcı 02.12.2026):** mal kabulü yapılmış, stokta görünen ürünü fiyat değişimi · sonradan fark edilen arıza · parça eksiği · garanti sebebiyle alındığı yere iade etmek; ücret o ürünü alan karta dönmeli. Bugün yoktu: K305 alım iadesi yalnız mal kabulde HASARLI gelip stoğa hiç girmemiş adedi kapsıyor (`hasarliAdet` tavanı), stoktan düşen hareket yok.

**Kullanıcı kararları (02.12.2026):** ① stok iade kaydı AÇILINCA düşer · ② tedarikçi eksik öderse fark ZARAR (GERÇEK NET'ten düşer) · ③ garantide «ürün geri geldi» seçeneği: aynı maliyetle stoğa döner, karta para dönmez · ④ «reddedildi»: aynı maliyetle stoğa döner · ⑤ **parti SEÇİLİR, iade YALNIZ o partiden düşer** — başka partiye taşmaz; partide yetmiyorsa durur ve kalanı söyler; para o partinin alımının kartına döner.

**Tasarım:** kayıt `Compensation` (K305 kart borcu mekanizması aynen: tahsil günü → alımın kartından düşer). Yeni: `StockMovementType.SUPPLIER_RETURN` (eksi gitti / artı geri geldi — `ADJUSTMENT` değil, çünkü rapor eksi düzeltmeyi FİRE sayıyor) · `StockMovement.compensationId` · `Compensation.supplierReturnReason` · `Compensation.settledAmount` (null = talep kadar döndü; okuyucular `settledAmount ?? amount`). «Stoktan iade mi» ölçütü bağlı hareket — sebep alanı değil.

**Yapıldı:** migration `20261202120000_tedarikciye_iade` canlıda koştu 02.12 (yalnız ekleme; sağlık kontrolü temiz) · etiket «Tedarikçiye iade».
**Yapılacak:** form (parti seçimi, sayım + dönem kapıları) · kapanış düğmeleri (para döndü / ürün geri geldi / reddedildi) · «Tedarikçiye iadeler» listesi (arama + toplam) · rapor «iade farkı» satırı · kart borcunda `settledAmount` · SUPPLIER_RETURN okuyucularının taranması (tip listesi tutan her süzgeç) · bekçi + mutasyon · Halil test listesi.
**Ayrı kalem, bu pakette değil:** alış iadesinin KDV dönem raporunda indirilecek KDV'den düşülmesi.
**[YAZILDI] 03.12.2026 (kullanıcı «ekranları yaz, sonra yayınla»):** kural `src/lib/tedarikci-iadesi.ts` (saf) · veri
`tedarikci-iadesi-veri.ts` · eylemler `src/app/tedarikci-iadeleri/actions.ts` · ekran `/tedarikci-iadeleri` (menü «Para»
grubu) + Stok › ürün sayfasında «Tedarikçiye iade» bölümü (yalnız ALIMA bağlı açık partiler; geri gelen mal da iade
edilebilir). Kararlar: iade tarihi BUGÜN (geçmişe yazılmaz) · sayım + dönem kapısı ısrarsız durur (sunucu ısrarı yine
ölçer) · kapanış koşullu güncelleme (çift tıklama iki kez stoğa sokamaz) · «ürün geri geldi» = SETTLED + `settledAmount 0`
· «reddedildi» = REJECTED · geri gelen mal ARTI `SUPPLIER_RETURN` (yeni parti, aynı maliyet, `sourceMovementId` YOK).
Ayrım: `/tazminat` ve açık alacak özeti tedarikçi iadelerini göstermez (`TAZMINAT_KOSULU`), tazminat eylemleri onları
reddeder. Kart borcu `settledAmount ?? amount` okur, satır `tiade-` önekiyle kendi ekranına gider. Rapor: gelir/alım
iadesi DEĞİL, yalnız FARK (dönen − net giden maliyet) GERÇEK NET'e girer; maliyeti bilinmeyen ayrı sayılır.
Bekçi `tedarikci-iadesi:dogrula` 72 ölçüt, 4 bölüm sayaçlı. Mutasyon (scratchpad harness, kopyadan geri yazım): zararsız
YEŞİL · 39 bozma KIRMIZI. `sayim-korumasi:dogrula` ilk koşumda HAKLI olarak durdurdu (ısrar ölçülmüyordu) → düzeltildi.
Migration YOK, yeni izin YOK (`tazminat.yaz`). ⚠ Tarayıcıda/mobilde ölçülmedi — doğrulama kullanıcıda.
**Halil test listesi:** ① Stok › bir ürün › «Tedarikçiye iade» bölümünde alım kodlu partiler görünüyor, «partide N» ve
birim maliyet yazıyor · ② «Tedarikçiye iade» → adet 1, sebep «Arıza» → kaydet: «Mevcut stok» 1 düşer, hareket geçmişinde
«Tedarikçiye iade −1» satırı · ③ partideki kalandan fazla adet → «Bu partide yalnız N adet kaldı» · ④ Menü › Tedarikçiye
iadeler: iade satırı, «Açık iade» kutusu talep tutarı kadar · ⑤ «Para döndü» → tutarı talepten 100 az gir: «Dönen» ve
«Fark −₺100», kart borcunda alımın kartından dönen tutar düşer, dönem raporunda «Tedarikçiye iade farkı −₺100» ·
⑥ ikinci iade → «Ürün geri geldi»: stok geri gelir, aynı birim maliyet · ⑦ üçüncü iade → «Reddedildi»: stok geri gelir ·
⑧ Tazminat ekranında bu iadeler GÖRÜNMEZ · ⑨ telefonda form ve düğmeler · mimar onayı.

## 🟡 K385 — PAKET KAMERASI: OKUTUNCA KAYIT, SİPARİŞ NUMARASIYLA VİDEO · 28.11.2026 · [CANLIDA — HALİL TESTİ KISMEN GEÇTİ 29.11; KALAN ADIMLAR BEKLİYOR]

**Kullanıcı 28.11.2026:** _«Sipariş etiketini 1. okuttuğumda kamera kayda başlasın, 2. okuttuğumda kapansın ve sipariş
numarasıyla bilgisayarımda gösterdiğim yere kaydetsin.»_ Kararlar: 2. okutma bitirir · unutulursa **7 dk** sonra kapanır ·
**sürekli kayıt YOK** (yalnız okutunca) · silme kararı kullanıcıda, varsayılan hiç silinmez.
Tasarım: [docs/paket-kamera-tasarimi.md](docs/paket-kamera-tasarimi.md).

**[KOŞTU] Adım 1 — deneme (28.11):** `araclar/paket-kamera/deneme.cmd` Türkiye bilgisayarında: Hikvision DS-2CD1047G2H-LIUF
(`192.168.1.103`, NVR yok) → 10 sn, **ses var, 1,09 MB**, `D:\AXCALI SİPARİŞ KAYITLARI`'na yazıldı. (ffmpeg `winget` ile kuruldu.)

**[YAZILDI] 28.11 (kullanıcı «hadi başlayalım yazmaya»; önceki video kapanıp yenisi başlar kararı onaylı):**
· Kural saf gövdede `src/lib/paket-kamera/kayit-durumu.ts` (okutma → BAŞLAT/BİTİR · ekran durumu · 7 dk tavan).
· Uçlar `/api/paket-kamera/komut` (GET, salt okuma) · `/durum` (POST, `PAKET_VIDEO_DURUM` izi); kapı `PAKET_KAMERA_SIRRI`
  (`CRON_SECRET` DEĞİL — o sır fiyat yazan uçları da açıyor), yanlış sır 404; `ACIK_YOLLAR`a eklendi.
· `/paketle`: sipariş bulununca `kameraOkutma`, şerit `kamera-seridi.tsx` (Kayıtta / kaydedildi / BAŞLAMADI / yanıtsız).
· Program `araclar/paket-kamera/` (kurulum · kayit-programi · `-Deneme` kipi Bezirga'sız). Migration YOK, yeni izin YOK.
· ÖLÇÜLDÜ maliyet: Vercel ücretli plan, 25→26.11 çağrı bedeli $0,018/gün; 2 sn sorma ≈ +$0,026/gün. Tek yol (localhost yolu
  yazılmadı — gerekçe tasarım §4.2).
· Bekçi `paket-kamera:dogrula` 40 ölçüt, 6 bölüm sayaçlı. Mutasyon (scratchpad harness, kopyadan geri yazım): zararsız
  YEŞİL · 13 bozma KIRMIZI. ⛔ İlk turda «boş sır» ölçütü KÖRDÜ: `NextRequest` başlık sonundaki boşluğu kırpıyor, test
  sınadığı durumu hiç kurmuyordu → ham istekle düzeltildi, kırmızı görüldü. tsc ✓ · eslint ✓ · i18n ✓ (13 anahtar).
**YAYIN 28.11.2026 (kullanıcı «yayınla problem yok»):** `main` 50836006 → **b1580100** (push turu yeşil; ilk tur İKİ bekçide
durdu ve ikisi de HAKLIYDI: `paketleme:dogrula` «paketle/actions.ts iz yazmaz» → kamera eylemleri `kamera-actions.ts`e taşındı ·
`yetki:dogrula` oturumsuz uç gerekçesiz → `API_ISTISNALARI`na gerekçeyle). `PAKET_KAMERA_SIRRI` Vercel production'a eklendi (sensitive).
Canlı ölçüm: doğru sırla `/api/paket-kamera/komut` → `{"durum":"TAMAM",…}` · yanlış sır **404** · `/giris` 200 · `canli:yetki` ✓.
**[YAZILDI] 28.11 akşam (kullanıcı «kalanları yap»):** sipariş sayfasında «Paketleme videosu» satırı (`siparisVideolari`, saf); bekçi
7. bölüm (+10 ölçüt, toplam 50); mutasyon toplamı: zararsız YEŞİL · 19 bozma KIRMIZI. `gelistirme`de — yayın bekliyor.
**[YAZILDI] 29.11 — kullanıcı geri bildirimi (Türkiye denemesi):** ① _«kaydı bitirmek için etiket kutusuna dönüp kodu silip
yeniden okutmak çok vakit alıyor»_ → «Paketlendi» kaydı da bitirir (`kameraBitir`: açık kayıt yoksa HİÇBİR ŞEY yazmaz — Paketlendi
asla kayıt başlatmaz) · ürün kutusunda okutulan kargo etiketi kaydı bitirir · bitince etiket kutusu boşalır, imleç oraya döner.
② _«asıl paketleme videosu açılmıyor»_ (Hikvision VSPlayer «Invalid», deneme videosu açılıyordu): sebep kayıt sırasındaki PARÇALI
MP4. Kayıt bitince `-c copy -movflags +faststart` ile normal MP4'e çevriliyor (yerelde sınandı: `moof` 1→0, süre/ses yerinde);
çevirme düşerse parçalı dosya kalır, video kaybolmaz. Eski videolar için `eski-videolari-duzelt.cmd` (orijinale dokunmaz, yanına
`_duzeltilmis` yazar). Ölçüm: gerçek kayıt **~9 MB/dk** (63 sn = 9,4 MB; 10 sn denemeden çıkan 6,5 MB tahmini AŞILDI).
Bekçi 8. bölüm (+7, toplam 57); mutasyon: zararsız YEŞİL · 24 bozma KIRMIZI.
**YAYIN 29.11.2026 (kullanıcı «yayınla»):** `main` b1580100 → **a3ed6dc1**, Vercel READY, bezirga.com takma adı bu dağıtımda,
kamera ucu TAMAM, `canli:yetki` ✓.
**[YAZILDI] 29.11 gece — kullanıcının tarif ettiği akış:** _«etiketi okutuyorum, kayıt başlıyor, imleç ürün kutusuna iniyor; …
bitince kargo etiketini bir kere daha okutuyorum ve kayıt bitiyor, aynı zamanda sipariş paketlendi olarak işaretleniyor otomatik,
en son imleç tekrar yukarı dönüyor»_ → ürün kutusunda okutulan etiket = Paketlendi (işaretle + kaydı bitir). ⛔ Ürünler eksikse
paketlendi SAYILMAZ ve kayıt BİTMEZ: kırmızı «Paket tamamlanmadı…» + hata sesi (düğmenin `paketlenebilirMi` kuralıyla aynı).
Bekçi pencereleri eskidi ve kırmızı yandı, kod doğruydu: `paketleme:dogrula` teyit bloğu `geriAl`a bağlandı, ses ölçütü ürün
eşleşmesi bölgesine (`kalemBul(` sonrası) daraltıldı — etiket dalındaki BİLİNÇLİ `tonCal(false)` ilk eşleşme sanılıyordu.
Mutasyon: zararsız YEŞİL · 28 bozma KIRMIZI (iki çapa kod taşınınca «uygulanamadı» dedi → taşındı).
**[YAZILDI] 29.11 — kullanıcının GERÇEK akışı (bir önceki tarifin yerine):** _«1) sipariş barkodu okutulur, ürün bilgisi gelir,
çalışan ürünü bulup getirir 2) ürün masaya konur, sipariş barkodu tekrar okutulur ve video kaydı başlar 3) paketleme biter, bir
daha okutulur ve kayıt biter»_ + soru-cevap: ürün kayıt sırasında OKUTULUR (önerilen seçenek). → 1. okutma kayıt BAŞLATMAZ ·
etiket (üst ya da ürün kutusunda) kayıt açık değilse BAŞLATIR, açıksa ürünler tamamsa paketlendi + bitir, eksikse durur.
Başlatma tutmazsa (HATA/YANITSIZ) sonraki okutma yeniden başlatır (`onBasarisiz`). Bekçi 65 ölçüt; mutasyon zararsız YEŞİL ·
32 bozma KIRMIZI.
**YAYIN 29.11 (kullanıcı «canlıya al»):** `main` → **3702ec4a**, Vercel READY, kamera ucu TAMAM, `canli:yetki` ✓.
**[YAZILDI] 29.11 — Türkiye denemesi bulgusu:** üç okutma akışı ÇALIŞTI (kayıt başladı, ürün okutuldu, kayıt bitti) ama ① ilk
okutmadan sonra imleç ürün kutusuna İNMEDİ — iki sebep: kutu henüz çizilmemişti (ref boş) ve iki kutu da bekleyişte
`disabled={bekliyor}` (kilitlenen kutu imleci kaybeder; işlem ortasındaki her odak boşa gidiyordu) · ② üst kutuda tekrar okutma
işe yaramadı: kod kutuda kalıyordu, okuyucu ikinci okutmayı ARKASINA ekledi. Çare: odak hedefe yazılır (`odakHedefi`), kutular
açılınca verilir; bulununca üst kutu boşalır. Bekçi 69; mutasyon zararsız YEŞİL · 35 bozma KIRMIZI. ⚠ Odak davranışı tarayıcıda
ÖLÇÜLMEDİ (tarayıcı otomasyonu yok) — doğrulama Türkiye cihazında.
**YAYIN 29.11 (kullanıcı «yayına al»):** `main` → **cb27890e**, Vercel READY, kamera ucu TAMAM, `canli:yetki` ✓.
**[KOŞTU] Halil testi — KISMİ (29.11, Türkiye, gerçek cihaz, canlı adres):** kullanıcı _«süper çalışıyor»_ — üç okutma akışı
fareye dokunmadan: imleç iniyor, 2. okutma kaydı başlatıyor, 3. okutma paketlendi + kaydı bitiriyor, imleç yukarı dönüyor.
⛔ Henüz DENENMEDİ: video VSPlayer'da açılıyor mu (normal MP4 düzeltmesi) · sipariş sayfası «Paketleme videosu» satırı · telefondan
okutma · 7 dk otomatik kapanma · eksik ürünle 3. okutma uyarısı · mimar onayı. Bir hafta sonra: `[sicak] bağlantı N/25` + fatura.
⛔ **AÇIK:** ③ Türkiye kurulumu (`kurulum.cmd` + sır) ve ilk gerçek paket ·
⑤ Halil testi · telefon yolunun ilk hafta faturası ve
`[sicak] bağlantı N/25` izlenecek.

---

## 🔴 K384 — TRENDYOL ÖDEMESİNE GİREN AMA DEFTERE GİRMEYEN ALACAKLAR + ÖDEME EMRİ MUTABAKATI · 26.11.2026 · [CANLIDA 27.11.2026 — HALİL TESTİ BEKLİYOR]

**YAYIN 27.11.2026 (kullanıcı «yayınla»):** `main` f215a57b → **50836006** (push 173/173) · GitHub durum «Vercel – axc» **success**
09:47:09Z · `/giris` 200 · `canli:yetki` ✓ (CEO/Sahip 34/34). ⚠ Aynı commit'te «Vercel – bezirga-tanitim» **failure** — YENİ DEĞİL
(21.11 yayınında da failure); K374'te kaldırılan tanıtım sitesinin Vercel projesi hâlâ depoya bağlı. Kapatılması kullanıcı kararı. → **03.12.2026 silindi** (bkz. K374 ②).
⚠ Yayın Vercel MCP olmadan doğrulandı (bu oturumda araç yok): kanıt GitHub commit durumu; bezirga.com takma adının bu dağıtıma
geçtiği AYRICA ölçülmedi.

**Kullanıcı 26.11.2026:** önceki oturumun 4 maddelik önerisine (ekran görüntüsü) _«yapalim»_. Öneri 25.11 oturumundan; o
oturumun ölçümleri panoya YAZILMAMIŞTI — bu turda Trendyol API'sinden yeniden ölçüldü (`scripts/tmp/ty-virman-olcum.ts`,
`scripts/tmp/ty-ek-tip-olcum.ts`, salt okuma).

**ÖLÇÜLDÜ (Trendyol API, 26.11.2026; canlı defter tarafı ÖLÇÜLEMEDİ — aşağıda):**

| `/otherfinancials` tipi | ham tip | 200 günde | çekimde |
|---|---|---|---|
| `ReturnInvoice` | Tedarikçi Faturası | 6 kayıt, hepsi alacak: TZM Tazmin ₺1.184 (16.11) · kargo itiraz iadesi ₺38,58 (01.11) · ₺89,51 (01.06) · kurumsal kampanya faturası ₺341,90 (25.06) · ₺172,66 (25.07) | ⛔ YOKTU |
| `IncomingTransfer` | Tahsilat Fişi | 1 kayıt, ₺700 (25.08, e-Dönüşüm paket bedeli) | ⛔ YOKTU |
| `CashAdvance` · `WireTransfer` · `FinancialItem` | — | 0 | — |
| `SupplierFinance` | — | uç 400 (tip adı kabul edilmiyor) | — |
| `PaymentOrder` | Ödeme | 25 kayıt/90 gün, tutar `debt`te (25/25 `credit=0`) | tarih için okunuyordu |

İki tip ödeme emrine GİRİYOR (`paymentOrderId` dolu), deftere girmiyordu → o emirlerde Trendyol'un yatırdığı ile defter ayrışıyordu.
Kâr DEĞİŞMEZ: hakediş `DIGER` kalemlerini kâr motoru okumuyor (yalnız hakediş/ödeme ekranları).

**YAPILAN (bu commit, `gelistirme`):**
① `TY_API_SIPARIS_DISI_TIPLERI` += `ReturnInvoice`, `IncomingTransfer`. Satır anahtarı ham tipten (`Tedarikçi Faturası`) — Excel'den
  gelmiş aynı `TEF…` kaydı ikinci kez YAZILMAZ (rowKey aynı).
② Trendyol'un `description`ı `rawRow`a ` ¦ ` ayracıyla eklenir; `hamdanAciklama` geri okur (aynı dosya, tek gövde). Ödeme dökümünde
  ve bekleyen kalem listesinde tür «Tedarikçi Faturası — TZM Tazmin Faturası» yazar; tür dökümü bu ada göre ayrı satır olur.
  ⛔ Açıklama `rawType`a KONMADI (satır anahtarını değiştirirdi). Şema/migration YOK.
③ **Ödeme emri mutabakatı** (`odemeEmriMutabakati`, saf): her çekimde, yazımdan SONRA, `PaymentOrder` tutarı ↔ defterde o emre bağlı
  kalemlerin toplamı. Üç kova ayrı: tuttu · TUTMADI · incelenemedi (defterde kalem yok). Yazımda `TY_ODEME_MUTABAKATI` izi (liste
  kırpılır ≤40, sayılar tam). `/hakedis` başlığında tek satır hüküm (TY ya da «Tümü» seçiliyken; iz yoksa «henüz çalışmadı», bozuk
  iz «okunamadı — temiz sayılmaz»); tutmayan liste **Detay** sekmesinde, her ödeme no o ödemeyi süzülmüş açar (İlke #16).
④ Bekçi `hakedis:dogrula` **+22 ölçüt** (yeni bölüm, `BOLUM_SAYISI` 13→14). Mutasyon elle (scratchpad harness, kopyadan geri yazım):
  zararsız yorum **YEŞİL** · 10 bozma **KIRMIZI** (iki tip çıkarıldı · açıklama eklenmiyor · tutmayan dalı · incelenemeyen dalı ·
  işaretli emir tutarı · iz sayı kapısı · sıralama · çekim iz adı · ekran açıklamasız tür). `tsc` ✓ · eslint (4 dosya) ✓ ·
  `i18n:kontrol` ✓ (13 yeni anahtar, tr+en) · `iz:dogrula` ✓. i18n: ✓.

⛔ **AÇIK:**
· **① KURU KOŞUM — 26.11 akşamı KOŞTU** (öğleden sonra yerelden DB'ye `pool timeout`, sonra geldi). ⛔ İlk koşumda mutabakat HİÇ
  BASILMADI: kuru koşum o bloğa gelmeden `return` ediyordu (yorumum tersini söylüyordu) → fonksiyona alındı (`mutabakatOlc`), kuru
  dalda «bu koşumun yazacakları» (6 yeni satır, net ₺835,16) da hesaba katılıyor; bekçi +2 ölçüt, 3 mutasyon (zararsız YEŞİL · iki
  çağrı silinince KIRMIZI). **Sonuç: 13 emir · 11 tuttu · 2 TUTMADI · 0 incelenemedi.** Tutmayan ikisi AYNA: `78520211` (02.11)
  Trendyol ₺51.553,08 / defter ₺51.496,22 → **+56,86** · `78406286` (30.10) ₺33.546,52 / ₺33.603,38 → **−56,86**. Yani bir (ya da
  birkaç) kalem yanlış emre bağlı; net etki 0. Defterde ±56,86'lık TEK kalem YOK (ölçüldü) — Trendyol tarafıyla kalem kalem kıyas
  AÇIK. ⚠ Yayımlanırsa başlık bu iki emir için kırmızı yanar — GERÇEK bir ayrışma, yanlış alarm değil; ama kapatma yolu (emir
  düzeltme) henüz yok: ③ çekim emir no'yu yalnız BOŞSA doldurur. Yayın kararı kullanıcıda.
  ─── ② **«yanlış bağlı kalem» hipotezi ÇÜRÜDÜ (26.11, ölçüldü):** iki emrin Trendyol kalem listesi (63 kalem) defterle satır
  anahtarıyla BİREBİR aynı, ayrışan 0; Trendyol'un KENDİ kalemlerinin toplamı = defter (51.496,22 · 33.603,38). Fark Trendyol'un
  kendi listesi ile kendi yatırdığı arasında → defterde düzeltilecek şey YOK (yazmak uydurma olurdu). **Kullanıcı kararı «1»:
  ayrım yapılsın.** ⚠ Önerilen ölçüt («defter = Trendyol'un listesi ise gri») TESLİM EDİLEMEZDİ: çekimin istemediği bir tür hem
  listede hem defterde yoktur → K384'ün asıl yakaladığı şeyi gizlerdi. Uygulanan ölçüt **AYNA**: farkları kuruşuna birbirini
  sıfırlayan emir çifti → «ödemeler arası kayma (Trendyol kaynaklı, para tam)», GRİ, kayıt (K49 — kapatılamaz yazar); eşi olmayan
  fark KIRMIZI kalır. Eşleme bütün aday çiftleri tarih uzaklığına göre sıralar (sırayla dolaşan ilk sürüm en yakın eşi kaçırıyordu
  — bekçi vakası). Bekçi **+10 ölçüt** (toplam 283) · mutasyon: zararsız YEŞİL, 8 bozma KIRMIZI (bir mutasyon parantezi bozup
  çöküyordu — geçersiz sayıldı, düzgün kurulup yeniden koşuldu). Kuru koşum: **13 emir · 11 tuttu · 0 TUTMADI · 2 kayma · 0
  incelenemedi.** → Yayına engel kalmadı; yayın kullanıcının «yayınla»sını bekler.
· **② Geçmiş (öneri madde 4) — 26.11 KOŞTU (kullanıcı «onay veriyorum»):** Excel'den gelmiş 4 «Tedarikçi Faturası» (₺4.304,88,
  yeniden ölçüldü) emirsiz + ödeme günsüzdü. ÜÇ bağımsız kaynak aynı emri verdi: Excel dosya adı · TY API `ReturnInvoice` ·
  `PaymentOrder` (yatırılan = defter emir toplamı + kalem, kuruşuna). `scripts/canli-k384-tedarikci-emir-onar.ts` (TEK_SEFERLIK,
  rowKey'e kilitli, yalnız boş alan, tek işlem, `--geri` hâle bağlı): kuru 4/0 sorun → yazım → **geri okuma 4/4** → dört emir
  (54482538 · 54564247 · 55181010 · 59702717) **TUTUYOR** · iz `K384_TEDARIKCI_EMIR_YAZILDI` ×4 (eski+yeni) · ikinci koşum 0 yazım.
  Bekleyen para ₺4.304,88 düşer (aylar önce ödenmişti).
· **④ YENİ BULGU — DEFTERDE HİÇ OLMAYAN KAYIT:** TY API'de `TEF2025000000083` · ₺139,78 · 25.12.2025 · emir `54412721` · kurumsal
  kampanya faturası — defterde **0 kayıt** (o ödemenin Excel'i yüklenmemiş olabilir; ÖLÇÜLMEDİ). Alan doldurma değil, EKSİK KAYIT
  işi; ayrı karar bekliyor.
· **③ Tazminat kaydı** — ₺1.184'ün `/tazminat`ta karşılığı yok; Trendyol faturada sipariş no vermediği için otomatik eşleşmez.
  Bu işe katılmadı (hakedişi düzeltir, kârı değiştirmez).

**Halil test listesi (kuru koşum temizse, yayından sonra):**
① `bezirga.com/hakedis` → başlıkta senkron satırının altında «Trendyol ödeme kontrolü: N ödemenin N tanesi … kuruşuna tuttu» (ilk
  otomatik çekimden sonra).
② Detay sekmesi → Geçmiş ödemeler → **16.11.2026** ödemesi (emir `79127939`) → aç → tür dökümünde **«Tedarikçi Faturası — TZM Tazmin
  Faturası · 1 · ₺1.184,00»**; ödemenin toplamı Trendyol panelindeki 16.11 ödemesiyle **kuruşuna** aynı.
③ Aynı yerde **01.11.2026** ödemesi (emir `78610207`) → «Tedarikçi Faturası — MP Kargo İtiraz İade Faturası · ₺38,58».
④ Bir ödeme tutmazsa başlık kırmızı «N Trendyol ödemesi … tutmuyor → Hangileri»; tıklayınca Detay'da liste, ödeme no'ya basınca o
  ödeme süzülmüş açılır.

---

## 🔴 K383 — «0 STOKLU OLANI PASİFE ALAMADIM»: AKTİF KUTUSU SUNUCUYA HİÇ GİTMİYORDU · 21.11.2026 · [YAZILDI — YAYIN BEKLİYOR]

**Kullanıcı 21.11.2026 (ekran görüntüsü):** Weewell WMV865 ikiz kaydı (SKU `8682911650349` · Firma SKU `KAME-WWL-0001` ·
barkod `133` · stok 0 · son hareket 01.01.2026); _«0 stoklu olanı pasife alamadım bir türlü»_.

**ÖLÇÜLDÜ:** canlı kayıt `isActive = 1`, `updatedAt` **08:12 UTC** — kullanıcının kaydı YAZILDI (ad/marka/kategori gitti), aktiflik
değişmedi; Vercel günlüğünde hata YOK (sessiz). Kod: `urun-formu.tsx` varyantları tek gizli alanda JSON gönderir
(`gonderilecek.varyantlar`) ve o eşleme `aktif`i **içermiyordu**; sunucu şeması `aktif: z.boolean().default(true)` → alan gelmeyince
HER kayıtta aktif yazıldı. K315 (21.09) kutuyu ve sunucu kuralını eklemiş, ORTA HALKAYI (gönderim) atlamıştı; bekçi iki ucu ölçüyor,
bağı ölçmüyordu. _(Anayasa: «zincir, halkalarının varlığıyla değil bağlantısıyla sınanır» — `formuOku` vakasının ikizi.)_
⚠ **YAN ETKİ:** pasif bir kaydın formu HERHANGİ bir sebeple kaydedilince kayıt sessizce AKTİF oluyordu. Örnek: öteki Weewell kaydı
(HBCV…, stok 5, raf A21) 26.09'da betikle pasife alınmıştı, 08:10 UTC'de düzenlenince aktif oldu — bu kayıt için aktif olmak doğru,
ama mekanizma yanlıştı; K315'in «pasiften aktife eksik bilgiyle geçilmez» kapısı bu yolda hiç sorulmuyor değildi, soruluyordu ama
kullanıcı «aktif et» demeden geçiliyordu.

**YAPILAN (bu commit, `gelistirme`):** `gonderilecek.varyantlar`a `aktif: v.aktif` (tek satır). Bekçi `urun-aktiflik:dogrula`
**+3** (gönderim bloğunda alan — `gonderilecek` nesnesine daraltılmış · sunucu varsayılan kapısı · düzenleme sayfası kayıttaki hâli
veriyor) · mutasyon `urun-aktiflik-mutasyon:kontrol` **+1** (alan silinince KIRMIZI, görüldü). `tsc` ✓ · `lint` ✓ · i18n: ✓ (yeni
metin yok) · şema/izin/migration YOK.

**Halil test listesi (yayından sonra):**
① `bezirga.com/urunler` → Weewell (`KAME-WWL-0001`) → Düzenle → «Aktif — aramada ve okutmada çıkar» kutusunu KALDIR → Kaydet →
listede **«pasif»** rozeti; arama ve okutmada çıkmamalı; `/stok`ta satır solgun/işaretli.
② Öteki Weewell (`HBCV00000DD5L6`, stok 5) aktif kalmalı — ona dokunulmadı.
③ Pasifi geri açmak K315 şartına bağlı (geçerli EAN · kategori · marka); `133` geçerli EAN değil — geri açmak istenirse önce barkod.

---

## 🔴 K390 — CANLIDA «YEDEK İNDİR» VE «ŞİMDİ YEDEK AL» SUNUCUYU DÜŞÜRÜYORDU · 09.12.2026 · [YAZILDI — YAYIN BEKLİYOR]

**Kullanıcı 09.12.2026:** `/api/yedek` ekranı «This page couldn't load» + «13 günün yedeği ALINMAMIŞ» görüntüsü; iki öneriye «evet».

**ÖLÇÜLDÜ:** Vercel günlüğü 09.12 **17:50:16 · 17:50:20 · 17:50:53 · 17:51:01 UTC** — `/api/yedek` dört kez «instance was
killed because it ran out of available memory»; 17:50:53'te aynı kopyadaki **`/api/cron/hb-cekim` de düştü**. Bilgisayardaki
09.12 yedeği **346 MB** (K382'de Vercel ~220 MB'ta ölüyordu). Bulut (Blob `list`, tek çağrı) son yedek **21.11** — K382 ①
(GitHub sırları) yapılmamış, gece işi hiç koşmamış. Bilgisayar yedekleri iki klasörde de **09.12'ye kadar** her gün var.

**YAPILAN — VERİ (kullanıcı «evet»):** bugünün yedeği bilgisayardan buluta: `canli-yedek-bulut.ts` → **2026-12-09 · 525 640 satır
· 332,4 MB · geri okundu, özetler birebir · 201 sn · çıkış 0**; 30 gün kuralı **16 eski** bulut dosyasını sildi.

**YAPILAN — KOD:** `canliYedekUretilebilirMi` (`yedek-bicim.ts`, `VERCEL=1` → hayır). Kapılı: `/api/yedek` **410** + sözlük
metni · `simdiYedekAl` yazımdan önce geri döner · sayfada iki «indir» düğmesi yerine açıklama · «Şimdi yedek al» düğmesi
çizilmez. Bilgisayarda üçü çalışmaya devam eder. Hazır yedekler listeden akışla indirilir (bellek harcamaz). Sözlük
`sunucudaUretilmez` + `yedekKactiNe` güncellendi · el kitabı iki satır. Bekçi `yedek:dogrula` **+10 ölçüt (97 ✓)**; mutasyon
elle **8/8** (zararsız YEŞİL · karar hep/hiç · rota kapısı · 200 · eylem kapısı · düğme kapı dışı · sayfa sabit true KIRMIZI).
`tsc` ✓ · `i18n:kontrol` ✓ · lint ✓. i18n: ✓. Şema/izin YOK.

⛔ **AÇIK:** K382 ① GitHub sırları hâlâ kullanıcıda — eklenmezse bulut yine yalnız elle güncellenir.

**Halil test listesi:** ① yayından sonra `/ayarlar/disa-aktarma` → «Yedek dosyasını indir» ve «Şimdi yedek al» YOK, mavi
açıklama var · ② listede **bezirga-2026-12-09.json · ~332 MB** → «indir» iner · ③ ben: Vercel günlüğünde `/api/yedek`
«ran out of memory» yayından sonra **0**.

---

## 🔴 K382 — BULUT YEDEĞİ 06.11'DEN BERİ ALINAMIYORDU: VERCEL'DEN GITHUB ACTIONS'A, ESKİLER SİLİNDİ, BUGÜNÜNKÜ YÜKLENDİ · 21.11.2026 · [YAZILDI — YAYIN + GITHUB SIRLARI BEKLİYOR]

**Kullanıcı 20.11.2026:** K381 raporundaki «bulut yedeği 05.11'den beri bitmiyor … ayrı kalem olarak açayım mı»
sorusuna _«eski yedekleri sil yenileri al»_; seçimler (soruyla): **yerel 14 gün · bulut 30 gün (kodun kuralı)** ve
**gece yedeği GitHub Actions'ta**.

**ÖLÇÜLDÜ:**

| soru | ölçüm | sonuç |
|---|---|---|
| bulut neden duruyor | `/api/yedek/otomatik` her gece 00:00 + 02:00 UTC «instance was killed because it ran out of available memory» (ilk 24.10); son başarı manifestte **06.11 00:00 UTC, 220,6 MB**; `YEDEK_UCU_KOSTU` izi 06.11 (sunucu saatiyle 05.11 görünür — iz tarihleri 1 sa kayık) | 220 MB'ı aşınca Vercel belleği bitiyor; 02:01'deki ölüm aynı kopyadaki `hb-cekim`i de götürüyor |
| yedek ne kadar | bilgisayardan ölçüm 20.11 23:00 UTC: **273,0 MB · 434 837 satır · 232 sn** (geri okuma 13,9 sn) | Vercel'in 60 sn tavanının 4 katı; sorun bellek değil yalnız, SÜRE de |
| bulutta ne vardı | manifest **32 kayıt · 5 447 MB** (06.10 → 06.11); saklama 30 gün ama iş hiç bitmediği için silme de koşmadı | eskiler birikmiş |
| yerelde ne vardı | `axcali/veri/yedek-yerel` 29 günlük dosya 5,8 GB (24.10 **0 bayt**) · `axcali-operasyon/veri/yedek-yerel` **68 dosya 11 GB** (10.09'dan beri, `canli:yedek-dosya` saklama uygulamıyor) | iki görev aynı yedeği iki klasöre yazıyor |
| bilgisayar görevleri | 19→20.11 gecesi uykuda; iki yedek görevi 13:25'te uyanınca koştu, 10 dk sınırında **terminated** (267014) ama dosya 13:31'de yazılmış | yerel yedek bilgisayara bağlı |

**YAPILAN — VERİ (20.11, kullanıcı seçimiyle):**
① **Bugünün yedeği buluta yüklendi** (bilgisayardan, üretim gövdesiyle `gunlukYedekYaz` + `blobHedefi`):
  `yedek/bezirga-2026-11-21.json` **286 263 717 B · 273,0 MB · 434 837 satır · geri okundu, özet birebir · 232 sn**.
  30 gün kuralı **16 eski bulut dosyasını sildi** (06.10 → 21.10; `get` ile doğrulandı: 06.10 ve 21.10 YOK, 22.10 VAR).
② **Yerel 14 gün:** 06.11 ve öncesi silindi — axcali **16 dosya** (0 baytlık 24.10 dahil), operasyon kopyası **56 dosya**; toplam
  **72 dosya · 10,0 GB**. İki klasörde de 07.11 → 20.11 (12'şer dosya) kaldı. Ağustos–Eylül onarım anlık görüntüleri
  (`bag-anlik-*`, `hakedis-bag-oncesi.json`, `sonda__*`) SİLİNMEDİ — günlük yedek değil, vaka kanıtı.
  ⚠ Disk: silmeden önce ~17 GB, silme anında 15 GB, sonra **11,4 GB**, bulut yüklemesi bitince 13,6 GB boş — yani başka bir
  şey aynı saatlerde yer yiyor (gece bekçi turu uyanınca gündüz koştu; `axcali-gece` ağacı). Ölçüm yarım, nedeni YAZILMADI.
③ ⛔ **MANİFEST HATASI YAKALANDI VE ONARILDI:** yükleme sonrası manifest **16 kayıt**, bugünün kaydı YOK, dosya Blob'da VAR.
  Sebep ölçüldü: `yaz()` manifesti 33'e yazdı; hemen sonra `sil()` manifesti YENİDEN okudu ve **CDN önbelleğinden ESKİ hâlini**
  (32, günün kaydı yok) aldı, 16 düşüp 16 yazdı → günün kaydı kayboldu. Onarım: manifest `useCache:false` ile okunup kayıt
  `head()` üstverisinden (286 263 717 B, 23:03:37 UTC) eklendi → **17 kayıt · 3 391 MB**. ⚠ İlk onarım denemesinde `get()`
  üstverisi `size=0` döndü; sıfır boyut yazıldı, `head()` ile düzeltildi — ölçmeden yazılan rakam yanlış çıktı, düzeltildi.

**YAPILAN — KOD (bu commit, `gelistirme`):**
① `src/lib/yedek-hedefi.ts`: manifest okuması `useCache: false` (SDK: «bypasses the CDN cache»), yazımı `cacheControlMaxAge: 60`.
  Aynı adla üzerine yazılan dizin dosyası tam bu sınıf; K192'nin «manifest hızlandırıcıdır, dosya kanıttır» ilkesi aynen.
  ⭐ **②-geri okuma da aşar (ölçüldü 20.11 23:31 UTC):** yeni betiğin ilk gerçek koşumu, aynı günün yedeğini İKİNCİ kez yazdı
  ve `oku()` CDN'den sabahki içeriği aldı → özetler tutmadı → **`OKUNAMADI`, çıkış 1** (yalancı kırmızı; dosya depoda doğruydu —
  manifest `useCache:false` ile 17 kayıt, günün kaydı var). Geri okuma bir doğrulamadır, depodaki içeriği ölçmek zorundadır;
  `oku()` artık `useCache: false`. Günlük yeni ad bu tuzağa düşmezdi, tekrar koşum (elle tetik, GitHub re-run) düşerdi.
  **Düzeltmeden sonra ikinci gerçek koşum (20.11 23:38 UTC, aynı gün üçüncü yazım): ✓ yazıldı ve GERİ OKUNDU — 273,1 MB ·
  434 936 satır · geri okuma 9,5 sn · toplam 195 sn · silinen 0 · çıkış 0.** Betik iki yönde sınandı: önce doğru kırmızı, sonra yeşil.
② **`scripts/canli-yedek-bulut.ts` (yeni, SUREKLI)** + **`.github/workflows/gece-yedek.yml`** (01:00 UTC + elle tetik): aynı
  `gunlukYedekYaz` + `blobHedefi`, aynı ad/manifest/30 gün; yapılandırma `.env.canli` ya da ortam değişkenleri
  (`CANLI_DATABASE_URL` · `BLOB_READ_WRITE_TOKEN`); sır yoksa iş akışı **KIRMIZI** biter. Başarıda `YEDEK_UCU_KOSTU` izi
  (`userAgent: github-actions`) — `/ayarlar/disa-aktarma` «en son koştu» okumaya devam eder.
③ `/api/yedek/otomatik`: yetkili çağrıya **410 TASINDI** döner, yedek ALMAZ (`gunlukYedekYaz` çağrısı yok); yetkisiz yine 404 +
  günde bir red izi. `vercel.json`dan 00:00 cron'u **çıkarıldı**. Eski gerekçe dosya başlığında duruyor.
④ `src/lib/yedek-yaz.ts`: `YEDEK_UCU_KOSTU` tek kaynak (rota sabiti ondan beslenir).
⑤ **Bekçi** `yedek:dogrula` eski «503/500 dalı» ölçütü gerekçesiyle kaldırıldı, **13 yeni ölçüt** (rota çağırmıyor · 410 · cron
  listesi dolu ve yedeksiz · iş akışı zamanlı+elle · iki sır ADIYLA ve değer yok · sır yoksa exit 1 · betik çağrısı · betik
  üretim gövdesi + kütüphane doğrudan yok · exit 1 + hüküm cümlesi · KOSTU izi · useCache · cacheControlMaxAge · düğme aynı
  gövde). **Mutasyon elle (harness yok — AÇIK ④):** zararsız yorum YEŞİL · `useCache` kaldırılınca KIRMIZI · rota 200 dönünce
  KIRMIZI · Blob sırrı bağı kalkınca KIRMIZI · cron'a yedek geri eklenince KIRMIZI. `tsc` ✓ · `lint` ✓ (66 eski uyarı) ·
  `cron-yollari` 63 ✓ · `erisim` 27 ✓ · `oturum` 62 ✓ · `yetki` 94 ✓ · `yayin-boslugu` 35 ✓ · i18n: ✓ (kullanıcı metni yok) ·
  şema/izin/migration YOK.

⛔ **KULLANICIDA — ÜÇ ADIM, SIRASIYLA:**
· **① GitHub sırları:** depo → Settings → Secrets and variables → Actions → New repository secret:
  `CANLI_DATABASE_URL` (Vercel → Settings → Environment Variables → `DATABASE_URL` değeri) ve `BLOB_READ_WRITE_TOKEN`
  (Vercel → Storage → Blob → `.env.local` sekmesindeki jeton). Sonra Actions → «Gece bulut yedegi» → **Run workflow** → yeşil
  olmalı; `/ayarlar/disa-aktarma`da bugünün yedeği «github-actions» ile görünmeli. Sır eklenmeden gece yedeği **hiç koşmaz**
  (kırmızı kalır) — bu bilinçli: sessiz atlama yok.
· **② «yayınla»** — vercel.json cron'u ve 410 ancak yayınla canlıya gider; o güne kadar Vercel ucu gece ölmeye devam eder.
· **③ cron-job.org:** `/api/yedek/otomatik`i çağıran 02:00 UTC işi **silinmeli**; yayından sonra 410 alır ve kırmızı yanar.

⛔ **AÇIK:**
· **① «Şimdi yedek al» düğmesi Vercel'de koşuyor ve aynı sebepten ölür** (19.11 05:14 ve 05:17'de iki kez «ran out of
  memory»). Çaresi GitHub iş akışını tetiklemek (jeton gerekir) ya da düğmeyi «yedek GitHub'da alınır» diye kapatmak —
  kullanıcı kararı; bu turda dokunulmadı, kullanıcıya düğmeye basmaması söylendi.
· **② Yerel kopya görevi (`Selliora Yerel Yedek`, operasyon klasörü) saklama uygulamıyor** ve `Selliora Gunluk Yedek`le aynı
  dosyayı ikinci kez yazıyor (günde 2 × 285 MB). Birini kapatma ya da ona 30 gün kuralı — kullanıcı kararı.
· **③ GitHub schedule sarkması** (depoda ölçülü): günlük yedek için kabul edildi; kaçan gün `yedek-bosluk` ekranında kırmızı.
· **④ Yedek bekçisinin mutasyon harness'i yok** — bu turun 5 mutasyonu elle koşuldu, kalıcı harness açık.
· **⑤ Disk tüketimi**: silme 10 GB açtı ama boş alan 17 → 11,4 GB'a indi; `axcali-gece` çalışma ağacı ve gündüz koşan gece
  turu şüpheli, ÖLÇÜLMEDİ (du zaman aşımına düştü).

**Halil test listesi:**
① Kullanıcı: sırları ekle → Actions → «Gece bulut yedegi» → Run workflow → **yeşil**; günlükte «✓ yazıldı ve GERİ OKUNDU».
② Kullanıcı: `/ayarlar/disa-aktarma` → son yedek **21.11 · 273,0 MB**, çağıran «github-actions» (yayından sonra).
③ Ben: ertesi gece 01:00 UTC koşumundan sonra manifest 18 kayıt ve günün kaydı MANİFESTTE (önbellek hatasının tekrarı yok).
④ Kullanıcı: cron-job.org'daki yedek işini sil; yayından sonra Vercel günlüğünde `[yedek-ucu] K382` satırı en fazla birkaç kez.
⑤ Ben: Vercel günlüğünde `/api/yedek/otomatik` «ran out of memory» yayından sonra **0**; `hb-cekim`in 02:01 ölümü kesilmeli.

---

## 🔴 K381 — 20.11 KESİNTİSİ (08:47–10:37 ALM.): KAS AYAKTAYDI, YENİ BAĞLANTI AÇILAMADI — GÜNLÜK SEBEBİ AYIRAMIYOR, İKİ ÖLÇÜM EKİ · 20.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 20.11.2026:** _«Bugün program Almanya saati 08:50 civarında kapandı, 10:52 gibi tekrar
geldi, herhangi bir şey değiştirmedim. Bu durum tehlikeli bir hal alıyor, sebebini derin araştırma ile
bulabilir misin»_ → rapor → _«yani sorunu buldun mu»_ → «kısmen» → _«yaz»_.

**ÖLÇÜLDÜ (hepsi salt okuma; Vercel günlüğü + KAS sayaçları + bilgisayar olay günlüğü + yerel deney):**

| soru | ölçüm | sonuç |
|---|---|---|
| ne zaman | ilk `havuz takıldı` **07:47:17 UTC** (`POST /satislar`), son **09:36:50 UTC**; kullanıcı 07:50 / 09:52 dedi | 1 sa 50 dk; gözlemle tutuyor |
| kim düştü | yalnız sayfalar: `/satislar` 387 · `/` 294 · `/paketle` 76 · `/giris` 5 hata satırı; çekim uçları **1+1** | sayfalar |
| KAS kapalı mıydı | 08:40:37 UTC `hb-cekim` aynı bölgeden **yazdı** («AuditLog yazıldı», sayım 9128 tuttu); sıcak tutma ucu kesintiden sonra **boşluk izi yazmadı** (= elindeki tek bağlantı hiç düşmedi) | **hayır** — var olan bağlantılar çalıştı, **YENİ bağlantı kurulamadı** |
| sunucu | `Uptime` 10,58 gün (09.11'den beri yeniden başlamadı) · `Threads_connected` 17/500 · `Connection_errors_max_connections` 0 · `Max_used_connections` 99 · bizim 9–15/25 (5 Vercel çıkış IP'si) · `skip_name_resolve ON` · `max_connect_errors 100` · `host_cache_size 628` · `performance_schema OFF` (host_cache okunamıyor) | sağlıklı; ortamda başkasının **dakikada ~285 yanlış parolalı** deneme seli (`Access_denied_errors` 4,34 M ≈ `Aborted_connects`) |
| yayın / kod | pencerede dağıtım yok (`dpl_249hz…` 19.11 07:10 UTC'den beri); Vercel ve All-Inkl için 20.11 arıza kaydı bulunamadı (netzwelt · stoerungheute · isdown) | elendi |
| bilgisayar | 19.11 15:28 UTC → 20.11 12:22 UTC **uykuda** (Power-Troubleshooter); saatlik çekim 19.11 13:02'den 20.11 13:24'e hiç koşmadı | ikinci bakış açısı YOK; gece turu + iki yedek 20.11 13:25'te uyanınca koştu |
| önceki günler | **18.11** sayfalar 09:17 → ≥ 11:26 UTC · **19.11** çekim uçları 08:26:52 → 10:37 UTC (`channelAccount.find*` pool timeout + 08:27–10:37 sürekli «Task timed out after 60 seconds») · **20.11** sayfalar 07:47 → 09:37 UTC | üç gün aynı sabah penceresi; düşen taraf **o anda yeni bağlantı isteyen** |
| cron-job.org sıcak tutma | `BildirimImleci.veritabani:son-erisim` dakika dakika ilerliyor (12:48 → 12:50 UTC okundu) | **çalışıyor** — K380 ② kapandı |

⭐ **BELİRLEYİCİ DENEY (20.11, yerel, AYNI sürücü mariadb 3.5.3 + AYNI bağdaştırıcı · `scripts/tmp/havuz-deneyi.ts`):**
kapalı port `127.0.0.1:1` (anında RET) → 40,8 sn sonra `pool timeout … after 20050ms (active=0 idle=0 limit=3)` ·
kara delik `203.0.113.1:3306` (cevapsız) → 40,4 sn sonra **birebir aynı metin** · gerçek KAS → 575 ms bağlandı.
Sebep zinciri ikisinde de `PrismaClientKnownRequestError → DriverAdapterError → 45028`; altında ret ya da zaman aşımı kodu YOK.
**Sonuç: üç günün günlüğü KOTA REDDİ (1226) ile EL SIKIŞMA TAKILMASINI AYIRAMAZ.** Sürücünün kaynağında sebep ekleyen bir dal var
(`pool failed to retrieve…`, `#errorCreatingConnection`) ama bağdaştırıcı üstünden bize ulaşmıyor — kaynak okuması deneyle çürütüldü.
⚠ **K380 DÜZELTMESİ (eski gerekçe SİLİNMEDİ):** «sayfalar 10,2 · 20,2 sn = sunucunun `connect_timeout` katları» okuması yanlıştı;
o süreler havuzun kendi `acquireTimeout`u (18.11'de 10 sn, K380 sonrası 20 sn) — deney aynı süreyi kapalı portta da üretti.
K380'in «kota dolu değildi (8/25, PC'den 113–173 ms)» ölçümü GEÇERLİ ve 18.11 için kotayı dışlıyor; 19–20.11 için kota ölçümü YOK.

**HÜKÜM YOK — iki aday, ikisi de açık:** **A) kota (25) dolu** — sıcak kopyalar (dakikalık çekimler + buybox + açık sekmelerin
dakikalık yoklamaları) 1–3 bağlantı tutar, sakin anda 9–15; sabah sayfalar eklenince dolabilir; var olanlar çalışır, yeni ret yer
(22.10 probu kota dolan dakikaları Vercel hatasıyla eşleştirmişti). **B) KAS tarafı Vercel çıkışlarına yeni el sıkışmayı durduruyor**
— 18.11 PC ölçümüne uyuyor, bizden ölçülemez. Ayıracak tek şey SÜRÜCÜNÜN HAM CEVABI; aşağıdaki ① onu yazar.

**YAPILAN (bu commit, `gelistirme`):**
① **Tek bağlantı teşhisi** — `src/lib/baglanti-teshisi.ts` + `lib/prisma.ts`: K359 kapısı (30 sn'de bir) açılınca havuzdan
  BAĞIMSIZ `createConnection` (5 sn) + dış yarış (5,5 sn); günlüğe `[prisma] tek bağlantı teşhisi: {"sinif":…}`.
  Sınıflar: KOTA_DOLU 1226 · SUNUCU_DOLU 1040 · SUNUCU_ENGELI 1129/1130 · KIMLIK_REDDI 1045 · RET · ZAMAN_ASIMI 45012/ETIMEDOUT ·
  DNS · BAGLANDI (+ o anki bağlantı sayımız + KAS'ın gördüğü kaynak IP) · ASILI · ATLANDI. Parola maskeli. **Bedeli:** zaten
  düşmüş isteğe ≤ ~5,5 sn. **Gerçek davranış ölçüldü (`scripts/tmp/teshis-deneyi.ts`):** KAS → BAGLANDI 186 ms, 13 bağlantı,
  kaynak IP doğru · kapalı port → RET `ECONNREFUSED` 11 ms · kara delik → ZAMAN_ASIMI 45012 **5 015 ms** · adres yok → ATLANDI.
② **Bağlantı sayısı izi** — `/api/cron/sicak` her dakika `[sicak] bağlantı n/kota kaynak IP` yazar (aynı havuz bağlantısı,
  SIRAYLA — K355 yasağı aynen), cevaba `baglanti` alanı; `n ≥ kota − SAYFA_HAVUZU_BOYUTU` (25 − 3 = 22, türetilmiş eşik: yeni
  sayfa kopyasının tam açılamayacağı an) olunca `AuditLog` `VERITABANI_KOTA_YAKIN`. Ölçülemeyen → `?`, iz yok (ölçemedim ≠ az).
  Kesintide bu uç ayakta kaldığı için (20.11 ölçümü) kota eğrisini o anda da yazabilecek tek yer.
③ **Bekçi** `cron-yollari:dogrula` **53 → 63** (sayım + koşullu iz kullanıma bağlı · sıra · günlük/cevap · `kotaYakinMi` ·
  `kaynakIp` · teşhis çağrısı bitişik · `teshisSinifi` 10 değer · `parolasiz` · süre bütçesi) · **mutasyon** `uyari-cron-mutasyon:kontrol`
  **14 → 19** (zararsız yorum YEŞİL · eşik `kota − 3 → kota` KIRMIZI · sıcak koşul `false` KIRMIZI · koşul kalkıp her dakika iz
  KIRMIZI · teşhis çağrısı silinince KIRMIZI). `tsc` ✓ · `lint` ✓ (67 eski uyarı, bu dosyalarda değil) · `mutasyon-capa` 1357 ✓ ·
  `mutasyon-cakisma` ✓ · i18n: ✓ (kullanıcı metni yok) · şema/izin/migration YOK.

**YAYIMLANDI 21.11.2026 01:58 İstanbul (20.11 22:58 UTC)** — kullanıcı «yayinla» dedi. `gelistirme` push kapısı **173/173**
(702 sn), `main` ileri sarıldı (`fa6bbe1b..71b3dfac`), `main` push kapısı **173/173** (957 sn), ikisinde de `PUSH CIKIS KODU=0`
dosyadan. `dpl_ELEbZt3pkkeSgJHT712BEjwESnYk` **READY** (fra1, 61 sn) · alias `bezirga.com` + `www.bezirga.com` (+ `axc-seven`,
K380 ③ açık) · `aliasError: null`. Canlı yoklama: `/giris` **200 ×3 — 0,74 · 0,34 · 0,94 sn** · `/info` 200 · `/api/cron/sicak`
sırsız **404**, sırlı **200** ve cevapta **`baglanti: {n: 9, kaynak: 3.66.226.91, kota: 25}`** (yeni alan canlıda) ·
`canli:yetki` ✓ (CEO 34/34 · Sahip 34/34). Günlük: yayından sonraki ilk 11 dakikada **her dakika** `[sicak] bağlantı N/25
kaynak 3.66.226.91`, N = **6–15** (Halil ① beklentisi 9–15 ile uyumlu; 15 tepe). `tek bağlantı teşhisi` satırı henüz YOK —
doğru: havuz pes etmedi, kapı açılmadı; ilk kesintide görülür (Halil ③).

**ACİL KOL (kesinti tekrar başlarsa, kök sebep çözülmeden):** Vercel → Deployments → son dağıtıma **Redeploy**. Bütün kopyalar
yenilenir, eski bağlantılar düşer; K359'da aynı hamle hatayı sıfıra indirmişti. Günü kurtarır, sebebi çözmez.

⛔ **AÇIK:**
· **① Sebep bir SONRAKİ kesintide okunur:** günlükte `[prisma] tek bağlantı teşhisi` satırının `sinif`i. Yayın olmadan ölçüm
  başlamaz — [YAYIN BEKLİYOR] bu kez acil. Sınıfa göre yapısal karar: KOTA_DOLU → çekim uçları koşum sonunda bağlantıyı bıraksın /
  cron-job.org sıklığı / 25 kotalı paylaşımlı MySQL'den çıkış (K355 altyapı kararı); ZAMAN_ASIMI · RET → KAS'a kaynak IP'lerle soru
  (teşhis BAGLANDI derken `kaynak` yazıyor); BAGLANDI → bozuk olan havuz/kopya, K359 ailesi yeniden açılır.
· **② Bulut yedeği 05.11'den beri bitmiyor — → K382 AÇILDI 21.11 (eskiler silindi, bugünkü yüklendi, GitHub Actions yazıldı):** `/api/yedek/otomatik` her gece 00:00 ve 02:00 UTC
  «instance was killed because it ran out of available memory» (ilk 24.10); son `YEDEK_UCU_KOSTU` izi **05.11 00:01 UTC**.
  02:01:06'daki ölüm aynı kopyadaki `hb-cekim` çağrısını da götürüyor. Elde yalnız bilgisayarın yerel yedeği var (`YEDEK_ALINDI`
  günde 1; 13.11 yok; bilgisayar uyurken atlanır). Kullanıcı kararı bekler: K382 olarak açılsın mı.
· **③ Bilgisayar uyuduğunda gece turu ve yedekler kaçıyor** (bilgi; 19→20.11 gecesi üçü de 13:25'te uyanınca koştu).
· **④ `scripts/tmp/*` deney betikleri depoya girmez** (gitignore); K381 ölçümlerinin yeniden koşulabilir hâli: `havuz-deneyi.ts` ·
  `teshis-deneyi.ts` · `kesinti-sayaclari.ts` (hepsi salt okuma, `.env.canli` ile).

⭐ **─── ② İLK ÖLÇÜLEN KESİNTİ — 02.12.2026 (kullanıcı «TR 10:22'de yine oldu, kendisi düzeldi»):** Vercel günlüğü
(`vercel logs --scope technsug-ops-projects --project axc`, 04:00–08:20 UTC, tek dağıtım `dpl_41YSQ…M6tFd5`, salt okuma):
· **Pencere:** ilk `havuz takıldı` **06:57:11 UTC** (`/satislar`), son **07:30:05 UTC** → **09:57–10:30 TR, ~33 dk**. Düşenler yalnız
  sayfalar (`/` · `/satislar` · `/alimlar` · mal kabul · ürün · `/giris`); 53 takılma.
· **Teşhis sınıfı: 52 / 52 `ZAMAN_ASIMI`** (45012 «failed to create socket after 5000ms», `kaynak: null`). **KOTA_DOLU 0 · BAGLANDI 0 · RET 0.**
· **Kota dolu DEĞİLDİ:** sıcak uç pencere boyunca her dakika yazdı, bağlantımız **2–13 / 25** (eşik 22'ye hiç yaklaşmadı).
· **Çekimler çalıştı:** ty-cekim 34 · hb-cekim 17 · sicak 34 istek, her dakika `AuditLog yazıldı`.
· **Ayırt edici:** sıcak ucun kaynağı 07:07'de `63.176.150.101` → **`3.70.170.235`** değişti ve o IP'den bağlantı KAS'ta görüldü — yani
  kesintinin ORTASINDA bir Vercel çıkışından YENİ bağlantı kuruldu; sayfa kopyalarınınki kurulamadı. 07:31'de yeni IP `63.187.79.40`.
· **Hüküm:** aday **A (kota) ÇÜRÜDÜ**. Kalan **B**: KAS'a giden yeni TCP el sıkışması BAZI çıkışlardan cevapsız kalıyor (kara delik
  davranışı — 20.11 deneyindeki `203.0.113.1` ile aynı). Bizim taraf ölçüldü ve temiz; karşı tarafta teşhis aracımız yok.
· **EKSİK:** düşen sayfa kopyasının **kendi çıkış IP'si** bilinmiyor (teşhis bağlanamayınca `kaynak` boş). KAS'a sorulacak soru tam
  bu IP'yi ister. ⚠ Tek tuhaflık: bir teşhis `sureMs 282196` yazdı (5,5 sn yarışa rağmen) — kopyanın istekler arası dondurulması
  zamanlayıcıyı uzatmış olabilir; ÖLÇÜLMEDİ.
· **→ EKLENDİ 02.12 (kullanıcı «yap», `gelistirme`, YAYIN BEKLİYOR):** bağlantı kurulamayınca teşhis kopyanın çıkış adresini
  AWS yankı ucundan sorar (`checkip.amazonaws.com`, GET, ≤ 2 sn; satıra `cikisIp` / `cikisIpHata`). Bedel düşmüş isteğe ≤ ~7,5 sn.
  Yankı adresinin KAS'ın gördüğü adresle AYNI olduğu varsayılmadı: sıcak uç kopya başına BİR KEZ
  `[sicak] çıkış adresi denetimi: KAS'ın gördüğü X · yankı ucu Y → AYNI/FARKLI/ÖLÇÜLEMEDİ` yazar. Yerel deneme: kara delik →
  ZAMAN_ASIMI + `cikisIp` dolu. Bekçi `cron-yollari:dogrula` 63 → **68** · mutasyon 19 → **23** (zararsız YEŞİL · teşhis çağrısı
  kalkınca · sıcak denetim çağrısı kalkınca · «bir kez» kapısı kalkınca KIRMIZI).
  **Halil:** ⑥ Ben: yayından sonra günlükte `çıkış adresi denetimi … → AYNI` satırları (FARKLI çıkarsa yankı adresi KAS'a
  verilemez, yöntem değişir). ⑦ Kullanıcı: sonraki kesintide yine SAAT; ben teşhis satırlarındaki `cikisIp`leri toplayıp
  All-Inkl'e «şu saatte şu adreslerden 3306'ya gelen SYN'e cevap yok» sorusunu hazırlarım.

⭐ **─── ③ İKİ KESİNTİ DAHA, ÇIKIŞ ADRESİYLE ÖLÇÜLDÜ — 07.12 ve 08.12.2026** (kullanıcı «dün TR 18:25'te kapandı, 19:45 gibi
geldi; bugün şu anda yine var» + telefonda «Bağlantı yok» ekranı). Vercel günlüğü, salt okuma, tek dağıtım `dpl_Cjv2…tFCgt5tpU`:

| | 07.12 | 08.12 |
|---|---|---|
| pencere (UTC) | 15:26:19 → 16:39:56 (TR 18:26–19:39) | 21:25:22 → 22:33 (yeniden yayınla kesildi) |
| teşhis | **145 / 145 `ZAMAN_ASIMI`** (45012) | **127 / 127 `ZAMAN_ASIMI`** + son 10 dk'da 19 daha |
| düşen kopyanın çıkış adresi | **hepsi `3.123.39.234`** | **hepsi `18.159.62.86`** |
| aynı anda bağlanan adresler (sıcak uç) | `18.199.92.206` · `3.67.198.172` · `18.156.36.74` | `3.73.43.110` · `3.66.162.174` · `3.122.55.141` |
| bizim bağlantı (kota 25) | en çok 18 | 5–12 |
| yankı ↔ KAS adresi | AYNI (iki denetim) | AYNI (üç denetim) |

· **Hüküm (ölçüldü):** kesinti «veritabanı kapalı» da «kota dolu» da DEĞİL — **TEK bir Vercel çıkış adresinden KAS'a yeni TCP
  bağlantısı kurulamıyor** (5 sn'de soket bile açılmıyor), aynı anda başka adresler bağlanıyor. Sayfa trafiği o adresteki kopyaya
  düştüğü için kullanıcı için «program kapalı». 02.12'deki aday **B** iki vakayla doğrulandı. Yankı adresinin KAS'ın gördüğüyle
  aynı olduğu 5 denetimde ölçüldü → adresler All-Inkl'e verilebilir (⑥ kapandı).
· **Acil kol 08.12 22:33 UTC kullanıldı** (kullanıcı onayı): aynı sürüm yeniden yayımlandı (`dpl_GJ2k9…FZov`, kod aynı) →
  `/giris` 8/8 200, 0,2–0,4 sn; yeni sürümde hata satırı **0**. Günü kurtarır, sebebi çözmez.
· **Ölçülmedi:** KAS tarafında bu adreslerin neden cevapsız kaldığı (güvenlik duvarı / otomatik engel?) — teşhis aracımız yok;
  soru All-Inkl'e (taslak kullanıcıda). `Aborted_connects` 20539 (08.12 22:27) — önceki değerle kıyas yok.
· **Yan bulgu — telefon ekranı yanlış cümle kuruyor:** «Bağlantı yok · Telefon şu anda internete ulaşamıyor» — telefonun interneti
  VARDI, sunucu 20–30 sn'de cevap veremedi. Metin sahip olmadığı anlamı iddia ediyor; düzeltme ayrı onay bekliyor.
· **Açık karar (kullanıcı):** ① All-Inkl'e soru gönderilsin mi · ② kendini onaran kol — aynı kopyada art arda N `ZAMAN_ASIMI`
  olunca kopya kendini kapatsın (Vercel yenisini açar; yeni kopyanın başka adres alacağı ÖLÇÜLMEDİ — 08.12 yeniden yayında aldı); yazılmadı, onay bekliyor · ③ uzun vadede
  K355 altyapı kararı (paylaşımlı MySQL'den çıkış).
  **→ ② YAZILDI 09.12 (kullanıcı «B'yi yaz» + «bitince yayınlamana izin veriyorum») — K389:** kopya art arda **3**
  `ZAMAN_ASIMI` teşhis ederse ve arada başarılı sorgu yoksa süreci kapatır (`lib/havuz-onarimi.ts` karar · `lib/prisma.ts`
  bağ). KOTA_DOLU/SUNUCU_DOLU/RET/ASILI seriyi büyütmez; BAGLANDI ve her başarılı sorgu sıfırlar; yalnız `VERCEL=1`.
  Eşik gerekçesi: 25.11–08.12 teşhis olayları 1·1·1·3·4·4 (kısa) · 49·138·145 (uzun); 3 = teşhis kapısı 30 sn olduğu için
  ≥ 1 dk kopukluk. Bekçi `kopya-yenileme:dogrula` 27 · mutasyon **9/9** (2 kaldıran · 7 fazladan, zararsız YEŞİL, geri alma
  bayt bayt). **Yerel uçtan uca:** `VERCEL=1` + cevapsız adres (203.0.113.1) → 3 teşhis ZAMAN_ASIMI → «kopya kendini
  kapatıyor {seri:3}» → süreç kod 1 ile çıktı (sorgular 12 sn arayla, toplam 161 sn).
  ⚠ **ÖLÇÜLMEDİ (Vercel'de denenemez):** ① süreç kapanınca Vercel'in yeni kopya açtığı · ② yeni kopyanın BAŞKA çıkış adresi
  aldığı. İkisi ilk kesintide günlükten okunur.
  **Halil:** ⑧ Ben: yayından sonra 10 dk günlükte `kopya kendini kapatıyor` satırı **0** (sakin anda kapanma olmamalı) ·
  ⑨ Kullanıcı: sonraki kesintide SAAT + ne kadar sürdüğü; beklenen ~1–3 dk · ⑩ Ben: o kesintide «kendini kapatıyor»
  satırının `cikisIp`i ile ondan SONRAKİ teşhislerin `cikisIp`i — FARKLI ise çare çalışıyor; AYNI ise üst kol (yayın kancasıyla
  yeniden yayım) açılır.
  **→ ① ALL-INKL CEVABI GELDİ (09.12.2026 20:42, destek kaydı `NMM:26D1843`) — SEBEP KAS'IN AĞ ENGELİ:**
  `3.123.39.234` (07.12) ve `18.159.62.86` (08.12) KAS ağında **geçici olarak engellenmiş** — bu adreslerden
  «birden çok sunucuya şüpheli/zararlı trafik» gelmiş, paketler ağ tarafında atılmış. Aynı anda çalışan dört adres
  (`18.199.92.206` · `3.67.198.172` · `3.73.43.110` · `3.66.162.174`) temiz. Ölçümümüzle birebir: cevapsız (SYN düşüyor), ret yok.
  ⚠ Engellenen adresler Vercel'in ortak AWS çıkışları; «zararlı trafik» bizim uygulamamızdan geldiğine dair bir bilgi YOK —
  AWS adresini paylaşan başka kiracı da olabilir, KAS bunu ayırmıyor. **İzin listesi İMKÂNSIZ** (paylaşımlı sunucu + Vercel'in
  sabit adres aralığı yok). Sonuç: K389 doğru çare (engelli adresten kurtulmanın tek yolu kopyayı/adresi değiştirmek);
  kalıcı çözüm ③ K355 — sabit çıkış adresi ya da KAS dışında veritabanı. ① KAPANDI.

**Halil test listesi (yayından sonra; çoğu benim okuyacağım günlük satırları):**
① Ben: yayından 10 dk sonra Vercel günlüğünde `[sicak] bağlantı N/25 kaynak IP` satırı dakikada bir var mı; N sakin anda 9–15 beklenir.
② Ben: `https://www.bezirga.com/api/cron/sicak` cevabında `baglanti: {n, kaynak, kota: 25}` alanı (sırla).
③ Kullanıcı: kesinti olursa SAAT + ekran görüntüsü; ben günlükten `tek bağlantı teşhisi` satırının `sinif`ini okurum → ①'deki karar.
④ Ben: ilk 24 saatte `VERITABANI_KOTA_YAKIN` izi sayısı (sakin günde 0 beklenir; > 0 ise saatleri sabah penceresine düşüyor mu).
⑤ Kullanıcı: `bezirga.com/giris` 3 açılış, hepsi 5 sn altı — eklenen bedel yalnız düşmüş isteğe biner, sağlıklı sayfa yavaşlamaz.

---

## 🔴 K380 — «BU EKRAN ÇİZİLEMEDİ» 18.11: KOTA DEĞİL, EL SIKIŞMA TAKILMASI — SÜRÜCÜYE SABIR · 18.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 18.11.2026** (telefon, 10:32 yerel): _«Bu ekran çizilemedi · Hata kodu
502160823 — problem nedir?»_ · sonra: _«şimdiye kadar çalışıyordu neden durdu»_ · sonra:
_«sıcak tutma ucunu zamanlayıcıya bağla, bir an önce sistem ayağa kalksın»_ · «yapalım».

**ÖLÇÜLDÜ — ZİNCİR (hepsi canlı, salt okuma; iddia yok, eleme var):**

| soru | ölçüm | sonuç |
|---|---|---|
| hata ne | Vercel günlüğü: digest `502160823` = `prisma.user.findUnique()` → `pool timeout after 10000ms (active=0 idle=0 limit=3)` | havuz **tek bağlantı bile açamıyor** |
| kota dolu mu | bizim **8/25** · sunucunun tamamı **16/500** · `Connection_errors_max_connections` **0** · tepe 69 | **hayır** — elendi |
| ters DNS mi | `skip_name_resolve = ON` | **hayır** — elendi |
| kaynağa bağlı mı | geliştirme makinesinden 6 yeni bağlantı **113–173 ms**; Vercel'den `/giris` **10,2 · 20,2 · 12,9 · 10,2 · 20,4 sn** | **evet** — Vercel→KAS el sıkışması takılıyor |
| niye tam 10 sn | sürücü varsayılanı `connectTimeout=1000` (deneme başına 1 sn) · `acquireTimeout=10000` (havuz 10 sn'de pes) · kodumuz İKİSİNİ DE ayarlamıyordu (`havuzluAdres` yalnız limit/boşta/idle veriyordu) | 1 sn'yi aşan her deneme kesilip yeniden deneniyor; 10. sn'de ya hata ekranı ya son anda geçen bağlantı (10,2 sn'lik 200) |
| sunucunun hâli | 8 günde **13,1 M bağlantı denemesinin %31'i iptal** (`Aborted_connects` 4,06 M), ölçüm anında **dakikada ~820** | paylaşımlı sunucu sürekli bir bağlantı seli altında |

**Dün ↔ bugün (aynı sürüm `e3fd0857`, kod değişmedi):** 17.11 06:00–20:00 → **4 olay, hepsi
arka planda** (`buybox-olcum`); 18.11 **09:17'den 10:00+ UTC'ye 60+ olay**, hepsi kullanıcı
sayfalarında (`/` · `/satislar` · `/urunler` · `/paketle` · `/giris`), **iki adresten birden**
(`bezirga.com` + `axc-seven.vercel.app`). Aynı imza 22.10'da (K355/K359, ~25 dk).

**YAPILAN — SÜRÜCÜYE SABIR (`src/lib/veritabani-adresi.ts`):** iki havuza da
`connectTimeout: 5000` · `acquireTimeout: 20000`. Gerekçe ölçülü: iyi günde bağlantı
~0,54 sn (12.10 ölçümü) → 5 sn **10× pay** (1 sn yalnız 2× idi); 20 sn **bir takılmayı
atlatır** (20,2 sn'lik 200 cevaplar Vercel'in izin verdiğini gösterdi). Parametreler adresle
sürücüye gider — ölçüldü: sürücü adres parametrelerini **genel** okuyor (beyaz liste yok;
`connectTimeout` sayısal listede, `acquireTimeout` havuz seçeneğinde), bağdaştırıcı adresi
dizge olarak `createPool`a veriyor (yalnız `prepareCacheLength`e dokunuyor), arka plan
havuzu aynı nesneden besleniyor → sayfalar + çekim uçları + betik çekirdekleri tek değişiklikle.
Canlı adreste açık parametre YOK (ölçüldü) → değerler gerçekten geçerli olacak; açıkça
yazılan değer yine kazanır (acil müdahale kapısı). **Bedeli:** gerçek bir kesintide hata
ekranı 10 değil 20 sn sonra çıkar. Eski gerekçeler (K332 · K355 · K359) SİLİNMEDİ.

**BEKÇİ:** `cron-yollari:dogrula` **49 → 53** — 4 yeni ölçüt **GERÇEK GÖVDEYLE** (`havuzluAdres`
çağrılıp ürettiği adres okunuyor; nesneye bakmak yetmez): sayfa havuzu adresi 5000/20000 ·
arka plan adresi 5000/20000 · açıkça yazılan `?connectTimeout=1000&acquireTimeout=3000`
korunuyor · tavan ≤ 20 sn ve deneme < havuz. **`uyari-cron-mutasyon:kontrol` 10 → 14/14:**
zararsız (yorum) **YEŞİL kaldı** · `connectTimeout` düşünce **KIRMIZI** · `acquireTimeout`
10 sn'ye dönünce **KIRMIZI** · açık parametreyi ezen (`has` kapısı kalkınca) **KIRMIZI**.
`mutasyon-cakisma:dogrula` ✓ (`veritabani-adresi.ts`'yi başka harness mutasyona uğratmıyor —
ölçüldü, beyan gerekmedi). `tsc` ✓ · `lint` ✓ (8 eski uyarı, hepsi `scripts/canli-*`, bu
dosyalarda değil) · i18n: ✓ (kullanıcı metni yok) · şema/izin/migration YOK.

⚠ **SICAK TUTMA (`/api/cron/sicak`) — UÇ ÇALIŞIYOR, ÇAĞIRAN YOK.** Canlıda sınandı: 200,
`{"durum":"SICAK","baglantiMs":[50]}`, 0,29 sn; sırsız **404**. Tetik tasarım gereği
**cron-job.org, kullanıcı hesabında** (ucun başlığı; git'te commit olmaması bundan). Bugün
günlükte **sıfır** çağrı. Kurulum: URL `https://www.bezirga.com/api/cron/sicak` · her 1 dk ·
başlık `Authorization: Bearer <CRON_SECRET>` (Vercel env; GitHub Actions'ınkiyle aynı) · ilk
koşum 200 + `"durum":"SICAK"`, 404 = sır yanlış. ⚠ Dürüst beklenti: bağlantısı AÇIK kopyayı
kurtarır (yeniden kurulmaz → takılmaz); SOĞUK kopya yine sıfırdan bağlanır ve takılabilir.

**YAYIMLANDI 19.11.2026 02:10 İstanbul (18.11 23:10 UTC)** — kullanıcı 18.11 10:34 UTC'de
«yayınla» dedi; oturum kesildiği için yeni oturumda «ne gerekiyorsa yap» ile yeniden
onayladı. `main` `gelistirme`ye ileri sarıldı (`e3fd0857..fa6bbe1b`, tek commit).
**Yayın ÜÇ denemede çıktı — ikisi düştü, üçü de yazılır:**
① 18.11 10:43 UTC: bekçi **172/173**, tek kırmızı `os error 112` = **DİSK DOLU** (1,5 GB
boş); kapı push'u reddetti (`PUSH CIKIS KODU=1`, dosyadan). ② 4,5 GB açıldıktan sonra
ikinci deneme başlatıldı; **oturum 13:08 UTC'de kapandı**, çıktı dosyası 0 bayt — kapı hiç
bitmedi ve `origin/main` ~12 saat eski sürümde kaldı; o oturumun kendi makinesinden kurduğu
ısıtma köprüsü de oturumla birlikte durdu. ③ yeni oturum, disk 17 GB boş: **173/173 yeşil**
(1226 sn bekçi toplamı), `main -> main e3fd0857..fa6bbe1b`, `PUSH CIKIS KODU=0` (dosyadan
okundu, borudan değil).
**Yayın ölçümü:** `dpl_249hzjU8jRrcNiZjyHnGtwgvbXPt` **READY** (fra1, **65 sn**
`buildingAt`→`ready`) · alias listesinde **`bezirga.com` + `www.bezirga.com`** (ve
`axc-seven.vercel.app` — aşağıdaki ③ hâlâ açık), `aliasError: null` → canlı adres BU
commit'i sunuyor (`githubCommitSha fa6bbe1b…`) · canlı yoklama: `/giris` **200 ×5 — 1,18 ·
0,29 · 0,33 · 0,29 · 0,26 sn** (ilki yeni kopyanın soğuk açılışı; hepsi Halil ①'in 5 sn
sınırının altında) · `/info` 200 (0,49 sn) · `/stok` ve `/yerlestir` **307** (girişe
yönlendirme — korumalı, rota ÇÖZÜLÜYOR) · `/api/yedek` **401** (kapı yerinde) ·
`/api/cron/sicak` sırsız **404** (tasarım gereği) · `Strict-Transport-Security:
max-age=63072000` · `canli:yetki` ✓ «tam yetkili rollerin hiçbirinde eksik izin yok»
(CEO 34/34 · Sahip 34/34; bu pakette yeni izin zaten yoktu).
⚠ **DÜRÜST OKUMA: HIZLI `/giris`, DÜZELTMENİN KANITI DEĞİL.** Yayından ÖNCE, 18.11 ~21:55
UTC'de aynı sayfa ESKİ sürümle de **0,51 · 0,23 · 0,23 sn** ölçüldü — sabahki el sıkışma
takılması kendi kendine geçmişti (09:17 UTC'de başladı, 10:52 UTC'de sürüyordu,
~21:55 UTC'de yoktu; tam bitiş anı ÖLÇÜLMEDİ). K380'in işi bir SONRAKİ takılmada
görülür: sayfa hata ekranı yerine geç açılmalı. Ölçütü Halil listesi ② ve ③; 24 saatlik
günlük sayımı yayından itibaren başlar.
⛔ **307, EKRANIN ÇİZİLDİĞİNİ KANITLAMAZ** — yalnız rotanın var olduğunu söyler; yayın,
Halil testinin yerine GEÇMEZ.

⛔ **AÇIK:**
· **① EL SIKIŞMANIN NİYE TAKILDIĞI ÖLÇÜLMEDİ.** KAS'ın yoğun kaynak IP'lerini (Vercel'in
  paylaşımlı çıkışları) frenlemesi en tutarlı açıklama — kanıt değil. Vercel tarafından ham
  TCP/el sıkışma süresi ölçen bir yol YOK (`/api/olcum` havuzu kullanır, taze bağlantı
  ölçmez; günlükte `ETIMEDOUT`/`ECONNREFUSED`/`blocked` izi yok — havuz deneme hatasını
  `[cause]: [Object]` olarak yutuyor). Açılış: tek seferlik ölçüm ucu ya da KAS'a soru.
  **→ K381 (20.11):** ölçen yol yazıldı — havuz pes edince havuzdan bağımsız tek bağlantı denenir, ham
  kod günlüğe (`[prisma] tek bağlantı teşhisi`). Yerel deney: havuz metni ret ile kara deliği AYIRMIYOR; «10,2 sn =
  connect_timeout» okuması da düzeltildi (ayrıntı K381). Yayın bekliyor.
· **② cron-job.org kurulumu — KAPANDI 20.11 (ölçüldü):** `BildirimImleci.veritabani:son-erisim` işareti dakika
  dakika ilerliyor (12:48 → 12:50 UTC okundu), uç çağrılıyor. ⚠ Günlükte GÖRÜNMÜYORDU: uç başarıda hiçbir satır
  yazmıyordu — «günlükte dakikada bir görünür» beklentisi yanlıştı; K381 ile artık her dakika `[sicak] bağlantı n/kota` yazar.
· **③ `axc-seven.vercel.app` ikinci adres olarak kullanılıyordu.** Kullanıcı `bezirga.com`da
  devam etmek istiyor. Kalıcı yönlendirme AYRI iş: sayfa yolları yönlendirilir, **`/api/`
  HARİÇ** — ölçüldü: 10 GitHub Actions çağrısının 10'u `axc-seven.vercel.app`e gidiyor,
  körlemesine yönlendirme çekimleri 308'e düşürür (iş akışı `test "$KOD" = "200"`).
· **④ KESİNTİ ANINDA KOTA/BAĞLANTI SAYISINI KAYDEDEN İZ YOK** — bu tur her sayı olaydan
  sonra canlı ölçümle alındı; bir dahakine yine tahminle başlanır. **→ K381 (20.11):** sıcak uç her dakika
  bizim bağlantı sayımızı günlüğe, kotaya yaklaşınca `VERITABANI_KOTA_YAKIN` izine yazar (yayın bekliyor).
· **⑤ Belge push'u ilk denemede kırmızıydı** (`urun-etiketi:dogrula`: zxing wasm
  indirilemedi — ağ); tekrar koşumda 28/28; geçiciydi, kod değil.

**Halil test listesi (gerçek cihaz + CANLI adres — yayın YAPILDI):**
① `bezirga.com/giris`i telefonda **3 kez** aç (aralarında 1 dk bekle) → her açılış
**5 sn'nin altında** olmalı; 10 sn'ye yakın tek bir açılış varsa saat + ekran görüntüsü.
② `/yerlestir`de **10 dakika** kesintisiz okut (K379 listesi) → «Bu ekran çizilemedi»
HİÇ çıkmamalı; çıkarsa **hata kodu + saat** (digest günlükte birebir aranır).
③ Ben: Vercel günlüğünde `havuz takıldı` sayısı — yayından sonraki 24 saat ↔ 18.11'in
60+'ı; kullanıcı sayfalarında **0** beklenir (arka planda tek tük olabilir, ayrı sayılır).
④ cron-job.org kurulunca: günlükte dakikada bir `/api/cron/sicak` **200** — ben doğrularım.
⑤ Tek sekme, tek adres: `axc-seven.vercel.app` sekmesi kapalı; yalnız `bezirga.com`.

---

## 🔴 K379 — YERLEŞTİRMEDE STOK ADEDİ GÖRÜNMÜYORDU: DOĞRULAMAK İÇİN `/stok`A ÇIKMAK GEREKİYORDU · 15.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 15.11.2026** (telefon ekran görüntüsü; «Bu oturumda yerleştirilen 2
ürün» listesi kırmızı daire içinde): _«Bu ekran Yerleştirme ekranı, yeni raflara
ürünleri yerleştiriyorum. Burada okuttukça isimlerini yazıyor fakat o üründen
stok adedi çıkmıyor; dolayısıyla doğru sayıda ürünü o rafa yerleştirdim mi
görmek için çıkıp stoklara bakıyorum.»_

**ÖLÇÜLDÜ — RAKAM SİSTEMDE VARDI, EKRAN SÖYLEMİYORDU.** `/yerlestir` bilerek
yalnız **konum** yazıyor (`ProductVariant.locationId`); stok defterine hiç
dokunmuyor ve bu DEĞİŞMEDİ. Eksik olan yetenek değil, **söylemekti**: bir varyant
TEK rafta durduğu için o varyantın defterdeki adedi = o rafta fiziken bulunması
gereken parça sayısıdır. Yani operatörün aradığı cevap bir sorgu uzaktaydı ve her
doğrulama için ekrandan çıkmak gerekiyordu (İlke #9: bir bilgiye ulaşmak için
başka ekrana gitmek ZORUNLUYSA, o bilgi muhtemelen burada da olmalıdır).

**YAPILAN — ÜÇ RAKAM, HEPSİ OKUMA:**
· **satır başına stok** — okutulan her ürünün yanında `3 adet`; kaynağı ortak
  stok gövdesi (`varyantStogu`, `src/lib/stok.ts`), yani `/stok` ekranıyla
  **birebir aynı** sayı. Ekran kendi `groupBy`ını yazmıyor
· **rafın toplamı** — raf kutusu artık «Bu rafta **2 ürün** kayıtlı · defterde
  toplam **7 adet**» diyor: kaç KALEM olduğunu ve kaç PARÇA olması gerektiğini
  birlikte söylüyor. Önceki oturumlarda yerleştirilenler de dahil olduğu için
  rafın tamamı fiziksel rafla karşılaştırılabiliyor
· **oturumun toplamı** — «Bu oturumda yerleştirilen 2 ürün · toplam 7 adet»
  (İlke #15: tek tek gösterilen yerde toplam da olur)

⚠ **SIFIR VE EKSİ GİZLENMEZ, UYARI RENGİYLE YAZAR.** Elinde ürün varken defter
`0` diyorsa bu bir **bulgudur**, eksiklik değil — satır turuncu yazar ve
yerleştirme yine yapılır. Gizlenseydi operatör «rakam yok» ile «rakam sıfır»ı
ayırt edemezdi (İlke #5 · «sıfır satır gizlenmez»).
⚠ **RAF TOPLAMI DOĞRU `locationId`DEN SAYILIYOR.** Şemada İKİ tane var ve adları
birbirine benziyor: `StockMovement.locationId` malın **kayıt anında** girdiği raf
(geçmiş damgası), `ProductVariant.locationId` ürünün **bugün** durduğu raf.
Yanlışı seçilseydi taşınmış bir ürünün adedi ESKİ rafta görünmeye devam ederdi —
rakam makul çıkar, raf tutmazdı. _(«Bir alanın ADI, içeriğinin NE OLDUĞUNU
söylemez».)_
⚠ **AYNI ÜRÜN İKİ KEZ OKUTULUNCA TOPLAMA BİR KEZ GİRER.** Operatör bir ürünü
düzeltmek ya da doğrulamak için ikinci kez okutabilir; liste İKİ satır gösterir
ama defterdeki adet YİNE aynıdır. Körlemesine toplansaydı ekrandaki toplam
elindeki parçadan FAZLA çıkar ve operatör **eksik yerleştirdiğini sanırdı** —
yani rakam, düzeltmek için var olduğu hatayı üretirdi. Tekilleştirme saf gövdede
(`oturumToplamAdedi`) ve değer testiyle sınanıyor.
⚠ **RAF ÖZETİ TEK GÖVDEDEN** (`rafOzeti`): üç dal (raf okuma · raf değişimi ·
yazım sonrası) kendi özetini yazsaydı, biri `isActive` süzgecini unuttuğu gün
«2 ürün · 9 adet» gibi kendi içinde çelişen bir satır doğar ve hiçbir şey hata
vermezdi.
⚠ **ŞEMA DEĞİŞMEDİ, YENİ İZİN YOK, MIGRATION YOK.** Ekran zaten `stok.duzelt`
iznine bağlı; canlı izin senkronu işi YOK. Yazma yolu da değişmedi — okuma başına
üç sorgu paralel koşuyor (raf ürün sayısı · raf toplam adedi · varyant stoğu).

**BEKÇİ:** `depo:dogrula` **251 ölçüt** (K379 bölümü: 6 değer testi + 20 ölçüt),
bölüm bayrağıyla (`k379Kostu`) koştuğu ayrıca kanıtlanıyor — blok özetten ÖNCE
koşar. **`depo-formu-mutasyon:kontrol` 17/17** (8'i bu işe ait, iki yön birden):
raf toplamını yanlış `locationId`ye çeviren · stok adedini hiç ölçmeyen · ölçüp
cevaba koymayan (zincirin ORTA halkası) · rozeti hiç çizmeyen · sıfır stoğu
yeşil gösteren · toplamı elle hesaplayan · tekilleştirmeyi kaldıran · bölüm
bayrağını düşüren. **Zararsız sağlama YEŞİL kaldı** (harness gerçekten ölçüyor).
⚠ **ÇAKIŞMA BEYANI PUSH KAPISINDA ZORLANDI:** harness artık `src/lib/stok.ts`e
dokunduğu için `mutasyon-cakisma:dogrula` KIRMIZI yandı ve HAKLIYDI —
`depo-formu-mutasyon:kontrol` sıralı koşum kümesine gerekçesiyle yazıldı.

**Tur:** `npm run bekci` TAM tur 16.11.2026 — **263/263 yeşil**, çıkış kodu **0** (bekçi sürelerinin toplamı 6136 sn; paralel koşum olduğu için duvar saatinden büyüktür). `tsc:dogrula` ✓ · `i18n:kontrol` ✓ (tr/en 6475–6475, 0 fark) · `mutasyon-cakisma:dogrula` ✓ (beyandan sonra).

**YAYIMLANDI 16.11.2026** — kullanıcı «yayınla» dedi; `main` `gelistirme`ye
ileri sarıldı (`git merge --ff-only`, `81e30ef1..e3fd0857`, tek commit).
**Yayın ölçümü:** `dpl_FhgjYYVymtB6JeRtPy1pjHF7ewSS` **READY** (fra1, **46 sn**:
`buildingAt`→`ready`) · dağıtımın alias listesinde **`bezirga.com` +
`www.bezirga.com`** ve `aliasError: null` — yani canlı adres BU commit'i
sunuyor (`githubCommitSha e3fd0857…`) · canlı yoklama: `/giris` **200** ·
`/info` **200** · `/stok` ve `/yerlestir` **307** (girişe yönlendirme —
korumalı, beklenen: rota ÇÖZÜLÜYOR) · `/api/yedek` **401** (kapı yerinde) ·
`Strict-Transport-Security: max-age=63072000` · push kapısı **İKİ KEZ** yeşil
(`gelistirme` `bd509101..e3fd0857` · `main` `81e30ef1..e3fd0857`; çıkış kodu
**dosyadan** okundu, borudan değil — ikisi de `PUSH CIKIS KODU=0`) ·
`canli:yetki` ✓ «tam yetkili rollerin hiçbirinde eksik izin yok»
(CEO 34/34 · Sahip 34/34; bu pakette yeni izin zaten yoktu).
⛔ **307, EKRANIN ÇİZİLDİĞİNİ KANITLAMAZ** — yalnız rotanın var olduğunu söyler.
Raf kutusundaki iki rakam, satırdaki adet ve başlıktaki toplam GERÇEK CİHAZDA
görülmedi; yayın, Halil testinin yerine GEÇMEZ.

⛔ **AÇIK:**
· **① EKRAN GERÇEK CİHAZDA GÖRÜLMEDİ.** Ölçülen şey kaynak, saf gövde ve bekçi;
  kullanıcıya ULAŞAN yol değil. _(«Sınanmamış ekran, ekran değildir».)_
· **② «KAÇ TANESİ BU RAFTA» DİYE AYRI BİR SAYI YOK — OLAMAZ DA.** Sistemde bir
  varyantın stoğu raflara BÖLÜNMÜYOR: tek bir `locationId` var. Ekrandaki adet
  «bu üründen toplam kaç tane var»dır ve bu ürün bu rafta durduğu için aynı
  zamanda «bu rafta kaç tane olmalı»dır. Aynı ürünün iki ayrı rafa bölünmesi
  gerekirse bu AYRI bir karardır (raf başına adet = yeni veri modeli).
  **Açılış şartı:** aynı ürünü iki ayrı rafa koyma ihtiyacı gerçek bir vakada
  doğduğu gün.

**Halil test listesi (gerçek cihaz + CANLI adres — yayın YAPILDI):**
① `/yerlestir` → raf etiketini okut (örn. `RAF-DPM1-3`) → mavi kutuda
**«Bu rafta N ürün kayıtlı · defterde toplam M adet»** yazmalı (eskiden yalnız
«N ürün var» diyordu)
② `/stok` ekranını ayrı bir sekmede aç, aynı rafın ürünlerinin adetlerini topla
→ ① deki **M ile birebir tutmalı** (yaklaşık değil, kuruşu gibi: tam sayı)
③ `/yerlestir`e dön → bir ürün okut → listede **SKU · «3 adet» · ürün adı**
sırasıyla çıkmalı; «3 adet» o ürünün `/stok`taki adediyle **birebir** aynı olmalı
④ ikinci bir ürün okut → başlık **«Bu oturumda yerleştirilen 2 ürün · toplam X
adet»** demeli ve X, iki satırdaki adetlerin toplamı olmalı
⑤ **aynı ürünü ikinci kez okut** → liste 3 satır gösterir ama başlıktaki toplam
**DEĞİŞMEMELİ** (aynı ürün iki kez sayılmaz)
⑥ her okumadan sonra raf kutusundaki **toplam adet büyümeli** (ürün başka raftan
geldiyse) — raf kutusu bir okuma geride kalmamalı
⑦ stoğu **0 görünen** bir ürün okut → satırda **turuncu «0 adet»** yazmalı,
ürün yine rafa yerleşmeli (işlem durmamalı)
⑧ okuttuğun ürünün adedi elindeki fiziksel adetle **tutmuyorsa**: ekran
doğruyu söylüyor demektir — sayım farkı var, `/stok` ekranından düzeltilir
(bu ekran stok YAZMAZ, yalnız söyler)
⑨ telefonda: rozet satırı taşıyor mu, uzun ürün adı rozeti alt satıra itiyor mu,
dokunma hedefleri 44 px mi
⑩ `/stok` ekranında bu rafın ürünlerinin adetleri **DEĞİŞMEMİŞ** olmalı —
yerleştirme stok yazmaz, yalnız konum yazar

---

## 🔴 K378 — «MALİYETİ BİLİNMİYOR» UYARISI DÜZELTİLEMİYORDU · 12.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 12.11.2026** (çan ekran görüntüsü, kırmızı daire içinde):
_«1 ürünün maliyeti bilinmiyor — Alım girilirse kâr hesaplanabilir hâle gelir.
Bu düzeltilemiyor. Nerde problem var?»_

**ÖLÇÜLDÜ — CANLI** (`.env.canli`, salt okuma; 2009 varyant · 16.674 hareket ·
529 açık parti). Maliyeti boş olan parti **tam olarak bir tane**:

    TEFAL NE6828 Kıyma Makinesi 4'ü 1 Arada 2000 W
    SKU axcali2192 · Firma SKU KUC-TFL-0014 · barkod 3045380014077
    08.11.2026  COUNT_CORRECTION  +1  maliyet=NULL   ← tek açık parti
    ledger 1 = FIFO 1  → iki defter TUTUYOR, bozulma yok
    o partiden çekilmiş çıkış: 0

Kaynağı 08.11 sayımı: rafta 1 fazla çıkmış, kapanışta sunulan üç yoldan
(*belge gir* · *maliyetle yaz* · *maliyetsiz yaz*) üçüncüsü seçilmiş. **Sistem
orada DOĞRU davrandı** — bilmediği maliyeti uydurmadı. Kusur sonrasındaydı.

**ÜÇ AYRI KUSUR, ÜÇÜ DE SESSİZ:**

① **KAPI YANLIŞ YERDE KAPANIYORDU.** `maliyetDuzeltmePlani` şunu diyordu:
`const para = g.paraBirimi ?? g.parti.birimMaliyetParaBirimi` — ve çağıran
(`planiKur`) partininkini geçiyordu. Maliyeti bilinmeyen parti **para birimini
de taşımaz** (`unitCostAmount` da `unitCostCurrency` de NULL), dolayısıyla kapı
`PARA_BIRIMI_YOK` deyip **tam da düzeltilmesi gereken partiyi** reddediyordu.
Canlı partinin gerçek değerleriyle ölçüldü, aynı gövde, tek fark birim:

    paraBirimi: null → yazilabilir=false  redler=[PARA_BIRIMI_YOK]
    paraBirimi: TRY  → yazilabilir=true   redler=[]

⚠ **KAPI GEVŞETİLMEDİ, ÇAĞIRAN DÜZELTİLDİ.** _«Para birimi olmadan yazılmaz»_
kuralı doğru; eksik olan birimi **SORMAKTI**. _(Anayasa: ilke, kendi kapsamının
dışına uygulanırsa koruduğu şey doğruluk değil hatanın kendisi olur.)_

② **KAPI ZATEN YOKTU.** K127'nin düzeltme diyaloğu **yalnız `/satislar/[id]`**
ekranında çiziliyordu — yani bir partiye ancak onu TÜKETMİŞ bir satış üzerinden
ulaşılabiliyordu. Bu parti hiç satılmamıştı (çıkış sayısı **0**), hiçbir satış
detayında görünmüyordu. Kapı kapalı değildi; **hiç yoktu.**

③ **UYARI METNİ ÇIKMAZA GÖTÜRÜYORDU.** _«Alım girilirse kâr hesaplanabilir hâle
gelir»_ — ama ölçüt PARTİ bazında (`kalanAdet > 0 && birimMaliyet === null`) ve
yeni bir alım **YENİ parti** açar; maliyetsiz parti yerinde kalır. Yani
kullanıcıya söylenen şey yapılsaydı bile uyarı sönmezdi.
_(Anayasa: «kural doğru mu» değil, «kural teslim edilebilir mi».)_

**YAPILAN — ÜÇ HALKA, YENİ YETENEK YOK:**
· **birim partide yoksa SORULUYOR** — `planiKur(..., secilenPara)` ve
  `parti.unitCostCurrency ?? secilenPara`; önizleme de yazım da aynı gövdeden
  okuyor, kapalı küme (`TRY|EUR`), tanınmayan değer sessizce TRY sayılmıyor
· **kârlılık kartının «Açık partiler» listesine kapı** — maliyeti bilinmeyen
  satırda «Maliyet gir» düğmesi (İlke #1: eylem kaydın satırında GÖRÜNÜR durur)
· **uyarı metni** gerçek çareyi söylüyor: _«Stokta duran partinin birim
  maliyetini girin — yeni alım bu partiyi kapatmaz»_

⚠ **İKİ GİRİŞ BİRBİRİNİN TAMAMLAYICISI, KOPYASI DEĞİL:** satış detayı
**tüketilmiş** partiyi, kart listesi **tüketilmemiş** partiyi kapsar. Gövde
(saf kapı + sunucu eylemi) **tek**; iki yerde iki koşul yazılsaydı biri yazarken
öteki reddederdi.
⚠ **SIRA TERS ÇEVRİLEMEZ:** partinin kendi birimi ÖNCE gelir. Dolu bir
maliyetin para birimi bu ekrandan **değiştirilemez** — o başka bir karardır ve
mutasyonla da kapatıldı.
⚠ **MEVCUT KORUMALAR YERİNDE:** iki adım (önizleme → onay kutusu), sebep
zorunlu, `MALIYET_DUZELTME_EYLEMI` izi (eski + yeni + sebep), çıkışların da
damgalanması ve etkilenen satışların kârının tazelenmesi — hiçbirine
dokunulmadı.
⚠ **ŞEMA DEĞİŞMEDİ, YENİ İZİN YOK** — yazma zaten `stok.duzelt`; canlı izin
senkronu işi YOK.

**BEKÇİ:** `parti-maliyeti:dogrula` **39 → 55** ölçüt (saf kapı değer testiyle,
zincir kullanım bloğuna daraltılarak). Yeni harness
`parti-maliyeti-mutasyon:kontrol` — **11/11**, üç yönden:
zararsız yorum **YEŞİL** · birimi yine partiden okuyan · yazım birimi plandan
okumayan · yazım yolu birimi hiç sormayan · birim alanını hiç çizmeyen ·
karttaki kapıyı kaldıran · uyarı metnini eski çıkmaza döndüren **KIRMIZI** ·
ve ters yön: seçilen birim partininkini ezen · çöp değeri TRY sayan · birim
alanını her zaman çizen · düğmeyi izinsize de çizen **KIRMIZI**.
⚠ Harness'in kendi sağlaması yapıldı: zararsız mutasyon yeşil verdi, yani
«hiçbir şey koşmayan mükemmel harness» değil.

**YAYIMLANDI 13.11.2026** — kullanıcı «yayınla» dedi; `main` `gelistirme`ye
ileri sarıldı (`ad8e5376..81e30ef1`, üç commit: K377 pano notu + K378 feat +
K378 fix).
**Yayın ölçümü:** `dpl_8VSAPkL5wb9iKB34xMXr7DF7RH5S` **READY** (fra1, **49 sn**) ·
`bezirga.com` → `deploymentId` **o dağıtım** (Vercel'in kendi alias kaydından
okundu, `aliasError: null`) · `/giris` **200** · `/stok?maliyet=yok` ve
`/kart/3a0cb9d4-…` **307** (girişe yönlendirme — korumalı, beklenen: yani rota
ÇÖZÜLÜYOR ve süzgeç parametresi 404 üretmiyor) · push kapısı turu **173/173
yeşil İKİ KEZ** (`gelistirme` 599 sn · `main` 858 sn; çıkış kodu **dosyadan**
okundu, borudan değil) · `canli:yetki` ✓ «tam yetkili rollerin hiçbirinde eksik
izin yok» (CEO 34/34 · Sahip 34/34; bu pakette yeni izin zaten yoktu).
⛔ **307, EKRANIN ÇİZİLDİĞİNİ KANITLAMAZ** — yalnız rotanın var olduğunu söyler.
«Maliyet gir» düğmesi ve para birimi alanı GERÇEK CİHAZDA görülmedi; yayın,
Halil testinin yerine GEÇMEZ.
⚠ **BİR ÖLÇÜM YAPILAMADI VE ÖYLE YAZILIYOR:** dağıtımın kendi adresi
(`axc-5putu6fu2…`) her yolda **302** döndürdüğü için canlı domain ile varlık
parmak izi kıyası kurulamadı — sonuç «farklı» değil, **ölçülemedi**. Hüküm
Vercel'in alias kaydına ve READY damgasına dayanıyor.

**AÇIK — KAPANMADI:**
① **Ekran gerçek cihazda GÖRÜLMEDİ.** `tsc` 0 · bekçi 55/55 · mutasyon 11/11
   hiçbiri ekranın ÇİZİLDİĞİNİ kanıtlamaz. _(Sınanmamış ekran, ekran değildir.)_
② **TEFAL partisinin maliyeti HENÜZ GİRİLMEDİ** — gerçek rakamı kullanıcı bilir.
   Aynı varyantın son alımları: **4.559,10 · 4.599,10 · 4.624,10 · 4.630,11**
   (08.05.2026). ⛔ Bu rakamlar **yer tutucu değil referans**; sistem hiçbirini
   varsaymaz, kullanıcı faturadan/kasadan okuduğunu girer.
③ **Sayım kapanışındaki «maliyetsiz yaz» yolu DURUYOR ve DOĞRU.** Maliyeti
   bilmeden sayım yazmak meşrudur; değişen şey artık o partinin **sonradan
   kapatılabilir** olması — yani kapanamayan madde sınıfından çıktı.
④ **GEÇMİŞE DOKUNULMADI ve dokunulacak bir şey de yok:** 529 açık partinin
   528'inde maliyet dolu (ölçüldü). Geri doldurma kalemi AÇILMADI.

**HALİL TEST LİSTESİ — tıklama düzeyinde:**
1. Canlı adreste çanı aç → _«1 ürünün maliyeti bilinmiyor»_ satırının altındaki
   cümle artık **«Stokta duran partinin birim maliyetini girin — yeni alım bu
   partiyi kapatmaz»** yazmalı (eski «Alım girilirse…» cümlesi GİTMİŞ olmalı).
2. Satıra tıkla → `/stok?maliyet=yok` açılmalı ve listede **TEFAL NE6828**
   (`axcali2192`) görünmeli; başka ürün OLMAMALI.
3. Ürüne gir → `/stok/<varyant>` → «Mevcut stok» kutusunda **1** yazmalı ve
   altında «Partilerin maliyeti bilinmiyor» benzeri bir satır olmalı.
4. Kutuya tıkla → kârlılık kartının **«Açık partiler»** bölümüne inmeli.
   Tek satır olmalı: **08.11.2026 · 1 adet · maliyet bilinmiyor** ve yanında
   **kalem ikonlu «Düzelt» düğmesi** GÖRÜNMELİ. _(Düğme yoksa test DÜŞER.)_
5. Düğmeye bas → diyalog açılmalı ve **«Para birimi» alanı GÖRÜNMELİ**
   (TRY seçili), altında «bu partinin para birimi kayıtlı değil» notu olmalı.
6. Yeni maliyete gerçek rakamı yaz, sebebe nereden bildiğini yaz
   (ör. «Amazon faturası 08.11»), **Önizle**'ye bas → özet çıkmalı ve
   **«0 çıkış · 0 satış»** demeli (bu partiden hiç satış yapılmamış).
7. Onay kutusunu işaretle → **Uygula** → yeşil başarı satırı çıkmalı.
8. ⚠ **ASIL ÖLÇÜT:** çanı yeniden aç → _«maliyeti bilinmiyor»_ uyarısı
   **TAMAMEN SÖNMÜŞ** olmalı. Sönmüyorsa test DÜŞER.
9. Aynı diyaloğu **bir satışın** parti satırından aç (maliyeti DOLU bir parti) →
   orada **«Para birimi» alanı ÇIKMAMALI**. Çıkıyorsa test DÜŞER.
10. Telefonda 4–8 arası adımları tekrarla (İlke #8): diyalog açılmalı, alanlar
    doldurulabilmeli, düğmeler parmakla basılabilir olmalı.

**mobil doğrulama kullanıcıda.**

---

## 🔴 K377 — RAF ETİKETLERİ SÜZÜLEMİYORDU: YA HEPSİ YA HİÇBİRİ · 11.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 11.11.2026** (iki ekran görüntüsü: 67 etiketlik `/ayarlar/konumlar/etiketler`
sayfası ve «Depom» yazılmış raf araması): _«Yeni raf atadım fakat şimdi sorun şu,
yeni atadığım rafların barkodunu çıkarmak istiyorum, hepsini tekrar çıkarmam
lazım, içlerinden seçemiyorum. Yeni atadığım raf grubunun adı Depom; bunu
süzdüğümde sadece bunun alt rafları gelip çıktı alsam iyi olur.»_

**ÖLÇÜLDÜ — ARAMA VARDI, AMA YANLIŞ EKRANDA.** `rafAramasi` gövdesi K289-③'ten
beri duruyor ve `/ayarlar/konumlar` listesi onu kullanıyordu; **etiket ekranı
aramayı hiç sormuyordu** ve `where: { isActive: true }` ile ne varsa basıyordu.
Yani eksik olan yetenek değil, o yeteneğin KÂĞIDA ulaşmamasıydı. 24 yeni raf
için 67 etiket basmak demek: 43 etiket çöpe, ve termal rulo bitiyor.

**YAPILAN — ÜÇ HALKA:**
· **etiket ekranı süzülüyor** — `KodAramaKutusu` (kamera dahil, İlke #7) +
  `rafAramasi(konumlar, arama)`; arama adrese yazılıyor (`?q=Depom`), yani
  süzülmüş etiket sayfası paylaşılabilir ve geri tuşu çalışır
· **basılan küme = ekrandaki küme** — SVG'ler artık YALNIZ `gorunen` raflar için
  üretiliyor. Hepsi için üretip ekranda süzmek, yazdırmada süzülmemiş kümenin
  basılması yolunu açık bırakırdı
· **listedeki «QR Etiketleri» düğmesi açık aramayı TAŞIYOR**
  (`suzgecAdresi(..., { q: arama })`) — kullanıcı süzgeci listede kuruyor,
  etiket ekranında bir daha yazmak zorunda kalmıyor (İlke #9)

⚠ **SÜZGEÇ AÇIKKEN SAYI NEYİ SAYDIĞINI SÖYLÜYOR** (İlke #17): «24 raf» değil
**«67 aktif rafın 24 tanesi süzüldü — Yazdır dediğinizde YALNIZ bunlar basılır»**.
Tek sayı yazsaydı süzgeci unutan biri deponun tamamını bastığını sanır ve eksiği
ancak duvarda fark ederdi.
⚠ **ARAMA SONUÇSUZKEN «AKTİF RAF YOK» DEMİYOR** — «depoda raf tanımlı değil» ile
«bu aramaya uyan raf yok» apayrı iki cümle; karıştırılsa kullanıcı var olan
raflarını kaybolmuş sanırdı.
⚠ **AYNI GÖVDE, İKİ EKRAN** (İlke #10): kendi `includes` koşulumu yazsaydım
listede 24, etikette 25 raf çıkabilirdi — ve YANLIŞ olan hangisiyse kullanıcı
onu duvara yapıştırırdı. Bu yüzden `A1` yazınca etiket ekranı da **yalnız A1**
veriyor (K289-③ birebir kod kuralı) ve «içinde A1 geçen N raf daha var» cümlesi
orada da çıkıyor.
⚠ **ŞEMA DEĞİŞMEDİ, YENİ İZİN YOK** — ekran zaten `ayar.yaz` iznine bağlı; canlı
izin senkronu işi YOK.

**BEKÇİ:** `liste-aramasi:dogrula` 2. bölüm (**29** ölçüt) — beş yeni ölçüt.
⚠ Kâğıt ölçütü VARLIKLA değil **SAYILARAK** kuruldu: `!includes("konumlar.map(")`
demek yetmezdi, çünkü `[...gorunen, ...konumlar].map(` o yasağı DELMEDEN kümeyi
geri genişletirdi. Ölçüt artık «`.map(async (konum)` çağrısı TEK olmalı ve
kaynağı `gorunen`» diyor — ve tam bu senaryo mutasyonla kırmızı yandı.
**`liste-aramasi-mutasyon:kontrol` 19/19** (6'sı bu işe ait, iki yön birden):
süzgeci kâğıttan düşüren · kümeyi gizlice geri genişleten · özetten toplamı
düşüren · boş aramada «aktif raf yok» dedirten · QR bağlantısından aramayı silen ·
sözlük cümlesinden `{toplam}`ı kaldıran. Zararsız sağlama YEŞİL kaldı.

**Tur:** `tsc` ✓ · `lint:dogrula` 0 hata (67 eski uyarı, hiçbiri bu dosyalarda) ·
`depo:dogrula` 219/219 ✓ · `i18n:kontrol` ✓ (tr/en 6470-6470, 0 fark).

⛔ **AÇIK:**
· **① YAYIMLANDI 11.11.2026** — kullanıcı «yayınla» dedi; `main` `gelistirme`ye
  ileri sarıldı (`0ea44779..ad8e5376`, tek commit).
  **Yayın ölçümü:** `dpl_E1sbPxnWLhvdFScssxXun5BRaEMo` **READY** (fra1, **51 sn**) ·
  `bezirga.com` ve `www.bezirga.com` **o dağıtımın alias listesinde** ·
  `/giris` 200 · `/ayarlar/konumlar`, `/ayarlar/konumlar/etiketler` ve
  `…/etiketler?q=Depom` **307** (girişe yönlendirme — korumalı, beklenen: yani
  rota ÇÖZÜLÜYOR, sorgu parametresi 404 üretmiyor) · push kapısı turu
  **173/173 yeşil İKİ KEZ** (`gelistirme` 2305 sn · `main` 1618 sn) ·
  `canli:yetki` ✓ «tam yetkili rollerin hiçbirinde eksik izin yok» (CEO 34/34).
  ⛔ **307, EKRANIN ÇİZİLDİĞİNİ KANITLAMAZ** — yalnız rotanın var olduğunu söyler.
  Etiket ızgarası ve süzülmüş sayı GERÇEK CİHAZDA görülmedi; yayın, Halil
  testinin yerine GEÇMEZ.
· **② EKRAN GERÇEK CİHAZDA GÖRÜLMEDİ.** Ölçülen şey kaynak ve bekçi; kullanıcıya
  ULAŞAN yol değil. _(«Sınanmamış ekran, ekran değildir».)_
· **③ YAZICIDAN ÇIKTI ALINMADI.** Ekranda süzülen kümenin KÂĞIDA aynen düştüğü
  yalnız kodla ölçüldü; gerçek bir baskı yapılmadı. Halil testinin ④ ve ⑤
  maddeleri tam bunu ölçüyor.
· **④ «Depom» BİR AD, YAPI DEĞİL.** Süzgeç bölüm adında ya da kod önekinde
  arıyor; sistemde «raf grubu» diye bir varlık YOK ve bu işte de açılmadı.
  Gruplama gerçekten gerekirse ayrı bir karardır. **Açılış şartı:** aynı süzme
  ihtiyacı ada/koda bakarak çözülemeyen bir durumda ikinci kez doğduğu gün.

**Halil test listesi (yayından sonra, gerçek cihaz + CANLI adres):**
① `/ayarlar/konumlar` → arama kutusuna **Depom** yaz → «Ara» → listede yalnız
`RAF-DPM…` rafları kalmalı ve altında kaç raf bulunduğu yazmalı
② aynı sayfada **«QR Etiketleri»** düğmesine bas → açılan etiket sayfasının
arama kutusunda **«Depom» ZATEN YAZIYOR olmalı** (bir daha yazman gerekmemeli)
③ üstteki özet satırı **«67 aktif rafın 24 tanesi süzüldü — Yazdır dediğinizde
YALNIZ bunlar basılır»** demeli; rakamlar ekrandaki etiket sayısıyla tutmalı
④ **Yazdır** → baskı önizlemesinde **yalnız Depom rafları** olmalı, `A1`·`A10`
gibi eski raflar GÖRÜNMEMELİ; arama kutusu ve başlık kâğıda basılmamalı
⑤ bir sayfa **gerçekten bas** → etiketlerin kodu ekrandakiyle birebir aynı olmalı
⑥ arama kutusunu **Temizle** → 67 etiketin hepsi geri gelmeli
⑦ arama kutusuna **olmayan bir şey** yaz (`zzz`) → _«zzz aramasına uyan raf yok»_
demeli, **«Aktif raf yok» DEMEMELİ**
⑧ bir raf kodunu tam yaz (örn. `RAF-DPM1-1`) → **tek etiket** gelmeli ve altında
«içinde geçen N raf daha var» cümlesi çıkmalı
⑨ kutunun yanındaki **kamera** ile bir raf etiketini okut → o rafın etiketi
tek başına gelmeli
⑩ telefonda aynı akış: kutu tam genişlikte mi, «Ara»/«Temizle» düğmeleri
44 px mi, etiket ızgarası taşmıyor mu.

---

## 🔴 K376 — SATIŞIN PARTİSİ DEĞİŞTİRİLEMİYORDU + PAKETLEMEDE ÜRÜN GÖRSELİ · 10.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

İki istek, aynı teslim. İkisi de kullanıcının o gün ekranda gördüğü eksiklik.

### ① PAKETLEME KARTINDA ÜRÜN GÖRSELİ

**Kullanıcı 10.11.2026** (`/paketle` ekran görüntüsü, ürün kartı kırmızı daire
içinde): _«Paketleme de buraya ürün görseli gelse»_.

**ÖLÇÜLDÜ — ALTYAPI ZATEN VARDI:** `ProductVariant.gorselUrl` + `gorselKaynak`
(K273/K330 · Trendyol ve N11'den otomatik, izinli sunucu listesiyle) ve
`UrunGorseli` bileşeni **beş ekranda** kullanılıyor (`/urunler` · `/stok` ·
`/satislar` · `/alimlar` · buybox). `/paketle`de **hiç yoktu** — yani eksik olan
veri değil, o ekrana bağlanmamış olmasıydı.

Zincir üç halka ve ortası en kolay düşen: **sorar → TAŞIR → çizer.**
· `actions.ts` varyant seçimine `gorselUrl` + `gorselKaynak` eklendi
· kaleme eşlendi (`PaketKalemi` iki yeni alan taşıyor)
· kart adın SOLUNA 48 px kutu koyuyor; kendi satırını açmıyor, adet ve raf
  kutucukları yerinde kalıyor (İlke #12)
· «+» ile görsel ekleme `urun.yaz` iznine bağlı ve izin **sunucuda** hesaplanıyor

⚠ **GÖRSEL OKUTMANIN YERİNE GEÇMEZ:** barkod yine okutulur. Görsel yalnız doğru
rafa doğru gözle gitmeyi hızlandırır — teyit sayacı (K203) değişmedi.
⚠ **GÖRSELİ OLMAYAN VARYANT BOŞ KUTU DEĞİL:** bileşen ilk harfi gösteriyor; vekil
bir resim uydurulmuyor. _(«Kolon başlığı bir iddiadır — vekil alan gösterilmez».)_

**BEKÇİ:** `paketleme:dogrula` 6. bölüm (8 ölçüt, **120** ölçüte çıktı) — üç halka
AYRI AYRI ölçülüyor. `paketleme-mutasyon:kontrol` **9/9**: eşlemeyi düşüren ·
kartı `url={null}` yapan · izni yok sayıp «+»ı herkese gösteren.

### ② SATIŞIN DÜŞTÜĞÜ PARTİ DEĞİŞTİRİLEMİYORDU

**Kullanıcı 10.11.2026** (satış `4677180498` · LEGO 77239 · parti
`ALM-HB-260201-02` · birim maliyet ₺1.115,28 kırmızı kutu içinde):
_«Bunun maliyeti yanlış seçtim değiştiremiyorum, değiştirme imkanımız verse iyi
olur»_ → sorulunca: **«Yanlış PARTİ seçildi.»**

⚠ **VE BU AYRIM İŞİN TAMAMINI DEĞİŞTİRDİ.** İlk okuma «partinin maliyeti yanlış»
olsaydı çare K127'nin «Maliyeti düzelt» düğmesiydi — **ve o düğme yanlış işi
yapardı:** partinin KENDİ maliyetini değiştirir, yani o partiden çeken BÜTÜN
satışları etkiler. Yanlış partiye bağlanmış tek bir satışı onunla «düzeltmek»,
doğru olan öteki satışları bozmak olurdu. _(Anayasa: «ilke, kendi kapsamının
dışına uygulanırsa koruduğu şey doğruluk değil hatanın kendisi olur».)_
⛔ **Bu yüzden kullanıcıya SORULDU, tahmin edilmedi.**

**ÖLÇÜLDÜ — ÜÇ KAPI DA KAPALIYDI:**

    satış GİRİŞİ        parti seçimi VAR   (K110 · `secilenPartiId`)
    satış DÜZENLEME     parti YOK          (`duzenle-formu` + `duzenle-actions`
                                            içinde tek bir parti atfı yok)
    «Maliyeti düzelt»   partiyi DEĞİŞTİRMEZ, maliyetini düzeltir

Yani bir kez kaydedilen satışın hangi partiden düştüğü **arayüzden hiç
değiştirilemiyordu.**

**ÇARE:** satış detayındaki «Düşülen partiler» satırında, «Maliyeti düzelt»in
YANINDA ikinci bir eylem — **«Partiyi değiştir»**. İki adım (önce göster → onay
kutusu → uygula), K127'nin aynı disiplini. Hedef **listeden seçilir**, elle
yazılmaz.

**DÖRT KAPI — hepsi saf gövdede (`lib/parti-bagi-degistirme.ts`), hepsi ölçülü:**

| kapı | gerekçe |
|---|---|
| aynı varyant | başka ürünün partisine bağlanmaz |
| **kalan adet ≥ çıkışın adedi** | K91: satır bazında geçerli görünen hedef, küme bazında aşılır (o vakada 32 parti, 64 adet aşım) |
| `occurredAt < satışın FIFO sınırı` | 29.08.2026: geçmiş satış geleceğin partisini yiyordu (809 bağ, stok kilitlendi). Sınır gün SONU, operatör `lt` — ikisi de yerinde |
| aynı parti değil | değişecek bir şey olmadan «değiştirildi» demez |

⛔ **KAPASİTE ÖMÜR BOYU OKUNUYOR, SINIR PENCERESİNDEN DEĞİL — VE BU EN İNCE
NOKTA.** `tuketilecekPartiler(db, varyant, SINIR)` çağrılsaydı tüketim sorgusu da
`occurredAt < sinir` ile süzülürdü ve **sınırdan SONRAKİ çıkışlar sayılmazdı**:
geriye dönük bir düzeltmede hedefin kalanı OLDUĞUNDAN FAZLA görünür, parti aşırı
tüketilirdi. İki soru iki ayrı yerden, ikisi de MEVCUT gövdelerden:
· kapasite → `tuketilecekPartiler(db, varyant)` (sınırsız)
· tarih    → `partileriSinirla(partiler, sinir)` (bellekte)

⛔ **VE PLAN İŞLEMİN İÇİNDE KURULUYOR.** Önizleme salt okuma; YAZIM planı `tx`
içinde YENİDEN kuruyor. `tuketilecekPartiler` varyantı `FOR UPDATE` ile
kilitliyor — plan işlem dışında kurulsaydı araya giren bir satış hedefi
tüketebilirdi ve kapasite kapısı **kâğıt üstünde kalırdı.**
_(Anayasa: güvenlik mekanizmaya bağlanır, disipline değil.)_

**NEYE DOKUNUR / DOKUNMAZ:**

    DOKUNUR   çıkışın `sourceMovementId`si · o çıkışın maliyet DAMGASI
    DOKUNMAZ  adet · satış tarihi · partilerin kendisi · ledger toplamı

Stok miktarı DEĞİŞMEZ; değişen yalnız malın hangi partiden düştüğü. Adet
düzeltmesi hâlâ ters işaretli `ADJUSTMENT` işi.

⛔ **MALİYET DAMGASI YENİ PARTİDEN YENİDEN ALINIYOR** — alınmasaydı çıkış yeni
partiye bağlı görünür ama ESKİ maliyeti taşırdı: ekran doğru, NET yanlış.
_(19.08.2026 dersi: düzeltme TÜM okuyuculara ulaşmak zorunda.)_
⚠ Hedefin maliyeti yoksa damga **`null` yazılıyor** ve kâr `NO_COST`a düşüyor —
engel değil (bedava gelen mal meşru) ama önizleme bunu **açıkça söylüyor**;
eski damgayı bırakmak bilinmeyen bir maliyeti bilinmiş gibi göstermek olurdu.

⚠ **`null` İLE `0` AYRI CÜMLE:** bir tarafın maliyeti bilinmiyorsa fark
HESAPLANAMAZ ve ekran öyle yazıyor. `0` döndürülse «fark yok» diye okunurdu.

**GERİ ALMA — SAKLANAN LİSTE YOK.** Çıkış eski partiden ayrılınca o parti
kapasitesini geri kazanır ve **aynı ölçütle yeniden listelenir**: geri alma yolu
yeniden hesaplanabilir bir ölçüte dayanıyor, ize değil.
⛔ **TEK İSTİSNA, BİLEREK:** eski parti FIFO tarih sınırını aşıyorsa (zaten hatalı
olan bağ buydu) geri dönüş listelenmez. Sınırın arka kapısını açmak, 29.08'de
kapatılan arızayı elle geri getirmek olurdu.

**İZİN:** `stok.duzelt` — **yeni izin AÇILMADI**, yani canlı izin senkronu işi
yok. İz: `SATIS_PARTI_BAGI_DEGISTIRILDI` (eski/yeni parti · eski/yeni maliyet ·
adet · hedefin kalanı · sebep · fark). Sebep ZORUNLU.

**BEKÇİ — `parti-bagi-degisimi:dogrula` (61 ölçüt, 4 bölüm, sayaçlı özet).**
⚠ Ölçütlerin çoğu **saf gövdeyi ÇAĞIRIP değerini** sınıyor; kaynak taraması yalnız
zincir için. Liste süzgeci ile yazma kapısının **AYRIŞMADIĞI** tüm küme üstünde
ölçülüyor (tek örnekle sınanan bir eşitlik tesadüf olabilirdi).
**`parti-bagi-degisimi-mutasyon:kontrol` 19/19** (− kaldıran 14 · + fazladan 5) +
zararsız sağlama YEŞİL + geri alma doğrulandı. En pahalı senaryo kırmızı yanıyor:
_«kapasite SINIR penceresinden okunuyor»_ (K91'in ta kendisi) · `lt → lte` ·
_«plan işlem DIŞINDA kuruluyor»_ · maliyet damgasının alınmaması.

⚠ **BİR MUTASYON İLK TURDA KAÇTI VE HAKLI KAÇTI:** ekranın telefon dalını
`{false ? (` yapan senaryo yeşil geçti, çünkü ölçütüm `cikisId={dusum.id}`
desenini SAYIYORDU — dal çizilmese de desen dosyada kalıyor. Ölçüt koşulu
SONUCUYLA birlikte ölçecek şekilde yeniden yazıldı (her çağrının önünde
`maliyetDuzeltebilir ? (` durmalı) ve **pencere ÖLÇÜLDÜ**: masaüstü 573 ·
telefon 54 karakter → 900. Sayı dosyada yazılı; gövde büyürse pencere yeniden
ölçülecek, körü körüne büyütülmeyecek.

⛔ **AÇIK:**
· **① YAYIMLANDI 10.11.2026** — kullanıcı «yayınla» dedi; `main` `gelistirme`ye
  ileri sarıldı (`9bff5b45..0ea44779`, dört commit: K373/K374 panosu · K375 · K376).
  **Yayın ölçümü:** `dpl_CN7AwPGZrfi44XYc6iygD2B6SnM3` **READY** (fra1, 47 sn) ·
  `bezirga.com` ve `www.bezirga.com` **o dağıtımın alias listesinde** · `/giris` 200,
  `/paketle` · `/satislar` · `/okut` 307 (girişe yönlendirme — korumalı, beklenen) ·
  push kapısı turu **173/173 yeşil** (iki kez: `gelistirme` ve `main`) ·
  `canli:yetki` ✓ «tam yetkili rollerin hiçbirinde eksik izin yok».
  ⚠ İlk `canli:yetki` koşumu KAS veritabanı hatası `45028` ile düştü, ikincisi geçti —
  geçici bağlantı hatası (K355'in bağlantı kotası ailesi); kalıcı bir arıza değil.
  ⛔ **EKRAN GERÇEK CİHAZDA GÖRÜLMEDİ** — yayın, Halil testinin yerine GEÇMEZ.
· **② EKRAN GERÇEK CİHAZDA GÖRÜLMEDİ** ve yerelde de görülemedi: `.env`
  **canlı veritabanını** gösteriyor, yani yerel dev sunucusunda «Partiyi
  değiştir»e basmak canlı deftere yazardı. Yazım yolu yerelde **hiç
  denenmedi** — ne önizleme ne uygulama. Ölçülen şey derleme + rota çözümü
  (`/paketle` · `/satislar` → 307, derleme hatası yok) ve bekçiler.
  **Bu paket Halil testi geçmeden kapanmaz** (bkz. liste).
· **③ YERELDE YAZIM DENENMEDİĞİ İÇİN «KAPASİTE AŞIMI OLMADI» ÖLÇÜLMEDİ** —
  kural ve mutasyon var, GERÇEK VERİDE bir yazım yapılmadı. Halil testinin ⑦
  ve ⑧ maddeleri tam bunu ölçüyor.
· **④ GEÇMİŞE DOKUNULMADI:** yanlış partiye bağlanmış eski satışlar taranmadı.
  Mekanizma bugünden doğru; geçmiş olduğu gibi bırakıldı. _(Anayasa: «geçmişi
  düzeltmek ile mekanizmayı kurmak ayrı kararlardır».)_ **Açılış şartı:** böyle
  bir yanlış bağ ikinci kez görüldüğü gün bir ölçüm betiği yazılır.

**Halil test listesi (yayından sonra, gerçek cihaz + CANLI adres):**

**Görsel:** ① `/okut`ta ya da `/paketle`de bir kargo kodu okut → sipariş açılsın
② kalem kartında ürün adının SOLUNDA kare görsel görünmeli (SKU/Firma SKU/Barkod
satırı yerinde kalmalı) ③ görseli olmayan bir üründe kare yerine **ilk harf**
görünmeli, boş kutu DEĞİL ④ görsele dokununca büyük önizleme açılmalı
⑤ telefonda kart taşmamalı, adet ve raf kutucukları aynı satırda kalmalı.

**Parti değiştirme:** ⑥ `/satislar` → satış `4677180498` → «Düşülen partiler»de
`ALM-HB-260201-02` satırında artık **İKİ** düğme olmalı: «Maliyeti düzelt» ve
**«Partiyi değiştir»** ⑦ «Partiyi değiştir»e bas → liste gelsin; her satırda
**giriş tarihi · alım kodu · kalan N adet · birim maliyet** yazmalı ⑧ listede
**satıştan sonra girmiş** bir parti GÖRÜNMEMELİ ve **kalanı 0 olan** parti
GÖRÜNMEMELİ ⑨ sebep yazmadan «Önce göster»e bas → _«Neden değiştirildiği
yazılmadan kaydedilmez»_ demeli ⑩ parti seçmeden düğme kilitli olmalı ve altında
_«Devam etmek için bir parti seçin»_ yazmalı ⑪ doğru partiyi seç + sebep yaz →
«Önce göster» → özette **birim maliyet ₺1.115,28 → ₺(yeni)** ve kârın hangi YÖNE
ne kadar kayacağı yazmalı ⑫ onay kutusunu işaretlemeden «Partiyi değiştir»e bas →
_«Onay kutusu işaretlenmeden parti değiştirilmez»_ demeli ⑬ onayla → yeşil mesaj;
sayfa tazelenince **parti tarihi ve birim maliyet YENİ partinin değerleri** olmalı
⑭ aynı sayfada **NET-1/NET-2 rakamları değişmiş** olmalı ve önizlemenin söylediği
farkla **BİREBİR** tutmalı ⑮ **geri al:** aynı düğmeyle eski partiyi seç ve
değiştir → rakamlar başlangıca **kuruşuna** dönmeli ⑯ telefonda aynı akış:
düğme görünüyor mu, liste okunabiliyor mu, düğmeler 44 px mi.

---

## 🔴 K375 — DEPO KURULUMU HİÇ ÇALIŞMIYORDU: REACT FORMU SIFIRLIYOR · 08.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 08.11.2026:** _«Bölüm adı yazıyorum, kısaltma tamam, bölümde 3 adet ünite
var giriyorum, ünite başına 8 göz var diyorum, önce göster yapıyorum, kaydet diyorum —
hiçbir şey olmuyor.»_

**ÖLÇÜLDÜ — CANLI DEFTER** (`k375-depo-kurulum-olcum.ts`, salt okuma):

    DepoBolumu satırı            0
    DEPO_BOLUMU_KURULDU izi      0
    Location                     43 · bölüme bağlı 0 · şablona uyan 0

Yani ekran yalnız göstermiyor değil — **hiçbir raf hiç açılmamış.** Ekran
30.08.2026'da yazıldığından beri **bir kez bile işe yaramamış** olabilir.

**YETKİ DEĞİL** (ilk şüphe buydu, çürütüldü): sayfa da eylem de aynı izni istiyor
(`ayar.yaz`); sayfa açıldığına göre izin var. Roller: CEO 35 izin · Sahip 35 izin,
ikisinde de `ayar.yaz` VAR.

### KÖK SEBEP — REACT 19'UN KURULU KAYNAĞINDAN OKUNDU

`react-dom@19.2.8` → `startHostTransition` (satır 8955): bir `<form action={fn}>`
gönderildiğinde **`requestFormReset` KOŞULSUZ çağrılıyor** — form sıfırlanıyor.
Ekran ise ikinci adımda formu **YENİDEN** okuyordu (`closest("form")` +
`new FormData`). Okuduğu şey o boş formdu.

**GERÇEK TARAYICIDA BİREBİR ÜRETİLDİ** (yerel, Chromium 1248, oturum açık):

    adım 1  alanlar dolu          Salon · SLN · 3 · 8
    adım 2  "Önce göster"         önizleme DOĞRU (RAF-SLN1-1 … "24 rafı aç")
            ama alanlar           ad:"" kısaltma:"" ünite:"" göz:""   ← SIFIRLANDI
    adım 3  "24 rafı aç"          önizleme kayboldu · düğme kayboldu
                                  uyarı: "Bölüm adı boş olamaz."
            konsol hatası 0 · düşen istek 0 · yazılan satır 0

⚠ **SESSİZ DEĞİL, AMA ANLAMSIZ.** Ekran bir şey söylüyordu — _«Bölüm adı boş
olamaz»_ — ve kullanıcı adı AZ ÖNCE yazmıştı. Doğru çalışan bir uyarı, yanlış bir
soruya cevap verince sessizlikten farksız oluyor. _(İlke #5'in sınırı: "bir şey
olmadıysa NEDEN olmadığı ekranda yazar" — yazıyordu, ama neden o değildi.)_

### AYNI HATA İKİNCİ EKRANDAYDI — ARANDI VE BULUNDU

`/ayarlar/depo/goc` (raf göçü) de `action={fn}` kullanıyordu. Orada sıfırlanan şey
`select`lerdi: hepsi varsayılana ("taşıma yok") dönüyor, ikinci adım hiçbir eşleme
bulamıyor ve **hiçbir raf taşınmıyordu.** _(Anayasa: "kararın kapsamı, uygulandığı
yerle sınırlı sayılmaz".)_

⭐ **VE ÇALIŞAN EKRANLAR NİYE ÇALIŞIYORDU — ÖLÇÜLDÜ.** Tarife yükleyicisi (K47) ve
HB kargo yükleyicisi `onSubmit` + `preventDefault` kullanıyor; React onları
sıfırlamıyor. Kırık olan iki ekranın ortak işareti `action={`ti. Ayrım tek kelimeydi.

### ÇARE İKİ PARÇA — BİRİ TEK BAŞINA YETMEZDİ

· **`onSubmit` + `preventDefault`** → React sıfırlamaz, alanlar DOLU kalır. Bu olmadan
  kullanıcı bir sayıyı düzeltmek için dördünü birden yeniden yazardı.
· **İkinci adım formu DEĞİL, önizlemede GÖRÜLENİ gönderir** (`depoyuKur(onizleme.tarif)` ·
  `gocuUygula(onizleme.eslemeler)`). Bu olmadan, önizlemeden sonra bir sayıyı değiştiren
  kullanıcı **görmediği bir planı** onaylamış olurdu.

⚠ **GÜVEN DEĞİŞMEDİ:** tarif/eşleme artık nesne olarak geliyor ama sunucu onu yeniden
**normalleştiriyor, yeniden denetliyor ve planı yeniden kuruyor.** Eski hâlde de
FormData istemciden geliyordu; kapı aynı yerde duruyor. `kisaltmaNormalle` tek giriş
kapısında (`tarifiNormalle`) — `OFİS`/`Ofis` ayrışması kapalı kalıyor.

⭐ **VE ONAYLANAN ŞEY EKRANDA YAZIYOR:** önizleme artık _«Salon (SLN) · 3 ünite × 8 göz»_
satırını da gösteriyor. Form dolu kaldığı için kullanıcı bir sayıyı değiştirebilir;
o zaman ekrandaki tarif ile formdaki değer ayrışır ve **ayrıştığı görünür.**

### DOĞRULAMA — DÜZELTİLMİŞ HÂL YİNE TARAYICIDA ÖLÇÜLDÜ

    adım 2  alanlar DOLU kaldı    Salon · SLN · 3 · 8
    adım 3  "24 rafı aç"          kuruldu · uyarı YOK · alanlar hâlâ dolu
    veritabanı                    DepoBolumu 1 (Salon/SLN)
                                  RAF-SLN rafı 24 · bölüme bağlı 24
                                  ilk RAF-SLN1-1 (ünite 1, göz 1)
                                  son RAF-SLN3-8 (ünite 3, göz 8)
                                  DEPO_BOLUMU_KURULDU izi 1

⚠ **YEREL VERİTABANINDA** — canlıda değil. Canlı doğrulama Halil testinde.

### BEKÇİ — DOSYA LİSTESİ DEĞİL, DESEN YASAĞI

`depo:dogrula` 12. bölüm (**219 ölçüt**, `k375Kostu` bayrağı özetten ÖNCE sorulur):
· **DESEN YASAĞI:** hiçbir `.tsx` dosyasında `action={` ile `closest("form")` BİR
  ARADA bulunamaz. Taban doluluğu ayrıca beyan ediliyor (taranan ≥ 200 dosya) —
  boş küme her koşulu sağlar.
· ikinci adımların önizlemeden beslendiği, iki ekranın da `onSubmit` kullandığı,
  ve sunucu eylemlerinin **FormData almadığı** ayrı ayrı ölçülüyor.

⚠ **YASAK ÖLÇÜLEREK DARALTILDI.** `action={` **44 dosyada** geçiyor ve çoğu MEŞRU:
tek adımlık bir formda sıfırlama DOĞRU davranıştır. Geniş bir yasak çalışan 40+ ekranı
suçlardı. _(Anayasa: "ilke, kendi kapsamının dışına uygulanırsa hatayı korur".)_

**MUTASYON `depo-formu-mutasyon:kontrol` 9/9** (− kaldıran 5 · + fazladan 4) + zararsız
sağlama YEŞİL + geri alma doğrulandı. En pahalı senaryo canlı hatanın kendisi:
_«form yine `action={}` ile gönderiliyor»_ → kırmızı. Ayrıca **taban boşaltan** mutasyon
(tarama hiçbir dosya bulamıyor) ve **bayrağı düşüren** mutasyon da kırmızı yanıyor.

⛔ **AÇIK:**
· **① YAYIMLANDI 10.11.2026** — kullanıcı «yayınla» dedi; `main` `gelistirme`ye
  ileri sarıldı (`9bff5b45..0ea44779`, dört commit: K373/K374 panosu · K375 · K376).
  **Yayın ölçümü:** `dpl_CN7AwPGZrfi44XYc6iygD2B6SnM3` **READY** (fra1, 47 sn) ·
  `bezirga.com` ve `www.bezirga.com` **o dağıtımın alias listesinde** · `/giris` 200,
  `/paketle` · `/satislar` · `/okut` 307 (girişe yönlendirme — korumalı, beklenen) ·
  push kapısı turu **173/173 yeşil** (iki kez: `gelistirme` ve `main`) ·
  `canli:yetki` ✓ «tam yetkili rollerin hiçbirinde eksik izin yok».
  ⚠ İlk `canli:yetki` koşumu KAS veritabanı hatası `45028` ile düştü, ikincisi geçti —
  geçici bağlantı hatası (K355'in bağlantı kotası ailesi); kalıcı bir arıza değil.
  ⛔ **EKRAN GERÇEK CİHAZDA GÖRÜLMEDİ** — yayın, Halil testinin yerine GEÇMEZ.
· **② AYNI AİLEDEN BİR RİSK DURUYOR, BİLEREK:** tarife ve HB kargo yükleyicileri
  ikinci adımda formu YENİDEN okuyor. Orada **sıfırlama yok** (`onSubmit`), yani bu
  hata onlarda YAŞAMIYOR; ama kullanıcı önizlemeden sonra dosyayı değiştirirse
  «A'yı önizleyip B'yi yazma» mümkün. Sunucu her hâlükârda okuduğunu denetliyor,
  yani yanlış veri yazılmaz — ayrışan şey yalnız ONAY. Halil testinden geçmiş,
  çalışan bir yola istek olmadan dokunulmadı. **Açılış şartı:** bu yükleyicilerde
  «önizlediğimden başkası yazıldı» vakası görüldüğü gün.
· **③ GEÇMİŞE DOKUNULMADI** — düzeltilecek geçmiş YOK: hiç kayıt oluşmamış.

**Halil test listesi (yayından sonra, gerçek cihaz + canlı adres):** ① `/ayarlar/depo`
② Bölüm adı **Salon** · Kısaltma **SLN** · Ünite **3** · Göz **8** ③ **«Önce göster»** →
⚠ **dört alan da DOLU kalmalı** (eski hâlde boşalıyordu) ④ önizlemede
**«Salon (SLN) · 3 ünite × 8 göz»** satırı görünmeli ⑤ kutucuklar **Toplam 24 ·
Yeni 24 · Zaten var 0** ⑥ örnek kodlar **RAF-SLN1-1 · RAF-SLN1-2 …** ⑦ düğme
**«24 rafı aç»** ⑧ bas → yeşil rozet, **«24 açıldı, 0 atlandı»** ⑨ «Bugünkü durum»
kutuları tazelensin: **Tanımlı raf 67 · Şablona uyan 24 · Bölüme bağlı 24 · Bölümsüz 43**
⑩ **Raf Konumları** ekranında `RAF-SLN3-8` görünmeli ⑪ aynı tarifi İKİNCİ kez kur →
**«24 zaten var, atlanacak»** demeli ve **hiçbir yeni raf açmamalı** (kapasite artırma =
EKLEME) ⑫ telefonda aynı akış: alanlar dolu kalıyor mu, düğmeler 44 px mi.

---

## 🔴 K373 — HESAPLAMA MOTORU TÜKENMİŞ PARTİNİN MALİYETİYLE HESAPLIYORDU · 08.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 08.11.2026:** _«hesaplama kısmında ürün barkodu yazınca stokta olmamasına rağmen en düşük alım fiyatını getiriyor bu da yanıltıcı oluyor… bu üründe şu an kalan stok değeri 9899 ama hesaplamaya daha önce alıp sattığım 7600'lük alımı getiriyor, ciddi farklar.»_

**ÖLÇÜLDÜ** (`axcali2950` · barkod `011120272536` · canlı defter, salt okuma, tek bağlantı):

    2026-08-29  COUNT_CORRECTION   5 adet  9.899,00   ← fiziksel sayım (alım DEĞİL)
    2026-09-07  PURCHASE_IN        1 adet  7.607,99   ← EN SON ALIM
    2026-09-13/15  SALE_OUT  @7.607,99                ← o parti TÜKENDİ
    2026-10-08 · 10-30 · 11-03  SALE_OUT  @9.899,00   ← elde kalan 2 adet BU partiden

⭐ **İKİSİ DE DOĞRUYDU, O YÜZDEN GÖRÜNMÜYORDU.** Motor «en düşüğü» seçmiyor,
gerçekten **en son alımı** alıyordu; stok ekranı da açık partiden okuyordu. Ayrışan
şey rakam değil **SORU**: «en son neye aldım» ile «elimdekinin maliyeti ne» ayrı
sorular ve fiyat kararı ikincisini ister — satılacak olan eldeki maldır.

⚠ **KOLAY ÇARE ÖLÇÜMLE ELENDİ:** `purchaseItemId` süzgecini gevşetip sayım
düzeltmesini «alım» saymak bu vakayı **ÇÖZMEZDİ** — sayım 29.08, alım 07.09, yani
alım daha YENİ. Sorun süzgeç değil, sorunun kendisi. _(Ölçmeden «süzgeci kaldır»
denseydi hata yerinde kalır, üstüne bir de kapsam bozulurdu.)_

**KULLANICI KARARI 08.11.2026:** stok VARSA eldeki malın maliyeti, stok bittiyse
son alım. ⛔ **28.08.2026'nın «ortalama değil son alım» kararı SİLİNMEDİ, KAPSAMI
DARALDI** — stoğu tükenmiş üründe aynen geçerli (orada açık parti yoktur ve «şunu
yeniden alsam ne olur» sorusu yine cevaplanmalı).

**TESLİM:** `denemeMaliyetiSec` **saf gövdesi** (`urun-zemini.ts`) + `eldekiMaliyet`
alanı. Maliyet kendi sorgusunu YAZMIYOR: buy box ile aynı gövdeden (`acikPartiler`
+ `acikMaliyet`) ve **ürün bazlı maliyet tercihini** (K366: en düşük · ortalama ·
en yüksek) okuyor. Para birimi tutmayan parti elenir → `null` → son alıma düşer;
kur ÇEVRİLMEZ. **Kapsam:** tarife aynası (`/ayarlar/tarife/[id]`) da aynı soruyu
sorduğu için aynı gövdeden okuyor (İlke #10). **Ekran hangi rakamı kullandığını
YAZIYOR** (`zeminEldeki` · `zeminSonAlisKullanildi`, tr+en) — sessiz seçim yok.

**BEKÇİ `simulasyon:dogrula` 201/201** — K373 bölümü **DEĞER TESTİ**, kaynak
taraması yok (saf gövde). ⚠ **ESKİYEN BİR ÖLÇÜT DARALTILDI, SUSTURULMADI:**
_«ortalama alış LEDGER'dan»_ ölçütü dosyanın TAMAMINDA `acikPartiler` dizesini
yasaklıyordu ve K373'ün DOĞRU kodunu suçladı; korunan kural «ortalama alış açık
partiden okunmaz» idi, «bu dosya açık parti göremez» değil → yasak ALANA bağlandı.

**MUTASYON 14/14** (6 yeni · − kaldıran 9 · + fazladan 5). ⚠ Yazarken bir **körlük
yakalandı:** ekran ölçütü yalnız koşul metnini arıyordu ve `{false && …}` yapan
mutasyonu GEÇİRİYORDU (desen yerinde durur, dal çizilmez) — çapa açılış süslü
parantezini de içerecek şekilde daraltıldı ve mutasyon kırmızı yandı.

⚠ **GEÇMİŞE DOKUNULMADI:** eski satışların kâr damgaları olduğu gibi kaldı
(mekanizma bugünden doğru kurulur). Bu bir fiyat DENEMESİ ekranıdır, kayıt üretmez.

**Halil test listesi:** ① `/simulasyon` → barkod `011120272536` → **Bul** ②
«Alış fiyatı» kutusunda **9.899,00** yazmalı (7.607,99 DEĞİL) ③ hemen altında
_«Elde 2 adet · birim maliyet ₺9.899,00 — alış kutusuna BU yazıldı»_ satırı
görünmeli ④ özet satırında **SON alış ₺7.607,99 (07.09.2026)** ve **ortalama alış
₺9.602,38** hâlâ yazmalı (bilgi kaybı yok) ⑤ stoğu BİTMİŞ bir ürün okutun →
kutuya son alım yazmalı ve _«Stok yok — alış kutusuna SON alım yazıldı»_ satırı
çıkmalı ⑥ `/ayarlar/tarife/<bir tarife>` → aynı ürünün NET satırları da **9.899**
maliyetle hesaplanmalı ⑦ telefonda aynı akış (mobil doğrulama kullanıcıda).

---
## 🔴 K374 — VİTRİN UYGULAMANIN İÇİNE TAŞINDI: `/info` · 08.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 08.11.2026:** _«bunu neden bezirganın ana sayfasında yapmıyoruz? www.bezirga/info»_

⚠ **BU SEÇENEK HİÇ DEĞERLENDİRİLMEMİŞTİ.** 07.11'de reddedilen şey **apex devriydi**
(`bezirga.com`'u vitrin projesine vermek — açık oturumları düşürür, kurulu uygulamayı
bozar); kullanıcının önerdiği ise mevcut uygulamanın içinde bir **YOL**. İkisi aynı şey
değil ve ikincisi tartışılmamıştı. _(Anayasa: mimar/karar gerekçeleri de süzgeçten geçer.)_

**ÖLÇÜLEN BEDEL — seçim bedeliyle birlikte sunuldu:**

    ayrı statik site          │  bezirga.com/info
    DNS işi KULLANICIDA       │  DNS işi YOK
    vitrin metni → tek site   │  vitrin metni → ERP'nin TAMAMI yeniden yayımlanır
    kota etkisi YOK           │  her yayın yeni sunucu kopyası (K355: 25 bağlantı)
    güvenlik yüzeyi: JS yok   │  ERP içinde herkese açık bir yol
    iş: BİTMİŞTİ              │  sayfa Next'e taşınır + i18n + bekçi

Kullanıcı tek alan adını seçti. ⛔ **K372'NİN GEREKÇESİ SİLİNMEDİ** — `tanitim-dogrula.ts`
başlığında duruyor; bedel de yukarıda yazılı.

**TESLİM:** `src/app/info/page.tsx` + `vitrin.module.css`.
· Metinlerin **TAMAMI sözlükten** (`Tanitim`, **131 anahtar**, tr+en) · uygulama adı
`UYGULAMA.ad` · marka çizimi `lib/marka/cizim` (gömülü SVG yok).
· **Stil taşınırken ölçüldü: 101 kural → 101, 347 özellik satırı → 347** (kayıp yok).
Çıplak eleman seçicileri (`body` · `section` · `a` · `img` · `h2`…) `.vitrin` altına
alındı; sınıf seçicilerini CSS Module zaten izole ediyor.
· **Görseller `public/kitap-ekran/` altından DOĞRUDAN** — kopya yok. Eski ayna ölçütü
(bayt bayt eşitlik) gereksizleşti ama **koruduğu SÖZ aynı bekçide başka türlü ölçülüyor**:
gösterilen her görüntü örnek veri hattının klasöründen gelmeli.
· Kapı: `proxy.ts` → `ACIK_YOLLAR` + `/info` + `/kitap-ekran`, gerekçeleriyle.
· Eski `tanitim/` klasörü (20 dosya) kaldırıldı.

⭐ **GERÇEK TARAYICIDA ÖLÇÜLDÜ — VE EKRANA BAKINCA İKİ KUSUR ÇIKTI.** 1366×900 + 390×844:
HTTP 200 · konsol hatası **0** · düşen istek **0** · **10/10** görsel yüklendi · yatay
kayma **YOK** (390/390). Bekçi yeşilken görülen iki kusur: ① sekme başlığı _«Biz kimiz —
Bezirga»_ yazıyordu (menü anahtarı başlık yapılmıştı; ayrı anahtar açıldı) ② iki dokunma
hedefi 44 px altındaydı (marka **34**, alt bilgi **20** → İlke #8). _(Anayasa: sınanmamış
ekran, ekran değildir — bekçi kaynağı ölçer, çizildiğini ölçmez.)_

**BEKÇİ `tanitim:dogrula` 13/13** — 4 bölüm, `BOLUM_SAYISI` sayacı: kapı · provenans ·
beyan · sayfa. **MUTASYON 10/10** (− kaldıran 6 · + fazladan 4) + zararsız sağlama yeşil
+ geri alma doğrulandı. En pahalı iki senaryo: _«kapı kapandı → vitrin SESSİZCE yok olur»_
ve _«kapı varsayılan AÇIK → bütün ERP herkese açılır»_.

⛔ **VE ÜÇ BEKÇİ DAHA KIRMIZI YANDI — ÜÇÜ DE HAKLIYDI** (yeni kod eski kuralları çiğniyordu):
· `alt-cizgi:dogrula` → taşınan stilde `text-decoration: underline` kalmıştı (kullanıcı
  kararı 30.10: «programın hiçbir yerinde istemiyorum»). İşaret **kaldırılmadı, DEĞİŞTİ**:
  renk + kalınlık (İlke #2).
· `uygulama-adi:dogrula` → `info@bezirga.com` **sözlüğe** yazılmıştı; marka alan adını
  taşıyor ve ad değişirse o satır geride kalırdı. `UYGULAMA.eposta`ya taşındı — e-posta
  çevrilecek bir METİN değil, bir **KİMLİK**.
· `yetki:dogrula` → `/info` ne yetki kapısı ne zorunlu parola kapısı istiyordu (ikisi aynı
  listeden okuyor). İstisna **BEYAN edildi, susturulmadı**; güvenli çünkü sayfa veritabanına
  HİÇ gitmiyor ve bunu `tanitim:dogrula` ayrıca ölçüyor (prisma eklemek kırmızı yakıyor).

⚠ **HARNESS ÇAKIŞMASI BEYAN EDİLDİ:** harness artık `proxy.ts` ve `messages/tr.json`
dosyalarını mutasyona uğratıyor; ikisi de başka harness'lerin hedefinde, paralel koşsalar
birbirini ezerlerdi (`SIRALI_MUTASYON_GRUP`).

⛔ **AÇIK:**
· **① YAYIN ÖLÇÜLDÜ (08.11.2026) — CANLIDA.** Kullanıcı «yayınla» dedi; `main`
  `gelistirme`ye ileri sarıldı (`7280a389..9bff5b45`, K357 akışı) ve push turu
  **172/172 yeşil** (bekçi süreleri toplamı 878 sn). Dağıtım
  `dpl_Gk9Koxert5idru9GeGSbwYaMVKzQ` · commit `9bff5b45` · **READY, 99 sn, fra1** ·
  `bezirga.com` ve `www.bezirga.com` o dağıtımın alias listesinde · `aliasError: null`.
  **ÜÇ ÖLÇÜM canlı adresten yapıldı (oturumsuz curl):** ① `/info` **200** ve son adres
  `https://bezirga.com/info` — **girişe YÖNLENMİYOR** (yayından önceki 8 yoklamanın
  sekizi `/giris?devam=%2Finfo`e gidiyordu; yani kapının varsayılanı KAPALI ve bu
  dağıtım onu açtı) ② dört ekran görüntüsü `image/jpeg` **200** (75–107 KB) ③ `/panel`
  **hâlâ** `/giris?devam=%2Fpanel`e yönleniyor — kapı yalnız vitrine açıldı.
  Gövdede `info@bezirga.com` ×4, «örnek veri» ×6, «gerçek defteri göstermez» ×3,
  parola alanı **0**; sekme başlığı «Çok kanallı e-ticaret operasyon yönetimi — Bezirga».
  ⚠ **EKRAN GERÇEK CİHAZDA GÖRÜLMEDİ** — yukarıdaki Halil listesi bu yüzden açık.
  ⚠ **K373 AYNI YAYINDA GİTTİ** ama hesaplama ekranı oturum arkasında; rakamı
  oturumsuz ölçmek mümkün değil, K373'ün Halil testi ayrıca bekliyor.
· **② `bezirga-tanitim` VERCEL PROJESİ DURUYOR** (`prj_mP2TqEkyjAYElQO95G9N13EPg6eg`).
  ✅ **KAPANDI 03.12.2026 — kullanıcı kararı «projeyi sil».** Kimlik doğrulanıp silindi; ölçüldü: `bezirga-tanitim.vercel.app` → **404**, `bezirga.com/info` → **200**, `bezirga.com/giris` → **200**, Vercel'de yalnız `axc` kaldı. Gerekçe: 08.11'den beri her `main` yayınında silinmiş `tanitim` klasörünü arayıp «Error» veriyordu ve eski adres güncellenmeyen vitrini sunuyordu. (Aşağıdaki eski not tarihî kayıt olarak duruyor.)
  Artık gereksiz ama **silme geri alınamaz** — kullanıcı onayı bekliyor. Silinene kadar
  `bezirga-tanitim.vercel.app` eski (statik) vitrini sunmaya devam eder; `tanitim.bezirga.com`
  DNS kaydı hiç eklenmediği için o adres zaten hiç açılmadı.
· **③ POSTA KUTUSU SINANMADI** — `info@bezirga.com` KAS'ta açık mı ölçülmedi.

**Halil test listesi (yayından sonra, gerçek cihaz + canlı adres):** ① **oturumu kapat**
(ya da gizli sekme) → `bezirga.com/info` → sayfa açılmalı, **giriş ekranına
ATMAMALI** ② başlık «Çok kanallı e-ticareti **tek defterden** yönetiyoruz», «tek defterden»
**safran sarısı** ③ sekme başlığı «Çok kanallı e-ticaret operasyon yönetimi — Bezirga»
④ «Sistemi görün» → Ekranlar bölümüne iner ⑤ Ekranlar'da bir görüntüye dokun → **tam boy**
açılır (panel rakamları örnek veridir, gerçek cironuz DEĞİL) ⑥ Rakam kutucukları
**11 · 101 · 57 · 172** ⑦ «Kimlere» bölümünde **dört** blok ⑧ en altta e-posta düğmesi
**info@bezirga.com** gösterir, dokununca posta uygulaması açılır ⑨ alt bilgideki
«Uygulamaya giriş» → giriş ekranı ⑩ telefonda sayfa **yana kaymamalı** ⑪ **`bezirga.com`
giriş akışı değişmedi**: oturumun düşmedi, telefondaki kurulu uygulama eskisi gibi.

---
## 🟢 K372 — DIŞARIYA ANLATAN TANITIM VİTRİNİ · 07.11.2026 · [AŞILDI — yerine K374; ayrı site kaldırıldı 08.11.2026]

**Kullanıcı 07.11.2026:** _«bezirgaya bir tanıtım web sitesi kurduk mu? kurduysak güncelle»_ → ölçüldü: **kurulmamış.** Vercel'de 14 projenin hiçbiri tanıtım değil · `bezirga.com` + `www` + `axc-seven` üçü de ERP'ye bağlı · depoda halka açık rota yok · panoda/arşivde `tanıtım site` araması **0** sonuç · ziyaretçi olarak `bezirga.com/` → **307 → /giris**. Ardından: _«DIŞARIYA KENDİMİZİ GÜZEL ANLATMAMIZ LAZIM, ONUN İÇİN BİR VİTRİNE İHTİYACIMIZ VAR»_ → yeni iş AÇILDI (K347 gibi kullanıcı istisnası; «yeni büyük faz açılmaz» dönemi).

**KULLANICI KARARLARI (07.11, dört soru):** ① hedef kitle **dördü birden** (SaaS adayı · yatırımcı/ortak · tedarikçi/pazaryeri · genel) · ② adres **ayrı Vercel projesi → `tanitim.bezirga.com`** (canlıya hiç dokunulmaz; apex devri bilerek SEÇİLMEDİ — açık oturumları düşürür, telefondaki kurulu uygulamayı bozar, panodaki bütün test tarifelerini eskitir) · ③ ekranlarda **örnek veri** · ④ yapı **tek sayfa + bölümler**, iletişim **e-posta bağlantısı**.

⛔ **«DAMISELL ÖRNEK VERİSİ» SEÇİLDİ AMA YOK — ÖLÇÜLDÜ.** `Damisell` yalnız `CLAUDE.md` ve `BEKLEYENLER.md` içinde geçiyor; kodda, seed'de, hiçbir veritabanında karşılığı yok (K303 Aşama 2–4 yazılmadı). Talimat sessizce uygulanmadı: **niyeti karşılayan ve KANITLANMIŞ yol** kullanıldı — el kitabı örnek veri hattı (`ekran:veri` → ayrı `axcali_ekran` veritabanı, başka adrese yazmayı reddeder; `ekran:cek` → örnek veri görünmezse çekimi durdurur). `public/kitap-ekran/` altında **16 görüntü hazırdı** (13 masaüstü + 3 telefon, 21.10.2026). Damisell beklenseydi vitrin K303'e bağlanırdı. _(Anayasa: «kural doğru mu değil, teslim edilebilir mi» — karşılığı yoksa eksiği bildir ve niyeti karşılayan yolu öner.)_

**TESLİM:** `tanitim/` — tek sayfa statik site (`index.html` + `stil.css` + `favicon.svg` + `gorsel/` + `OKU.md`). Derleme yok, bağımlılık yok, JavaScript yok. Marka `src/lib/marka/cizim.tsx`ten **birebir** (kobalt `#12356B` · safran `#E3A13A` · «b» + elmas + yazı yolları). İçerik uydurma değil: «sistemin kafası» bölümü el kitabının `dusunce` bölümünden (kayıt silinmez · ortalama alınmaz · hesaplanamayan kâr sıfır sayılmaz · kur çevrilmez · genel gider ürün kârına karışmaz · İstanbul saati). Altı bölüm: Biz kimiz · Sistem · Nasıl çalışır · Ekranlar · Kimlere · İletişim.

**SAYFADAKİ RAKAMLAR ÖLÇÜLDÜ, kaynağı `index.html` başındaki yorumda yazılı:** 11 pazaryeri (`prisma/seed.ts` → CHANNELS) · 101 ekran (`find src/app -name page.tsx`) · 57 bölüm el kitabı (`grep -c` icerik.ts) · 171 otomatik kontrol (son push turu). ⚠ **İŞ HACMİ RAKAMI BİLEREK KONMADI** (günlük paket, ciro, ürün adedi): gerçek iş verisidir, kullanıcı onayı olmadan dışarı yazılmaz. ⚠ Sayfa «çok firmalı kullanım tasarlandı ama **henüz açılmadı**» diye AÇIKÇA yazıyor — elimizde olmayan özellik varmış gibi anlatılmıyor.

**GERÇEK TARAYICIDA ÖLÇÜLDÜ (Playwright, 1366×900 + 390×844):** konsol hatası 0 · düşen istek 0 · yatay kayma 0 (gövde 1366/1366 ve 390/390) · 10/10 görsel yüklendi · **12/12 zincir bağlantı** doğru yere oturuyor (başlık üstü 203 px, yapışkan çubuk altı 65 px — iki genişlikte de). ⚠ İlk ölçümde üç bölüm yanlış göründü; sebep **yumuşak kaydırma animasyonuydu**, 700 → 2600 ms beklenince 12/12 oldu. «Muhtemelen animasyondur» diye geçilmedi, ayırt edildi.

**BEKÇİ `tanitim:dogrula` (6 ölçüt, 3 bölüm, `BOLUM_SAYISI` sayacı):** ① **AYNA PROVENANSI** — `tanitim/gorsel/` içindeki her dosya `public/kitap-ekran/` eşinin **bayt bayt aynısı**; eşi olmayan dosya KIRMIZI. Eşitlik, görüntünün örnek veriden geldiğinin kanıtıdır — ölçüt insana değil dosyaya bağlandı («gözle baktım, örnek veri görünüyor» bir ölçüm değildir). Taban doluluğu ayrıca beyan edildi (≥10). ② ölü bağlantı yok (gösterilen her yerel dosya var) ③ «örnek veri» beyanı **yorumsuz gövdede** duruyor.

**MUTASYON 7/7 (5 kaldıran · 2 fazladan) + zararsız sağlama YEŞİL + geri alma doğrulandı:** eşinden farklı görüntü kondu · eşi olmayan görsel belirdi · ayna klasörü boşaldı (boş küme her koşulu sağlar) · sayfa olmayan dosya gösteriyor · kahramandaki beyan silindi · galerideki «gerçek defteri göstermez» silindi · **beyan gövdeden yoruma taşındı** (desen dosyada durur, ekranda çizilmez — `yorumsuz` süzgeci olmasa YEŞİL kalırdı).

⚠ **İLK HARNESS DEPO DÜZENİNE UYMUYORDU ve iki meta bekçi yakaladı:** `bekci-kapisi:dogrula` → harness `writeFileSync`i doğrudan almış (yazma kapısı `dayanikliYaz`); `mutasyon-capa:dogrula` → mutasyonlar kapanış içine gizlendiği için **7 çapanın 7'si «ÇÖZÜLEMEDİ»** ve bu «temiz» sayılmıyor. Bekçiler susturulmadı: harness `dosya` + `bul` beyan eden şekle çevrildi, metin çapaları `dayanikliYaz`dan geçti, üç ikili/varlık mutasyonu `bul: null` ile **açıkça çapasız** beyan edildi. Dördü de yeşil.

**GALERİ TAM BOY AÇILIR:** telefonda 358 px'e inen masaüstü görüntüleri okunmuyordu; 6 figür tıklanabilir + başlıkta görünür «Tam boy aç ↗» bağlantısı (44 px, İlke #2 + #8).

✅ **YAYIMLANDI 08.11.2026 — ÖLÇÜLDÜ.** E-posta **`info@bezirga.com`** (kullanıcı
kararı 08.11; `E_POSTA_BURAYA` belirteci kalmadı, ölçüldü: **0**). Vercel projesi
**`bezirga-tanitim`** kuruldu (`prj_mP2TqEkyjAYElQO95G9N13EPg6eg`, Root Directory
`tanitim`, üretim dalı `main`); dağıtım `dpl_46GV…` **READY**, commit `7280a389`.
Sayfa `https://bezirga-tanitim.vercel.app` → **HTTP 200**, gövdede
`mailto:info@bezirga.com` doğrulandı. Push turu **172/172 yeşil** (hem `gelistirme`
hem `main`). ⚠ **`bezirga.com` DEĞİŞMEDİ** — ayrı proje, ayrı dağıtım.

⛔ **KALAN TEK İŞ — DNS, KULLANICIDA.** `tanitim.bezirga.com` Vercel projesine
eklendi (`verified: true`) ama **KAS'ta kayıt yok**: alt alan şu an joker kayıtla
`85.13.128.135`'e (KAS sunucusu) düşüyor. Kullanıcı KAS panelinden ekler —
**CNAME `tanitim` → `cname.vercel-dns.com.`** (ya da A kaydı `216.150.1.1` +
`216.150.16.1`, apex'in bugün kullandığı çift). DNS yayılana kadar sayfa yalnız
`bezirga-tanitim.vercel.app` adresinden açılır.

⚠ **POSTA KUTUSU SINANMADI:** `info@bezirga.com` KAS'ta açık mı ölçülmedi; açık
değilse gelen posta sessizce kaybolur. Kullanıcı bir deneme postasıyla doğrular.

─── _(kapanan maddeler, gerekçesiyle duruyor)_ **O GÜN AÇIKTI; İKİSİ DE KAPANDI — ayrı site yayımlandı, sonra K374 ile kaldırıldı:**
· **① E-POSTA ADRESİ YOK.** `index.html` → İletişim bölümünde **`E_POSTA_BURAYA`** belirteci duruyor (iki yerde). Uydurulmadı: yanlış adres, gelen postanın sessizce kaybolması demektir. Adres gelince tek satır değişir.
· **② VERCEL PROJESİ KURULMADI.** Yeni proje → aynı depo → **Root Directory `tanitim`** → Framework **Other** → alan adı `tanitim.bezirga.com`. `tanitim/vercel.json` yalnız `main`e izin veriyor (`gelistirme` · `k303-cok-firma` · `tasarim-canli` kapalı) — `axc` ile aynı düzen.

**Halil test listesi (yayından sonra, `tanitim.bezirga.com`):** ① telefonda adresi aç → sayfa **tam genişlikte** gelir, yana kaymaz; üstte logo + «İletişim» düğmesi ② başlık «Çok kanallı e-ticareti **tek defterden** yönetiyoruz», «tek defterden» **safran sarısı** ③ «Sistemi görün»e bas → Ekranlar bölümüne iner, başlık üst çubuğun **altında kalmaz** ④ Ekranlar'da bir görüntüye dokun → **tam boy** açılır, panel rakamları okunur (₺4.846 gibi örnek rakamlar — gerçek cironuz DEĞİL, öyle olmalı) ⑤ «Tam boy aç ↗» yazısı her görüntünün altında **görünür** ⑥ Rakam kutucukları: **11 · 101 · 57 · 171** ⑦ «Nasıl çalışır» bölümünde 6 ilke + koyu kutuda NET-1/NET-2 formülü ⑧ «Kimlere» bölümünde **dört** blok (tedarikçi · yatırımcı · pazaryerinde satan · merak eden) ⑨ en altta «Konuşalım» → e-posta düğmesi **sizin adresinizi** gösterir, dokununca posta uygulaması açılır ⑩ alt bilgideki «Uygulamaya giriş» → `bezirga.com` giriş ekranı ⑪ bilgisayarda üst menüde altı bağlantı görünür ve her biri doğru bölüme gider ⑫ **`bezirga.com` hiç değişmedi**: açık oturumunuz düşmedi, telefondaki kurulu uygulama eskisi gibi.

---
## 🔴 K371 — UZUN DİYALOG TELEFONDA ONAYLANAMIYORDU: ONAYLA DÜĞMESİ EKRANIN DIŞINDAYDI · 06.11.2026 · [CANLIDA 06.11.2026 — HALİL TESTİ BEKLİYOR]

**YAYIN ÖLÇÜLDÜ 06.11.2026:** `main` ← `b4e37fbb` · Vercel `dpl_8Dr4MpMFstvAL4AJk2SnF9anuyjz` **READY** (fra1, 55 sn) · `bezirga.com` ve `www.bezirga.com` o dağıtımın alias listesinde (`aliasError: null`) · `/giris` ikisinde de **200**. Push öncesi bekçi turu **171/171 yeşil** (yeni bekçi turun 171.'si). ⛔ Ekran GERÇEK CİHAZDA görülmedi — teslim sayılmaz (bkz. «sınanmamış ekran, ekran değildir»).

**Kullanıcı 06.11.2026:** _«bu siparişi telefonda onaylayamıyorum, satın alım
çeşiti çok, ekran aşağıya inmiyor.»_ İki ekran görüntüsü: HB `4207119173`
siparişinin onay diyaloğunda **11 parti seçeneği** var; liste ekranın altına
taşıyor, `Düşülecek toplam maliyet: ₺627,68` satırı en altta kalıyor ve
**Onayla düğmesi hiç görünmüyor** — kaydırmak da işe yaramıyor.

**ÖLÇÜLDÜ — GERÇEK TARAYICIDA, tahmin değil.** Diyaloğun ilgili CSS'i
`alert-dialog.tsx`ten birebir haritalandı (11 seçenek, gerçek görüntüdeki gibi
**sarmalı** satırlar) ve Playwright ile üç telefon boyunda ölçüldü:

| aday | 360×640 | 390×844 | 412×915 |
|---|---|---|---|
| **MEVCUT** | ⛔ Onayla `702..738` · ekran 640 → **ULAŞILAMAZ** | kutu `-56..900` | kutu `-20..936` |
| **B** diyalog kayar | ✓ (toplam ve düğme ancak kaydırınca) | ✓ | ✓ |
| **D** liste kendi içinde kayar | ✓ **toplam + Onayla açılıştan görünür** | ✓ | ✓ |

**KÖK SEBEP — ORTALANIYOR AMA SINIRLANMIYOR.** `AlertDialogContent`
`fixed top-1/2 left-1/2 … -translate-y-1/2` ile ortalanıyordu ve **yükseklik
sınırı yoktu**. İçerik ekranı aşınca kutu **iki uçtan birden** dışarı taşıyor;
diyalog sayfa akışında olmadığı ve Radix gövde kaydırmasını kilitlediği için
**kaydırılacak bir şey de kalmıyor.** Ekranda bir hata görünmüyor — yalnız
düğme yok. Aynı kusur `DialogContent`te de vardı (14 kullanım).

⚠ **VE ÇARE BEŞ EKRANDA AYRI AYRI UYDURULMUŞTU — KÖKÜNDE DEĞİL.** Bekçi
yazılınca ortaya çıktı: beş ekran aynı kusura çarpmış ve her biri kendi
sınırını koymuş — **dört farklı birimde**: `max-h-[85vh]` · `[80vh]` ·
`[90vh]` (iki yerde) · `[85svh]`. Yani kusur biliniyordu, ama hiçbiri ortak
bileşene dokunmamıştı ve kalan **41 diyalog korumasız** yaşıyordu.
_(Anayasa: «düzeltmenin çaresi dosya listesi değil, desen yasağıdır».)_

**ÇARE — İKİ KATMAN:**
① **Ortak bileşen** (`alert-dialog.tsx` · `dialog.tsx`):
`max-h-[calc(100%-2rem)] overflow-y-auto`. 46 diyalog birden korundu; beş
yerel yama kaldırıldı (biri gerekçesiyle beyan edilerek kaldı, aşağıda).
② **Sipariş onayı**: parti listesi `max-h-64` ile kendi içinde kayar —
TOPLAM ve ONAYLA **açılıştan** görünür (ölçüm: liste 268 px kendi içinde
kayıyor, diyalog hiç kaymıyor).

⚠ **SINIR `100%`, `vh` DEĞİL — VE BU ÖLÇÜLEN BİR TERCİH DEĞİL, REFERANS
TUTARLILIĞI:** yüzde, sabit konumlu öğede `top-1/2` ile **aynı kabı** (ilk
içeren blok) ölçer; ortalama ile sınır tek referanstan okunur. `vh` ikinci bir
referans açardı. Bekçi bunu ayrıca sınıyor ve `vh`ye çeviren mutasyon kırmızı
yanıyor.

⚠ **BEYANLI İSTİSNA — `aranabilir-secim.tsx`:** o diyalogda kaydırma **iç
listede** (`max-h-[50vh]`), diyaloğun kendisi bilerek kaymıyor (arama kutusu
üstte sabit kalmalı). Yerel `max-h-[80vh]` kaldırıldı, `overflow-hidden`
**gerekçesiyle beyan edilerek** kaldı (`DIYALOG SINIRI ISTISNA: …`).
**Gerekçesiz beyan geçmez** — bekçi onu da kırmızı yakıyor (muafiyet bedava
olmaz).

**BEKÇİ:** `diyalog-boyu:dogrula` — **20 ölçüt**, 3 bölüm, bölüm sayacı var
(yarım koşum «geçti» diyemez). ⚠ Ölçüt **dosya listesi değil desen yasağı**:
`src/` altındaki **her** `.tsx` taranır, hiçbir tüketici ortak bileşenin
sınırını beyansız ezemez; yarın açılan diyalog kapsama kendiliğinden girer.
Taban doluluğu ayrıca ölçülüyor (46 kullanım ≥ 40) — boş küme her koşulu
sağlar ve ölçüt kendi kendini kandırırdı.
⚠ **YORUMSUZ KODDA ARANIR:** bileşen dosyaları kusuru ANLATAN uzun yorumlar
taşıyor ve içlerinde `max-h-[85vh]` gibi diziler geçiyor; yorum, sınıfın
yerinde durduğunu kanıtlamaz. Beyan araması ise **yorumları uzunluğu
koruyarak boşaltıp** yapılıyor — `yorumsuz` konumları kaydırdığı için beyan
yanlış yerde aranırdı.

**MUTASYON:** `diyalog-boyu-mutasyon:kontrol` **7/7** (4 kaldıran · 3
fazladan, hepsi kırmızı yandığı GÖRÜLDÜ): uyarı diyaloğunun sınırı kalktı ·
iç kaydırması kalktı · sınır `vh`ye çevrildi · `DialogContent`in sınırı kalktı
· parti listesinin sınırı kalktı · tüketici kendi sınırını koydu (beyansız) ·
istisna beyanı gerekçesiz bırakıldı.
⭐ **ZARARSIZ SAĞLAMA DA KOŞUYOR:** yorum ekleyen bir mutasyon **yeşil**
kalmalı — yalnız gerçek bozmalar denenirse hiçbir şey koşturmayan bir harness
«mükemmel» görünür. _(Anayasa: «her harness iki yönde sağlama ister».)_

⛔ **VE PUSH KAPISI BU PAKETİ BİR KEZ REDDETTİ — ÖLÇÜT ESKİMİŞTİ, KOD DEĞİL.**
`uyari:dogrula` 270 kontrolün 1'inde kırmızı yandı: `uyari-dogrula.ts:1118`
tam da kaldırdığım **yerel** `overflow-y-auto`'yu arıyordu
(_«diyalog taşarsa kaydırılabiliyor»_). Yani eski ölçüt, yeni kuralın
**tam tersini** istiyordu — tüketicinin kendi sınırını koyması artık yasak.
Ölçüt **susturulmadı, GÜNCELLENDİ** ve niye eskidiği koda yazıldı; yeni hâli
başka bir soru soruyor ve o soru hâlâ o dosyanın işi: _bu ekran garantiyi
VEREN ortak bileşeni kullanıyor mu, yoksa kendi kutusunu mu kuruyor?_
Üç mutasyonla sınandı (zararsız → yeşil · ortak bileşen bırakıldı → kırmızı ·
yerel sınır geri kondu → kırmızı).
_(Anayasa: «bekçinin kırmızısı her zaman kod yanlış demez».)_
⚠ Ve bildirimin çıkış kodu **0** diyordu — gerçek sonuç `PUSH_CIKIS=1`,
log okunmasaydı yayımlamaya kalkılacaktı. _(«hiçbir doğrulama boru sonuna
güvenmez».)_

⚠ **ÖLÇÜM BETİĞİ DEPOYA GİRMEDİ — BİLEREK.** Tarayıcı otomasyonu bu depoda
yalnız el kitabı ekran görüntüleri için açık (08.08.2026 kararı · 21.10.2026
istisnası). Ölçüm geçici koşuldu; kalıcı koruma **bekçidir** ve bekçi kaynağı
ölçer. ⛔ Bu yüzden _düğmeye gerçekten ulaşıldığı_ hâlâ **gerçek cihazda**
görülmeden teslim sayılmaz.

**GEÇMİŞE DOKUNULMADI:** tek satır veri değişmedi; yalnız sınıf adları.

### Halil test listesi — tıklama düzeyinde

1. Telefonda **canlı** adreste `/satislar` → **çok partili** bir siparişin
   (ör. `4207119173`, axcali2077) **Onayla** düğmesine bas.
2. Diyalog açılır açılmaz **Onayla ve Vazgeç düğmeleri GÖRÜNÜR olmalı** —
   kaydırmaya gerek kalmadan.
3. **Düşülecek toplam maliyet** satırı da açılıştan görünmeli.
4. Parti listesini **parmakla kaydır** → 11 partinin hepsi gelmeli; **sayfa
   ya da diyalog yerinden oynamamalı**, yalnız liste kaymalı.
5. Listenin alt kenarında bir satırın **yarısı görünüyor** olmalı — kaydığı
   böyle belli oluyor.
6. Bir parti seç → **Düşülecek toplam maliyet** o partinin birim maliyetine
   dönmeli (ör. `19.10.2026 · birim ₺627,68` → toplam `₺627,68`).
7. **Onayla**'ya bas → «onaylandı» mesajı çıkmalı ve satır listeden düşmeli.
8. Tek partili bir siparişte onayı aç → diyalog eskisi gibi kısa olmalı
   (sınır devreye girmemeli, boşluk oluşmamalı).
9. Telefonda **başka bir uzun diyalog** aç (ör. `/satislar` → **Doğrula**,
   ya da `/rapor/buybox` → fiyat penceresi) → alttaki düğmeler ekranda
   olmalı, gerekirse diyalog kendi içinde kaymalı.
10. Masaüstünde aç → diyaloglar **eskisi gibi** ortada, bozulma olmamalı.

**mobil doğrulama kullanıcıda.** · i18n: ✓ (yeni metin yok) · kullanıcı
kolaylığı: ✓ (#8 mobil eşit vatandaş · #5 sessiz başarısızlık yok — düğme
artık ulaşılabilir)

---

## 🔴 K370 — KÂRLILIK KARTI TELEFONDA SAYFAYA SIĞMIYORDU: KÜNYE EKRANIN DIŞINDA KESİLİYORDU · 04.11.2026 · [CANLIDA 04.11.2026 — HALİL TESTİ BEKLİYOR]

**YAYIN ÖLÇÜLDÜ 04.11.2026:** `main` ← `e3ce4013` · Vercel `dpl_AdGLhD8UPmEAU5dkrbcXpYSwvZJf` **READY** (fra1, 39 sn) · `bezirga.com` o dağıtımın alias listesinde ve `/giris` **200** döndü. Push öncesi bekçi turu **170/170 yeşil**. ⛔ Ekran GERÇEK CİHAZDA görülmedi — teslim sayılmaz (bkz. «sınanmamış ekran, ekran değildir»).

**Kullanıcı 04.11.2026:** _«Telefonda kârlılık kartı uyumsuz bir dizaynda.»_ →
_«Bu ürünlerde sayfaya sığmıyor.»_ Üç ekran görüntüsü: başlık, kod satırı, KDV
satırı ve tarih kutuları **ekranın sağ kenarında harf ortasından kesiliyor** ve
kaydırarak görmek de mümkün değil.

**ÖLÇÜLDÜ — GERÇEK TARAYICIDA, tahmin değil.** Kartın üst bloğu birebir sınıf
zinciriyle yeniden kuruldu ve Playwright ile **320 · 360 · 390 · 412 px**
genişliklerde ölçüldü (390 px, telefon kipi):

```
izgara KUTUSU  324 px      ← doğru
izgara PARÇASI 568 px      ← bütün öğeler buna geriliyor
künye sağ kenarı 601 px    → ekranı 211 px aşıyor
  568 = 8 küçük resim × 64 px + 7 boşluk × 8 px
```

**KÖK SEBEP — ÖRTÜK SÜTUN `auto`, TAVANI `max-content`.** Üst ızgara taban
kırılımda `grid-template-columns` yazmıyordu (`grid gap-4 lg:grid-cols-[…]`);
yazılmayınca örtük sütun `auto` olur ve `auto`nun tavanı `max-content`tir.
Galeri küçük-resim şeridi telefonda **yatay** (`sm:flex-col` yalnız sm üstünde),
yani max-content'i 568 px — `overflow-auto` olmasına rağmen bu ölçü parçaya
sızıyor ve künyeyi, kodları, KDV satırını, tarihleri birlikte dışarı itiyor.
Masaüstünde şerit **dikey** olduğundan max-content 64 px kalıyor; kusurun
**yalnız telefonda** görünmesinin sebebi bu.

⚠ **VE KABUK KUSURU GİZLİYORDU:** içerik sarmalı `overflow-x-clip`
(`layout.tsx`), yani taşan kısım kırpılıyor — kullanıcı yana kaydırıp bile
göremiyor. Ekranda bir hata değil, **bozuk bir tasarım** görünüyor.

**ÇARE ÖLÇÜMLE SEÇİLDİ — İLK AKLA GELEN TUTMADI.** Dört aday dört genişlikte
denendi:

| aday | sonuç |
|---|---|
| şeride `min-w-0` | **DÖRT genişlikte de TAŞIMAYA DEVAM ETTİ** (şerit esnek öğe; eni çapraz eksenden geliyor) |
| galeriye `min-w-0` | temiz — ama `lg:` ızgarasındaki `auto` sütunu da etkiler |
| ızgaraya `grid-cols-1` | **temiz, ve yalnız taban kırılımı ilgilendiriyor** ✔ |

Seçilen: **`grid-cols-1`** (= `minmax(0,1fr)`) — parça kutuyu **AŞAMAZ**.
`lg:`/`2xl:` şablonları zaten `minmax(0,1fr)` kullanıyordu; eksik olan yalnız
TABANDI. Aynı dosyadaki ikinci ızgara (`grid gap-6 lg:grid-cols-2`) da aynı
kusuru taşıyordu, o da kapatıldı.

⚠ **KÜÇÜK RESİMLER KAYBOLMADI:** şerit kendi içinde kaydırılabilir kalıyor
(iç kaydırma 568 px ölçüldü) — 8 resmin hepsi parmakla kaydırılarak açılıyor.

**BEKÇİ:** `kart-analizi:dogrula` **106** (+9 ölçüt, yeni ⑥. bölüm).
⚠ **ÖLÇÜT DOSYA LİSTESİ DEĞİL, DESEN YASAĞI:** kart sayfasındaki **her**
ızgara — tabanda `grid` olan ve bir kırılımda sütun tanımlayan — taban sütununu
beyan etmek zorunda; yarın eklenen ızgara da kapsama girer. Tabanda `grid`
olmayan (`xl:grid`) kutu kapsam dışı, çünkü orada sütun sorusu doğmaz.
Taban doluluğu ayrıca ölçülüyor (`kirilimli.length >= 2`) — boş küme her koşulu
sağlar ve ölçüt kendi kendini kandırırdı.

**MUTASYON:** `bos-donem-mutasyon:kontrol` **14/14** (+4 senaryo, hepsi kırmızı
yandığı GÖRÜLDÜ): üst ızgaranın taban sütunu kalktı · ayrıntı ızgarasının taban
sütunu kalktı · sayfaya **yeni** bir taban sütunsuz ızgara eklendi (elle tutulan
liste bunu göremezdi) · galeri şeridinin kendi kaydırması kalktı.

⚠ **ÖLÇÜM BETİĞİ DEPOYA GİRMEDİ — BİLEREK.** Tarayıcı otomasyonu bu depoda
yalnız el kitabı ekran görüntüleri için açık (08.08.2026 kararı · 21.10.2026
istisnası). Ölçüm geçici olarak koşuldu; kalıcı koruma **bekçidir**, ve bekçi
kaynağı ölçer. ⛔ Bu yüzden _ekranın gerçekten sığdığı_ hâlâ **gerçek cihazda**
görülmeden teslim sayılmaz.

**GEÇMİŞE DOKUNULMADI:** tek satır veri değişmedi; yalnız iki sınıf adı.

### Halil test listesi — tıklama düzeyinde

1. Telefonda **canlı** adreste bir ürünün kârlılık kartını aç (ör. HOT WHEELS
   Racerverse Marvel Pist Seti — resmi çok olan bir ürün seç).
2. Ürün **başlığı** satır sonunda kesilmeden alt satıra inmeli; sağ kenarda
   yarım harf **kalmamalı**.
3. Kod satırı (`axcali1680 · OYU-HTW-0003 · 194735162055`) tamamen görünmeli —
   üçüncü kod ekran dışında kalmamalı.
4. **KDV %20 (kategoriden) · kategori: … · desi …** satırı ekrana sığmalı,
   gerekiyorsa alt satıra inmeli.
5. **ÜRÜN KAYDI / İLK SATIŞ / SON SATIŞ / TÜM ZAMANLAR** kutularının dördü de
   tam görünmeli (sağdaki ikisi kesik olmamalı).
6. Küçük resim şeridini **parmakla sola kaydır** → kalan resimler gelmeli
   (şerit kendi içinde kayar, sayfa yana kaymaz).
7. Dönem kutusunu aç → açılır panel ekranın içinde durmalı, düğmeler
   okunabilmeli.
8. Aşağı in: **Satılan adet / Ciro** kutuları ve «Ayrıntı» bölümündeki tüm
   kutular da ekrana sığmalı.
9. Masaüstünde aç → kart **eskisi gibi** iki sütun; küçük resimler büyük
   resmin **yanında dikey** durmalı (bozulma olmamalı).

**mobil doğrulama kullanıcıda.** · i18n: ✓ (yeni metin yok) · kullanıcı
kolaylığı: ✓ (#8 mobil eşit vatandaş — ekran telefonda okunabilir hâle geldi)

---

## 🔴 K369 — KÂRLILIK KARTI BOŞ AÇILIYORDU: 4 SATIŞI OLAN ÜRÜN «HİÇ SATMAMIŞ» GİBİ GÖRÜNDÜ · 04.11.2026 · [CANLIDA 04.11.2026 — HALİL TESTİ BEKLİYOR]

**YAYIN ÖLÇÜLDÜ 04.11.2026:** `main` ← `dfa47d7b` · Vercel `dpl_3JxZdSDGh75mnhnzsGUKAwLsKp82` **READY** (fra1, 48 sn) · `bezirga.com` o dağıtımın alias listesinde ve `/giris` **200** döndü. Ekran GERÇEK CİHAZDA görülmedi — teslim sayılmaz.

**Kullanıcı 04.11.2026:** _«Karlilik kartinda ürün alma gecmisi calismiyor. bu üründen geçen aylarda 4 tane satış olmuş yeniden alayım mı diye baktım burada veriler gözükmüyor, satış sekmesinden bakınca çıktı.»_

**ÖLÇÜLDÜ — tahmin değil** (`scripts/canli-kart-donemi-olcum.ts`, salt okuma, canlı; varyant `axcali1680` · `OYU-HTW-0003` · barkod `194735162055`):

```
TÜM ZAMANLAR satış kalemi: 4
  2026-08-11 · 11497173405      2026-09-10 · 11587476992
  2026-08-29 · 11550438347      2026-09-12 · 11594105512

SON_30_GUN (varsayılan)  05.10 → 04.11   pencereye düşen: 0
SON_3_AY                 31.08 → 04.11   pencereye düşen: 2
SON_6_AY                 31.05 → 04.11   pencereye düşen: 4
```

**VERİ SAĞLAM, ARİTMETİK DOĞRU — EKSİK OLAN CÜMLEYDİ.** Kart `SON_30_GUN` ile
açılıyor (`page.tsx`) ve dört satışın dördü de pencerenin dışında. Kutular
_«Bu dönemde satış yok»_ diyordu; bu cümle **İKİ APAYRI ŞEYİ aynı gösteriyor** —
_«bu ürün hiç satmadı»_ ile _«satmış, pencerenin dışında»_. Kullanıcı yeniden
alım kararı için baktı ve ekranı bozuk sandı.
_(Anayasa: "boş sonuç ile temiz sonucu ayırt edemeyen denetim, denetim
değildir" + İlke #5: bir şey olmadıysa NEDEN olmadığı ekranda yazar.)_

⚠ **VE SAYI ZATEN EKRANDAYDI:** kartın başlığı **«TÜM ZAMANLAR 4 satış · SON
SATIŞ 12.09.2026»** yazıyor. Sistem biliyordu, söylemiyordu; iki rakam
birbirine bağlanmamıştı (İlke #16 — rakam kaynağına götürür).

**İKİNCİ KUSUR — KARTTA «TÜM ZAMANLAR» HİÇ YOKTU.** Seçici 15 gün → 1 yıl
arası sunuyordu (`KART_PENCERELERI`); adrese elle `pencere=TUM` yazılsa bile
sessizce 30 güne düşüyordu. Yani kullanıcının sorduğu soruya (_«bu ürün
toplamda ne yaptı»_) ekranın hiçbir cevabı yoktu.

**KARAR — kullanıcı 04.11.2026:** varsayılan **30 gün KALIYOR**; boş olduğunda
ekran sebebini yazar ve tek tıkla genişletir. Elenen iki seçenek ve NİYE:
· _«Son 1 yıl olsun»_ ve _«Tüm zamanlar olsun»_ — ikisi de «önceki döneme göre
%» kıyasını bozardı (karşılaştırılacak önceki dönem kalmaz ya da anlamsızlaşır)
ve kartı ağırlaştırırdı. Varsayılanı değiştirmek, bir ekranı düzeltirken
öteki rakamların anlamını sessizce kaydırmak olurdu.

**YAPILDI:**
- `tumZamanAraligi(ilkSatis, aktifSiden, an)` — **saf gövde**, `src/lib/urun-karti.ts`.
  Başlangıç TAHMİN EDİLMEZ, veriden gelir: ilk satış ile ürün kaydının açılışı
  hangisi eskiyse o. Gelecek tarihli damga aralığı ters çeviremez.
- **Boş dönem uyarısı** (`DonemBosUyarisi`) — özet kutularının ÜSTÜNDE, TEK
  yerde. Satmış üründe: seçili aralık + tüm-zaman satış sayısı + son satış
  tarihi + «Tüm zamanları göster» bağlantısı. Hiç satmamış üründe: yalnız
  bilgi, **bağlantı YOK** (İlke #2 — sıfır satır bağlantı olmaz).
- **«Tüm zamanlar» düğmesi** dönem seçicisinde; seçiliyken görünür.

⛔ **YENİ PENCERE TÜRÜ AÇILMADI — merdivenin en ucuz basamağı.** «Tüm zamanlar»
mevcut **ÖZEL aralığın** üstüne kuruldu. Yeni bir `PencereTuru`, adres
doğrulamasını (`LISTE_PENCERELERI`), rozet etiketlerini ve dört ekranın düğme
sırasını birden ilgilendirirdi. Yan faydası: seçildiğinde özette **gerçek
tarihler** yazar — denetlenemeyen bir «tüm zamanlar» etiketi değil.

⚠ **YENİ SORGU AÇILMADI:** tüm-zaman sayısı kartın zaten elindeki
`ozet.satisSayisi` ve `analiz.sonSatis`ten geliyor.

⚠ **TEK «an»:** seçici ile uyarı aynı anı paylaşıyor; iki ayrı `new Date()`
gün dönümünde iki ayrı aralık üretir ve bağlantı bir gün eksik açardı.

⚠ **ESKİYEN ÖLÇÜT GÜNCELLENDİ, SUSTURULMADI:** `kart-analizi:dogrula`nın
_«varsayılan dönem son 30 gün»_ ölçütü `new Date()` deseni arıyordu ve kırmızı
yandı. **Kod doğruydu** — varsayılan hâlâ 30 gün; ölçüt eskimişti. Deseni
güncellendi ve niye eskidiği dosyaya yazıldı.

**BEKÇİ:** `kart-analizi:dogrula` **98/98** — 16 yeni ölçüt (5'i saf gövdede
**değer testi**, gerisi kullanım bloğuna daraltılmış).
**MUTASYON:** `bos-donem-mutasyon:kontrol` **10/10** — 1 ZARARSIZ (yeşil
kalmalı) · 6 KALDIRAN · 3 FAZLADAN; hepsinin kırmızı yandığı GÖRÜLDÜ.
Sıralı kümeye beyan edildi (`mutasyon-hedefleri.ts`), çakışma bekçisi yeşil.

**GEÇMİŞE DOKUNULMADI:** hiçbir kayıt, hiçbir rakam değişmedi — yalnız ekran
sustuğu yerde konuşuyor.

### Halil test listesi — tıklama düzeyinde

1. Telefondan **canlı** adrese gir, `/kart/axcali1680` (ya da Ürünler → HOT
   WHEELS Lisinya193 Racerverse Marvel Pist Seti → kârlılık kartı).
2. Kart varsayılan hâliyle açılır; sağ üstte dönem **son 30 gün** yazmalı.
3. Özet kutularının **üstünde** sarı bir uyarı olmalı: _«Bu dönemde satış yok —
   ama bu ürün satmış»_, altında seçili aralık, **4 satış** ve **son satış
   12.09.2026**.
4. Uyarıdaki **«Tüm zamanları göster»**e bas. Dönem `28.07.2026 – 04.11.2026`
   civarına (ürün kaydının açılışı → bugün) genişlemeli, **Satılan adet 4**
   görünmeli ve uyarı **kaybolmalı**.
5. Geri dön; sağ üstteki dönem kutusunu aç — listenin başında **«Tüm zamanlar»**
   düğmesi olmalı ve seçiliyken **vurgulu** görünmeli.
6. Satışı olan ve bu ay satan bir ürünün kartını aç — uyarı **hiç çıkmamalı**.
7. Hiç satılmamış bir ürünün kartını aç — _«bu ürün bugüne kadar hiç satılmadı,
   kutuların boş olması dönem seçiminden değil»_ yazmalı ve bu satır
   **tıklanabilir OLMAMALI**.

**mobil doğrulama kullanıcıda.**

---

## 🔴 K368 — BİTMİŞ TEKLİFİN KOMİSYONU HÂLÂ UYGULANIYORDU: %9,1 ↔ GERÇEK %18 · 02.11.2026 · [CANLIDA 04.11.2026 — HALİL TESTİ BEKLİYOR]

**YAYIN ÖLÇÜLDÜ 04.11.2026:** `main` ← `dfa47d7b` · Vercel `dpl_3JxZdSDGh75mnhnzsGUKAwLsKp82` **READY** (fra1, 48 sn) · `bezirga.com` o dağıtımın alias listesinde ve `/giris` **200** döndü. Ekran GERÇEK CİHAZDA görülmedi — teslim sayılmaz.

**Kullanıcı 02.11.2026:** _«bu eleman buybox da hesaplamada yanlış komisyon çekiyor, bu üründe komisyonu 9,1 hesaplıyor halbuki komisyon 18, komisyon tarifesi de güncel»_ · _«kendi hesaplama yaptım, fark baya var, buyboxa göre baksak zarar eder»_ · teyit: _«Hepsiburada'da normalde ürün komisyonu hep 18 legolarda; çarşambadan çarşambaya teklifler yenileniyor, mevcut bu haftaki tekliflerde 9,1 yok.»_

**ÖLÇÜLDÜ — tahmin değil** (`scripts/canli-hb-komisyon-olcum.ts`, salt okuma, canlı):

    LEGO 76334 · HB · kanal SKU HBCV0000BGX0XP · ChannelSku.commissionRate = 18
    secilen pencere 2026-10-21 -> 2026-10-25  (BUGUN 2 KASIM — BITMIS)
      1: >=2849,01   %18     <- "mevcut komisyon", ust uc acik
      2: 2706,01..2849  %14,1
      3: 2564,01..2706  %11,3
      4: <=2564      %9,1    <- Buybox fiyati 2.184,99 BURAYA dusuyordu
    SONUC (eski) oran %9,1 kaynak DILIM · beyan PENCERE_BITTI
    SONUC (yeni) oran %18  kaynak TEK_ORAN · beyan PENCERE_BITTI

Bugünü kapsayan bir HB kaydı VAR (14 Ekim–1 Aralık, 2 Kasım'da yüklendi) ama **bu üründe kalemi yok** — yani ürünün bu hafta teklifi yok, komisyonu %18. Kullanıcının beyanıyla birebir.

**İKİ KUSUR, TEK KÖK:**
① **Vadesi dolmuş pencere oran kaynağı oluyordu.** Komisyon farkı tek başına `2.184,99 × %8,9 × 1,20 ≈ ₺233` (KDV dahil) — penceredeki ₺285,89 kârın neredeyse tamamı. Kullanıcının elle hesabı (₺88,62) doğruydu.
② **Beyan hiçbir yere ulaşmıyordu.** Motor `PENCERE_BITTI` diyordu, `buybox-fiyat.ts` taşıyordu, **pencere çizmiyordu** ve otomatik fiyatlayıcı okumuyordu. Yani «uyarıyla birlikte göster» sözü teslim edilmemişti. ⚠ Ve aynı zemin OTOMATİK fiyatlamayı besliyor (`buybox-otomatik.ts:162`): «en az marj %14» kuralı yanlış oranın üstünde çalışıyordu.

**ÇEVRİLEN KARAR — eski gerekçe SİLİNMEDİ.** Eski hâl bilerek şöyleydi: _«pencere bitmişse simülasyon yine yapılır ama beyan edilir; engellemek yanlış olurdu, eski tarife de bir fikir verir.»_ İki yerden çürüdü: (a) beyan ekrana hiç ulaşmıyordu, (b) «fikir verir» ölçülmemiş bir varsayımdı — HB teklifleri haftalık yenileniyor ve biten teklif bir fikir değil, **artık var olmayan bir vaat**.

**DÜZELTME:** `tarifeAdayi` (saf gövde) artık **kapsamayan adayda KALEM VERMİYOR**; `bitis` yine dönüyor, böylece beyan kaybolmuyor. Zemin dilimsiz kalınca oran kanalın kendi güncel beyanına (`ChannelSku.commissionRate`) düşüyor. Ayrım tek yerde — her çağıranın kendi kuralını yazması aynı kuralı iki yerde yaşatırdı.
· Fiyat penceresi artık motorun **beyanlarını çiziyor** (maliyet/fiyat eksikliği zaten kendi satırında; atlama listesi YASAK listesi, yarın doğan beyan kendiliğinden görünür olur).

**YÖN ÖLÇÜLDÜ, VARSAYILMADI** (`scripts/canli-bitmis-tarife-olcum.ts`): yalnız bitmiş pencerede kalemi olan varyant **TY 147/320 · HB 147/155 · N11 50/50**. ⚠ **BU SAYI ZARARIN ÖLÇÜSÜ DEĞİLDİR** ve öyle okunmamalı: `dilimBul` fiyata göre seçer ve tepe dilim zaten «mevcut komisyon»dur, yani fiyatı tepe dilimde olan üründe eski ve yeni davranış **aynı sayıyı** verir. Değişen küme, fiyatı indirimli dilime düşmüş ürünlerdir. Oranı hiç olmayan (`tekOran` boş) varyant ölçümde **3**: onlarda NET artık hesaplanmaz ve ekran bunu söyler — uydurma bir oranla hesaplamaktan iyidir.

**BEDELİ BEYAN EDİLDİ:** penceresi bitmiş üründe «bir dilim aşağı insem ne olur» denemesi artık yapılamaz. Doğrusu da bu: o dilim bu hafta teklif edilmiyor.

**GEÇMİŞE DOKUNULMADI.** Yazılmış satışların komisyonu satış anında snapshot'lanıyor ve `satisTarihiTarifesi` zaten yalnız **o gün kapsayan** kalemleri kullanıyor — ölçüldü, o yol temizdi. Düzeltilen şey bundan sonrası.

**BEKÇİ + MUTASYON:** `tarife:dogrula` (257) · `simulasyon:dogrula` (188) · `buybox-fiyat:dogrula` (81) · yeni harness `npm run bitmis-tarife-mutasyon:kontrol` → **8/8** (zararsız 1 · kaldıran 5 · fazladan 2), üç katman birden. ⚠ Harness bir körlük YAKALADI (7/8): ölü-dal ölçütü `blok()` penceresine bakıyordu ve koşulu `{false ? (` yapan mutasyon çapayı da sildiği için kaçıyordu — ölçüt koşul satırına bağlandı ve dosya genelinde ölü dal yasağı kondu.

**HALİL TEST LİSTESİ** (yayından sonra, gerçek telefonda):
1. `/rapor/buybox` → Hepsiburada sekmesi → LEGO 76334 satırında **«Fiyatla»**.
2. Kutuda **2.184,99** yazarken alttaki nota bak: **«Komisyon %18»** yazmalı — %9,1 DEĞİL.
3. Aynı pencerede sarı uyarı satırı görünmeli: **«Tarife/teklif penceresi bitmiş — dilimli oranlar kullanılmadı; komisyon kanalın güncel oranından hesaplandı»**.
4. «Buybox fiyatında» kutusundaki kâr, kendi hesabınla (₺88,62 civarı, kargo dahil) **tutmalı** — eski ₺285,89 değil.
5. Teklifi SÜREN bir üründe (bu haftaki teklif listesinden biri) aynı pencereyi aç: orada uyarı **çıkmamalı** ve indirimli dilim **kullanılmalı** — kural geçerli teklifi kesmiyor.
6. Ürün kartında (`/kart/<ürün>`) «Fiyat dene» bölümünde aynı ürün için aynı oran görünmeli (iki ekran aynı şeyi söylemeli).
7. Otomatik mod açık bir üründe kuralı aç: «en az marj» artık doğru oranın üstünden hesaplanıyor; zarar eden bir fiyat önerilmemeli.

**Mobil doğrulama kullanıcıda.** · i18n: ✓ (`beyanPencereBitti` · `beyan_PENCERE_BITTI` metinleri güncellendi, en.json iskeleti yerinde) · kullanıcı kolaylığı: ✓ (#5 sessiz başarısızlık yasağı — rakamın niye öyle olduğu artık ekranda yazıyor)

---

## 🔶 K367 — PANEL TELEFONDA «BU AY» AÇILIYORDU: VARSAYILAN DÖNEM ARTIK ADRESE YAZILMIYOR · 02.11.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı 02.11.2026:** _«telefonda panel açıldığında 1 bu ay default olarak çıkıyor. ona göre veriler geliyor. Orası default bugün olsun.»_ Hangi ekran olduğu soruldu, teyit etti: _«Panel (ana ekran) — gerçekten Bu ay geliyor.»_

**Ölçüldü — VARSAYILAN ZATEN «BUGÜN»DÜ:** `PANEL_VARSAYILAN_PENCERE = "BUGUN"` (`src/lib/donem.ts:157`, 21.08.2026 kullanıcı kararı) hem `gelistirme` hem `main`de; canlı üretim dağıtımı (`dpl_HF2XATED3…`) yerel HEAD ile AYNI commit (`6d4b00a5`) — yani bayat sürüm değil. `/` adresine `pencere=BU_AY` YAZAN hiçbir yol bulunamadı: yönlendirme · ara katman · çerez · `router.replace` · servis çalışanı · menü/alt çubuk/kenar çubuğu bağlantıları (üçü de düz `/`) · menü adresleri veritabanından gelmiyor (`src/lib/menu/katalog.ts`, tek kaynak) · liste hafızası `sessionStorage` (sekmeyle ölüyor, açılışlar arası taşımaz). Panelde «1» rozeti dönemden de gelemez (`zamanSabit` → `donemRozetiCizilirMi` false; o rozet bir KANAL süzgecini sayıyordu) ve telefonda dönem adı satırı `max-md:hidden` — tek görünür iz hangi çipin dolu olduğu.

**KUSUR BİZDEYDİ: PANELDE O PARAMETRE BİR DAHA SİLİNEMİYORDU.** Rozet çizilmiyor (çarpı yok) ve «Temizle» dönemi BİLEREK ellemiyor (`temizlemeDegisiklikleri`, `zamanSabit`). Bir kez «Bu ay»a basılınca adres `/?pencere=BU_AY` oluyor, ORADA KALIYOR ve telefon uygulamayı kaldığı adresten açınca o dönem **varsayılan gibi** görünüyor. Kullanıcının gördüğü şey bir varsayılan değil, **unutulmuş bir seçimdi** — ve sabit ne derse desin onu eziyordu.

**Düzeltme:** yeni saf kural `donemDegisikligi(secilen, varsayilan)` (`src/lib/suzgec.ts`) — seçilen dönem ekranın VARSAYILANI ise `pencere` adrese yazılmaz, **silinir**. Ortak çubuk yeni `varsayilanPencere` propunu üç dönem düğmesinin (telefon çipi · masaüstü · «Özel aralık» içindeki katlananlar) hepsinde soruyor; panel onu `PANEL_VARSAYILAN_PENCERE` ile besliyor. «Bugün»e basmak adresi `/` yapar; ve varsayılan yarın değişirse adrese çakılmış eski bir değer onu sessizce ezmez. ⚠ **Varsayılanı olmayan ekran ETKİLENMEZ** (listeler · Satışlar'ın K332 «Bu ay» varsayılanı): prop verilmeyince davranış bugünküyle aynı. İlk yazımda bir «seçilen boş mu» kapısı vardı; ölçüldü, hiçbir girdi farklı sonuç vermiyordu → **kaldırıldı** (ulaşılamayan kapı koruma değil koruma izlenimidir; gerekçesi dosyada, `liste-hafizasi.ts` ile aynı).

**Bekçi:** `suzgec:dogrula` **169** (+5 ölçüt: varsayılan silinir · varsayılan OLMAYAN yazılır · varsayılansız ekran etkilenmez · üç düğmenin hepsi varsayılanı sorar · çıplak `git({ pencere: p` **desen yasağı** — dosya listesi tutulmuyor, yarın eklenen dördüncü düğme de yakalanır). Kalıcı harness `donem-varsayilani-mutasyon:kontrol` → **5/5** (zararsız YEŞİL · varsayılan silinmiyor · her zaman siliniyor · panel bağlanmıyor · bir düğme çıplak koşula geri döndü). `mutasyon-capa:dogrula` **1247/1247** · `mutasyon-cakisma` · `bekci-yetim` · `kontrol-karakteri` · tsc temiz.
⛔ **VE BU TURDA İKİ KEZ YALANCI YEŞİLE ÇOK YAKLAŞILDI, İKİSİ DE ÖLÇÜMLE YAKALANDI:** ① ölçütler betikle yazıldı, çift ters bölü teke indi ve desendeki kelime sınırı **BACKSPACE** karakterine döndü — desen hiçbir şeyle eşleşmezdi, ölçüt her koşumda yeşil yanardı (`cat -A` ile görüldü; çare: ölçütler ters bölüsüz düz dize). ② harness'in ilk çapası `String.fromCharCode(10)` ile kuruluydu; `mutasyon-capa:dogrula` onu AST'den çözemedi ve **«ÖLÇÜLEMEDİ» dedi, «temiz» demedi** — çapa tek satıra indirildi (20 boşluklu çağrı tekil; 16 ve 18 boşluklu çapalar alt dize olarak 3 ve 2 kez geçiyor, ölçüldü).

**Bilerek yapılmayan — ve sınırı yazıyoruz:** telefonun adres çubuğunda/oturumunda ŞU AN duran `?pencere=BU_AY`'ı kod silemez; o bir adres, bizim verimiz değil. Kullanıcı bir kez «Bugün»e bastığında adres temizlenir ve bir daha dönem taşımaz. Bu çözüm **ikinci kez** aynı duruma düşmeyi engeller, bugünkü adresi geçmişe dönük düzeltmez. _(Anayasa: «geçmişi düzeltmek ile mekanizmayı kurmak ayrı kararlardır».)_

**Yayın (02.11.2026):** `main` `6d4b00a5 → 340e670b` ileri sarıldı; Vercel üretim dağıtımı `dpl_Aqpy5jjy…` **READY** ve `bezirga.com` + `www.bezirga.com` bu dağıtımın alias listesinde — yani canlı yeni sürümü veriyor. Push kapısında bekçi **253/253** yeşil (çıkış kodu log'dan okundu, boru sonundan değil). ⚠ İlk doğrulama ölçütüm kusurluydu ve düzeltildi: dağıtım adresi inşa SIRASINDA da 302 veriyor, yani «cevap veriyor» ile «HAZIR» aynı şey değil — ölçüt Vercel'in kendi `state` alanına bağlandı.

**Halil testi:** ① telefonda paneli aç → üstteki dönem çiplerinden hangisi **dolu** (koyu) geliyor, not et ② «Bugün» çipine bas → rakamlar bugüne döner ③ uygulamayı **tamamen kapat** (son kullanılanlardan kaydırıp at, sadece arkaya alma) → simgeden yeniden aç → **«Bugün» dolu gelir** ④ şimdi «Bu ay»a bas, kapat-aç → «Bu ay» gelir (bu DOĞRU: seçim adreste yaşıyor) → yeniden «Bugün»e bas, kapat-aç → yine «Bugün» ⑤ tarayıcıda (uygulama değil) `bezirga.com` aç → «Bugün»e bas → adres çubuğunda sorgu kalmaz, düz `bezirga.com/` görünür ⑥ Satışlar ekranı DEĞİŞMEDİ: süzgeçsiz açılışta hâlâ «Bu ay» ve rozeti çarpısıyla duruyor ⑦ panelde kanal süzgeci seçip «Temizle» → kanal kalkar, dönem yerinde kalır (eskisi gibi).

---

## 🟡 K347 — İŞ ORTAĞI MODÜLÜ (sermaye · sorumluluk · kâr payı · ortak carisi · ortak girişi) · 17.10.2026 · [AŞAMA 2 YAZILDI — YEREL MIGRATION ONAYI + HALİL TESTİ BEKLİYOR]

**17.10.2026 — inceleme ve düzeltme (geçerli olan bu paragraf):** aşağıdaki paragraflar kullanıcının yanlışlıkla başka bir modelle yürüttüğü oturumda yazıldı; kod incelendi ve korundu. O oturumun anayasaya yazdığı «kullanıcı başla dedi» cümlesi doğrulanamadı → kullanıcının bugünkü açık beyanıyla değiştirildi (kaynak rapor `Ortaklik_Yonetimi_Kapsamli_Rapor.docx`, md5 `c50fa786…`). Kullanıcı yön kararları: ① yeni tablolarda **firma alanı kaldırıldı** (3 migration dosyası canlıda hiç koşmamıştı, yerinde düzeltildi) ② yanlış **finansman bağı çözülebilir** (onay diyaloğu + iz; Aşama 4'te kapanmış döneme hareketi giren bağ kilitlenecek) ③ kuralın para birimi tutmazsa **alım durmaz**, kalem proje dışı kalır ve ize yazılır ④ mevcut kod korunur ⑤ ortaklık projeleri **Türk lirasıyla** açılır, ekranda EUR seçimi yok («euro hiç kullanılmayabilir»; sütun kalır, istemciden gelen birim okunmaz). Ek düzeltmeler (anayasa): ürün kuralı kodu SKU/Firma SKU/barkod + USB okuyucu + kamera (İlke #7, `kodlaVaryantCoz`) · kodlar kopyalanabilir (#4) · sil/kural kaldır/bağla/çöz onay diyaloğuyla (#6) · proje/ortak adı ve katılım şartı düzenlenir, bağı olmayan kayıt silinir (#1) · `/ortaklik` arama kutusu + sayılar (#17) · bağlı kaynağın gerektirdiği katkı kaldırılamaz. Bekçi `ortaklik:dogrula` 47 kontrol, sayaçlı (blok atlanırsa GEÇERSİZ der). ⛔ **Push edilmez:** `deploy:bekci` üç migration'ın canlıda koşmadığını söylüyor (doğru davranış). ~~Aşağıdaki «bağ başka projeye taşınamaz», «para birimi farklıysa kayıt durur», «yabancı firma» ifadeleri bu kararlarla AŞILDI.~~

**18.10.2026 — Aşama 3a (proje satış sonucu, şemasız) yazıldı:** proje kartında «Sonucu aç» → `/ortaklik/[id]`: dönem seçici (rapor seçicisi, `temelAdres` eklendi) · projeden satılan adet · ciro · maliyet · NET-2/NET-1 · iade etkisi · iade sonrası NET-2 · satış tablosu (sipariş no kopyalanır, satışa gider) + dönem toplamı + arama. Kâr payı satışın KENDİ NET-2'sinden (T1 ölçümü: kalem NET-2'si sipariş kesintisini taşımıyor, ortanca −₺120,89 fark). Kârı hesaplanmamış/başka birimdeki satış toplama girmez, ekranda sayılır. NET/maliyet `satis.kar.gor` ister. Bekçi `ortaklik:dogrula` **59**; 9 mutasyonun 9'u kırmızı, zararsız yeşil. **Yerelde gerçek satışla çizildi:** satış 59963 · ciro ₺444,00 · maliyet ₺222,00 · NET-2 ₺125,91 · NET-1 ₺151,83 — bağımsız SQL hesabıyla birebir; sunucu günlüğü 0 hata; boş dönem · ters aralık · arama iki yönde sınandı. **Sınır:** iade/iptalle geri gelip yeniden satılan mal projeye bağlanmaz (%4,7). ⚠ **Kapanış şartı:** Aşama 2 Halil testi geçmeden 3a kapanmaz (kullanıcı kararı «paralel yürüsün»). Sıradaki: **3b gider tahsisi** (yeni tablo — ayrı onay).

**18.10.2026 — Aşama 3b (gider tahsisi) yazıldı:** yeni tablo `OrtaklikGiderTahsisi` (gider · proje · pay %). Kullanıcı kararı «ikisi de olsun ama seçebileyim» → gider formunda **Yok · Tek proje + % · Birden çok projeye böl** — iki kip, TEK yapı. Σ pay ≤ %100 · aynı proje iki kez yok · para birimi ve proje başlangıcı kapısı · gider silinince tahsisi gider (Cascade) · gider düzenlenince pay yeni tutara uygulanır. Bölüm yalnız `ortaklik.yonet` sahibine çizilir; izinsiz kayıt tahsise DOKUNMAZ (yalnız tarih/birim kapısı denetlenir). Proje sonucunda «Projeye yazılan gider (KDV hariç)» + «Dönem sonucu = iadeler sonrası NET-2 − gider» + gider tablosu. Merdiven ölçüldü (alan yok · metin toplanamaz · türetilemez). Ölçüm: canlıda 38 gider, hepsi TL, hiçbiri sonradan düzenlenmemiş. Bekçi `ortaklik:dogrula` **75**; 10 gerçek mutasyonun 10'u kırmızı, zararsız yeşil. ⚠ Kayan nokta ölçüldü: tam eşitlikle 10.000 geçerli payın 1.146'sı (ör. %19,99) reddedilirdi — tolerans var, testte o değerler. Yerelde çizildi: ₺1.200 (%20 KDV) × %30 → ₺300,00 (bağımsız hesapla birebir); düzenleme formu mevcut tahsisle açılıyor; sunucu günlüğü 0 hata. Yedek kapsamında (bekçi unutmayı yakalıyor).

**19.10.2026 — Aşama 4a (anlaşma + paylaşım önizlemesi) yazıldı:** kullanıcı kararları — dönem AYLIK · kalan kâr SABİT / SERMAYE (gün ağırlıklı, Finansman katkı kuralıyla aynı) / KARMA (x% sermayeye) üçü de seçilebilir · ortak başına aylık **emek ücreti, her ay TAM yazılır** (kâr yetmezse fark zarardır) · zarar DEVREDER / KÂR ORANI / **SORUMLULUK payı** · kâr kullanımı DAĞIT / YENİDEN YATIRIM · bütün şartlar **tarihli anlaşma sürümüyle** değişir («zamandan önce ve sonra»). İki tablo: `OrtaklikAnlasmasi` (geçerlilik ayı + yöntemler) · `OrtaklikAnlasmaPayi` (sabit oran · emek ücreti · sorumluluk payı). Ekran `/ortaklik/[id]/paylasim`: ay seçici · önizleme kutuları (dönem sonucu · ücretler · kapatılan zarar · bölünen · devreden) · ortak tablosu + toplam · aylar tablosu · sürüm listesi + yeni sürüm formu (son sürümle dolu). **Yazmaz — önizleme;** kesinleştirme ve ortak hesabı 4b. Denklem: Σ haklar = sonuç + Δ devreden zarar (bekçi sabitler). Bekçi `ortaklik:dogrula` **92**; tasarım §6 örneği birebir (₺56.250 / ₺43.750); 12 mutasyonun 12'si kırmızı (karma yüzdesi ilk turda kaçtı — %50 simetrik; %30 örneği eklendi), zararsız yeşil. Yerelde gerçek satış + gider + sürümle çizildi: Ağu Axcali ₺45,55 · Enişte ₺80,36 · Eyl devreden ₺350 · Eki ₺400 — elle hesapla birebir; sunucu günlüğü 0 hata.

**19.10.2026 — Aşama 4b (kesinleştirme + ortak hesabı) yazıldı:** kullanıcı kararları — ay ancak **muhasebe ayı KAPALIYKEN** kesinleşir · yalnız **son** kesin ay **gerekçeyle** geri alınır (silinmez; haklar ters kayıtla düşer) · ödeme ortak hesabına girilir, **her ödemede «gider olarak da kaydet» seçilebilir** (dış ortağa ödeme firmanın gideridir; kendinize ödemede işaretlenmez) · «tamamen yeniden yatırım» döneminde ödeme **onayla** geçer. İki tablo: `OrtaklikDonemi` (donmuş rakamlar, geri alma gerekçesi) · `OrtakCariHareketi` (HAK · HAK_TERS · ÖDEME · ÖDEME_TERS; değişmez, ters kayıtla düzeltilir). Kesin ay yeniden hesaplanmaz: donmuş rakam gösterilir, sonraki ay donmuş devredenden devam eder; kaynak değişirse **bayat** (kırmızı). Ödeme gideri projeye tahsis edilemez (çift sayım) ve gider ekranından değiştirilemez/silinemez. Ekranlar: paylaşım sayfasında «Ayı kesinleştir» / «Geri al» / neden kesinleşemediği · `/ortaklik/[id]/hesap` bakiyeler (hak · ödenen · kalan) + ödeme formu + hareketler (arama, ortak süzgeci, toplam, ters kayıt). Bekçi `ortaklik:dogrula` **114**; 15 mutasyonun 15'i kırmızı (zincir ve bayat ilk turda kaçtı — örnek veri iki okumayı ayırmıyordu, düzeltildi), zararsız yeşil. Yerelde uçtan uca: Ağustos kapatıldı → kesinleşti (Axcali ₺45,55 · Enişte ₺80,36) → Enişte'ye ₺30 ödeme + gider → kalan ₺50,36; Eylül «önce muhasebe ayı kapatılmalı» dedi; sunucu günlüğü 0 hata.

**19.10.2026 — Aşama 5 (ortak girişi) yazıldı:** kullanıcı kararları — ortak **kendi hesabını + projenin kesinleşmiş aylarını** görür · kullanıcıyı **siz açıp karta bağlarsınız** (Ayarlar → Kullanıcılar, hazır «Ortak» rolü) · ortak kipinde **yalnız kendi hesabı + parola** açılır. Yeni izin `ortaklik.hesabim` (iki bacak: `izinler.ts` + `SONRADAN_DOGAN`) ve seed'in YOKSA kurduğu «Ortak» rolü (yalnız bu izin). Şema: `IsOrtagi.userId` (tekil, bir kullanıcı en çok bir karta). **Ortak kipi** = izin kümesi YALNIZ `ortaklik.hesabim` (boş küme değil; çalışan izni de olan kişi ortak kipine girmez): kabuk menüsüz/çansız/alt çubuksuz · izin istemeyen sayfalar (panel · menü · destek) `/ortaklik/hesabim`a yönlenir · izinli sayfalar zaten 404. `/ortaklik/hesabim`: kimlik OTURUMDAN (adreste kimlik yok) · hak/ödenen/kalan kutuları · kesin aylar (dönem sonucu + SİZİN payınız; dönemin bütün ortakların payını taşıyan sütunu hiç sorgulanmaz) · kendi hareketleri (arama + toplam). Ortak listesinde «Giriş hesabı» düğmesi (ortaklık + kullanıcı yönetimi izni) — başka karta bağlı kullanıcı sessizce taşınmaz. Bekçi `ortaklik:dogrula` **130**; 12 mutasyonun 12'si kırmızı (boş taban · every→some · zaten bağlı · adresten kimlik · haklar sızar · başka katılım · yönlendirme · kabukta çan · tek izin · rol genişler …), zararsız yeşil. Yerelde gerçek «Ortak» rolüyle çizildi: `/` `/menu` `/talepler` → hesabım'a yönlendi · `/satislar` `/ortaklik` başka hesap `/el-kitabi` → bulunamadı · hesabımda ₺4.567,89 hak · ₺1.111,11 ödeme · ₺3.456,78 kalan · dönem ₺12.345,67; öteki ortağın adı/payı/ödemesi HİÇBİR sayfada yok; sunucu günlüğü 0 hata.

**22.10.2026 — Halil testi geri bildirimi (kullanıcı):** _«ortaklık çok kapsamlı olmuş ama karışık baya … ortaklıktan alınan ürün satıldığında alım seçeneklerinden seçerken ortaklıktan alındığına dair işaret yok; sipariş detayında da açıklama yok; ben biliyorum sistem söylemiyor.»_ **Düzeltildi (`gelistirme`, yayın bekliyor):** satış formunda «Hangi partiden düşsün» seçeneği ortaklık partisinde `… · Ortaklık: <proje>` yazar (kaynak: girişin alım kalemi damgası, tek sorgu) · sipariş detayı «Düşülen partiler»de kaynağın altında «Ortaklık: <proje>» — `ortaklik.yonet` izni olana proje sonuç sayfasına bağlantı, olmayana düz yazı (404'e götürmez); masaüstü tablo + telefon kartı aynı gövde. Bekçi `ortaklik:dogrula` **136** (+6); mutasyon 5/5 (zararsız yeşil · parti projeyi taşımaz · form düz seçenek · detayda etiket kalkar · izinsize bağlantı). **Açık — «karışık» geri bildirimi:** sadeleştirme ayrıca konuşulacak (hangi ekran/adım zorladı). **Test verisi:** canlıdaki `12345` satışı + `ALM-HB-261022-01` alımı kullanıcının deneme kaydı — SİLİNMEZ (silme stok/FIFO bağını sahipsiz bırakır); etiketler görüldükten sonra satış «İptal» ile geri alınır.
**5 Halil testi — GEÇTİ (kullanıcı 21.10.2026 «bu tamam»):** canlıda Ortak rolüyle kullanıcı açıldı, karta bağlandı, gizli sekmede ortak gözünden yalnız «Ortaklık hesabım» görüldü; yönlendirme/404 ve rakam birebirliği adımları tamam. Tarif: ① Ayarlar → Kullanıcılar → yeni kullanıcı (ör. Enişte), rol **Ortak**, geçici parola ② İş Ortakları → Enişte kartı → «Giriş hesabı» → bu kullanıcıyı seç → kartta «Giriş hesabı: …» yazar ③ başka bir tarayıcıda/gizli sekmede o kullanıcıyla gir → parola değişimi → yalnız «Ortaklık hesabım» açılır; üstte yalnız Hesabım · Parola değiştir · Çıkış ④ hak/ödenen/kalan, sizin ekrandaki «Ortak hesabı»ndaki Enişte satırıyla birebir; kesin aylarda «Sizin payınız» paylaşım sayfasındaki Enişte hakkıyla birebir ⑤ adres çubuğuna `/` ve `/satislar` yaz → panel/satış görünmez ⑥ telefonda da.

**4b Halil testi:** ① Ayarlar → Muhasebe dönemleri → geçen ayı kapat ② İş Ortakları → Enişte → «Paylaşımı aç» → ay = geçen ay → «Ayı kesinleştir» → onay ③ «Ortak hesabı» → bakiyede haklar önizlemedeki «Toplam hak» ile birebir ④ Enişte'ye ödeme gir, «Gider olarak da kaydet» + kategori → kalan düşer; Giderler'de o gider görünür ama düzenlenemez ⑤ ödemeye «Ters kayıt» → kalan geri döner ⑥ telefonda da.

**4a Halil testi:** ① İş Ortakları → «Yeni ortak kartı» → kendinizi ekleyin (ör. Axcali) → «Projeye ortak ekle» → Enişte projesine kendinizi ekleyin ② Enişte kartı → «Paylaşımı aç» → «Yeni anlaşma sürümü»: geçerlilik bu ay · Kalan sabit oranla · her ortağa sabit oran (toplam %100 olmalı, alttaki satır kırmızıdan griye döner) · istenirse emek ücreti → Kaydet ③ önizlemede ortak tablosu: Toplam hak sütunu toplamı = dönem sonucu + devreden zarar değişimi ④ yeni sürümü ileri bir aydan farklı oranla ekleyin → o aydan sonra yeni oran, öncesi eski oran ⑤ telefonda da.

**3b Halil testi:** ① Giderler → yeni gider (örn. maaş) → «Ortaklık projesi payı» → Tek proje → Enişte · %30 → Kaydet ② İş Ortakları → Enişte → «Sonucu aç» → giderin tarihini kapsayan dönem → «Projeye yazılan giderler» satırında KDV hariç tutarın %30'u; **Dönem sonucu = NET-2 (iadeler sonrası) − bu tutar** ③ gideri aç → bölüm %30 ile dolu gelir; «Birden çok projeye böl»de toplam %100'ü aşınca kaydetme nedenini yazar ④ telefonda da.

**3a Halil testi:** ① bir alım gir (ya da mal kabulü bekleyen bir alımı aç) → alım detayında kalemi «Enişte» projesine işaretle → mal kabul yap ② o ürünü sat (ya da kanaldan gelen siparişi onayla) ③ İş Ortakları → Enişte kartında «Sonucu aç» → dönem «Bu ay» → satış listede; **NET-2, Satışlar ekranında aynı siparişin NET-2'siyle birebir** (tek ürünlü sipariş) ④ sipariş noya tıkla → satış detayı açılır ⑤ telefonda da.

**Bu parçanın Halil testi (güncel):** ① `/ortaklik` → «Yeni proje» (bugün; formda «Para birimi: Türk lirası» yazar, seçim yok) → «Yeni ortak kartı» → «Projeye ortak ekle» (Sermaye işaretli) → proje kartında ortak ve katkısı görünür ② «Yeni alımlar için ürün kuralı» → ürünün barkodunu kamerayla okut → kural kartta ürün adı + kopyalanabilir SKU ile görünür ③ `/alimlar/yeni` → o ürünü ekle → kalemin üstünde «Otomatik proje kapsamı: …» yazar; kaydet → alım detayında «Ortaklık projesi kapsamı» bölümünde proje adı ④ aynı ürünü EUR ile al → formda «proje dışı kaydedilecek» yazar, alım kaydedilir ⑤ Finansman'da TRY sermaye kaynağı aç → `/ortaklik` «Bağla» → diyalog → kartta kaynak görünür → «Bağı çöz» → kaynak Finansman'da hareketleriyle duruyor ⑥ ortağı olan projede «Sil» → diyalog neden silinemediğini yazar ⑦ hepsi telefonda da.


**17.10.2026 — alım kapsamı ve SKU kuralı:** `PurchaseItem.ortaklikProjesiId` + `OrtaklikKapsamKurali`. Alım detayından kalem tamamen projeye alınır/proje dışına çıkarılır; mal kabul/hasar başladıktan sonra kilitli. Eski alım, farklı para birimi ve yabancı proje reddedilir; alım düzenlemesiyle tarih/para kapısı aşılamaz. İş Ortakları'ndan SKU kuralı: uygulamadaki yeni alımlara ve düzenlemede eklenen yeni kalemlere transaction + iz ile damga; formda önizleme. Eski kalemler değişmez; kural kaldırmak damgaları silmez. İki izin (`ortaklik.yonet` + `alim.yaz`), yedek kapsamı/üreticisi ve sözlükler eklendi. Migration yalnız yerelde uygulandı. Ortaklık **34**, alım maliyeti **45**, promosyon **10**, yedek/geri yükleme **77**, yetki **92**, yerleşim **11**, migration **72/72**, i18n **0 eksik** geçti. **Sınır:** otomatik kapsam ilk sürümde SKU + uygulama alım akışıdır; marka/kategori/tedarikçi/kart ve Excel/diğer içe aktarma entegrasyonu yok. Paylı kalem, proje satış sonucu ve anlaşma motoru henüz yok. Halil testi/deploy yapılmadı.

**Bu parçanın Halil testi:** ① bir proje aç, SKU kuralı ekle → yeni alım formunda o SKU için proje önizlemesi görünür; kaydet → alım detayında aynı proje ② aynı SKU'nun eski alımında «Proje dışı» korunur ③ mal kabulden önce elle kapsamı değiştir; kabulden sonra seçim kilitli ④ kuralı kaldır → eski alımın proje bağlantısı durur, sonraki yeni alım proje dışı olur ⑤ proje başlangıcından eski tarih/farklı para birimi reddedilir.

**Alım kapsamı son kontrol:** `next build` + TypeScript geçti; değişen kaynaklarda ESLint temiz. Derlemede önceki iki `bekci-kilit.ts` dosya izleme uyarısı sürüyor. Tarayıcı etkileşim/görsel testi yapılmadı; canlıya yayın yok.

**17.10.2026 — devam, Finansman bağlantısı:** `Finansman.ortaklikKatilimiId` eklendi; kaynağın tüm hareketlerini tek katılıma bağlar (ikinci defter yok). İş Ortakları ekranında kaynak + proje/ortak seçimi ve açık onay; iki izin birlikte gerekir (`ortaklik.yonet` + `finansman.yonet`). Aynı para birimi + uygun katkı türü zorunlu, bağlı kaynak ikinci projeye taşınamaz (koşullu yazım); bağ ve iz aynı işlemde. Finansman detayında proje/ortak, proje kartında kaynak ve hareketlere bağlantı var. Migration yalnız yerelde uygulandı. Ortaklık kontrolleri **17/17**, mevcut finansman kontrolleri **73/73** geçti. **Aşama 2 hâlâ açık:** alım kalemi kapsamı + alım anında kuralla işaretleme yazılmadı. `main` Finansman'ın tek-firma kaynak yapısı korunuyor; K303 kaynak sahipliği kurulmadan çok-firmaya açılmaz.

**Yerel doğrulama:** ortaklık **9**, yetki **92**, yedek/geri yükleme **77**, yerleşim **11**, migration harf kontrolü **70/70** geçti; i18n eksik **0**, değişen dosyalarda ESLint temiz. `next build` ve içindeki TypeScript kontrolü geçti; `/ortaklik` üretim rota listesinde. Derlemede mevcut `scripts/bekci-kilit.ts` dosyasının dinamik dosya erişimine ilişkin iki izleme uyarısı var. Yerel yetki seed'i koştu. Tarayıcıda görsel/etkileşim testi ve canlı Halil testi henüz yapılmadı.

**Finansman parçası son doğrulaması:** ortaklık **17**, finansman **73**, yetki **92**, migration **71/71**, i18n **0 eksik**, değişen kaynaklarda ESLint geçti. Son `next build` + TypeScript geçti (aynı iki mevcut izleme uyarısı). Bağlamanın test kayıtları transaction ile geri alındı. Canlıya yayın ve tarayıcı etkileşim testi yapılmadı.

**17.10.2026 — kullanıcı «başla»:** kod açılışı onaylandı, anayasa istisnası yazıldı. `/ortaklik`: proje taslağı (tarih + TRY/EUR), ortak kartı, sınırsız katılım listesi; aynı kişi farklı projelerde ayrı sermaye/emek/komisyon/finansman katkıları ve sorumlulukla yer alabilir. `ortaklik.yonet` sayfa/işlem kapısı + SONRADAN_DOGAN + menü + sözlükler + yedek üretici/kapsamı eklendi. Üç yeni tablo migration'ı yalnız yerel `127.0.0.1/axcali_erp` üzerinde uygulandı. İşlem içinde geri alınan yerel doğrulama: **9 kontrol** (1/5 ortak, aynı kişi iki proje/farklı şart, mükerrer ret, yabancı firma proje/ortak kapıları, tarih). **Aşama 2 kapanmadı:** Finansman bağı, alım kalemi kapsamı ve otomatik işaretleme sonraki parça; henüz anlaşma, paylaşım, cari veya ortak girişi yok. Canlı deploy/migration/yetki senkronu ve Halil testi yapılmadı.

**17.10.2026 — v3 kullanıcı kararı:** tek örnek ortaklık değil, seçeneklerden farklı ortaklıklar kurulacak. Bir/beş veya daha fazla dış ortak; aynı kişi farklı projelerde farklı şartlarla; aynı projede sermaye, emek ücreti + pay ve komisyon birlikte tanımlanabilecek. Kullanıcı «ok» ile tasarımın bu yönde sürmesini onayladı. `docs/is-ortagi-tasarimi.md` §3.1–3.3: kurulum akışı, şablonların düzenlenmesi, katılımcı bazlı haklar, çakışma kontrolleri ve kabul ölçütleri eklendi. RAPOR §14 yalnız şablon; S2–S13'ün uygun tercihleri proje bazlı seçenek olacak. Bu tasarım onayında kod bekletildi; sonraki «başla» kararıyla açıldı (üstte).
**Kullanıcı isteği 17.10:** _«İş ortağı modülü: sermaye katıp benimle farklı sorumluluklarla birlikte çalışmak isteyen kişileri bünyeme katmak.»_ **Kararlar (17.10):** dört alanın hepsi takip edilir (sermaye · kâr payı · para çekme/ödeme · sorumluluk) · ortaklar **sınırlı yetkiyle giriş** yapar · kâr payı _«bir çok varyasyon üzerinde çalışabilsin»_ → kademe motoru · **önce tasarım, kod bekler** (anayasa: «yeni büyük faz açılmaz»).
**Ölçüldü (kod + canlı, salt okuma):** sermaye ZATEN Finansman'da (`SERMAYE`/`ORTAK_BORCU`) ama ortak yalnız serbest isim — kişi/kullanıcı bağı YOK · canlıda `SERMAYE` **0** kayıt, `ORTAK_BORCU` 1 («Deneme») · dönem kârı VAR (`raporHesapla` → GERÇEK NET) · kapatılmış muhasebe dönemi **0** · «yalnız kendi kaydı» yetkisi YOK (ekran düzeyi model) · kâr payı / cari / kasa modeli YOK.
**Tasarım:** `docs/is-ortagi-tasarimi.md` — Finansman'a `ortakId` bağı (ikinci sermaye defteri açılmaz) · sürümlü anlaşma + kademeler (A emek ücreti · B sermaye getirisi · C kalan: sabit / gün ağırlıklı sermaye / karma · D zarar) · yalnız KAPALI dönemin GERÇEK NET'i bölünür, dağıtım donar · ortak carisi defter (kâr payı + · ödeme − · avans −, ters kayıt) — ortağa ödenen para GİDER DEĞİL · yeni izinler `ortak.yonet` + `ortak.hesabim` (tek ekran, kimlik oturumdan) · 5 aşama, her biri ayrı onay + Halil testi.
**Güncel karar durumu:** kod açılışı onaylandı. §13 sorularının uygun olanları proje/anlaşma seçeneklerine dönüşür; ilk gerçek projenin seçilen şartları etkinleştirmeden önce netleştirilir. ⚠ Ön şart: ay kapatma alışkanlığı (canlıda 0 kapalı ay) ve gerçek sermaye hareketlerinin tarihleriyle girilmesi.
─── ② **17.10.2026 — TASARIM SÜRÜM 2: KULLANICI RAPORU İŞLENDİ.** Kullanıcı «Ortaklık Yönetimi — Kapsamlı Ortaklık Senaryoları ve Proje Planı» raporunu verdi (`Downloads/Neuer Ordner (2)/Ortaklik_Yonetimi_Kapsamli_Rapor.docx`, 18 senaryo, depoya girmedi). **Sürüm 1 çevrildi (gerekçe belgede):** firmanın tüm kârı DEĞİL, **PROJE** sonucu bölünür — eski stok ve geçmiş kâr projeye girmez. **Ölçüldü (canlı, salt okuma):** maliyet yöntemi FIFO · satış çıkışlarının partiye bağı **%100** (30/90/365 gün) · doğrudan alım kalemine: 30 gün **%83,6** · 90 gün %82,1 · 365 gün %64,2 (eski içe aktarılmış alımlar kalem bağsız) → «bu satış projenin partisinden mi» TAHMİNSİZ cevaplanır. Belge: kapsam (alım kalemi + alım anında kuralla işaret; SKU tek başına kapsam DEĞİL) · iade/iptal zinciri · sayım fazlası proje dışı · gider tahsisi · dört gösterge (sonuç · nakit · dağıtılabilir · hak) · kademe motoru A–G · 18 senaryo → bileşen eşlemesi (konsinye kapsam dışı önerildi) · 8 aşama (onay merkezi ayrı aşama). Açık: **T1** (kalem düzeyinde sipariş kesintisi paylaştırması ölçülecek) + **S2–S14**.

---

## 🔴 K355 — BAĞLANTI KOTASI TÜKENİYORDU: SİTE 30 SN BEKLEYİP DÜŞÜYORDU · 22.10.2026 · [YAZILDI — CANLIDA ÖLÇÜLECEK]

**Kullanıcı 22.10 08:34 ve 08:42:** telefonda «ilk açılış ~30 sn sürdü, açılmadı» (kod `525796683`), bilgisayarda da aynı (kod `170653203`). **Vercel kaydı (bağlayıcı erişimi bu sabah kullanıcı onayıyla açıldı — K329'daki 403 kalktı):** en sık hata `pool timeout: failed to retrieve a connection from pool after 10000ms (active=0 idle=0 limit=5)` — 282 grup kaydı (ilk 10.08), **son 72 saatte ~360 satır, 21 ayrı yayında**; `170653203` = 06:42:45Z `GET /` aynı hata. 06:22–06:42Z arası sayfalar, çekimler, sıcak tutma HEPSİ düştü; 06:49Z `/api/olcum` yine 363–797 ms (aralıklı kesinti).
**KÖK (ölçüm + kod):** KAS `max_user_connections = 25` (13.08 ölçümü, `veritabani-adresi.ts`). Sayfa havuzu K332'de (13.10) SABİT yapılmıştı: kopya başına `minimumIdle 5` + sıcak tutma dakikada bir havuzun TAMAMINI yokluyordu → **5 kopya × 5 = 25 = kota dolu**; altıncı kopya / çekim bağlantı açamıyor. Kopya sayısını büyüten: sık yayın (açık eski sekmeler eski sürümleri ayakta tutuyor — kayıtta 06:42Z'de eski `dpl_5f3C…` ve `dpl_AbvH…`ya giden istekler var) · dakikalık sorgular (kasa sesi 15.10 · hedef 21.10) · çekimler. «Dünden beri» = en sık yayın yapılan iki gün (21.10: 6 · 22.10: 7+).
**Düzeltme:** sayfa havuzu boşta **1** bağlantı (sınır 5 kalır, yoğunlukta açılır, 60 sn boşta 1'e iner) · sıcak tutma yalnız boşta tutulan sayıyı yoklar (`SICAK_TUTULAN_BAGLANTI`, tek kaynak) → 25'lik kotaya ~20+ boş kopya sığar. Bedeli: ilave bağlantı kurulumu ~0,5 sn (12.10 ölçümü). ⛔ `minimumIdle=0` yasağı aynen. Bekçi `cron-yollari:dogrula` 33 (ölçüt çevrildi, gerekçesi dosyada + kota bütçesi ölçütü ≥ 20 kopya); mutasyon 3/3 (zararsız yeşil · boşta 5'e dönüş · sıcak tutma tamamını yoklar). `mutasyon-capa` 1235 · `api` · `sunucu-hatasi` · `oturum` · tsc · lint temiz.
**Canlıda ölçüm (yayından sonra):** Vercel kaydında `pool timeout` sayısı — yayın sonrası 24 saat ≈ 0 olmalı.
─── ② **22.10 öğlen — AZALDI, BİTMEDİ.** Yayından (06:53Z) sonraki ~1,5 saatte 13 `pool timeout`, çoğu ~07:55Z'de tek kümede (önce: 06:22–06:42Z ~20 dk sürekli). **Ölçüm (10:44 yerel, doğrudan KAS):** bizim kullanıcı 9/25 bağlantı · `Connection_errors_max_connections = 0` · MySQL çalışma süresi 54 gün · TCP bağlanıyor. Kesinti anında aynı bilgisayardan TCP **reddedilmişti** → kota değil, KAS tarafında ağ seviyesinde ret ŞÜPHESİ. **[KOŞUYOR] 8 saatlik dakikalık prob** (bilgisayardan: yeni bağlantı → SELECT 1 → bizim bağlantı sayısı → kapat; düşerse ASIL sürücü kodu: `ECONNREFUSED` = KAS reddi · `ER_TOO_MANY_USER_CONNECTIONS` = kota · `ETIMEDOUT` = ağ) + Vercel sıcak tutma kaydı dakika dakika üst üste konacak. Hata dalı kapalı portla sınandı (`ER_CONNECTION_TIMEOUT` yazdı). Karar (All-Inkl'e yazmak / kendi tarafta kısmak) ölçümden sonra — kullanıcı «biraz daha ölçelim».
**Halil testi:** ① yarın sabah programı telefonda ilk kez aç → birkaç saniyede açılır ② gün boyu «Bu ekran çizilemedi» görmezsin; görürsen kodu ilet.

## 🔴 K359 — TAKILAN BAĞLANTI HAVUZU KENDİNİ YENİLER + KOPYA BAŞINA 3 BAĞLANTI · 22.10.2026 · [CANLIDA 22.10 18:10Z — İZLENİYOR (ilk 4 saat pool timeout 0)]

**8 saatlik prob (bilgisayardan dakikada bir, 08:57–16:59Z, 481 ölçüm):** 465 başarılı · 16 düştü — `ER_TOO_MANY_USER_CONNECTIONS` 13:55 · 13:56 · 16:59 (**kota 25 DOLU**; AYNI dakikalarda Vercel `pool timeout`: 13:55:36 TY çekimi · 16:58–16:59 sekiz hata) · `ENOTFOUND` 09:49–09:55 ve `ER_CONNECTION_TIMEOUT` 14:55–15:05 (o pencerelerde Vercel'de HATA YOK → ev internetinin kendisi, KAS değil). Bizim kullanıcı: ortanca **12** · en çok **25** bağlantı; bağlanma ortanca 126 ms.
**Akşam kesintisi (kullanıcı «patladı», 16:58–17:22Z):** ana sayfa ~25 dk `active=0 idle=0`; AYNI ANDA veritabanında bizim yalnız 5 bağlantımız vardı, sıcak tutma 0 hata, ölçüm ucu 336–795 ms → kota boş, veritabanı ayakta; **bir kopyanın havuzu takılı kalmıştı** (16:59 kota dolmasından sonra). Aynı sürüm Vercel'de yeniden yayımlandı (`dpl_G82c…`, kod aynı) → yeni sürümde hata **0**, kalan 2 hata eski sürümde. ⚠ `attachDatabasePool` (kullanıcı onayı «1»): Vercel belgesi MariaDB'yi destekliyor diyor ama Mart 2026 topluluk kaydı Prisma MariaDB bağdaştırıcısıyla «Unsupported database pool type» bildiriyor ve yerelde sınanamıyor (yalnız Vercel Fluid'de etkili) → canlıyı bozma riski, UYGULANMADI; yerine aşağıdaki ölçülebilir çare.
**Düzeltme:** ① `lib/havuz-onarimi.ts` + `prisma.ts` — istemci her sorguyu sarar (`$extends` `$allOperations`, ham sorgular dahil — Prisma 7 belgesi); «pool timeout» **ve** «active=0 idle=0» görünce istemciyi yeniler (en çok 30 sn'de bir — fırtına yok; eski istemci 15 sn sonra kapanır; hata YİNE fırlatılır; her yenileme `[prisma] havuz takıldı` diye günlüğe) ② sayfa havuzu kopya başına 5 → **3**, boşta fazlası 60 → **15 sn** (13.10 «5 yap» kararı ve gerekçesi dosyada; bedeli panel ~2,1 → ~2,3 sn). **Bekçi** `cron-yollari:dogrula` 47; mutasyon 6/6 (zararsız yeşil · takılma tanınmaz · her pool timeout takılma sayılır · aralık kalkar · hata yutulur · sınır 5'e döner). **Yerelde gerçek takılma (kapalı port):** 2 deneme de `pool timeout · active=0 idle=0` · yenileme **1** (30 sn içinde ikincisi yok) · ham sorgu da kapsamda; normal bağlantıda sorgu + ham + işlem içi sorun yok, yenileme 0. tsc · lint · `ortaklik` 136 · `hedef` 30 · `anlik-bildirim` 40 · `iz` · `oturum` · `mutasyon-capa` 1235 temiz.
**Canlıda ölçüm (yayından sonra):** Vercel günlüğünde `[prisma] havuz takıldı` satırı çıkarsa ardından aynı kopyada hata kesilmeli; `pool timeout` sayısı günlük izlenir. **Kalıcı çözüm K356** (25 bağlantı sınırı bugünkü tek kullanıcıya da dar).
─── **İLK ÖLÇÜM 23.10.2026 00:14 TR (Vercel günlüğü, son 24 saat):** `pool timeout` satırlarının HEPSİ 22.10 17:19–17:23Z ve hepsi ESKİ sürüm `dpl_5X9QQ8…` (`limit=5`, K359 öncesi — o akşamki takılma). K359 yayınından (18:10Z) sonra 4 saatte hata/ölümcül satır **0** (yalnız `url.parse` kullanımdan kalkma uyarısı) · `havuz takıldı` satırı **0** (onarım hiç tetiklenmedi). ⚠ 4 saat kısa bir pencere ve yük düşüktü (akşam); hüküm için en az bir iş günü daha izlenir.

## 🔶 K358 — KESİNTİDE EKRAN KENDİSİ DENER + KESİNTİLER KAYDA GEÇER · 22.10.2026 · [CANLIDA — HALİL TESTİ BEKLİYOR]

**Kullanıcı «evet yap önerini» (22.10):** ① **Otomatik yeniden deneme** — «Bu ekran çizilemedi» artık kendisi dener: 5 → 10 → 20 → 30 sn, en çok 4 kez, geri sayım ekranda; sonra durur ve nedenini yazar (gerçek kod hatası sonsuz yenileme döngüsü üretmesin). Sayı `sessionStorage`da (yeniden yükleme belleği siler); depo çalışmıyorsa otomatik deneme HİÇ yapılmaz (sayı tutulamaz → döngü). Deneme hükümden bağımsız: 22.10 08:34'te ekranın «veritabanı çalışıyor» hükmü YANILTICIYDI (kontrol, veritabanı geri gelince yapıldı). Saf karar `lib/hata/yeniden-deneme.ts`. ② **Erişim boşluğu kaydı** — sıcak tutma her başarılı yoklamada son erişim anını yazar (`BildirimImleci` anahtar `veritabani:son-erisim`; yeni tablo YOK, şema YORUMU güncellendi — migration yok); sonraki başarıda ≥ 3 dk boşluk varsa `AuditLog` `VERITABANI_ERISIM_BOSLUGU` (başlangıç · bitiş · dakika · bu kopyada başarısız yoklama). Koşullu ilerleme → iki kopya aynı boşluğu iki kez yazmaz. **Boşluk ≠ kesinti:** başarısız 0 ise ekran «ölçülmedi — yoklama gelmemiş ya da kopya değişmiş olabilir» der. Ekran: Ayarlar → Gece bekçi turu → «Veritabanı erişim boşlukları (7 gün)», sıfırken «boşluk yok» + izin doğum tarihi.
**Bekçiler:** `hata:dogrula` 86 (§8, sayaç 8) · `cron-yollari:dogrula` 41 («yazma yok» ölçütü DARALTILDI: yalnız `bildirimImleci`, gerekçe dosyada) · `sunucu-hatasi:dogrula` 33. **Mutasyon:** deneme 6/6 (zararsız yeşil · tavan kalkar · sayı artmaz · pencere kalkar · depo yokken dener · yenilemez) + kayıt 8/8 (zararsız yeşil · eşik kalkar · başarısız sayısı yazılmaz · koşulsuz ilerleme · düşen sayılmaz · başka modele yazım · «ölçülmedi» yerine kesinti · sıfırken susar). Lint ilk turda `set-state-in-effect` yakaladı → durum zamanlayıcı geri çağrısında. **Yerelde uçtan uca (yerel DB, geçici sır):** 1. çağrı satır kurdu · 25 dk geri alınca boşluk izi (25 dk · başarısız 0 · userId boş) · 3. çağrı boşluk YOK · sayfada başlık + «1 boşluk» + «25 dk» + ölçülmedi notu. `mutasyon-capa` 1235 · `i18n` · `iz` · `api` · `deploy:bekci` · `yetki` · `pwa` · `migration:kontrol` · tsc temiz.
**Halil testi (yayından sonra):** ① Ayarlar → Gece bekçi turu → «Veritabanı erişim boşlukları (7 gün)» kutusu; muhtemelen «Son 7 günde boşluk yok» + «22.10.2026 tarihinde başladı» ② (kendiliğinden olursa) «Bu ekran çizilemedi» çıkınca altında «5 sn sonra kendiliğinden yeniden denenecek» geri sayımı; veritabanı döndüyse sayfa kendisi açılır ③ El ile deneme: Ayarlar → (tam yetkili) hata deneme sayfası `/sistem/hata-denemesi` → geri sayım görünür, 4 denemeden sonra «Kendiliğinden deneme durdu» yazar.

## 🟢 K357 — YAYIN DÜZENİ: ÇALIŞMA `gelistirme`DE, CANLIYA YALNIZ «YAYINLA» İLE · 22.10.2026 · [YAZILDI]

**Kullanıcı kararı 22.10 («her ikisine de evet»):** gün içinde yayın seyrekleşsin. **Neden doğrudan otomatik yayın kapatılmadı:** K329 «canlı site geride» uyarısı her gün yalancı kırmızı yakardı — ve o uyarı bu sabah gerçek bir boşluğu yakaladı. **Düzen:** iş `gelistirme` dalında commit + push (bekçi kapısı aynen); `vercel.json` → `git.deploymentEnabled.gelistirme = false` (Vercel belgesi: dal başına kapatma; belirtilmeyen dal açık). «Yayınla» → `main` ileri sarılır + push → Vercel `main`i yayımlar → K329 uyarısı anlamını korur. Doğrulama artık ELİMDE: Vercel erişimi açık (dağıtım HAZIR + `bezirga.com` takma adı yeni dağıtımda). CLAUDE.md «Commit düzeni» + hafıza güncellendi. Bekçi `yayin-boslugu:dogrula` 35 (4. bölüm); mutasyon 4/4 (gelistirme açılır · main kapanır · genel kapatma kırmızı; başka dal eklemek yeşil). ⚠ Gece turu `main`i sınar — yayımlanmamış iş gece turuna yayından sonra girer (push kapısı bütün bekçileri zaten koşuyor).

## 💤 K356 — SaaS İÇİN VERİTABANI KATMANI: 25 BAĞLANTILIK PAYLAŞIMLI HOSTİNG TAŞIMAZ · 22.10.2026 · [ERTELENDİ — kullanıcı 22.10.2026 «sonra olacak»]

▶ **YENİDEN AÇILDI — kullanıcı 10.12.2026 «yapacağız»** (All-Inkl cevabından sonra: KAS, Vercel'in ortak AWS adreslerini
başkalarının zararlı trafiği yüzünden geçici engelliyor, izin listesi imkânsız — K381-③). Öneri: yönetilen MySQL (Frankfurt);
sabit Vercel adresi ($100/ay/proje, Pro) TEK BAŞINA çözmez — KAS yine izin listesi yapmaz ve 25 bağlantı tavanı kalır.
Sıra: sağlayıcı + hesap (kullanıcı) → kopyala + tablo tablo say → önizleme dağıtımıyla prova (canlıya dokunmadan) →
kısa bakım penceresinde son kopya + adres değişimi → KAS birkaç hafta geri dönüş yolu olarak durur.
**→ KULLANICI KARARI 10.12: yönetilen MySQL DEĞİL, IONOS VPS aldı** (**VPS L+** — 4 vCore · 8 GB · 240 GB NVMe · **Frankfurt**, kullanıcı teyidi 10.12; giriş anahtarı bu bilgisayarda `~/.ssh/ionos_veritabani`, açık yarısı panele eklenecek, sunucu IP bekleniyor). Sonuç: MySQL'i
biz kurar ve yönetiriz — güvenlik duvarı · yalnız şifreli bağlantı (TLS) · uzaktan root yok · güncellemeler · KENDİ
yedeğimiz (gece dökümü + sunucu anlık görüntüsü) bizim işimiz. Vercel adresi sabit olmadığı için 3306 internete açık
kalır; koruma güçlü parola + TLS zorunlu + başarısız giriş engeli.
**Erteleme kararı (22.10 akşam):** kullanıcı «sonra olacak» dedi. Bu süre içinde K355 (boşta 1 bağlantı) + K359 (takılan havuz kendini yeniler · kopya başına 3) ile 25'lik kota daha verimli kullanılır ama KALKMAZ — 8 saatlik ölçümde kota iki kez tam doldu (13:55 · 16:59Z). **Yeniden açılış şartı:** ① K303 deneme kurulumuna başlanması (zaten ayrı veritabanı ister) ya da ② K359 sonrası Vercel günlüğünde `pool timeout` / `[prisma] havuz takıldı` yeniden görülmesi ya da ③ ikinci kullanıcı/firma. Öneri ve araştırma (KVKK · AWS İstanbul yalnız Local Zone, RDS yok · seçenekler) aşağıda duruyor; yeniden yapılmaz.

**Kullanıcı 22.10:** _«Bu sistemi SaaS olarak satacağız. 1 kişide patlarsa ilerde ne yapacağız.»_ **Ölçülen gerçek:** bugün TEK firma, TEK kullanıcıyla KAS'ın hesap başına 25 bağlantı tavanına çarpıldı. Vercel gibi sunucusuz (serverless) bir yapıda her sunucu kopyası kendi bağlantısını açar; kullanıcı ve firma sayısı arttıkça kopya sayısı artar. K355 bu tavanı ~4 kat geniş kullanır ama **tavanı kaldırmaz** — 10 firmada yine dolar. Paylaşımlı hosting MySQL'i (KAS) SaaS için uygun değil; bu bir kod değil ALTYAPI kararıdır.
**Seçenekler (fiyat ve kurulum ayrıca ölçülecek — tahmin yok):** ① **yönetilen MySQL** (bağlantı sınırı yüzler–binler; ör. AWS RDS / Aiven / DigitalOcean, Frankfurt) ② **araya bağlantı havuzlayıcı** (yüzlerce sunucu kopyası → birkaç gerçek bağlantı; ör. RDS Proxy, ProxySQL, Prisma Accelerate) ③ ikisi birlikte (SaaS için standart). Taşıma = veri göçü + bağlantı adresi değişikliği; şema değişmez.
**Sıra önerisi:** K303 deneme kurulumu zaten AYRI veritabanı istiyor → yeni katman önce ORADA kurulup ölçülür, Axcali kanıtlandıktan sonra taşınır (anayasa: canlı Axcali deneme kanıtlanana kadar değişmez). Karar ve bütçe kullanıcının.

## 🔴 K354 — VERİTABANI ANLIK YANIT VERMEYİNCE KULLANICI DIŞARI ATILIYORDU · 22.10.2026 · [YAZILDI — HALİL TESTİ BEKLİYOR]

**Kullanıcı 22.10:** _«dünden beri baya yavaş, çok sık 404 veriyor, bir süre sonra çıkış yapıp şifre sayfasına atıyor»_ + _«kullanım kılavuzunu yenilediğimiz zamanlara denk geliyor»_.
**KESİN KUSUR (kod):** `layout.tsx` oturum okumasını `oturumdakiKullanici().catch(() => null)` ile yapıyordu → veritabanı bir an yanıt vermeyince (soğuk başlangıç · bağlantı zaman aşımı) HATA «kullanıcı yok» sayılıyor, çerez olduğu için `redirect("/cikis")` çerezi SİLİYORDU. Geçici yavaşlık = kalıcı çıkış. **Düzeltme:** çerez yoksa veritabanına gidilmez (giriş ekranı veritabanı kapalıyken de çizilir — 30.08 sözü korunur); çerez varsa hata YUTULMAZ → kök hata ekranı (K98) «veritabanına ulaşılamıyor · tekrar dene», oturum yerinde. `/cikis` yalnız gerçekten geçersiz oturumda. Bekçi `oturum:dogrula` 62 (8. bölüm, sayaç 8); mutasyon 4/4 (zararsız yeşil · catch geri · çerezsiz DB'ye gider · çerez şartı kalkar). `mutasyon-capa` 1235 · `yerlesim` · `panel` 965 · `okuma-sinyali` · `el-kitabi` · `pwa` · `yetki` · `iz` · tsc · lint temiz.
**ÖLÇÜLDÜ (salt okuma, 22.10 sabah):** Vercel'den veritabanına `/api/olcum` 5 çağrı 285–726 ms (sağlıklı, o an) · `/giris` 539–3631 ms (dalgalı) · yerel makineden canlı DB'ye TCP **reddedildi** (KAS uzak erişimi IP listesine bağlı; ev IP'si gece değişmiş olabilir — gece aynı ölçüm bağlanmıştı) → yerelden canlı ölçüm şu an yapılamıyor.
⚠ **YORUM DÜZELTMESİ (22.10 10:44):** «IP listesi» okuması YANLIŞTI. Aynı bilgisayarın saatlik çekim görevi 09:02 ve 10:02'de canlıya BAĞLANDI; 10:44'te TCP 3 deneme bağlandı. Reddedilen deneme tam **kesinti penceresine** (06:22–06:42Z) düşmüştü → o 20 dk KAS bağlantıyı HER kaynaktan ağ seviyesinde reddediyordu. Aynı ölçümde: MySQL `Uptime` 54 gün (yeniden başlamadı) · `Connection_errors_max_connections = 0` · bizim kullanıcı 9/25. Sebep KAS tarafında olabilir — ölçüm sürüyor (K355, dakikalık prob).
**HİPOTEZ — ölçülmedi:** 404 ve yavaşlık YAYIN SIKLIĞIYLA ilişkili olabilir: 21.10'da 6, 22.10'da 7 canlı yayın. Açık sekme eski sürümün işlem kimliğini/parçasını ister (dakikalık kasa sesi + hedef sorgusu her sekmede) → 404; her yayın sonrası soğuk başlangıç → yavaş + bağlantı gecikmesi → (eski kodda) çıkış. Kanıt K353 iziyle gelecek (Ayarlar → Gece bekçi turu → Son sunucu hataları). Vercel günlüğü 403 (erişim yok). **[KARAR — kullanıcı]:** gün içinde yayın seyrekleştirilsin mi (işler biriktirilip günde bir kez / kullanıcı «yayınla» deyince).
**Halil testi:** ① bir gün boyunca normal kullan → «şifre sayfasına atma» bir daha olmamalı ② olursa saatini not et → Ayarlar → Gece bekçi turu → Son sunucu hataları'nda o saatte satır var mı, ekran görüntüsü ③ «Bu ekran çizilemedi» çıkarsa «Tekrar dene» → oturum korunmuş olmalı (giriş istemeden açılır).

## 🔶 K353 — SUNUCU HATALARI KENDİ İZİMİZE YAZILIR («BU EKRAN ÇİZİLEMEDİ»NİN SEBEBİ) · 22.10.2026 · [YAZILDI — HALİL TESTİ BEKLİYOR]

**Niye:** 22.10 gece «Bu ekran çizilemedi» görüldü; ekran bir hata kodu (digest) veriyordu ama asıl hata yalnız Vercel günlüğündeydi ve o günlüğe erişim yok (bağlayıcı 403, komut aracı kurulu değil) → sebep öğrenilemedi. **Yapı:** `src/instrumentation.ts` → Next 16 `onRequestError` (yalnız Node; belge `instrumentation.md`) → `sunucu-hatasi-kaydi.ts` → `AuditLog` action `SUNUCU_HATASI` (yeni tablo YOK — merdiven 1. basamak). Saf gövde `sunucu-hatasi.ts`: Next akış sinyalleri (yönlendirme · bulunamadı) yazılmaz · çerez/başlık yazılmaz · adresin sorgu kısmı yazılmaz · bağlantı adresindeki parola silinir · mesaj 12.000 karakteri aşarsa kesilir ve `mesajKirpildi` yazar (kesik JSON yazılmaz; iz TEXT'e bayt olarak sığar) · yazım düşerse sunucu günlüğüne TAM. **Ekran:** Ayarlar → Gece bekçi turu → «Son sunucu hataları (7 gün)»: saat · tür · adres · kopyalanabilir hata kodu · sebep; sıfırken «hata yok» + izin doğum tarihi (22.10.2026; öncesi için «yok» hüküm değil); 20'den fazlaysa söyler. Yeni izin/menü YOK (sayfa `ayar.yaz`). El kitabı bölümüne kutu + «Bu ekran çizilemedi gördüyseniz» adımı; aynı bölümdeki bayat «bilgisayar kapalıysa gece kaçar» cümlesi düzeltildi (K343: tur GitHub'da da koşuyor). **Bedeli:** veritabanı yokken (VERITABANI_YOK) iz yazılamaz — o durumu hata ekranı zaten kendisi söylüyor; aynı hatanın tekrarı sınırsız satır yazar (bugünkü hacimde sorun değil, sayılır ve görünür).
**Bekçi** `sunucu-hatasi:dogrula` **29** (3 bölüm, sayaçlı); mutasyon **10/10** doğru (zararsız yeşil · yönlendirme hata sayılır · parola yazılır · arama metni yazılır · mesaj kesilmez · kanca beklemez · başlık geçer · yazım sessiz düşer · sıfırken susar · doğum tarihi yok). İlk turda bir ölçüt pencereyi tahminle koymuştu (kırmızı) → `map` bloğuna daraltıldı. **Yerelde uçtan uca:** geçici hata sayfası (commit edilmedi, silindi) → iz 0→1 · kod `6964597` · parola `***` · Gece bekçi turu sayfasında başlık + mesaj + aynı kod + doğum tarihi görüldü. `i18n` · `mutasyon-capa` 1235 · `bekci-yetim` · `kontrol-karakteri` · `yayin-boslugu` · `gece-turu-sonuc` · `api` 367 · `uyari` 268 · `el-kitabi` · tsc · lint temiz.
⚠ **İlk push reddedildi (22.10), üç kırmızı:** ① `iz:dogrula` — çıplak `auditLog.create` yasak → yazıcı ortak `izYaz` gövdesine bağlandı (yan fayda: hatayı yaşayan kullanıcı damgalanır, oturum okunamazsa boş) ② `tsc` — yerel deneme sunucusunun `.next/dev/types` önbelleği silinmiş geçici sayfayı arıyordu (ortam artığı, temizlendi) ③ `urun-etiketi:dogrula` — `zxing-wasm` kendi wasm dosyasını AĞDAN çekemedi («fetch failed»); kod değişmeden ikinci koşumda 28/28. **Ağa bağlı aralıklı kırmızı — ayrı kalem adayı** (bekçi wasm'ı yerelden yüklemeli; bugün bir kez görüldü).
**Halil testi:** ① Ayarlar → Gece bekçi turu → «Canlı yayın»ın altında «Son sunucu hataları (7 gün)» kutusu; büyük ihtimalle «Son 7 günde sunucu hatası yok» + «Bu kayıt 22.10.2026 tarihinde başladı» ② (kendiliğinden olursa) bir gün «Bu ekran çizilemedi» görürsen ekrandaki Hata kodu'nu not et → bu kutuda aynı kodlu satır ve sebebi → ekran görüntüsünü ilet. ⚠ ② tetiklenemeyen yol — gerçek hata olmadan GEÇTİ sayılmaz; yerel tetik denemesi yapıldı (yukarıda).

## 🔶 K352 — OTURUM KULLANILDIKÇA UZAR (KAYAN OTURUM) · 22.10.2026 · [YAZILDI — HALİL TESTİ BEKLİYOR]

**Kullanıcı 22.10 gece (K351 ile aynı mesaj):** telefonda «sayfa çizilmedi» → yenile → yeniden giriş istendi. **Ölçüldü (canlı, salt okuma):** `erp@netsparen.de` son giriş **22:13:06Z** (= ekran görüntüsünün saati) · girişten sonra satır değişmedi (sürüm 5) → sistem bilerek atmadı. Süre **girişten 30 gün, KULLANILSA DA UZAMIYORDU**; önceki giriş anı tutulmadığından «30. gün doldu» DOĞRULANAMADI. «Sayfa çizilmedi» sebebi BULUNAMADI: Vercel kayıt ucu bu hesaba 403 (K329'daki engel), uygulama bu hatayı kendi izine yazmıyor → ayrı kalem (aşağıda).
**Mekanizma:** `oturum-imza.ts` `yenilenecekGovde` — jeton 1 günden eskiyse aynı kullanıcı + AYNI sürümle (kopyalanır, artırılmaz → parola değişimi / her yerden çıkış iptali bozulmaz) yeni jeton, süre yeniden 30 gün; `proxy.ts` yalnız **sayfa açılışında** (`sec-fetch-dest: document`) yazar — arka plan isteği çıkış anında silinen çerezi geri yazamasın. Çerez ayarları tek yerde (`oturumCereziAyarlari`, giriş + yenileme). **Bedeli beyan:** her gün kullanılan oturumun mutlak tavanı yok (jeton veriliş anını taşımıyor); çalınan çerez kullanıldıkça yaşar — iptal yolu aynen çalışır (parola değiştir / her yerden çıkış).
**Bekçi** `oturum:dogrula` 59 (7. bölüm, sayaç 7); mutasyon 8/8 doğru (zararsız yeşil · her istekte yeniler · sürüm artar · süre uzamaz · `>`→`>=` · httpOnly kalkar · arka plan da yeniler · kapı yazmaz). Next 16 belgesi: `NextResponse.next().cookies.set` (proxy.md). **Yerelde gerçek istekle:** 2 günlük jeton + sayfa açılışı → yeni çerez, bitiş +30 gün · aynı jeton + arka plan isteği → yok · yeni jeton → yok. `mutasyon-capa` 1235 · `cron-yollari` 32 · `api` 367 · `yetki` 92 · tsc · lint temiz.
**«Sayfa çizilmedi» izi → K353** (kullanıcı «evet», 22.10).
⚠ **TEŞHİS DÜZELTMESİ (22.10 sabah):** yukarıdaki «süre girişten 30 gün… 30. gün doldu DOĞRULANAMADI» okuması, 00:13 olayının ASIL sebebi olarak YANLIŞ YÖNDEYDİ — gece süreye bakıldı, yerleşimdeki kusur görülmedi. Olayın tablosu (önce «Bu ekran çizilemedi», yenileyince giriş sayfası) **K354** ile birebir uyuşuyor: veritabanı anlık yanıt vermeyince oturum okumasının HATASI «kullanıcı yok» sayılıyor ve `/cikis` çerezi siliyordu. Kullanıcı aynı şikâyeti sabah 404 + yavaşlıkla yineledi; kusur o zaman bulundu. Bu kalemin mekanizması (kayan oturum) yine DOĞRU ve yerinde — ama 00:13 vakasını açıklayan o değil. _(Eski okuma silinmedi: neden yanlış yöne gidildiği burada kalsın.)_
**Halil testi:** ① bugün programı telefonda aç → normal çalışır (giriş istemez) ② yarın ve sonraki günlerde her gün bir kez aç → hiçbir gün giriş istemez · ⚠ asıl kanıt 30 günü geçince: son girişten 30 gün sonra hâlâ girişsiz açılıyorsa geçti ③ bilgisayarda Ayarlar → Kullanıcılar'dan «her yerden çıkış» (ya da parola değiştir) → telefonda sayfayı yenile → giriş ister (iptal bozulmamış).

## 🔶 K351 — TELEFONDA ÜST ÇUBUK TAŞIYORDU · EKRAN «YARIM» AÇILIYORDU · 22.10.2026 · [YAZILDI — HALİL TESTİ BEKLİYOR]

**Kullanıcı (iki ekran görüntüsü, 22.10 00:13):** _«telefonda ekran açıldığında yarım çıkıyor; uzaklaştırınca da mobil sistem tam oturmuyor.»_ İlk görüntüde çan ekranın dışında, ikincide sayfa ekrandan geniş. **Kök (21.10 ekran çekiminde de görülmüştü):** üst çubuk = menü düğmesi + «Bezirga» + altı düğme ≈ 500 px, telefon 360 px; öğeler `shrink-0` → çubuk taşıyor, sayfa genişliyor, telefon uzaklaştırıyor. **Düzeltme:** menü düğmesi ve «Bezirga» ev bağlantısı yalnız TELEFONDA çizilmez — ikisi alt çubukta zaten var («Menü» · «Panel»); altı düğmenin HEPSİ kalır (el kitabı kısayolu 22.08 kullanıcı kararı, kalktı denmedi); telefon aralığı `gap-1.5`. Hesap: 6×44 + 5×6 + 24 = **318 px** (320 px telefona da sığar). Bilgisayarda değişen yok. El kitabının üç cümlesi yeni düzene uyarlandı. **Bekçi** `yerlesim:dogrula` 4. bölüm (bütçe: düğme sayısı elle yazılmaz, sağ bloktaki kendini kapatan bileşenden sayılır) — 17/17; mutasyon 6/6 doğru (zararsız yorum yeşil · menü düğmesi görünür · ev görünür · `md:hidden` · yedinci düğme · `gap-4` kırmızı). `okuma-sinyali` 22 · `el-kitabi` 69 · `panel` 965 · `hedef` 30 · lint temiz. Mobil doğrulama kullanıcıda.
**Ayrı, AÇIK — kullanıcı aynı mesajda:** _«hesap telefonda çöktü, yeniledim "sayfa çizilmedi" dedi, tekrar yeniledim, yeniden giriş gerekti.»_ Henüz incelenmedi (canlı hata günlüğü + oturum süresi bakılacak).
─── ② **22.10 — kullanıcı canlıda gördü (ekran görüntüsü): üst çubuk sığıyor, 6 düğme + çan.** Aynı görüntüde kargosuz notu (K141): _«bu yazı olmasa veya daha düzgün çıksa mı»_ → kaldırılmadı (sayı kaynağa götüren tek yer, İlke #16), **sakin uyarı kutusuna** çevrildi: ortak `KargosuzNotu` (panel + rapor tek gövde) · `DURUM_KUTUSU.uyari` (sol sarı şerit) · metin «{N} satışta kargo gideri henüz düşülmedi — kâr biraz yüksek görünüyor.» · tıklanan yer yalnız sağdaki «Göster ›» (44 px). Bekçi `suzgec:dogrula` 163 (+5); mutasyon 8 — 1 zararsız yeşil, 7 bozan kırmızı (ilk turda `<KargosuzNotuX` kaçtı: desende kelime sonu yoktu → `<KargosuzNotu\s`). **Test:** ⑥ Panel → «Bu hafta» → NET kutularının üstünde sarı şeritli kutu, sağda «Göster» → dokununca o 10 satışın listesi ⑦ Rapor sayfasında aynı kutu.
**Halil testi:** ① telefonda herhangi bir sayfa → ekran açılır açılmaz TAM genişlikte (uzaklaştırma gerekmeden); üst çubukta sağda 6 düğme, en sağda çan ve kırmızı sayısı görünür ② çana dokun → uyarı listesi açılır ③ sayfayı sağa sola kaydırmayı dene → kaymaz ④ alt çubukta «Menü» → menü açılır · «Panel» → panel ⑤ bilgisayarda üst çubuk eskisi gibi (solda menü düğmesi + Bezirga).

## 🟢 K350 — EL KİTABI BAŞTAN SONA YENİLENDİ + EKRANDAKİ BAYAT YAZILAR · 21.10.2026 · [CANLIDA f15a3ea5 — HALİL TESTİ GEÇTİ 21.10.2026 (kullanıcı «k350 ok»); MİMAR ONAYI BEKLİYOR]

Kullanıcı 21.10: _«tüm kullanım kılavuzunu gözden geçir, yenile ve detaylarıyla yaz.»_ 57 bölümün HER BİRİ ilgili ekranın koduyla karşılaştırıldı (beş paralel denetim, taslaklar depo dışında; birleştirme tek betikle, bölüm kimliği · ters tırnak · izinsiz `${` · kontrol karakteri denetlenerek). Kılavuz 2.615 → 5.125 satır. Bulunup düzeltilen YANLIŞ anlatımlar (örnek): alım düzenlemek geçmiş satışın kârını değiştirmez (yalnız satış detayı «Maliyeti düzelt») · hesaplama motorunda kargo zorunlu · telefon alt çubuğunda «Okut» değil «Paketle» · panel şemasında olmayan «Nakit özeti»/«Uyarılar» · destek formu üst çubuktan açılır · kanal listelemede «stoksuz» · tazminat durumu «Tahsil edildi» · İş Ortakları'ndaki bayat «taslak» notu. Eklenenler: ürün analizinin 5. sekmesi, İş Ortakları'nda motorun kendisiyle üretilmiş rakamlı örnek (₺100.000 · karma %50 → 56.250 / 43.750, bekçideki tasarım örneğiyle birebir), kesinleşme şartları, bildirim, hedef, ortak girişi…
**Ekranda bayat 13 yazı düzeltildi** (kılavuzla ekran birbirini yalanlamasın): İş Ortakları taslak açıklaması + sabit «Taslak» etiketi (kaldırıldı) · paylaşım «yalnız önizleme» · finansman «Ayarlar'dan kategori ekleyin» (öyle ekran yok) · tazminat «Kapandı» · nakit takvimi kart gecikmesi · kart «Faz 3'te gelecek» · dönem raporu iade atfı (iki not) · hedef «panelde tebrik» · dışa aktarma geri yükleme · kâr sorunu iki adım · gece turu firma/proje adı.
**Kusur düzeltildi:** Envanter değeri — geçmiş tarih seçiliyken arama/sıralama tarihi düşürüp ekranı sessizce bugüne döndürüyordu; artık taşınıyor. Aralık görünümünde iş yapmayan arama kutusu çizilmiyor (sıralama düğmeleriyle aynı gerekçe). ⚠ Aralıkta ARAMA bilerek açılmadı: toplamların aramayla birlikte yeniden hesaplanması gerekir (İlke #15) — ayrı iş. Panel bekçisine 3 ölçüt; 3 mutasyon kırmızı/zararsız yeşil. Kılavuz bekçisi + dil denetimi + derleme yeşil; yerelde /el-kitabi 57 bölüm, indirme 345 KB. ⚠ Yerel envanter ekranı yerel veritabanındaki 4 YETİM varyant (ürünü yok) yüzünden düşüyor — canlıda yabancı anahtar buna izin vermez, kod değişikliğinden değil.
**Denetimin bulduğu, AÇIK kalanlar:** sipariş çekim aralığı kodda iki yerde farklı yazıyor (5 · 10 dk) — kılavuz «birkaç dakikada bir» dedi.

**K350 Halil testi:** ① El Kitabı'nı aç → İş Ortakları bölümünde «Örnek hesap» rakamları (₺56.250 / ₺43.750) ② günlük kullandığın 3 bölümü oku (Satış · Alım · Paketleme) → ekranda gördüğünle çelişen bir cümle varsa bildir ③ İş Ortakları ana sayfasında «Taslak» etiketi YOK ④ Envanter değeri → geçmiş bir tarih seç → bir ürün ara → seçili tarih korunmalı.
─── ② İÇİNDEKİLER GRUPLANDI (kullanıcı 21.10: «57 içerik, aşağı doğru gitmekte zorlanıyor»): 10 grup (Başlarken · Günlük operasyon · Ürün ve kanal · Fiyat ve analiz · Para · Raporlar ve dönem · Tanımlar · Veri · Ayarlar · Yardım); bölümler grup sırasına dizildi, numaralar sıralı kaldı. Kitabın başında her ekranda görünen konu haritası, geniş ekranda katlanır yan menü, her bölüm başlığında «↑ İçindekiler». Bekçi +6 ölçüt, 6 mutasyon + 1 zararsız sağlama doğru sonuç verdi. **Test:** ⑤ telefonda El Kitabı → en üstte gruplu kutular görünüyor → «Para» kutusunda «Giderler»e dokun → bölüm açılır → başlıktaki «↑ İçindekiler» kutulara geri götürür ⑥ bilgisayarda soldaki menü grup başlıklarıyla kapalı gelir, başlığa tıklayınca açılır.
─── ③ EKRAN GÖRÜNTÜLERİ (kullanıcı 21.10: «örnek veri · otomatik betik · önce ana ekranlar»): 16 görüntü (13 bilgisayar + 3 telefon), 15 bölümün başlığı altında; ÖRNEK veriyle çekildi (ayrı yerel veritabanı `axcali_ekran`, gerçek defter fotoğraflanmadı), altyazıda yazar. İndirilen tek dosyaya gömülü (internetsiz açılır). Yeniden çekim: `npm run ekran:veri` + `npm run ekran:cek` (kurulum sırası betik başlığında). Bekçi +10 ölçüt, 12 mutasyon (1 zararsız + 11 bozan) doğru sonuç verdi. ⚠ Çekimde görüldü: 390 px telefonda üst çubuğun sağ düğmeleri ekrana sığmıyor (bildirim zili dışarıda) — ayrı kalem, kullanıcı karar verecek. **Test:** ⑦ El Kitabı → «Panel» bölümü → başlığın altında panel görüntüsü ⑧ «Barkod okut» bölümü → telefon görüntüsü dar ⑨ «Dosya olarak indir» → indirilen dosyayı aç → görüntüler görünüyor.
─── ④ KAPAK SADELEŞTİ (kullanıcı 21.10 ekran görüntüsüyle: «bu saçma bir tasarım»): şeritli «defter çizgisi» zemini hata gibi duruyordu, kapak ekranın üçte birini kaplıyordu ve rozette okura bir şey söylemeyen iç not vardı («Sürüm bilgisi kapakta durur; kurulum sayıları DURMAZ»). Düz bant, yarı boşluk, küçük başlık; iç not silindi (`f15a3ea5`). Kullanıcı canlıda gördü: «tamamdır».

## 🟢 K349 — SATIŞ HEDEFLERİ + TEBRİK · 20.10.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 22.10.2026 (kullanıcı «tamam»: hedef tebriği · kutlama penceresi · telefon tebriği); MİMAR ONAYI BEKLİYOR]

Kullanıcı 20.10: _«günlük, haftalık, aylık, çeyrek ve yıllık hedefler koyalım; satış hedefini, kâr hedefini geçerse tebrikler yapalım.»_ Kararlar: ölçüt **ciro · NET-2 · sipariş adedi** · **firma geneli** · tebrik **panel kartı + telefona bildirim** · plan onaylandı («Evet, başla»). ⛔ Rakam PANELİN KENDİ MOTORUNDAN: aynı süzgeçler (iptal yok · kaldırılmış kalem yok · geri alınmış iade yok · iade SATIŞIN gününe) → `panelSatisiKur/panelIadesiKur` → `panelHesapla` · TRY bloğu: ciro = gelir − iade tutarı (paneldeki net ciro), NET-2 kırpılmış toplam, adet. Dönemler panelin pencere üreticisinden (gün/hafta/ay = BUGUN/BU_HAFTA/BU_AY ile AYNI aralık — bekçide ölçüldü; çeyrek/yıl ÖZEL aralık). Tablolar `Hedef` (tarihli sürüm; değişiklik yeni satır, içinde bulunulan dönemden geçerli; boş = kaldırıldı; satır silinmez) · `HedefTebrigi` (hedef × dönem TEKİL → tebrik bir kez; eşzamanlı iki tetikte de bir kez, bekçide ölçüldü). Tebrik yalnız YENİ sipariş bildirildiğinde hesaplanır (`siparis-sonrasi.ts`; yıllık hesap 5 dk'da bir boşuna koşmaz). Kilit ekranına tutar yazılmaz; kâr tebriği yalnız `satis.kar.gor`. Yeni izin `hedef.yonet` (iki bacak). Ekranlar: panel «Hedefler» kartı (hızlı işlemlerin altında — K270 yerleşimi bekçide korundu) · Ayarlar → Hedefler (dönem kartları, sayı kutusu, «şu an X · hedefin %Y», son 20 değişiklik). ⚠ Tutar okuma: «500.000» binlik mi ondalık mı belirsiz → REDDEDİLİR (100–1000 kat kayma riski). Bekçi `hedef:dogrula` **25**; 15 mutasyonun 15'i kırmızı, zararsız yeşil. Yerelde çizildi: panel kartı + tebrik + ilerleme · hedef sayfası; sunucu günlüğü 0 hata. ⚠ Bilinen: hedef geçildikten sonra gelen iade rakamı düşürebilir — panel güncel rakamı gösterir, tebrik geri alınmaz.

─── ② **21.10 — kullanıcı (ekran görüntüsüyle):** ① haftalık ciro hedefi ₺1.099.999,73 kaydedilmişti → ölçüldü (canlı, salt okuma): kayıt yolu doğru, değer KUTUDA kaymış — sayı kutusunda tekerlek/ok tuşu 0,01 adımla oynatıyor (27 tık). Kutu metin kutusu + rakam klavyesi oldu; kayıtlı yanlış değere DOKUNULMADI, kullanıcı yeniden girecek. ② yüzde kartta iki kez yazıyordu → tek yerde. ─── ③ **«hedefler bilgilendirmesini üst çubuğa buton olarak koy, tıklandığında ayrı sayfada çıksın, hedef tamamlandığında pop-up açılarak kutlansın; panelde kart olarak bulunmasına gerek yok».** Panel kartı ve aynı gün yazılan küçült/genişlet kabuğu KALDIRILDI. Üst çubukta hedef düğmesi (◎, yalnız `satis.gor`) → `/hedefler` (ilerleme sayfası); içinde bulunulan dönemde geçilmiş hedef varsa yeşil nokta. Kutlama penceresi: dakikada bir `guncelTebrikler` (yalnız içinde bulunulan dönemin `HedefTebrigi` satırları, kâr süzgeçli); bu cihazda GÖRÜLMEMİŞ tebrik varsa açılır, «Teşekkürler» görüldü sayar (bellek önce, depo kalıcılık). ⚠ Tebrik satırı yeni sipariş bildirildiğinde açılır — pencere de ilk o zaman çıkar. Bekçi 30; 7 mutasyon kırmızı/zararsız yeşil. Yerelde çizildi: üst çubuk düğmesi · panelde kart yok · /hedefler; 0 hata.

**K349 Halil testi:****K349 Halil testi:** ① Ayarlar → Hedefler → «Bu ay» kartında Ciro hedefine bu ayın panel cirosunun biraz ALTINDA bir sayı yaz (örn. panel ₺410.000 diyorsa 400000) → «Hedefleri kaydet» → «1 hedef güncellendi» ② Panel → «Hedefler» kartında «Aylık ciro» satırı %100'ü geçmiş ve üstte «Tebrikler!» ③ kartta yazan ciro, panelde dönem «Bu ay» seçiliyken görünen ciroyla BİREBİR ④ «Bu ay» sipariş hedefine şu anki adedin 1 fazlasını yaz → yeni sipariş düşünce ~5 dk içinde telefona «Tebrikler!» bildirimi ⑤ aynı ayda ikinci tebrik GELMEZ ⑥ telefonda da.

## 🟢 K348 — ANLIK BİLDİRİM: TELEFON KİLİTLİYKEN DE YENİ SİPARİŞ · 20.10.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 22.10.2026 (kullanıcı «tamam»: test listesi 1.1–1.6); MİMAR ONAYI BEKLİYOR]

Kullanıcı 20.10: _«bildirimler telefon ekranı kapalıyken ya da bilgisayarda program açık değilken gelmiyor.»_ Sebep arıza değil: kasa sesi açık sayfanın dakikada bir sormasıydı, kapalı cihaza ancak sunucu gönderirse ulaşılır. Kararlar (kullanıcı): olaylar **yeni sipariş + yeni iade** · kurulum onaylı · «sipariş sesi gelecek mi» → kapalıyken telefonun bildirim sesi (web kendi sesini çalamaz), ekranda açıkken bildirim SESSİZ düşer (kasa sesi çalıyor, çift ses yok).
**Yapı:** Web Push (`web-push` 3.6.7). Tablolar `PushAboneligi` (cihaz başına; uç tekil) · `BildirimImleci` (son bildirim anı). Üç çekim ucu (`/api/cron/{ty,hb,n11}-cekim`, birincil tetik cron-job.org) çekimden SONRA `siparisBildiriminiDene()` çağırır: «imleçten beri iptalsiz N yeni satış» → tek bildirim, dokununca `/satislar`. ⛔ Çift bildirim yapısal olarak önlenir: imleç KOŞULLU ilerler (okunan eski değer yerindeyse) — eşzamanlı iki tetikten yalnız biri gönderir (bekçide ölçüldü). İlk kurulumda geçmiş için GİTMEZ (taban). Alıcı = `yetkiBaglami` ile aynı ölçüt: aktif kullanıcı + ilk üyeliğin aktif rolünde `satis.gor` (Ortak rolüne gitmez). Yük veri taşımaz (yalnız «N yeni sipariş» + yol). Ölü abonelik (404/410) silinir. Gizli değerler `VAPID_PUBLIC_KEY` · `VAPID_PRIVATE_KEY` · `VAPID_SUBJECT`; yoksa ekran «henüz kurulmadı» der. Ekran `/bildirimler` (menü: Ayarlar → Bildirimler): bu cihazda aç/kapat · deneme bildirimi · kayıtlı cihazlarım · son gönderim · sınırlar (iPhone yalnız ana ekrana eklenince; bilgisayarda tarayıcı tamamen kapalıysa gelmez). Servis çalışanı `bezirga-sw-4`: `push` + `notificationclick`, önbelleğe DOKUNMAZ. Bekçi `anlik-bildirim:dogrula` **31**; 15 mutasyonun 15'i doğru (iptal edilen satışın sayılması ilk turda KAÇTI — örnek veri iki okumayı ayırmıyordu, işlem içinde iptal edilen satışla düzeltildi), zararsız yeşil. Yerelde çizildi: anahtarsız «kurulmadı» · anahtarlı cihaz bölümü; sunucu günlüğü 0 hata.
⛔ **YENİ İADE BİLDİRİMİ — KAPSAM DIŞI, KAYNAK YOK (20.10.2026, kullanıcı «önerini yap»):** sistem pazaryerinden iade ÇEKMİYOR; `ReturnNotice` yalnız elle giriliyor (`iadeler/bildirim-actions.ts`). Tetikleyecek olay yok — elle girilen iadeyi girene bildirmek anlamsız. **Açılış şartı:** pazaryerinden iade çekimi paketi (TY/HB/N11). O gün bildirim aynı gövdeyle bedava bağlanır.

─── ② **20.10 — kullanıcı: «deneme bildirimi geliyor ama ses yok».** Sebep kuraldı, arıza değil: ekrandayken HER bildirim sessizdi; denemede kasa sesi de yok → hiç ses duyulmuyordu. Sessizlik artık YALNIZ ekrandaki sipariş bildiriminde (`sessizMi`, sw `-5`); bekçi 33, 5 mutasyon kırmızı/zararsız yeşil. Canlıda doğrulandı: çekim ucu `bildirim: TABAN` (anahtarlar okunuyor, imleç kuruldu).

─── ③ **20.10 akşam — kullanıcı: «sipariş geldi, bildirim sesi gelmedi».** Ölçüldü (canlı iz, salt okuma): 19:16 siparişi aynı saniyede 3 cihaza gönderildi (2 Android + Windows), FCM üçünü de HATASIZ kabul etti (`gonderilen 3 · hatali 0`). Kullanıcı: telefonda HİÇ görünmedi, deneme de sessiz → sunucu değil TELEFON tarafı (Chrome pil kısıtlaması / sitenin bildirim kanalı sessiz). Telefon ayarları tarif edildi. Eklendi: **«10 sn sonra gönder (telefonu kilitleyin)»** — `after` ile cevaptan sonra gönderir, kilitliyken sınanır; deneme sonuçları artık ize yazılıyor (`ANLIK_BILDIRIM_DENEME`). Bekçi 35; 6 mutasyon kırmızı/zararsız yeşil. ⚠ İki ayrı «Android · Chrome» kaydı var (12:34 · 12:40) — aynı telefonun eski kaydı olabilir.

─── ④ **20.10 — kullanıcı: «bildirim geldi, normal mesaj sesi geliyor, kasa sesi değil» → «hangi sesle uyarılacağını ayarla, varsayılan telefonun sesi, isteyen kendisi seçsin».** Kilitliyken gecikmeli deneme GELDİ (zincir uçtan uca çalışıyor; önceki engel telefon ayarıydı). Web bildirimi ses dosyası taşıyamaz — ses TELEFONDA seçilir. Sayfaya «Bildirim sesi» bölümü: varsayılan telefonun sesi · «Kasa sesini indir» (WAV) + Android adımları. Dosya diskte durmaz: uygulamadaki kasa sesiyle AYNI tariften (`kasa-sesi-tarifi.ts`, tek kaynak) üretilir. Bekçi 41; 7 mutasyon doğru (yalnız hışırtı ses ölçütünü geçiriyordu — çan ölçütü eklendi).

**K348 Halil testi** (canlıya çıktıktan ve anahtarlar Vercel'e girildikten sonra): ① telefonda Ayarlar → Bildirimler → «Bu cihazda bildirimleri aç» → İzin ver → «Bu cihazda bildirimler AÇIK» yazar ② «Deneme bildirimi gönder» → birkaç saniyede bildirim gelir, ekranda «1/1 cihaza gönderildi» ③ telefonu kilitle; yeni sipariş düşünce ~5 dk içinde kilit ekranında «N yeni sipariş» + ses; dokununca Satışlar açılır ④ program ekranda açıkken bildirim sessiz, kasa sesi çalar ⑤ bilgisayarda da aç; sekmeyi kapat → bildirim gelir ⑥ «Bildirimi açık cihazlarım» listesinde iki cihaz görünür; birini «Kaldır» → listeden düşer.

## 🔶 K343 — GECE BEKÇİ TURU GITHUB'A TAŞINDI (BİLGİSAYARDAN BAĞIMSIZ) · 15.10.2026 · [YAZILDI — PUSH + İLK GITHUB GECESİ BEKLİYOR]
**Kullanıcı sorusu 15.10:** _«bu neden bilgisayarıma bağlı»_ → seçenek 2 (GitHub'a taşı). **Ölçüldü önce:** sipariş çekimi (cron-job.org), gece yedeği (Vercel cron + cron-job.org → Blob; canlı izde 14.10 ve 15.10 ikişer `YEDEK_ALINDI · BLOB`), hakediş, özet ZATEN bilgisayardan bağımsız; bilgisayardaki görevler YEDEK. Bilgisayara bağlı tek iş gece turuydu (15.10 00:30'da internet yoktu → kaçtı, ekran 36 saat uyarısını doğru verdi). Depo herkese açık → GitHub iş dakikası ücretsiz.
**Yapılan:** `.github/workflows/gece-turu.yml` (21:30 UTC = 00:30 İstanbul + elle tetik; boş MySQL 8.4 servisi; `npm ci`; son yeşil sürüm GitHub'ın kendi kaydından; günlük her durumda saklanır) · `scripts/gece-turu.ts` GITHUB kipi (ayrı ağaç yok · canlı dosyası yok · tohum · sonuç POST, gönderilemezse iş kırmızı) — bilgisayar kipi AYNEN · `/api/cron/gece-turu-sonuc` (CRON_SECRET, yanlış sır 404, `ACIK_YOLLAR`'da, yetki istisnası gerekçeli) · `lib/gece-turu-sonuc.ts` kapı (çelişkili «yeşil» · boş «kırmızı» · yabancı bağlantı/alan · bozuk sha/sayı REDDEDİLİR) · `scripts/gece-turu-tohum.ts` (temel tohum + 4 ürün, maliyetli partiler, sistemin kendi satış yolundan 2 kârı hesaplanmış satış; yerel olmayan adreste DURUR — sınandı, çıkış 1).
**⛔ ÖLÇÜLEN RİSK — BOŞ VERİTABANI SESSİZ ATLATIR:** boş veritabanında `toplu` «en az 3 varyant gerekiyor» deyip ATLIYOR (yeşil!), `yedek` örnek satış/maliyet bulamayınca «NET-1 birebir aynı» ölçütlerini koşmuyordu. Tohumla ölçüldü: `toplu` 13 kontrol koşuyor, `yedek` örnek satış · NET-1 · birim maliyet adımlarını koşuyor. Bütün turun boş veritabanı provası koşuyor (sonuç aşağıya eklenecek).
Bekçi `gece-turu-sonuc:dogrula` **30**; mutasyon **11/11** (bir kaçak: iki kapı aynı bağlantıyı koruyordu → yalnız önek kapısına takılan örnek eklendi, anayasa «kapı başına izole»); `cron-yollari` 32 · `api` 367 · `yetki` 92 · `mutasyon-cakisma` (tur-secimi ile sıralı grup) · tsc · lint temiz.
**Geçiş:** bilgisayardaki Görev Zamanlayıcı DURUYOR — ilk GitHub geceleri ikisi birlikte koşar (aynı kaydı yazar; ekran sonuncuyu gösterir). GitHub iki gece yeşil gelirse bilgisayar görevinin kapatılması kullanıcıya sorulacak. ⚠ İlk GitHub gecesi Linux'ta ilk kez koşacak — Windows'ta görünmeyen bir fark (dosya adı büyük/küçük harf, kabuk) kırmızı verebilir; o zaman günlük GitHub'da saklı.
**Halil testi:** ① GitHub → technsug-ops/axc → Actions → «Gece bekci turu» → yarın sabah bir koşum görünür (yeşil ya da günlüğüyle kırmızı) · ② bezirga.com → Ayarlar → Gece bekçi turu → son tur bu gece, kaynağı GitHub · ③ panelde «37 saat önce» uyarısı söner.
─── ② **16–17.10.2026 — İLK GITHUB GECESİ: HAZIRLIK DÜŞTÜ, SEBEP BULUNDU.** GitHub koşumu 15.10 21:30 UTC'ye kurulu, **23:43 UTC'de** başladı (≈2 saat gecikme — GitHub zamanlaması, beklenen) ve «Gece turu» adımında 1 dakikada düştü. **Sonuç ucu ÇALIŞTI:** canlı izde `GITHUB · HAZIRLIK_DUSTU · tohum (örnek veri)` (15.10 23:44 UTC) — kaçış görünür oldu. **Kök:** `prisma/seed-xlsx.ts` Excel'i açmak için PowerShell `Expand-Archive` kullanıyordu (Windows'a özgü); Linux'ta yok. Düzeltme: Windows'ta aynı, öteki sistemlerde `unzip` (bu bilgisayarda Linux/WSL yok — Linux'ta doğrulama yalnız GitHub koşumunda). Windows'a özgü başka komut tarandı: yok. **Boş veritabanı provası bitti:** 234 bekçiden 233 yeşil; tek kırmızı `iade` (kanal yok — sessiz geçmiyor, doğru) → tohumlu veritabanında `iade` **112/112**; «ATLANDI» diyen tek bekçi `toplu` → tohumla 13 kontrol koşuyor. Yani boş veritabanının etkilediği üç bekçinin (`toplu` · `yedek` · `iade`) üçü de tohumla kapanıyor. Bilgisayardaki tur paralel yeşil (15.10: 236/236). ⚠ Prova, bilgisayar turuyla AYNI klasörü (`../axcali-gece`) kullandı — bundan sonra prova ayrı klasörde yapılır.
─── ③ **21.10.2026 — ÖLÇÜLDÜ (GitHub Actions kaydı, salt okuma API) + kullanıcının ekran görüntüsü:** `seed-xlsx` düzeltmesinden (`c6d15c25`, 17.10) sonra GitHub gece turu **dört gece üst üste YEŞİL**: 18.10 02:13–02:30 · 19.10 02:24–02:38 · 20.10 03:27–03:37 · 21.10 02:58–03:12 (İstanbul; 16–17.10 iki kırmızı = düzeltme öncesi). Ekranda her gecenin İKİ satırı var: 13 dk / 9 dk süren GitHub, 175 dk / 119 dk süren bilgisayar (21.10 ikisi de 241/241; 20.10 ikisi de 239/239). «Kaçmış gece» uyarısı ekranda yok. ① ③ görüldü; ② «kaynağı GitHub» etiketi ekran görüntüsünde seçilmiyor — süre ve saat GitHub koşumuyla birebir. ~~**[KARAR — kullanıcı]:** bilgisayardaki gece görevi kapatılsın mı (iki gece şartı sağlandı).~~ → **KARAR 21.10.2026 (kullanıcı «gece turu açık kalsın»): bilgisayardaki görev AÇIK KALIR.** Gerekçe: yedeklilik (GitHub bir gece koşmazsa bilgisayar yazar) · Windows'a özgü kusurları (satır sonu vb.) yalnız o görür · yerel veritabanında koşar (GitHub boş veritabanı + tohum). Bedeli: bilgisayar her gece 2–3 saat meşgul. Açılış şartı: kullanıcı gece yavaşlamadan şikâyet ederse yeniden sorulur. ⚠ Aynı ekranın açıklama cümlesi bayattı («push'ta değişen dosyalara dokunan mutasyon denetimleri koşar» — 20.10 kararından beri push'ta mutasyon yok); sözlükte ve el kitabında düzeltildi.

---

## 🟢 K329 — YAYIN BOŞLUĞU: CANLI SÜRÜM ANA DALIN GERİSİNDEYSE ÇAN KIRMIZI · 10.10.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 22.10.2026 (kullanıcı «tamam»: «Yayımlanıyor → Güncel»; ③ kırmızı kutu 22.10 sabahı GERÇEK vakada görüldü); MİMAR ONAYI BEKLİYOR]

**Niye (kullanıcı onayı 10.10 «onayım var»):** K326 düzeltmesi 09.10 09:28'de GitHub'a gitti, Vercel üretimi `f520dbb`de kaldı; ~28 saat siparişleri ESKİ kod işledi ve 19 satışa yanlış desi yazıldı. Hiçbir şey kırmızı yanmadı — Halil testi buldu. «Push yeşil» ≠ «kod canlıda».
**Ölçüm (iki kaynak, ikisi de kendi beyanı):** canlı sürüm = Vercel'in `VERCEL_GIT_COMMIT_SHA`sı · ana dal ucu = GitHub etkinlik ucu (son push/force-push/PR birleştirme VE **push anı** — commit tarihi değil; ölçüldü 10.10: uç kimliksiz okunuyor, saatte 60 sorgu hakkı). Depo/dal adı Vercel'den; koda gömülü depo YOK (firma bağımsız).
**Durumlar:** GÜNCEL · YAYIMLANIYOR (push'tan sonra 15 dk pay — ölçülen derleme 45–84 sn, n=7; kuyruk ölçülemedi, pay geniş; gerçek boşluk 28 SAATTİ) · **GERİDE** (çan kırmızı, 1) · ÖLÇÜLEMEDİ (sürüm bilgisi yok / GitHub okunamadı — çana girmez, ekranda NEDENİYLE yazar; «güncel» SAYILMAZ). 5 dk önbellek, 4 sn zaman aşımı.
**Ekran:** Ayarlar → Gece bekçi turu → en üstte «Canlı yayın» kutusu (durum · canlıdaki sürüm · GitHub'daki son sürüm, tık-kopyala · gönderilme saati · geride ise Vercel'de elle yayımlama tarifi). Çan oraya götürür.
**Bekçi:** `yayin-boslugu:dogrula` 32/32 (09.10 vakası birebir · eşiğin iki yakası · ölçülemedi ≠ güncel · force/merge da uç) · `yayin-boslugu-mutasyon:kontrol` **13/13** (2 zararsız yeşil · 11 bozma kırmızı: pay kalkar · ölçülemedi güncel sayılır · depo adı gömülür · zaman aşımı kalkar …). `uyari:dogrula` 268 · `i18n:kontrol` temiz · `tur-secimi` 26 · `lint` temiz.
**Halil testi (deploy sonrası):** ① Ayarlar → Gece bekçi turu → en üstte «Canlı yayın: **Güncel**» · canlıdaki sürüm = GitHub'daki son sürüm (ikisi aynı 7 karakter) · ② bir sonraki push'tan hemen sonra aynı ekran «Yayımlanıyor» der, birkaç dakika sonra «Güncel» · ③ (kendiliğinden olursa) Vercel yayımlamazsa 15 dk sonra panel çanında kırmızı «Canlı site son sürümün gerisinde» → tıklayınca bu kutu. ⚠ ③ tetiklenemeyen yol — gerçek boşluk beklenir; olmadan GEÇTİ sayılmaz.
─── ② **14.10.2026 — İKİNCİ GERÇEK KAÇIŞ; ③ GERÇEK VAKADA GÖRÜLDÜ.** Vercel bugünkü üç `main` push'unun HİÇBİRİNİ almadı (`d76e3107` ~15:00 · `0dab9f5d` ~17:00 · `a678ad3a` 20:52 İstanbul): Deployments listesinde ne «Ready» ne «Error» satırı vardı, en üstte 13.10'un `a5f258f`i duruyordu — derleme düşmemiş, HİÇ TETİKLENMEMİŞ. Kullanıcı yeni «Ayarlar → Kullanım» ekranını menüde bulamadı; Gece bekçi turu → «Canlı yayın» kutusu **«Canlı site GERİDE — son sürüm 20 dakikadır yayımlanmadı»** · canlı `a5f258f` · GitHub `a678ad3` dedi (kullanıcının telefon ekranı, 14.10 ~21:12 İstanbul). Elle «Create New → Deployment → main» ile yayımlandı (kullanıcı «şimdi geldi»). **③ maddesinin ekran tarafı GERÇEK vakada görüldü** (kutu GERİDE dedi, tarif doğru yere götürdü); çan tarafı (panelde kırmızı «Canlı site son sürümün gerisinde») ayrıca doğrulanmadı — açık kalır.
⚠ **YÖNETİLEMEYEN BAĞIMLILIK KURALI (anayasa) — SAYAÇ 2:** kaçış TEKRARLADI (09.10 · 14.10) · bizim taraf ölçüldü ve temiz (`vercel.json` `main`i engellemiyor; `prebuild` = `deploy:bekci` üç push turunda yeşil; derleme yerelde geçti) · teşhis aracı: Vercel bağlayıcısı bu ekibe 403, komut satırı aracı kurulu değil — **neden tetiklenmediği ÖĞRENİLEMEDİ**. Üç şartın üçü de sağlanıyor → kontrol edilebilir alternatif gündemde (ör. push sonrası Vercel «Deploy Hook» adresine istek; idempotent olduğu ÖLÇÜLMELİ). **Karar kullanıcının — açılmadı.** Öneri: önce Vercel → Settings → Git'te GitHub bağlantısının bağlı olduğu görülsün (kullanıcıdan ekran görüntüsü).
─── ③ **14.10.2026 ~22:19 İstanbul — ÜÇÜNCÜ KAÇIŞ.** `86707c6` (grafikler) 22:18'de GitHub'a gitti, 61 dk sonra canlı hâlâ `a678ad3` (kullanıcının telefon ekranı: «Canlı site GERİDE — son sürüm 61 dakikadır yayımlanmadı»). Aynı gün ikinci kez; elle yayımlanmış `a678ad3`ten SONRA da otomatik tetik gelmedi → elle yayım tetiği de onarmıyor. **Kural gereği üçüncü şans YOK: kontrol edilebilir alternatife geçiş kararı kullanıcıya soruldu** (seçenekler yanıtta). Gece turunun 14.10 05:01 kırmızısı (`kargo-kaynagi` · `kargosuz` mutasyon, 232/234) AYRI kalem, bununla ilgisiz.

─── **15.10.2026 — ① GEÇTİ** («Canlı yayın: Güncel»). Aynı ekranda kırmızı «Son gece turu 37 saat önce — en az bir gece KAÇMIŞ» — DOĞRU uyarı: 15.10 00:30'da bilgisayarın interneti yoktu (`git fetch`: github.com çözülemedi; iz de yazılamadı, havuz zaman aşımı). Yan bulgu: zamanlayıcı başarısız koşumu «0» gösteriyor (günlük «kod 1»). **Açık:** ② sonraki push'ta «Yayımlanıyor → Güncel» · ③ gerçek yayın kaçışında çan.
─── **21.10.2026 — ② YARISI GÖRÜLDÜ:** kullanıcının ekran görüntüsü, `60e21bc8` push'undan dakikalar sonra «Güncel — canlıdaki sürüm 60e21bc = GitHub'daki son sürüm 60e21bc». Vercel bu push'u kendiliğinden yayımladı. «Yayımlanıyor» ara hâli görülmedi (yayın bakıldığında bitmişti) — o yarı açık.
---

## 🟢 K326 — TRENDYOL EXPRESS: GEÇİCİ 5 DESİ YAPIŞIYORDU · 08.10.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 22.10.2026 (kullanıcı «tamam»: yeni TEX siparişinde desi = kart · teslim sonrası tartım); MİMAR ONAYI BEKLİYOR]

**Kullanıcı:** «Trendyol'da 1 desi görünenler burada 5 desi kaydediyor.»
**Ölçüldü (TY API, yalnız GET):** paket kargodayken `cargoDeci = 5` (geçici), teslimden sonra gerçek değer (örnekler 1 · 1 · 3).
**Kök:** desi yalnız alan BOŞKEN yazılıyordu (K197-4, 09.09) → ilk gelen geçici 5 kalıcı oldu. Gerekçe dosyada, çevrilme nedeniyle birlikte (anayasa: eski gerekçe silinmez).
**Kural** `src/lib/kargo/ty-nihai-desi.ts`: kargodayken gelen desi yok sayılır · nihai desi teslimden sonra yazılır · o zamana kadar tahmin ÜRÜN desisiyle · desi kanalın SON beyanını izler (TY + HB içe aktarması). Bekçi `kargo-damgasi:dogrula` 67/67 · mutasyon 18/18.
**Geçmiş** `canli-tex-desi-onar.ts` (TEK_SEFERLİK, anlık görüntü + satır başına `TEX_DESI_ONARIM` izi): 50 incelendi, **40 yazıldı** (08.10 15:28–15:29Z), ikinci koşum **0**. Bu 40 satışın NET-2 toplamı **₺14.498,54 → ₺14.413,31**. Gerçekleşen kargosu (`cargoAmount`) dolu olana dokunulmadı.
**Ölçüldü 08.10 (canlı, salt okuma):** TEX satış 51 · tahmini de gerçek kargosu da boş olan **0**.
**Halil testi (canlı):** ① Satışlar → `11665736194` ara → detay: kargo firması Trendyol Express · desi **3** (eski 5) · tahmini kargo **₺93,63** (eski ₺107,98) · NET-2 **₺118,29** · ② aynı siparişi Trendyol satıcı panelinde aç → desi orada da 3 · ③ `11666523593` → desi **6** (gerçek desi büyükse yukarı da düzelir) · tahmini kargo **₺118,30** · NET-2 **₺301,12** · ④ bugün gelen, henüz teslim edilmemiş bir Trendyol Express siparişi → desi satırında 5 YAZMAZ; tahmin ürün desisiyle.

─── ② **09.10.2026 — HALİL TESTİ ④ DÜŞTÜ (kullanıcı):** «Tahmini desiler yanlış, ürünün kartındaki desi değil · `11691326264` bugün gelen sipariş, ürün kartında desi 2, sipariş kaydında tahmini desi 3.»
**Ölçüldü (canlı, salt okuma):** `11691326264` · kayıt 09.10 04:57:13Z · TEX, kargoda · `kanalKargoDesi` null (08.10 kuralı gereği) · ürün `OYU-FSP-0001` desi **2** · `cargoDesi` **3** · tahmini kargo ₺81,95 · `SIPARIS_ONAYI` (OTOMATIK_TEK_PARTI) **04:57:15Z**.
**KÖK (08.10 düzeltmemin kusuru):** ① içe aktarma yeni satışa `cargoDesi` YAZMIYOR → ② otomatik onay iki saniye sonra kârı hesaplıyor; `desiSecimi` tartım da tahmin de boş görünce **KÜRESEL ortancaya (`KURESEL_DESI_ORTANCASI = 3`)** düşüyor ve `karYenidenYaz` o 3'ü `cargoDesi`ye YAZIYOR → ③ ürün desisiyle tahmin bloğu yalnız `tahminiKargo` BOŞKEN koşuyor; tahmin artık dolu → **hiç koşmuyor**. Ürün desisiyle tahmin sözü hiçbir yeni siparişte tutmuyor.
**İKİNCİ KUSUR (şemadaki alan da bir iddiadır):** `cargoDesi` «ürün bazlı tahmin, hiç değişmez» diye beyanlı (`kargo-tartim-tazele.ts:31`) ama `karYenidenYaz` her yeniden hesapta üstüne `desiSecimi` sonucunu (tartım ya da küresel) yazıyor → `11666523593`: kart 4, kayıt 6.
**Öneri (onay bekliyor):** ① satış sisteme ilk yazıldığında `cargoDesi` = Σ ürün desisi × adet (`urunDesisiToplami`; bilinmiyorsa null) · ② `karYenidenYaz` `cargoDesi`nin üstüne yazmasın (hesap tartım öncelikli kalır, yalnız tahmin korunur) · ③ geçmişte etkilenen satışlar önce SAYILIR (salt okuma); onarım sayı görülüp onay alındıktan sonra, anlık görüntüyle.
─── ③ **09.10.2026 — MEKANİZMA YAZILDI (kullanıcı «düzelt»).** ⚠ Kök düzeltmesi: tahmini KARGO TUTARI doğruydu (`11691326264` ₺81,95 = ürün desisi 2 ile, `kargoTartimGeldiTazele`); yanlış olan yalnız `cargoDesi` alanıydı ve onu `satisKarTazele` yazıyordu. Saf gövde `kargo-kaynagi.ts` `tazelemeDesileri`: **kayda** yalnız ürün tahmini (kayıttaki > Σ ürün desisi × adet > null — küresel ve tartım YAZILMAZ) · **hesaba** `desiSecimi`nin üç basamağı aynen (NET'e giren desi değişmez). `karOnizle` tarife dalı `hesapDesisi ?? cargoDesi` okur (ekranlar tek desi girmeye devam eder). Bekçiler: `kargo-kaynagi:dogrula` 43/43 (6 yeni değer testi — iki Halil vakası birebir) · `kar:dogrula` 102/102 (eski ölçüt `cargoDesi: desi.desi` hatayı SABİTLİYORDU — çevrildi, gerekçesi dosyada) · `kargo-kaynagi-mutasyon:kontrol` **22/22** (harness'e ZARARSIZ yönü ve mutasyon başına bekçi eklendi: 2 zararsız yeşil · 6 yeni K326 mutasyonu kırmızı).
**Geçmiş sayımı (canlı, salt okuma, iptalsiz 8.310 satış):** kayıt = kart **321** · kayıt boş + kart dolu **3.662** · ikisi de boş **3.423** · kayıt dolu + kart boş **142** · **kayıt = tartım (tazeleme ezmiş) 316** · **kayıt = 3, kart farklı (küresel olabilir) 373** (364'ü HB) · başka fark **73** (elle girilmiş ya da kart sonradan değişmiş — ayırt edilemez).
**[KARAR BEKLİYOR — kullanıcı]:** geçmiş `cargoDesi` onarılsın mı? Mekanizma bundan sonrasını doğru yazıyor ve bir satışın kârı yeniden tazelendiğinde boş kayıt kendiliğinden kart desisiyle dolar. ⚠ Kart desisi 26.09'da toplu güncellendi — eski satışın o günkü desisi bilinmiyor; kartla doldurmak geçmişe bugünün değerini yazar.
**Halil testi (deploy sonrası, canlı):** ① yarın gelen ilk Trendyol Express siparişini aç → detayda desi = ürün kartındaki desi (ör. kart 2 → 2, 3 DEĞİL) · tahmini kargo o desinin tarifesi · ② teslim edildikten sonra aynı sipariş → desi satırı Trendyol'un desisini gösterir (tartım), NET o desiyle · ③ `11691326264` → desi **2** (aşağıdaki ④ onarımıyla kart değerine döndü; eskisi 3).
─── ④ **09.10.2026 — GEÇMİŞ ONARILDI (kullanıcı «geçmişi temizleyerek devam» → kapsam «hatalı + boş», sonra «yaz»).** `canli-tahmin-desi-onar.ts` (TEK_SEFERLİK): ölçüt yeniden hesaplanabilir — iptalsiz · kart desisi bilinir · kayıt boş YA DA (kayıt ≠ kart VE kayıt = tartım ya da 3); «başka fark» ve kartı boş olan DOKUNULMADI. Kuru koşum ile yazım arası 2 yeni satış girdi (316→317 · 373→374, eski kural). **YAZILAN 4.353** (boş 3.662 · tartım ezmiş 317 · küresel 3 374; TY 2.985 · HB 1.358 · Amazon 5 · Depo 5) · 200'lük parçalar, her parça tek işlem · satır başına `TAHMIN_DESI_ONARIM` izi · anlık görüntü yazımdan önce (geri okundu). **Doğrulama (veriyle, izle değil):** desisi plana uymayan **0** · NET-2 / tahmini / gerçekleşen kargo / tartımı değişen **0** · yeniden ölçümde kalan **0**. Kâr tazelenmedi (NET'e giren desi tartım öncelikli, değişmedi). ⚠ Bedeli beyan: eski satışa bugünün kart desisi yazıldı (kart 26.09'da toplu güncellenmişti). Geri alma: `--geri` (yalnız değeri hâlâ bizim yazdığımız olan satış).
─── ⑤ **10.10.2026 — HALİL TESTİ YİNE DÜŞTÜ: `11693359539` kart 5 · kayıt «3 — tahmini» (kargo ₺136,92 = 5 desi parası, DOĞRU).** **Ölçüldü:** sipariş 09.10 18:18'de doğdu; `tahminiKargo` 114,10 `URUN_DESISI` 5 ile (iz `KARGO_TAHMIN_TARTIMLA_TAZELE`) — para doğru, yanlış olan yalnız `cargoDesi` = 3 (küresel ortanca). **Kök: kod değil, YAYIN BOŞLUĞU.** Düzeltme (`1de1cceb`, 09.10 09:28) GitHub'a gitti ama Vercel üretimi `f520dbb`de (08.10 22:35) kaldı; `b63ec03` 10.10 gecesi ELLE yayımlanana kadar ~28 saat siparişleri ESKİ kod işledi (birincil çekim cron-job.org → Vercel uçları; operasyon klonu yalnız saatlik yedek ve yeni koddaydı). Eski kod `desiSecimi` sonucunu (`cargoDesi` boşken 3) kayda yazıyordu. **Onarım:** aynı betik (`canli-tahmin-desi-onar.ts`, 09.10 onayıyla kurulan) yeniden koştu: **19 satış** (TY 12 · HB 7 · küresel-3 10 · tartım ezmiş 9), anlık görüntü `Desktop/deneme-yedekleri/tahmin-desi-oncesi-20261010.json`, NET/kargo/tartım değişen **0**, yeniden ölçümde kalan 0; `11693359539` → 5. ⚠ **AÇIK:** Vercel'in 09.10'da main'i neden kendiliğinden yayımlamadığı bilinmiyor (9670b2d kendiliğinden yayımlandı). Yayın boşluğunu görünür kılacak bir kontrol yok — canlıdaki sürüm ile main ucunun farkı hiçbir yerde kırmızı yanmıyor. **Halil testi:** Satışlar → `11693359539` → «Toplam desi» **5 — tahmini** · kargo −₺136,92 (değişmedi) · ürün kartı desi 5; bundan sonra gelen ilk TEX siparişinde kayıt = kart desisi.

─── **15.10.2026 — ①② GEÇTİ** (kullanıcı «ok»: `11693359539` desi 5 tahmini · kargo −₺136,92 · `11691326264` desi 2). **Açık:** ③ yeni Trendyol Express siparişinde detay desisi = kart desisi · ④ teslimden sonra tartım desisi — olaya bağlı.
---

## 🔶 K366 — BUYBOX FİYAT KURALI (ÖNERİ · ONAYLI / OTOMATİK) · 27.10.2026 · [AÇIK — ADIM 1 GEÇTİ; ADIM 3 (otomatik) YAYINDA, Halil testi bekliyor; ② HB kampanya düzeltmesi YAZILDI 27.10, yayın bekliyor]

**Açılış:** «yeni büyük iş açılmaz» kuralına kullanıcı kararıyla İSTİSNA (27.10.2026: «bu şekilde başla»). Tasarım `docs/buybox-fiyat-kurali-tasarimi.md`.
**Kural (kullanıcı):** Buybox bizdeyse 2. satıcının bir adım altına YÜKSELT (fark zaten adımdan küçükse dokunma — düşürme yok) · kaybedilmişse Buybox'ın bir adım altı, marj (NET-2 / satış fiyatı) en az %6 değilse fiyatı düşürme · tek satıcıysak dokunma · yükseltme komisyon dilimi yüzünden NET-2'yi düşürüyorsa yapma. Genel ayar: marj %6 · adım ₺50 · maliyet stoktaki EN DÜŞÜK alış (seçilebilir: en düşük / ortalama / en yüksek, hepsi elde kalan stoktan) · mod ONAYLI. Ürüne ayrı değer kullanıcı değiştirene kadar kalır; genel değişince ayrı değeri olmayanlar yeniye geçer. Kargo: ürünün o kanalda TEK BAŞINA satıldığı son siparişte ödenen; yoksa ürün desisi + tarife; desi de yoksa satırda «Desi bekliyor».
**Adım 1 (yazıldı, yayında DEĞİL):** saf kural `src/lib/buybox-kural.ts` · okuma `buybox-kural-verisi.ts` · «Fiyatla» penceresinde önerilen fiyat + gerekçe + «kutuya yaz» (göndermez; Kaydet → onay aynen) · pencerede «Bu ürünün kuralını değiştir» · başlıkta «Fiyat kuralı» (genel ayar, `ayar.yaz`) · satırda «Desi bekliyor» rozeti (ürün kartına götürür). Fiyat kutusunun maliyeti de ürünün tercihine bağlandı (varsayılan en düşük → bugünkü rakamlar değişmez). Mod seçimi bu adımda AÇILMADI (otomatik gönderim yokken «otomatik» düğmesi tutulamayacak söz olurdu).
**Bekçi:** `buybox-kural:dogrula` 8 bölüm · mutasyon 17/17 (zararsız yeşil; kural kapıları · maliyet tercihi · tek başına kargo · pencere/satır aynı ölçüt · öneri göndermez · izin). `buybox-fiyat:dogrula`da iki ölçüt GÜNCELLENDİ (maliyet artık tercihe göre; telefon notu iki uyarı taşıyor) — gerekçe dosyada.
**Migration:** `20261027120000_buybox_fiyat_kurali` — Company'ye 5 varsayılanlı kolon + `BuyboxKurali` tablosu; veri yazmaz/silmez. Kullanıcı onayladı (27.10); canlıda KOŞTU 27.10 (damga commit'i), yayın `042ccfde` (Vercel READY, `canli:yetki` 34/34).
**Adım 2 Halil testi GEÇTİ (kullanıcı 27.10: «Bu testler ok»)** — genel kural %9/₺10/en düşük kaydedildi; Mario Kart'ta pencere 2.'nin ₺10 altını önerdi; sonuç: fiyat kendiliğinden değişmez (onaylı adım), öneri «Fiyatla» penceresinde.
**Adım 3 YAZILDI (kullanıcı «tamamla», 27.10):** mod seçimi (genel + ürün) · `/api/cron/buybox-otomatik` (15 dk; yedek GitHub :07, birincil cron-job.org KULLANICI KURACAK) · `otomatikKarar` kapısı (NET-2 ≤ 0 / taban altı ASLA) · 15 dk tekrar kapısı · gönderim çekirdeği kart eylemlerinden `lib/kanal-fiyat-yaz.ts`e taşındı (davranış aynı; `kanal-yazma:dogrula` 119/119, `hb-yazma-mutasyon` 27/27) · «Son otomatik değişiklikler» + kaçan iş kırmızı · satırda «Otomatik» rozeti. Bekçi `buybox-kural:dogrula` ⑨ · mutasyon 21/21 (+ adım 1 17/17). Ölçüm: TY/HB Buybox ardışık 20–30 istekte sınır görülmedi; TY kendi fiyatı barkodla tek istek. ⚠ Açık risk (kullanıcıya soruldu): 2. satıcının fiyatı uçuk yüksekse kural fiyatı ona kadar yükseltir — tavan yok.
─── ② **HB KAMPANYA DÜZELTMESİ YAZILDI 27.10.2026 [`gelistirme`; kullanıcı «hem bir öncekini hem son adımdaki öneriyi yaz»; yayın bekliyor].** Kullanıcı bulgusu: Tefal (HBCV000053RNYF) ilan 6.389, sistem 5.622,32 gösteriyor. **Ölçüm (salt okuma, 235 stoklu HB ilanı, ilan ucu × sıralama):** sıralamadaki `originalPrice` 155 ilanda ilan fiyatı (130 HB yüzde indirimi + 25 indirimsiz) ama **kampanyalı 78 ilanda kampanya fiyatı** (`pricings.finalPrice`, borçlu «Hepsiburada %100»; 5'inde üstüne yüzde indirim) + 1 ilanda kampanya kaydı yokken ilandan ayrı (HBV000013CESA 2.999 ↔ 1.999, kaynağı bilinmiyor). 29 ilanda `priceIncreaseDisabled`. **Ödeme tabanı LİSTE — iki kanıt:** Tefal komisyonu 766,68 = 6.389 × %12; kullanıcının hakediş ekranı (sipariş 4649427687): 2.199 − 369,43 komisyon (2.199 × %16,8) − 98,39 − 15,91 − 16,58 = **1.698,69** = HB'nin ödediği net (müşteri 1.989,05'ten 1.488,74 çıkardı); tahsilat ve stopaj MÜŞTERİ fiyatından. **Düzeltme:** liste HB ilan kaydından (`hbIlanOku`, 2.240 ilan 3 istek; okunamazsa sıralama yedek + ekranda sebep) · satırda kampanya cümlesi + «Fiyat artışı kilitli» rozeti · pencere kampanyada müşteri fiyatı tahmini/hızlı aday vermez · öneri kampanyada `DOKUNMA KAMPANYA`, kilitte yükseltme `ARTIS_KAPALI` · otomatik kapı ikinci savunma: HB ilanı okunmadıysa `ILAN_YOK`, kampanya, kilitte artış gitmez. HB ödemiyorsa kâr tabanı kampanya fiyatı (bugün 0 ilan). **Canlı veriyle (yeni gövdeler, salt okuma):** 234 görünen · 79 kampanya · 78 HB öder · 29 kilit · liste YALNIZ 79'unda değişti (Tefal 5.622,32 → 6.389). Bekçi `buybox-kural:dogrula` ⑩ (10 bölüm) · mutasyon 17/17 (zararsız yeşil; ilk turda «HB %100 şartı» KAÇTI → örnekte iki borçlu vardı, tek borçlu %60 örneği eklendi). `buybox:dogrula` · `buybox-fiyat:dogrula` birer ölçüt yeni imzaya taşındı. ⚠ **Otomatik iş canlıda HİÇ koşmadı** (cron-job.org kurulmadı, GitHub yedeği 0 koşum) — 4 ürün Otomatik'te, ikisi (De'Longhi, Yui) HB kampanyasında; kullanıcıya «Onaylı'ya al, cron'u düzeltme yayına çıkınca kur» dendi. Açık (ÖLÇÜLMEDİ): pencerenin kâr hesabı stopaj ve tahsilatı hangi fiyattan alıyor — HB ikisini MÜŞTERİ fiyatından kesiyor (hakediş ekranı); ayrı kalem.

## 🔶 K365 — ADDA NOKTASIZ «ı» OLAN ÜRÜN ARAMADA BULUNMUYOR · 27.10.2026 · [AÇIK — kullanıcı kararı bekliyor]

K364 (kelime kelime ad araması, kapandı 27.10 → ARSIV) sırasında ölçüldü: adı noktasız «ı» ile kayıtlı ürünler («Braun … Multiquıck 5 Varıo») «multiquick» yazınca bulunmaz — veritabanı `utf8mb4_unicode_ci` ı ≠ i. Açılış şartı: kullanıcı kararı.

## 🔶 K363 — ALIM REHBERİ (FAZLI) + FİYAT/STOK TAKİBİ · 23.10.2026 · [AÇILDI — kullanıcı kararı; FAZ 1 YAZILDI, yayın + Halil testi bekliyor]

**Kullanıcı (23.10):** _«Bu üç özelliği sistemime almak istiyorum: alım tavsiyesi, stok sorgu, fiyat takip»_ · _«Alım rehberinin fazları olsun; ilk olarak kendi içimizden, sonrasında dışarı informasyonlara kayalım.»_ Anayasa «yeni büyük iş açılmaz» dönemi — K347 gibi KULLANICI KARARIYLA istisna. **Kaynak ölçüm (23.10, salt okuma, scratchpad betiği):** son 90 gün, ≥3 adet satan 154 aday · marj ortancası %16,5 · günlük satış ortancası 0,044 → ikisini birlikte geçen **58 ürün** (istenen 100 değil; ölçüt gevşetilmedi), 90 günde ₺162.273 NET-2 = adayların %42'si · 40'ı tükenmiş · 11'i <30 gün stok. Dosyalar `Documents\bezirga-raporlar\` (depoya girmez). Mevcut «Ürün analizi» satış ve stok eksenini AYRI gösteriyor → «hızlı + kârlı + tükendi» tek ekranda sorulamıyor (ihtiyacın kökü).
**FAZLAR (her faz öncekinin Halil testinden sonra):**
- **Faz 1 — kendi verimiz:** Ürün analizi'nde «Alım rehberi» görünümü: satış + stok tek satır (günlük satış · marj · günlük NET-2 · rafta · kaç günlük stok · son alış) · 4 liste: tükenen yıldızlar · azalan yıldızlar · fazla stok · hızlı ama kârsız · eşikler VERİDEN (ortanca), «az stok günü» kullanıcı ayarı (başlangıç 30, VARSAYIM — ölçülmedi) · dönem 30/90/180 · Excel: sayılar SAYI, kodlar METİN (ortak üreticiye sütun türü; tür verilmeyen sütun bugünkü gibi metin — mevcut indirmeler bozulmaz).
- **Faz 2 — takvim:** çeyrek/sezon + özel gün/bayram/kampanya takvimi (VERİ tablosu, migration onayı gerekecek) · «geçen yıl bu dönem» (normal hıza göre artış + o dönem stokta mıydı) · önden bildirim. ⚠ Tek yıllık geçmiş (01.08.2025'ten): «geçen yıl» RAPORDUR, tahmin değil; K212-② (mevsim sinyali yok, 11.09) geçerli.
- **Faz 3 — dış bilgi:** fiyat takibi önce RESMİ yoldan (TY satıcı API Buybox ucu — VARLIĞI VE BİZİM HESAPTA ÇALIŞTIĞI ÖLÇÜLMEDİ; HB için de bakılacak) · rakip stoğu StokSorgu «CSV indir» dosyası yüklenerek («dış kaynak» rozeti) · pazar tahmin araçlarının doğruluğu kendi gerçek satışımızla ölçülür.
- **Faz 4 — özel marka adayları:** istikrarlı talep + iyi marj + markaya bağımlı olmayan kategori (≥12 ay veri).
─── ① **FAZ 1 YAZILDI 23.10.2026 [`gelistirme`, yayın + Halil testi bekliyor].** Ayrı sayfa `/rapor/alim-rehberi` (Ürün analizi 843 satır ve onlarca bekçiye bağlı — içine gömülmedi; rakamlar AYNI gövdelerden: `satisEkseniVerisi` + `stokEkseniVerisi` + `marjYuzdesi`). Saf hesap `src/lib/rapor/alim-rehberi.ts` (birleştirme · eşikler ortancadan · 4 liste · arama · toplam), veri `alim-rehberi-verisi.ts`, Excel `/rapor/alim-rehberi/excel` (izin: `rapor.gor` + `satis.kar.gor` — `/api/disa-aktarma` DEĞİL, o `veri.aktar` ve «tümü» dökümü). Dönem Ürün analizinin türleri (Son 30 gün · Son 3 ay · Son 6 ay) — iki ekran aynı dönemde aynı adet. «Az stok» sınırı adreste (`?az=`, başlangıç 30, VARSAYIM yazılı). Menü: Fiyatlandırma ve analiz → «Alım rehberi». Ortak Excel üreticisine `SutunTuru` (tür verilmeyen sütun METİN — mevcut indirmeler değişmedi). Sözlük `AlimRehberi` (tr + en). **Bekçi** `alim-rehberi:dogrula` 39 (6 bölüm: birleştirme · eşikler · dört liste iki yakalı · arama/toplam/ayrıştırıcı · Excel hücre türü · bağlar) · mutasyon 10/10 (zararsız yeşil; ilk turda «tükenen raf ≤1» KAÇTI → örnek veride rafında tam 1 olan yıldız yoktu, Y2 raf 1 yapıldı). **Canlı veriyle (salt okuma, 23.10):** Son 3 ay (84 gün) · aday 144 · marj ortancası %16,6 · hız ortancası 0,048/gün · tükenen 39 (₺104.295 NET-2) · azalan 11 · **fazla stok 177 ürün · 737 adet · ₺1.760.431 bağlı sermaye** (eşik 168 gün) · hızlı-kârsız 54 · ~2 sn. Son 6 ay: tükenen 60 · fazla 148.
**Halil testi (yayından sonra):** Menü → Fiyatlandırma ve analiz → Alım rehberi → «Son 3 ay» · sekmeler «Tükenen yıldızlar (≈39)» · «Azalan (≈11)» · «Fazla stok (≈177)» · «Hızlı ama kârsız (≈54)» (gün içi satışla birkaç kayabilir) · eşik satırı «marj en az %16,6» civarı · bir ürünün adına tıkla → ürün sayfası · SKU yanındaki kopyala ikonu «kopyalandı» der · «Az stok» kutusuna 45 yaz → Uygula → «Azalan» sayısı artar · arama kutusuna bir ürün adı yaz → «Aramada N ürün» · «Excel indir» → dosyada adet/ciro/NET-2 sütunları SAYI (Excel'de TOPLA çalışır), barkod metin · telefonda kart görünümü.
─── ③ **FAZ 2-a «GEÇEN YIL BU DÖNEM» YAZILDI 23.10.2026 [`gelistirme`; kullanıcı onayı «evet»; Faz 1 Halil testi geçmeden KAPANMIŞ SAYILMAZ].** Alım rehberine 5. sekme. Migration YOK. Önümüzdeki 30/60/90 günün geçen yılki AYNI TAKVİM TARİHLERİ (`gecenYilPenceresi`, yarından başlar; 29 Şubat → 28 Şubat) aynı satış gövdesiyle okunur, BUGÜNÜN stoğuyla birleşir. Liste: geçen yıl ≥3 adet · kârı hesaplanmış ve pozitif · eksik (geçen yıl adet − bugün raf) > 0; sıra eksik, eşitse NET-2. Ekranda pencere + «tahmin değil hatırlatma» uyarısı (kampanya döngüsü iş sabiti) + kapsam (`TAM`/`KISMI`/`YOK` — defterin ilk satışına göre; YOK'ta boş liste «bakılamadı» der, «temiz» değil). Excel aynı listeyi indirir, sütunlar «Geçen yıl …»/«Eksik». Bekçi `alim-rehberi:dogrula` 58 (7. bölüm 17 kontrol) · mutasyon 15/15 kırmızı + zararsız yeşil. **Canlı (salt okuma, 23.10):** 30 gün → geçen yıl 24.10–22.11.2025 · kapsam TAM · 57 ürün · geçen yıl 312 adet · ₺100.890 NET-2 · **eksik 309** (başta Baby Yoda 18 · Philips MG5940 13 · OneBlade QP220 12); 60 gün → 134 ürün, eksik 823; 90 gün → 201 ürün, eksik 1.357. İlk soğuk çağrı ~5 sn, sonrası ~1,5 sn. Sırada: 2-b özel gün takvimi (MIGRATION — ayrı onay), 2-c önceden haber.
─── ④ **FAZ 2-b ÖZEL GÜN TAKVİMİ YAZILDI 24.10.2026 [`gelistirme`; kullanıcı kararları: iki tür birlikte · listeyi sistem hazırlar kullanıcı onaylar · Mart–Haziran 2025 düşük satış GERÇEK; Faz 1/2-a Halil testi geçmeden KAPANMIŞ SAYILMAZ].** **Migration** `20261024120000_ozel_gun_takvimi` (iki yeni tablo `OzelGun` · `OzelGunTarihi`, mevcut tabloya dokunmaz) — kullanıcı onayıyla yerelde + **canlıda KOŞTU 24.10** (damga 80). **Ölçüm (canlı, salt okuma):** 28.11.2025 Black Friday 48 sipariş (geçmişin zirvesi, normal ~17) · 11.11.2025 35 · Anneler Günü 2026 haftasında sıçrama YOK → önem koda gömülmedi, ekran «normalin kaç katı» yazar. Alımlar fiilen Ekim 2025'te başlıyor; en yoğun alım günleri aday olarak listeye. **Kod:** saf `lib/ozel-gun/ozel-gun.ts` (tarih kapıları · geçen yılki karşılık = aynı günün önceki tarih satırı · yaklaşanlar 90 gün, sürenler dahil, pasif hariç · çarpan = pencere ÷ önceki 28 gün · satış günü listesi (tek günde 1 adet de girer) · alım listesi) · yazma `ozel-gun-yaz.ts` (her yazım iz `OZEL_GUN_*`; geçmişi olan gün silinmez, pasife alınır) · okuma `ozel-gun-verisi.ts` · ekran `/ayarlar/ozel-gunler` (Ayarlar grubunda «Özel günler») · Alım rehberi 6. sekme «Özel günler» (`ozel-gun-sekmesi.tsx`, Excel YOK — adres elle yazılırsa 400 + sebep) · yedeğe iki tablo · sözlük `OzelGun` + `AlimRehberi` (tr + en) · el kitabı. **Bekçi** `ozel-gun:dogrula` 57 (7 bölüm) · mutasyon 26/26 (zararsız yeşil; ilk turda «karşılık başka günden seçilir» KAÇTI → örnek verideki başka günün tarihi iki Black Friday'in arasında değildi, düzeltildi). `alim-rehberi:dogrula` iki ölçütü yeni yazılışa taşındı (sekme sayısı tek gövdeden · uyarı koşulu `oz ? null : gy`). **İlk liste** `scripts/canli-ozel-gun-ilk-liste.ts` (TEK_SEFERLIK, kuru koşum varsayılan): 14 gün · 27 tarih — kullanıcı «Türkiye'yi baz al»: Black Friday = Kasım'ın son Cuması; bayramlar Diyanet dini günler sayfasından (2025·2026·2027, altısı birebir), okul açılışı MEB duyurularından (08.09.2025 · 14.09.2026) → satış günlerinin hepsi doğrulanmış; yalnız 5 alım adayı adsız ve «doğrulanacak» («Alım adayı: …»). Push'ta `yetki:dogrula` eylemlerin izni ortak yardımcıda sorduğunu yakaladı → izin her eylemin kendi gövdesine taşındı, `ozel-gun:dogrula` ölçütü her eylemi ayrı sayar (58). **[YAZILMADI — kullanıcı onayı bekliyor.]** Sırada: yayın («yayınla») → liste yazımı → Halil testi → 2-c önceden haber. **[GÜNCEL 24.10: ana dala yayımlandı (`52547945`, Vercel HAZIR, `canli:yetki` yeşil) · ilk liste canlıya YAZILDI (14 gün · 27 tarih) · kullanıcı «ekle»: Öğretmenler Günü (24.11) + Kadınlar Günü (08.03), 2025–2027, ölçüm: toplam satışı büyütmüyor, ürün karmasını değiştiriyor → canlıda 16 gün · 33 tarih (`95e88889`) · kullanıcı ekran görüntüsü «mobil uyumu problemli»: kart başlığı `flex-1` (taban 0) yüzünden kelime kelime eziliyordu → telefonda başlık üstte, düğmeler altta (`1d2e3180`, yayın bekliyor).]**
─── ⑤ **FAZ 2-c ÖNCEDEN HABER YAZILDI 24.10.2026 [`gelistirme`; kullanıcı kararları: 30 gün önce · iki tür de; Faz 1/2-a/2-b Halil testi geçmeden KAPANMIŞ SAYILMAZ].** Migration YOK. Çana NÖTR satır `ozelGunYaklasiyor` (kaçırılan fırsat — rozeti şişirmez; izin `satis.kar.gor`): 30 gün içinde başlayan (sürenler dahil) VE geçen yılki karşılığı olan aktif günlerden listesi DOLU ilk gün → «11.11 · 18 gün kaldı · geçen yıl satılıp bugün eksik 20 ürün» / alım kampanyasında «geçen kampanyada N üründen alım yapılmıştı»; öteki adaylar «(+N özel gün daha)» (seçici ölçüt kaybedeni yazar). Satır rehberin özel gün sekmesini O GÜN SEÇİLİ açar (`ozelGunRehberAdresi`, adres sahibinden). **Sayı = liste:** çan rehberle AYNI `ozelGunDetayi`ni AYNI stok gövdesiyle (`rehberStoku`, rehber de artık bunu çağırıyor) çağırır. `ONCEDEN_HABER_GUN = 30` VARSAYIM (alım+kargo süresi ölçülmedi) — çan satırı bunu yazar. Uyarı tipine isteğe bağlı `adres` + `degiskenler` (yalnız BAŞLIK metnine; eylem metni parametresiz kaldı — `uyari:dogrula` sözleşmesi yakaladı). Günlük özete bağlam satırı. Aday yoksa ağır okuma yok; varken ölçüldü ~0,7 sn (soğuk 1,3–2,4 sn), çan sayfayı bekletmez. **Bekçi** `ozel-gun:dogrula` 75 (8. bölüm 17 kontrol: aday sınırı iki yakalı · adres · tanım · kural adres/değişken/sıfır · aynı gövde · boş aday atlanır · erken dönüş · sözlük değişken kümesi ölçümle aynı) · mutasyon 18/18 (zararsız yeşil). **Canlı (salt okuma, 24.10):** çan «11.11 · 18 gün kaldı · 20 ürün», rehber aynı günü açınca 20 satır ✓.
**[YAYIMLANDI 24.10: `main` `728c43fc`, Vercel HAZIR, bezirga.com bağlı, `canli:yetki` yeşil · HALİL TESTİ GEÇTİ 24.10 — kullanıcı canlıda dört maddeyi denedi: «bu tamam» (çan satırı · 11.11 seçili açılış, sayı = liste · rozet artmadı · telefonda özel gün kartı). ⚠ Faz 1 / 2-a / 2-b'nin kendi Halil testleri hâlâ açık; 2-c onlar geçmeden KAPANMIŞ SAYILMAZ.]**
**Halil testi (yayından sonra):** üst çubukta çan → «Bilgi» bölümünde gri satır «11.11 · N gün kaldı · geçen yıl satılıp bugün eksik N ürün» → dokun → Alım rehberi «Özel günler» sekmesi 11.11 seçili açılır, listedeki ürün sayısı çandaki sayıyla AYNI · kırmızı rozet sayısı bu satır yüzünden ARTMAZ · telefonda satır okunur.
─── ⑥ **FAZ 2-d ALIM FİYATI HAFIZASI YAZILDI 24.10.2026 [`gelistirme`, yayın + Halil testi bekliyor; kullanıcı kararları: formda «en ucuz + normal + son» · sekme «satılan + farkı büyük»].** Migration YOK. Kaynak `PurchaseItem.unitCostAmount` (faturadaki birim = formda yazılanın kendisi); kıyasa yalnız KDV dahil · kargo dahil · gümrüksüz · aynı para birimi · bedava olmayan kalem girer, öteki SAYILIR ve yazar (canlı 24.10: 2.461 gerçek kalemin hepsi KDV+kargo dahil, TRY; 31 iptal alım dışarıda; taslak yok). Saf `lib/alim-fiyat-hafizasi.ts` (en ucuz — eşitse en yeni · normal = ortanca · son = en yeni tarih · fark %) · veri `alim-fiyat-hafizasi-verisi.ts` (taslak/iptal hariç, düzenlenen alım kendi geçmişine karışmaz). **Form:** fiyat kutusunun altında «9 alış · en ucuz … (tarih) · normal … · son … (tarih)» + «yazdığın fiyat en ucuzdan %X yukarıda/aşağıda»; renk NÖTR, fiyat DOLDURULMAZ, kayıt engellenmez; fatura KDV hariç/kargo ayrı/gümrüklüyse yazılan kıyaslanmaz, nedeni yazar; okuma hatası söylenir. Eylem `fiyatHafizasiEylemi` (izin `alim.yaz` kendi gövdesinde). **Rehber 7. sekme «Kampanyada iyi aldıkların»:** dönemde satılan · ≥2 farklı günde alınmış · son alış en ucuzdan pahalı; sıra fark, eşitse çok satan; en ucuz/son TARİHLİ + normal; toplam ürün·satılan·raf; Excel yok (adres elle → 400 + neden). **Bekçi** `alim-fiyat-hafizasi:dogrula` 51 (6 bölüm; ⑤ «şüphe üretmez · engellemez · doldurmaz» = anayasadaki «iki tarihli maliyet» açılış şartının bekçisi) · mutasyon 26/26 (zararsız yeşil; iki «yanlış yanma» yönü dahil; ilk turda «bedava kapısı» KAÇTI → örnek bedava kalemin fiyatı 0'dı, «fiyat > 0» kapısına da takılıyordu; fiyatı dolu bedava örneği eklendi). `alim-rehberi:dogrula` ve `ozel-gun:dogrula`da üç ölçüt yeni yazılışa taşındı (`oz || ia`, sekme sayısı). **Canlı (salt okuma, 24.10):** son 30 gün 28 ürün · son 3 ay 61 · son 6 ay 88. ⚠ **AÇIK SORU (kullanıcıya):** listenin başında OneBlade «+%3.762» — en ucuz ₺27,16 kupon alışı (doğrulanmış GERÇEK, 19.08 vakası), normal ₺1.049; sıralamayı tek uç değer domine ediyor. Karaca Bakexl ₺4.009 ↔ normal ₺10.720 de bakılmamış uç. Seçenekler kullanıcıya soruldu.
**[YAYIMLANDI 24.10: `main` `c5e09d37`, Vercel HAZIR, `canli:yetki` yeşil.]** ─── **CARİ FİYAT (24.10.2026, kullanıcı: «bunlarda kupon fiyatlar değil cari fiyatlar olsun» → seçenek «cari fiyat kutusu ekle»):** sistem kupon öncesi fiyatı HİÇ tutmuyordu (kasa gerçeği, 19.08) — uydurulmadı. **Migration** `20261024180000_alim_cari_fiyat` (`PurchaseItem.cariFiyatAmount DECIMAL(18,4) NULL`, boş sütun) kullanıcı onayıyla yerelde + **canlıda KOŞTU 24.10**. Formda kupon kutusunun altında isteğe bağlı «Cari fiyat (kuponsuz)» (bedava kalemde yok); sunucu: pozitif sayı, ödenenden DÜŞÜK olamaz; okunamayan metin sessizce düşmez (`cariFiyatGonderimi` — `NaN` JSON'da `null` olurdu); üç yazım yolu da yazar, düzenleme geri verir, detay masaüstü+telefonda «cari …» yazar. ⛔ MALİYETE GİRMEZ (defter damgası · `yeniMaliyet` · `maliyetDegisti` cariye bakmaz — bekçi ölçütü + «yanlış yanma» mutasyonu). Hafıza `kiyasFiyati = cari ?? ödenen`; satır «N alışta kupon yerine cari fiyat» yazar. Bekçi 69 (7 bölüm, ②b cari) · cari mutasyonları 13/13 (ilk turda «en ucuz ödenenle» KAÇTI → en ucuz alışın kendisi kuponlu örnek eklendi). **Kullanıcının işi:** OneBlade (14.08.2026, ₺27,16) ve Karaca Bakexl (15.12.2025, ₺4.009,69) alımlarını düzenleyip o günün cari fiyatını girmek — sistem tahmin etmez.
**Halil testi (yayından sonra):** Alımlar → Yeni alım → OneBlade'i (axcali2295) ekle → fiyat kutusunun altında «9 alış · en ucuz 27,16 TL (14.08.2026) · normal 1.049 TL · son 1.049 TL (22.08.2026)» → fiyata 1100 yaz → «en ucuz alıştan … yukarıda» satırı gri · fiyat kutusu kendiliğinden dolmaz · kaydetmeden çık. Alım rehberi → «Kampanyada iyi aldıkların» → Son 3 ay ≈61 ürün; satırda en ucuz/son tarihli, Excel düğmesi yok · telefonda kart görünümü.
_(Fikir aşaması, 24.10 — aşağıdaki gerekçe yerinde bırakıldı:)_ **ALIM FİYATI HAFIZASI [KOMUT DEĞİL, FİKİR; kullanıcı önerisi, ayrıntı kararı 2-c'den sonra].** Kullanıcı: _«Fiyat indirimleri oluyor. Bu ürünü önceki partide şu kadara almışsın, sonra şu kadara, ama kampanyada iyi almışsın — takip etsek.»_ **Ölçüm (canlı, salt okuma, TRY, taslak/iptal/bedava hariç):** 2.456 alım kalemi · 858 ürün · ≥2 farklı günde alınan **219** · aynı ürünün en ucuz–en pahalı farkı ortanca **%16,4** (p25 %5 · p75 %34 · p90 %53) · son alışı en ucuz alışından %10+ pahalı **87 ürün**. ⚠ İş sabiti «fiyatın yönü yoktur» geçerli: fark HATA/ŞÜPHE üretmez, yalnız HATIRLATIR (iki tarihli maliyeti karşılaştıran ilk kod → anayasadaki açılış şartı: bekçisi o gün yazılır). Uç değer tuzağı: OneBlade kuponla ₺27 (en ucuz hedef olamaz — kupon/bedava hariç, her fiyat TARİHİYLE); Karaca Bakexl ₺4.010 ↔ ₺11.999 (kampanya mı birim/toplam karışıklığı mı — önce bakılır). Öneri: alım formunda «en ucuz şu tarihte X, son Y» satırı (engel değil) + rehberde «Kampanyada iyi aldıkların» sekmesi.
─── ⑧ **FAZ 3-a BUYBOX DURUMU + PİYASA FİYATI YAZILDI 25.10.2026 [`gelistirme`, yayın + Halil testi bekliyor; kullanıcı kararları: «3'ü yapalım» · odak «her ikisi de» · TY POST için «dar istisna aç»].** Migration YOK, hiçbir şey KAYDEDİLMEZ (her açılışta canlı fotoğraf; geçmiş/alarm Faz 3-b — tüketicisi doğunca). **Kaynak ölçümü (25.10, salt okuma):** resmî uçlar ikisi de bizim hesapta ÇALIŞIYOR — TY `POST …/products/buybox-information` (≤10 barkod; buyboxPrice · buyboxOrder · 2./3. fiyat · hasMultipleSeller; rakip ADI ve STOĞU YOK) · HB `GET listing-external/buybox-orders/merchantid/{id}?skuList=` (≤10, 11+ → 400; o üründeki BÜTÜN satıcılar: sıra · ad · indirimli fiyat · liste fiyatı · kargo süresi · puan; stok YOK). Kendi tarayıcımız YOK (⛔ maddesi geçerli). Rakip stoğu hiçbir resmî uçta yok → StokSorgu dosyası yolu açık. **Güvenlik:** `scripts/ty/buybox.ts` tek okuma-POST dosyası; `api:dogrula` → `OKUMA_POST_BEYANLI` (yazıcı listesine KONMADI): tek POST · başka fiil yok · tek fetch · hedef beyanlı uç · gövde yalnız `{ barcodes }` · prisma yok. HB ucu GET (`UCLAR.buyboxSiralama`, `HB_BUYBOX_PARTI`). **Ekran** `/rapor/buybox` (menü Fiyatlandırma → «Buybox durumu», izin `rapor.gor`): kanal TY/HB · sekmeler kaybedilen (Buybox'a en yakın önce) · bizde · görünmüyor/sorgulanamadı · hepsi · denetim sayıları ayrı · sebepler yazılır · HB'de satıcı listesi açılır · satır ürün kartına götürür (fiyat buradan DEĞİŞMEZ). TY bizim fiyat = onaylı listedeki `priceSeenByCustomer` (100 varyantın 15'inde satış fiyatından farklı). **Rehber:** «Piyasa fiyatını getir» İSTEK ÜZERİNE (`?piyasa=1`, taşınan parametreye girmez), ekrandaki listenin ilk 100 ürünü, «TY … · HB …» sütunu; özel gün sekmesinde yok. **Bekçi** `buybox:dogrula` 56 (6 bölüm) · mutasyon 25/25 (zararsız iki yeşil; API kapısı: başka uç · fazla gövde alanı · ikinci POST · PUT kırmızı) — ilk koşuda GERÇEK HATA yakaladı: `toLocaleLowerCase("tr")` «AXCALI»yı «axcalı» yapıyordu, ayarda «Axcali» yazılsa kendi mağazamız bulunamazdı → `saticiAnahtari` (i/ı/İ bağımsız). **Canlı (salt okuma, 25.10):** TY 209 stoklu ilan → Buybox bizde 11 · kaybedilen 166 · görünmüyor 32 · sorgulanamadı 0 (~3,7 sn) · HB 205 → bizde 19 · kaybedilen 173 · görünmüyor 13 (~0,9 sn) · rehber «iyi aldıkların» 61 ürün piyasa 0,8 sn, ⚠ doluluk TY 24/61 · HB 25/61 (kalanının ilanı kapalı/stoksuz olabilir — ÖLÇÜLMEDİ).
**Halil testi (yayından sonra):** Menü → Fiyatlandırma ve analiz → Buybox durumu → Trendyol: «İncelenen ≈209 · Buybox bizde ≈11 · Kaybedilen ≈166» (gün içinde kayar) · bir satırın fiyatını Trendyol'da ürün sayfasıyla göz göze kıyasla · Hepsiburada'ya geç → bir satırda «Satıcılar (N)» aç, HB ürün sayfasındaki satıcı listesiyle kıyasla · «Ürün kartı» bağlantısı karta gider · Alım rehberi → «Kampanyada iyi aldıkların» → «Piyasa fiyatını getir» → «TY … · HB …» sütunu · başka sekmeye geçince sütun kapanır · telefonda iki ekran.
─── ⑦ **AYRI BULGU — ÇAN İZİN SÜZGECİ ÜÇ İZNE BAKIYOR 24.10.2026 [YAZILMADI].** `uyari/topla.ts` sonunda süzgeç yalnız `satis.kar.gor` · `destek.yonet` · `veri.aktar`ı soruyor, öteki izinlerde `return true`: `ayar.yaz` (TY kategori · gece turu · yayın boşluğu), `kanalsku.yaz` (KDV uyuşmazlığı), `iade.gor` (iade sayacı) uyarıları izni olmayana da görünür → dokununca 404. Bugün tek kullanıcı, etkisi yok; çok kullanıcıda depocu teknik uyarı görür. Çare: süzgeç `UYARI_IZINLERI`'ndeki HER izni sorsun (izin listesi tanımdan türetilsin, elle değil).
─── ② **RAKİP STOK DENEMESİ 23.10.2026 [ERTELENDİ — kullanıcı kararı: «önce alım rehberi bitsin, stok ve fiyat takibi ondan sonra»].** Kullanıcı başka bir Claude oturumundan Trendyol vitrin ucuna giden bir adaptör getirdi (`bezirga-rakip-stok.zip`, sonra `rakip-izleme.patch`: 2 tablo + 15 dk otomatik ölçüm + bildirim). Yerelde, commit edilmeden denendi: **uç adresi ÖLÜ** — `public.trendyol.com` ve yedeği `public-mdc.trendyol.com` DNS'te YOK (NXDOMAIN; `www.trendyol.com` çözülüyor). Adaptör hatayı yalnız `TypeError` diye basıyordu (`e.cause` yutuluyor). Yama aynı ölü adresi taşıyordu, UYGULANMADI; ayrıca: `rakip.gor` izni izinler.ts/seed'e yazılmamış · bildirim linki var olmayan `/rakip-stok/…` ekranına · metinler koda gömülü · rota yetki kapısı TODO · «stok 4 beklenir» ölçülmemiş iddia. Deneme dosyaları ve `server-only` paketi SİLİNDİ (depoda iz yok). **Açılış sırası:** ① kullanıcı Chrome DevTools'tan (Türkiye sayfası, F12 → Network → Fetch/XHR → `productDetail`) gerçek adresi bulur → ② tek ürün yerelde ölçülür, Trendyol sayfasıyla karşılaştırılır → ③ hukuki karar → ④ yamadan alınacak parçalar seçilir (`olcum-karar.ts` alarm/satış tahmini mantığı iyi). Yedek yol: StokSorgu dışa aktarım dosyası (Trendyol'a bizden istek yok).
─── ⑨ **Faz 3-b — Buybox geçmişi (saatlik grafik + kazanma oranı)** · 25.10.2026 · [CANLIDA `6725b4e5` — HALİL TESTİ GEÇTİ 25.10.2026 (kullanıcı «test tamam»); MİMAR ONAYI BEKLİYOR]. Migration canlıda koştu (25.10). İlk ölçüm 25.10 14:43: TY 208 · bizde 15 · rakipli 14/176 — HB 204 · bizde 21 · rakipli 18/188. cron-job.org işi kuruldu. Sonradan: grafik «Grafiği göster» düğmesiyle istenince açılır; ilk ölçümden önceki dilim «kaçırma» sayılmaz. Kullanıcı kararı: «gün içindeki Buybox aldığım sayıları grafik hâline getir, istatistik olarak tut» → saatte bir · sayılar + yalnız durumu DEĞİŞEN ürün. İki tablo (`BuyboxOlcumu` · `BuyboxDegisimi`, migration `20261025120000_buybox_istatistigi`). Uç `/api/cron/buybox-olcum` (sır kapısı, kanala yazmaz, çift tetik: aynı saat diliminde ölçüm varsa atlar — ilk tasarım «45 dk» idi, yedek :35'te yazınca birincil :00'ı kilitlediği canlı ilk ölçümde görülüp çevrildi, hepsi sorgulanamadıysa YAZMAZ). Tetik: **birincil cron-job.org :00 — kullanıcının kurması gerek** · yedek GitHub `buybox-olcum.yml` :35. Ekran: `/rapor/buybox` üstünde Bugün/7/30 gün grafikleri + kazanma oranı (rakipli ürünlerde, Melontik «9/120» örneği). Bekçi `buybox-istatistik:dogrula` 46 kontrol, 16 mutasyon (1 zararsız yeşil, 15 kırmızı). **Açık:** `BuyboxDegisimi` yazılıyor ama henüz ekranı yok — tüketicisi «Buybox'ı kaybettin» uyarısı (sonraki adım).
─── ⑩ **Faz 3-c — Buybox ekranında fiyat kutusu** · 25.10.2026 · [① CANLIDA `fc00428c` 25.10 — kullanıcı ekranda TY hesabı + onay + zarar kapısı + HB hesabı (Anker ₺365,68 = ölçümle kuruşuna) gördü · ② CANLIDA `b1f47936` · ③ YAZILDI, `gelistirme`]. Kutu Buybox fiyatıyla dolu; «Hesapla» zemini sunucudan alır (tek varyant × tek kanal; sayfa açılışında 200 zemin kurulmaz), sonra tarayıcıda kartla aynı motor. Kargo: ürünün desisi + ürünün son satışındaki firma, yoksa **kanalın en sık firması** (ölçüldü 25.10: son 30 günde TY 250 satışın 4'ünde, HB 157'nin 0'ında firma kayıtlı — API çekimi firma yazmıyor). «Kaydet» YALNIZ TY + YALNIZ fiyat; sunucu kârı yeniden hesaplar, zarar/bilinmeyen kâr → onay kutusu + `ZARARINA_FIYAT_ONAYI` izi; gönderim kartın `tyStokFiyatGonder`i. Bekçi `buybox-fiyat:dogrula` 37 kontrol, 17 mutasyon (1 zararsız yeşil). **Yan bulgu düzeltildi:** ürün kartının fiyat denemesi kesintileri kendi süzgeciyle alıyordu ve TY ₺13,19 (`PER_PACKAGE`) düşmüyordu → kart TY kârını ₺13,19 fazla gösteriyordu; zemin ortak gövdeye bağlandı, `kar:dogrula` elle listeden desen yasağına çevrildi (3 mutasyon). **Açık:** kartın denemesi hâlâ kargo HARİÇ (kutu dahil) — iki ekran kargoda farklı, beyanlı. ─── ② **HB gönderimi + ekran düzeni 25.10.2026** (kullanıcı: «Hepsiburada'ya neden gönderemiyoruz» · «frontend kısmı zayıf» → seçimler «sağda fiyat sütunu» · «hesap düğmeyle kalsın»). Kaydet artık TY + HB (kartın `hbStokFiyatGonder`i, yalnız fiyat; sonuç ilan geri okunarak — kartın HB hüküm metinleri); `YALNIZ_TRENDYOL` kalktı, gerekçesi eylem başlığında; iz kanal adını gönderilen kanaldan yazar. Tablo: fiyat kendi sütununda (en sağ, yalnız kâr görme izniyle) · durum/fark renkli rozet (`durumTonu` · `farkTonu`) · **kaybedilmiş ama pahalı değiliz → sarı + «fiyat dışı ölçüt» notu** (Anker HB ₺2.299 = ₺2.299, 2./3 satıcı vakası) · hızlı doldurma: Buybox −1 ₺ / Buybox / (bizdeyse) 2. fiyat −1 ₺ — yalnız kutuya yazar, hesabı açar, göndermez. Telefon: rozet renkleri + not + kutu kartın altında (eskiden `truncate` alanın içindeydi). Bekçi 57 kontrol (7 bölüm) · mutasyon 23/23 (2 zararsız yeşil).
② CANLIDA `b1f47936` 26.10 — kullanıcı: «çok düzensiz, Satışlar sayfasını referans al» (Fiyat sütunu dar kaldı, hızlı düğmeler komşu satıra taştı, not sütundan taştı) + **hata:** HB sekmesinde kutu Anker'de 2.299 yerine 2.099 gösteriyordu — kutu yalnız ürünle anahtarlıydı, TY'den HB'ye geçişte aynı ürünün TY değeri/zemini kaldı. ─── ③ **Satışlar düzeni 26.10.2026** (seçim «eylem düğmesi + pencere»): tablo Satışlar gibi — küçük resim + kısaltılmış ad + kodlar · «Bizim / Buybox» iki satırlı · durum/fark `DurumRozeti` · «Eylemler» sütunu: **Fiyatla** (pencere, açılınca hesap kendiliğinden; üç kâr kutusu; Kaydet → aynı pencerede onay adımı) + Ürün kartı. Pencere KANAL+ürünle anahtarlı, kapanınca sıfırlanır. Telefon: `ListeKarti` görsel + «not» (yeni isteğe bağlı alan) + aynı eylemler. Bekçiler güncellendi (kart bağlantısı sayısı ölçütü tek `eylemler()`e çevrildi, gerekçesi dosyada) · mutasyon 16/16 (2 zararsız yeşil).
**Halil testi ③ (yayından sonra):** Buybox durumu → Hepsiburada → Anker A2566 satırı tek hizada: solda küçük resim + ad, «Biz ₺2.299,00 / Buybox ₺2.299,00 · Bi Şey Lazım», kırmızı «2. / 3 satıcı» + sarı «₺0,00 · %0» + «Pahalı değiliz — fiyat dışı ölçüt», en sağda iki ikon · hesap makinesi ikonuna bas → pencere «Fiyatla — Hepsiburada», kutuda **2.299** (2.099 DEĞİL), üç kutu: bu fiyatta / bizim / Buybox ≈ +₺365,68 · «Buybox −1 ₺» → ilk kutu yeniden hesaplanır · «Kaydet» → aynı pencerede «Hepsiburada'da ₺2.299,00 → ₺2.298,00» → «Evet, gönder» → «Hepsiburada'da görüldü, tamam» (istemezsen «Geri»/kapat) · Trendyol sekmesine geç, aynı ürünü aç: kutu Trendyol Buybox fiyatıyla gelir · telefonda kart: resim, kutucuklar, sarı not, altta «Fiyatla» ve «Ürün kartı».
④ **HB KENDİ İNDİRİMİ + «2. fiyat»** · 26.10.2026 · [YAZILDI, `gelistirme`]. Kullanıcı: «HB 2.170'i 1.887,90'a indirmiş ama bana 2.170'ten ödeyecek, komisyon da liste fiyatından … liste fiyatından ne kadar indirmemiz gerek ona bakacağız». **Ölçüldü** (canlı, salt okuma, `scripts/hb-indirim-olcum.ts`): sıralamadaki `originalPrice` = ilana gönderdiğimiz fiyat (12/12) · bizim 195 satırın 154'ünde HB indirimi (%15 · %13 · %10 · %20) · aynı üründe liste 11.649–20.000 arası satıcıların hepsinde %13,00 → **ürün başına YÜZDE**, sabit tutar değil. Yapılan: pencerede kutu LİSTE fiyatı (ilana giden; kâr ondan) + «Müşteri ₺X görür (%13)» · hızlı düğmeler Buybox'ı alacak müşteri fiyatını veren liste fiyatını yazar (Emsan: Buybox 1.882,68 → liste **2.164**; eskiden 1.882,68 öneriyordu — gönderilseydi müşteri ~1.638 görürdü) · «Bizim fiyatta» ve onaydaki eski fiyat liste fiyatı · listede «₺1.887,90 (liste ₺2.170,00)». **«2. fiyat»** HB'de artık TY gibi sıralamada 2. satıcı (eskiden kaybedilmişte bizden hemen sonraki — kullanıcı «bu fiyat ne»). Bilinmeyen: kampanya biterse oran değişir — oran her açılışta sıralamadan okunur, ekranda yazar. TY'de aynı ayrım (`priceSeenByCustomer` ≠ `salePrice`, 25.10 ölçümü 15/100) DOKUNULMADI — **KAPANDI 26.10.2026, kullanıcı cevabı:** «Trendyol Hepsiburada gibi değil; bizim gördüğümüz ile müşterinin gördüğü aynı.» TY'de liste/müşteri ayrımı YOK, ekran müşteri fiyatıyla hesaplamaya devam eder; bu kalem yeniden açılmaz (açılış şartı: TY ödemesinin müşteri fiyatından farklı tabana yapıldığı bir hakediş satırı). Bekçi `buybox-fiyat:dogrula` ⑧ (77 kontrol) + `buybox:dogrula` ölçütü gerekçesiyle çevrildi; 16 mutasyon (2 zararsız yeşil · 13 kırmızı · 1 eşdeğer: yukarı yuvarlama düzeltme döngüsüyle aynı sonuca iner; döngüyü kaldıran kırmızı).
**Halil testi ④ (yayından sonra):** Buybox durumu → Hepsiburada → Emsan Közde Türk Kahve Makinesi → «Biz» satırında «₺1.887,90 (liste ₺2.170,00)» · hesap makinesi → kutu başlığı «Yeni liste fiyatı», kutuda **2.164,00**, altında «Müşteri ₺1.882,68 görür … (%13,0)» · «Bizim fiyatta» kutusu ₺2.170,00 (altında müşteri ₺1.887,90) ve artık zarar DEĞİL · «Buybox −1 ₺» → kutu ~2.162,85, müşteri ≤ ₺1.881,68 · Kaydet → onayda eski ₺2.170,00 → yeni + müşteri satırı (göndermeden «Geri» ile çıkılabilir) · Trendyol sekmesi eskisi gibi (müşteri satırı yok) · telefonda kart.
─── (eski satır) **Faz 3-c — Buybox ekranında fiyat kutusu** · [KOMUT — kullanıcı istedi 25.10, sıra 3-b'den sonra]. Melontik örneği: satırda bizim fiyat + Buybox fiyatı yanında kâr/zarar rozeti · elle fiyat + «Hesapla» → NET/oran · «Kaydet» → «emin misiniz» → Trendyol'a yalnız fiyat (mevcut `tyStokFiyatGonder`, izli). Kararlar (25.10): **maliyet = RAFTA DURAN partilerin en düşüğü** (stoku bitmiş alış girmez; kullanıcı: «şu an stoku olmayan en düşük fiyat geliyor, yanıltıyor» — o yer bulunup aynı kurala bağlanacak) · zarar ettiren fiyat: kırmızı uyarı + onay kutusu + iz. Komisyon/kargo kart motorundan (iki ekran aynı rakam).
⛔ **Kendi tarayıcımız (TY/HB sayfalarını robotla okumak) bu kalemde YOK:** TY sözleşmesinin robotla taramayı yasakladığına dair ikincil kaynak var (resmi metin doğrulanmadı) ve risk AXCALI satıcı hesabına düşer. Açılırsa ayrı kullanıcı kararı + tercihen hukukçu görüşüyle.

---

## 🔶 K362 — STOK KİLİDİ: EŞZAMANLI İKİ TÜKETİM AYNI PARTİYİ YİYEMEZ · 23.10.2026 · [YAZILDI — `gelistirme`, yayın bekliyor]

**Kullanıcı kararı «başla»** (çok kullanıcıya hazırlık; risk bugün de var — TY/HB/N11 çekimleri arka planda, kullanıcı aynı anda elle giriş yapabiliyor). **Ölçüldü (yerel, kilitsiz kod):** iki işlem tek adetlik partiden İKİSİ DE düştü → ledger −1, hata yok. **Kod** `src/lib/stok.ts`: yeni giriş `tuketilecekPartiler(Toplu)` — ① ürün satırı `FOR UPDATE` (kimliğe göre sıralı; aynı ürün bekler, farklı ürün beklemez) ② partiler ve tüketimler KİLİTLİ OKUMA (`LOCK IN SHARE MODE`). ⚠ İkinci adım ŞART, ölçüldü: kilit var ama tüketimler düz okununca yarış SÜRÜYOR (InnoDB işlem başı fotoğrafı). `acikPartiler` yalnız gösterim (kilitsiz, beklemez). **İlk tasarım çürüdü:** «işlem içinden çağrıldıysa kendiliğinden kilitle» denendi — işlem istemcisi `$transaction` taşımaz sanıldı, K359 uzantısından türeyen istemci TAŞIYOR → kilitli yol hiç çalışmadı, test yakaladı. Açık ad + desen yasağına geçildi. **Bağlanan 8 yol:** satış · onay çekirdeği · iade değişim + geri dönen · stok düzeltme · iade bildirimi · sayım yazımı · iade geri alma (yazım yolu `kilitli=true`). **Bekçi** `stok-kilidi:dogrula` 13 (gerçek veritabanında iki işlem aynı anda; ① tek tüketim ② farklı ürün beklemez ③ ekran beklemez ④ kilitli = kilitsiz sonuç (sınırlı/sınırsız) ⑥ beklerken gelen yeni parti görülür ⑤ desen yasağı: işlemde `acikPartiler(tx…)` yok, kilitli çağrı ≥ 8) · MariaDB 10.11 (canlı motoru, `axcali_kilit_testi`) üzerinde de 13/13 ve kilitsiz hâlde kırmızı. Mutasyon 12/12 (zararsız yeşil · ürün kilidi yok · giriş düz okuma · tüketim düz okuma · küresel kilit · işaret · satış kilitsiz · iade geri alma kilitsiz). `fifo-sinir` bekçisi yeni adı da tarar (yoksa bütün satış yollarını görmezdi) + kilitli okumanın `<` sınırı ölçülür (mutasyon 3/3); `rma` ölçütü ve `aktarilan-siparis` mutasyon çapaları yeni ada taşındı.
⚠ **Açık kalan:** işlem DIŞINDA plan kurup sonra yazan üç yol (satış adedi düzenleme · kalem kaldırma geri alma · iptal geri alma) kapsamda DEĞİL — plan kilitten önce okunuyor; seyrek elle işlemler. Kapanış: planı işlem içinde yeniden kurmak (ayrı paket).
⚠ **K303 dalına taşınırken:** ham SQL firma süzgecinden geçmez → `companyId` koşulu eklenecek (dal bekçisi ham SQL'de firma ister).
**Halil testi:** gözle görülen bir ekran değişmedi. Günlük akış (satış girişi · sipariş onayı · iade · sayım) eskisi gibi çalışmalı; «Stok yok» uyarısı yalnız gerçekten stok yokken çıkmalı. Ertesi gün `npm run canli:defter-ayrismasi` sapan **0**.

---

## 🟢 K361 — axcali2783 PARTİ BAĞI: STOK EKRANI 0, PARTİ TAKİBİ 1 · 23.10.2026 · [KOŞTU — kullanıcı «düzeltelim»]

**Bulundu:** çok kullanıcı konuşmasında koşulan `canli:defter-ayrismasi` 1.813 varyantta 1 sapan verdi — `axcali2783` (Erkek Bakım Seti MG7950/15): ledger 0 · FIFO 1. **Sebep eşzamanlı satış DEĞİL** (hareket geçmişi salt okumayla izlendi): 03.09 «listeye-hizala-2» onarımı `4747680294`'ün adet-0 kaleminin fazladan düşümünü +1 ile geri aldı (`q67dgh`) ve «raf sayıldı, mal fiziki değil» diye −1 ile kapattı (`8t8cis`); ikisi de eski alım partisine (`jk0bc9`) bağlanmıştı → FIFO +1'i yeni parti sayıp kapamayı eski partiye yazdı. **Onarım (metadata, miktar/para değişmedi):** `q67dgh` kaynak → boş · `8t8cis` kaynak → `q67dgh`. Betik `scripts/canli-axcali2783-parti-bagi-onar.ts` (TEK_SEFERLIK, iki kimliğe kilitli, kuru koşum → yazım, beklenen eski bağ değilse durur, `--geri-al` var) · iz `PARTI_BAGI_ONARIM` (eski/yeni bağ). **Ölçüldü:** ledger 0 · FIFO 0 · `canli:defter-ayrismasi` 1.813/1.813 temiz, sapan **0**. Kâr değişmedi (q67dgh'yi tüketen satış yok).
⚠ **Açık kalan (çok kullanıcı):** satış/alım stok düşümünde satır kilidi YOK (`satis.ts:328` `acikPartiler` kilitsiz okur) — eşzamanlı iki satış aynı partiyi tüketebilir; bu vakanın sebebi o değildi ama risk duruyor. Önlem ayrı karar.

---

## 🔶 K360 — PANEL: «PARANIN DAĞILIMI» KALAN NET-2 = ÜST KART · 22.10.2026 · [YAYINDA 23.10 · HALİL TESTİ GEÇTİ 23.10.2026 — kullanıcı ekranı: kart ₺111.342,11 = Kalan NET-2 ₺111.342,11 · iade satırı −₺4.222,52 · «bir sonrakine geçelim»]

**Kullanıcı (ekran görüntüsü, «bu ay»):** «Bu iki rakam aynı olmalı değil mi?» — kart NET-2 **₺111.203,88**, dağılım «Kalan NET-2» **₺115.426,39**. **Kök:** kart = satış NET-2 + hesaplanmış iade NET-2 (`panel.ts`, iade satışın gününe), dağılım yalnız satış NET-2'si. **Ölçüldü (canlı, salt okuma):** Ekim'in 10 iadesi, NET-2 etkisi **−₺4.222,52** (ekran farkı 4.222,51 — kuruş yuvarlaması). **Kod** `src/app/panel-bi.tsx`: kartla AYNI iade kümesi (satışın günü · kanal · `IADE_GECERLI` · para birimi · yalnız CALCULATED) → yeni satır «İadeler (NET-2 etkisi)» (`/iadeler`e gider, sıfırken de çizilir) · Kalan NET-2 = satış + iade. Sözlük `PanelBi.iadeEtkisi` (tr + en). Bekçi `panel:dogrula` 969 (+4); mutasyon 6/6 (zararsız yeşil · kalan iadesiz · etiket sıfırken gizli · tutar çizilmiyor · hesaplanmamış iade giriyor · kanal süzgeci düştü).
**Halil testi (yayından sonra):** Panel → «Bu ay» → üstteki NET-2 kartı ile aşağıdaki «Paranın dağılımı» → «Kalan NET-2» AYNI rakam · aradaki satır «İadeler (NET-2 etkisi)» ≈ **−₺4.222,52** (o güne yeni iade gelmediyse) · satıra tıklayınca İadeler ekranı açılır.

---

## 🔶 K325 — HB KARGOSU HAKEDİŞTEN: GERÇEK KESİNTİ DEFTERE · 07.10.2026 · [TY GELECEK ÖDEME — HALİL TESTİ GEÇTİ 22.10.2026 (kullanıcı «tamam», çift kesinti düzeltmesi sonrası) · AÇIK: ⑦ HB hizmet bedeli/stopaj/ödeme gideri gerçek kesintiye — YAZILDI 22.10, yayın + 146 eski satış onayı bekliyor]

**Kullanıcı kararı 07.10.2026:** «Esas olan hakedişte kesilen kargo.»
**Yazım** `canli-hakedis-kargo-yaz.ts`: HB hakediş dosyalarındaki KARGO kesintisi **÷1,20** (KDV hariç) → `cargoAmount` (gerçekleşen). **550 sipariş** yazıldı (07.10 18:25–18:36Z) · tahmini kargo yerinde KALDI (yan yana okunur) · **84 çok satırlı sipariş HÜKÜM YOK** (bir siparişte birden çok kargo satırı → hangisinin bu satışa ait olduğu ayırt edilemedi; yazılmadı) · anlık görüntü + satır başına `HAKEDIS_KARGO_YAZIM` izi (eski/yeni kargo, eski NET-2) · ikinci koşum **0**.
**Halil testi (canlı):** ① Satışlar → `4063301553` → kargo **₺94,00 (gerçekleşen)**, yanında tahmin ₺89,92 · NET-2 **₺317,30** (eski ₺321,38) · ② `4346564169` → kargo **₺78,50**, tahmin ₺108,91 · NET-2 **₺442,66** (eski ₺412,25 — gerçek kargo tahminden düşükse NET yukarı çıkar) · ③ HB hakediş Excel'inde `4063301553` KARGO satırı **₺112,80** (= 94 × 1,20) olmalı.

─── ② **09.10.2026 — HALİL TESTİ DÜŞTÜ (kullanıcı: «Hepsiburada hakedişte görünen rakamla bizde görünen rakamlar tutmuyor»).** ⚠ İlk okumamda geçti saymıştım (yalnız kargonun ÷1,20 tutmasına baktım) — kullanıcı düzeltti; testin hükmü kullanıcınındır.
**Ölçüldü (canlı, salt okuma — kâr kaydı `SaleFee` ↔ hakediş `SettlementItem`, satır satır):**

    4063301553   hakediş   bizim kâr kaydı
      KARGO        112,80     112,80   ✓
      KOMİSYON     176,22     176,22   ✓
      STOPAJ         8,16       8,16   ✓
      ÖDEME GİDERİ   7,84       7,83   kuruş yuvarlaması
      HİZMET BEDELİ  YOK       12,60   ✗
    4346564169   (sipariş tutarı 3.566,50 + kampanya indirimi +398,50 = 3.965)
      KARGO         94,20      94,20   ✓
      KOMİSYON     856,44     856,44   ✓
      STOPAJ        29,72      33,04   ✗  HB matrahı 3.566,50 · bizimki 3.965
      ÖDEME GİDERİ  28,54      31,72   ✗  aynı taban farkı
      HİZMET BEDELİ  YOK       12,60   ✗

**Üç ayrı şey:** ① **test tarifim yanlış tabandaydı** — ekran kargoyu KDV DAHİL gösteriyor (112,80 / 94,20), tarif KDV hariç (94,00 / 78,50) yazıyordu (anayasa: «para rakamı tabanıyla birlikte yazılır»; kayıt doğru, tarif yanlış). ② **hizmet bedeli:** iki siparişte de hakediş kesmiyor, motor ₺12,60 düşüyor — bilinen konu (20.08 ölçümü: 99 siparişin 14'ünde kesilmiş; koşul bulunamadığı için kural beyanla duruyor). ③ **YENİ BULGU — kampanyalı sipariş:** HB kampanya indirimini ayrı satırda ödüyor ve stopaj + ödeme giderini İNDİRİMLİ tutardan alıyor; motor indirimsiz tutardan alıyor → bu siparişte ₺6,50 fazla kesinti.
**[KOMUT bekliyor — kullanıcı onayı]:** ② ve ③ için bütün HB hakediş satırlarında ölçüm (hizmet bedelinin koşulu · kampanyalı siparişte taban); kural ancak sayılar görüldükten sonra değişir.
─── ③ **13.10.2026 — ÖLÇÜM KOŞTU (kullanıcı «1 olsun»; canlı, salt okuma; `scripts/tmp/hb-hizmet-kosul.ts` · `hb-kesinti-kiyas.ts` · `hb-mukerrer*.ts`).**
**A) Hizmet bedelinin koşulu BULUNAMADI:** 655 siparişin 42'sinde kesilmiş; satış ayı · vade ayı · kargo firması · tutar dilimi · kampanya · kargo satırı · adet · desi — hiçbiri ayırmıyor (hepsi %5–8 bandında). Kural yazılamaz → ayırt edici kaynak hakedişin kendisi.
**B) YENİ HATA — HAKEDİŞ İÇE AKTARMASI MÜKERRER:** HB aynı kesintiyi önce fatura no **«.»** ile, birkaç gün sonra gerçek fatura no ile (`HD4…`) veriyor; anahtar `rowKey = externalId|orderNo|tür` olduğu için ikincisi YENİ satır sayılıyor. Aynı (sipariş · tür · tutar) çoklu satır: komisyon 92 sipariş ₺57.715 · kampanya 63 ₺30.702 · kargo 96 ₺14.436 · tahsilat 92 ₺2.771 · hizmet 3. Örnek `4168771298`: «.» partisi 2026-08-07→09-21, `HD42026000493963` partisi 08-12→09-26. Etki: hakediş ekranının bekleyen/ödenen grupları bu siparişlerde yanlış. Kâr kaydı ETKİLENMEDİ: 07.10 kargo yazımı çok satırlı 84 siparişte «hüküm yok» deyip durmuştu (doğru davranış).
**C) Kesinti kıyası (mükerrersiz · kesinti satırları gelmiş 611 sipariş; iadeli 23 ve kesintisi gelmemiş 39 dışarıda — olay ufku):** hizmet bedeli tutan 33 · biz fazla 576 · **+₺7.256** · stopaj tutan 213 · fazla 397 · **+₺2.357** (₺2.127'si kampanyalı) · ödeme gideri tutan 220 · fazla 388 · **+₺1.714** (kampanyalı ₺1.727) · komisyon tutan 586 · fazla 15 · eksik 10 · +₺1.436. Toplam ≈ **₺12.800 NET-2 olduğundan DÜŞÜK** (sipariş başına ~₺21, hep aynı yönde). ⚠ İlk koşumda kanal süzgeci unutulmuş (TY satışları girmişti) ve mükerrerler ayıklanmamıştı → «komisyon −₺37.118» yanlış okumaydı; aşıldı, geçerli olan bu satır.
**[KOMUT bekliyor — kullanıcı kararı]:** ① mükerrer anahtar düzeltmesi + mevcut fazla satırların temizliği (silme → önizleme + onay) · ② «esas olan hakedişte kesilen» kuralını hizmet bedeli · stopaj · ödeme giderine genişletmek (satışta tahmin, hakediş gelince gerçek) · ③ geçmiş 611 sipariş (kuru koşum → onay).
─── ④ **13.10.2026 — MÜKERRER: KULLANICI KANITI + KOD (kullanıcı «evet», teker teker: önce HB).** Kullanıcı: «geçmiş ödemeler tutuyor, gelecek ödemeler tutmuyor» — HB paneli 20.10 Salı (hak ediş dönemi 14–20 Eki) **₺75.970,90**, ekran **₺70.282,67 · 235 kalem**. Ölçüldü: aynı küme mükerrersiz **197 kalem · ₺75.970,90 = HB paneli, kuruşuna**; fark tamamen «.» kopyaları. Geçmiş ödemeler tutuyor çünkü «.» satırlarının HİÇBİRİ ödenmiş değil (349/349). **Kod:** `src/lib/hakedis/gecici-fatura.ts` — saf karar `geciciFaturaKarari` (gerçek no + ödenmemiş «.» eşi → TERFİ · «.» + gerçek eşi → ATLA · aksi YENİ; eş = sipariş · HAM tip · tutar kuruşuna) + temizlik ölçütü `geciciKopyaMi` (aynı eşleşme — iki yerde iki ölçüt yok); `scripts/canli-hb-hakedis-cekim.ts` «yeni» satırları bu karardan geçirir (DB + aynı çekimdeki gerçek numaralılar), terfi satır satır `HB_HAKEDIS_GECICI_TERFI` iziyle. Bekçi `hakedis:dogrula` 209 (+17, yeni bölüm, sayaç 12); elle mutasyon 7/7. **Temizlik betiği** `scripts/canli-hb-hakedis-gecici-temizle.ts` (TEK_SEFERLIK · `--anlik` zorunlu · satır satır · tam içerik ize). **Kuru koşum (canlı):** 349 «.» · **348 kopya** (94 sipariş: kargo 93 · tahsilat 92 · komisyon 92 · kampanya 63 · …) · eşi olmayan 1 KALIR · 8 partinin toplamı kalan satırlardan yeniden hesaplanır (biri tamamen kopya: `2026-08-16→09-30`, 4 satır → boş) · **DENETİM 20.10: önce 70.282,67 → sonra 75.970,90 = HB paneli ✓**. ~~**[KOMUT bekliyor — kullanıcı onayı: temizlik `--yaz`]**~~ → **KOŞTU 13.10.2026** (kullanıcı «güvenli temizle, bir aksilik durumunda geri çağıralım»): betiğe `--geri-al` kipi eklendi (anlık görüntüden AYNI kimlik · parti · tarih · tutarla geri yükler, parti toplamlarını döndürür, tekrar koşulabilir) ve önce YEREL kopyada TAM döngü prova edildi (`PROVA_DB_URL`): 256 sil → ikinci kuru koşum 0 → geri al 256 → ikinci geri al «zaten vardı 256» → **bit bit karşılaştırma: SettlementItem 9.654/9.654 bütün alanlar AYNI · Settlement 122/122 yalnız `updatedAt` (6)**. Canlı: kod `ad6bc9a6` yayına girdikten sonra kuru koşum aynı (348) → `--yaz` → **348 silindi · 8 parti toplamı tazelendi · iz 348 + 8 · ikinci kuru koşum 0 · 20.10 kümesi 197 kalem ₺75.970,90 = HB paneli**. ⭐ **GERİ ÇAĞIRMA DOSYASI:** `C:\Users\yapra\Documents\bezirga-geri-alma\k325-hb-gecici-kopya-oncesi-20261013.json` (348 satır + 8 parti) — komut: `npx tsx scripts/canli-hb-hakedis-gecici-temizle.ts --geri-al --anlik="<dosya>"`. **Halil testi:** Hakediş → Detay → «Gelecek ödemeler» → HB 20.10 satırı **₺75.970,90** (HB panelindeki «Toplam tahmini alacağınız» ile aynı) · sonraki HB ödemeleri de panelle tutmalı. Trendyol ayrı kalem: kopya YOK (aynı tutarlı çiftler farklı ardışık işlem no = iki adet); fark sebebi bilinmiyor, kullanıcıdan TY panel rakamı bekleniyor.
─── ⑤ **13.10.2026 — TRENDYOL GELECEK ÖDEMELER (kullanıcı «bugün yatan aynı, haftaya salıdan itibaren hatalı»; TY «Gelecek Ödeme Detay» dosyaları 15.10 · 19.10 · 22.10, `Downloads\ty`, depoya girmez).** TY ödemesi = «Satıcı Hakediş» sütununun toplamı (stopaj · kargo kesintisi · platform hizmet bedeli ayrı satır). Panel ↔ ekran: 15.10 **76.892,75 ↔ 74.783,02** · 19.10 **61.736,36 ↔ 66.745,86** · 22.10 **52.718,71 ↔ 59.266,46**. Bileşenlere ayrıldı, fark kuruşuna açıklandı: **ortak siparişlerin satış tutarları birebir**; iki sebep — **(A) ödeme günü:** `11600993042` vade 14.10 Çar → kural 12.10 Pzt; 12.10 geçti, kalem ödenmemiş, TY 15.10'a koymuş — ekran onu GEÇMİŞ bir «12.10» grubunda gösteriyordu (ayrıca `11603661929` vade 25.10 Paz 23:09 → kural 22.10, TY 22.10'a koymamış: TEK vaka; 120 günlük ödenmiş 1.066 satışta kuraldan SONRA ödenen 1, saat etkisi yok — kural değişmedi, açık not). **(B) kargo:** TY kargoyu ödemede TEK toplu satırla kesiyor (15.10 ₺4.518 · 19.10 ₺9.343 · 22.10 ₺9.331); ekran o ödemedeki siparişlerin KENDİ tahmini kargosunu düşüyor — 19.10 kesinti TY ₺10.877,95 ↔ biz ₺5.868,45. Geçmiş ödenmiş TY kayıtlarında her ödemede bir `KARGO_FATURA` · `ETICARET_STOPAJI` · `PLATFORM_HIZMET` satırı var (120 günde 41 · 40 · 39). **Kod (A):** `gelecekOdemeAnahtari` / `gelecekOdemeleriGrupla` `bugun` alır — kural günü bugünden ÖNCEYSE ilk ödeme gününe (`ilkOdemeGunuItibaren`) kayar; sayfa iki yerde verir. Canlı veriyle: 15.10 brüt **82.584,62 = TY dosyası**, ekran ₺76.818,40 ↔ TY ₺76.892,75 (kalan ₺74 kesinti tahmini); geçmiş «12.10» grubu kalktı. Bekçi `hakedis:dogrula` 216 (+7); elle mutasyon 4/5 — kaçan `<`→`<=` EŞDEĞER mutasyon (bugün ödeme günüyse ileri arama yine bugünü bulur; hiçbir girdi ayıramaz). **AÇIK (B):** TY toplu kargo kesintisinin hangi gönderileri kapsadığı `cargo-invoice/{fatura}/items` ile geçmiş faturalardan ölçülecek (salt okuma); pencere bulunursa gelecek ödemede kargo o pencereden tahmin edilir — ölçmeden model değişmez.
  ─── (B) **ÖLÇÜLDÜ 13.10.2026 (kullanıcı «başla»; salt okuma: TY `otherfinancials` + `cargo-invoice/{id}/items` GET · canlı SELECT; `scripts/tmp/ty-kargo-*.ts`).** ① Her «Kargo Fatura» ödeme gününün KENDİSİNDE kesiliyor ve **o gün parası yatan siparişlerin kargosunu** taşıyor: son 14 ödemede faturadaki siparişlerin **%96–100**'ü aynı gün ödenen siparişler. ② **Bizim kargo kaydımız (KDV dahil) TY faturasını kuruşuna tutuyor** — örn. 12.10 ₺5.658,70 = ₺5.658,70 · 08.10 ₺6.916,64 ↔ ₺6.916,89. Yani sipariş başına kargo MODELİ DOĞRU. ③ Gelecek ödemelerde bileşenler (ekran ↔ TY dosyası): 15.10 kargo ₺4.553 ↔ ₺4.518 · platform ₺435 ↔ ₺415 · stopaj ₺778 ↔ ₺759 (TUTUYOR) — ama 19.10 kargo **₺4.703 ↔ ₺9.343** · platform **₺475 ↔ ₺854** · 22.10 kargo **₺4.541 ↔ ₺9.331** · platform **₺475 ↔ ₺886** (stopaj iki tarihte de tutuyor). ④ Gerçekleşmiş TY ödemeleri (60 gün, 15 ödeme): sipariş başına kargo **₺128–162**, platform **₺12,2–13,4** — istikrarlı; TY'nin 19.10/22.10 rakamları (~₺260 · ~₺24) bunun İKİ KATI. ⚠ Tek gerçekleşmiş istisna: **23.08** ödemesi de bu düzeyde (₺262 · ₺22,07) — iki kat kesim gerçekten olabiliyor, bu yüzden «TY panelinin uzak tahmini kaba» HÜKMÜ VERİLMEDİ. **Karar: kod değişmedi.** **Doğrulama [kullanıcıda]:** ① 16–17.10'da (15.10 ödemesinden sonra) TY panelinden 19.10 «Gelecek Ödeme Detay» YENİDEN indirilir — kargo ~₺4.700'e indiyse uzak rakam TY'nin ön tahminiydi, ekran doğru; ② 19.10 ödemesi yatınca gerçekleşen kesinti ekranla kıyaslanır — gerçekten ~₺9.300 ise iki kat kesimin koşulu (23.08 vakasıyla birlikte) ayrıca ölçülür.

─── **15.10.2026 — ① GEÇTİ** (kullanıcı «ok»: HB 20.10 «Gelecek ödemeler» ₺75.970,90 = HB paneli). **Açık:** TY 16–17.10 dosyası · 19.10 ve 20.10 ödemeleri yatınca kıyas · kesinti farkları için kullanıcı kararı.
─── ⑥ **22.10.2026 — Halil testi 5.1 DÜŞTÜ, 5.2 cevaplandı (kullanıcı: iki ekran görüntüsü + TY kargo faturaları `DDF2026023663555` · `DDF2026024003379`).**
**5.2 — TY toplu kargo (13.10 açık sorusu) KAPANDI:** gerçek fatura (KDV dahil) 19.10 **₺4.824,65** · 22.10 **₺4.506,03**; ekranın tahmini ~₺4.703 · ~₺4.541 (sapma −%2,5 · +%0,8); TY'nin ön tahmini (~₺9.343 · ~₺9.331) kesilmedi → «iki kat» TY'nin ilk tahminiydi, sipariş başına kargo modelimiz DOĞRU. 23.08'deki iki kat vaka ayrı kalır (açılış şartı: tekrar görülürse).
**5.1 — 22.10 ödemesi: ekran ₺52.406,16 · TY banka ₺57.982,20 (fark ₺5.576,04). ÖLÇÜLDÜ (canlı, salt okuma, `SettlementItem`):** TY bankası = vade 22–25.10 sipariş tutarları +64.848,05 · kupon −307,79 · iade −1.005,58 · GERÇEK kesinti satırları kargo faturası −4.506,03 · stopaj −599,20 · platform −447,25 = **57.982,20 KURUŞU KURUŞUNA** (defter doğru ve tam). **KÖK — ÇİFT KESİNTİ:** grup (54 kalem) TY'nin GERÇEK kesinti satırlarını zaten içeriyordu; `gelecekOdemeleriGrupla` üstüne satışların TAHMİNİ kargo/platform/stopajını (5.576,04) da düşüyordu → 57.982,20 − 5.576,04 = 52.406,16. **Düzeltme (`gelistirme`, yayın bekliyor):** tahmin satış başına BİLEŞEN bileşen (`TahminiKesinti`); grupta gerçek satırı olan bileşenin tahmini düşülmez (`KARGO_FATURA`→kargo · `PLATFORM_HIZMET`→platform · `ETICARET_STOPAJI`→stopaj), olmayanınki düşülmeye devam eder; kesinti grup bitince hesaplanır (sıra bağımsız). Bekçi `hakedis:dogrula` 221 (+5; 22.10 vakası birebir 57.982,20); mutasyon 5/5 (zararsız yeşil · çift kesinti geri · tek gerçek satır tümünü siler · yanlış eşleme · sayfa kodu vermez). İki eski ölçüm betiği (`scripts/tmp`) yeni imzaya uyarlandı.
**Halil testi (yayından sonra):** Hakediş → Detay → «Gelecek ödemeler» → bir sonraki TY ödemesi, TY panelindeki «Bankada bekliyor» / «Gelecek Ödeme» tutarıyla birebir (özellikle TY kesinti satırları göründükten sonra — ödeme gününden önceki gece).
─── ⑦ **22.10.2026 — HB STOPAJ · ÖDEME GİDERİ · HİZMET BEDELİ HAKEDİŞTEN [YAZILDI — `gelistirme`, yayın + geçmiş onayı bekliyor]** (kullanıcı «evet» ×2: plan + 31 gün kuralı). **Zamanlama ölçüldü (canlı, salt okuma):** STOPAJ sipariş satırıyla aynı an/aynı fatura 719/719 · TAHSILAT_BEDELI ayrı fatura, en geç 30,6 gün · HIZMET_BEDELI yalnız 46 satışta, en geç 30,6 gün; 30 günden eski olup hiç gelmeyen 519. **Kural** (`src/lib/hakedis/gercek-kesinti.ts`, saf): sipariş satırı yoksa hepsi tahmin · stopaj/ödeme gideri satırı varsa GERÇEK · hizmet bedeli satırı varsa gerçek, yoksa sipariş satırı ≥31 gün → 0, arada tahmin ₺12,60 · iadeli satış (`*_IADE`/`IADE_TUTARI`) tahminde kalır · «.» satırı gerçek eşiyle ikinci kez sayılmaz · komisyon değişmedi · yeni tablo/migration YOK (gerçek tutar her hesapta `SettlementItem`dan türetilir). **Motor** `karHesapla.gercekKesintiler`: gerçek stopaj kalemlere tahmin oranında paylaşılır (toplam birebir), ödeme/hizmet kuralın yerine; `gercekKesintiKodlari` beyan edilir. `karOnizle` yalnız kanal kodu `HEPSIBURADA` için verir. **Mekanizma:** HB hakediş çekimi sonunda `hbGercekKesintiAdaylari` (kayıtlı döküm ≠ gerçek, HÂLDEN; sipariş satırı son 40 gün) → `satisKarTazele`. Bekçi `hakedis:dogrula` 245 (+24, bölüm 13); mutasyon 13/13 (zararsız yeşil · 12 bozma kırmızı: iade kapısı · sipariş kapısı · 31→30 · hizmet 0 · «.» eşi · stopaj paylaştırma/satırı · gerçek yok sayılır · fark iki yön · kanal kapısı · cron). **Kuru koşum** `npm run canli:hb-gercek-kesinti` (22.10 18:59Z): aday **663** (son 40 gün **517** — yayından sonraki ilk çekim bunları KENDİLİĞİNDEN tazeler · daha eski **146** onay bekler) · kod: ödeme gideri 526 · hizmet 507 · stopaj 459 · NET-2 **264.963,19 → 274.020,43 (+₺9.057,24)**; 40 gün içi +6.923,52 · eski +2.133,71 · hata 0. ⚠ 13.10 tahmini «≈ ₺12.800» bu ölçümle AŞILDI (o ölçüm 611 sipariş ve mükerrer temizliği öncesi kümeydi). Satır kontrolü `4117722758`: hakediş STOPAJ −198,58 · TAHSILAT −190,63 · hizmet yok → yeni döküm 198,58 · 190,63 · 0 (eski 220,66 · 211,83 · 12,60) · NET-2 1.789,51 → 1.839,76. ~~**[KOMUT bekliyor — kullanıcı onayı]:** 146 eski satışın yazımı~~ → **KOŞTU 22.10.2026 20:55Z** (kullanıcı «yaz»; `scripts/canli-hb-gercek-kesinti-yaz.ts`, TEK_SEFERLIK): kuru koşum 146 · başka kesinti/kargo oynayan (ENGELLENEN) 0 → anlık görüntü `C:\Users\yapra\Documents\bezirga-geri-alma\k325-7-hb-gercek-kesinti-oncesi-20261022.json` (146 satış) → 146 yazıldı · hata 0 · iz `HB_GERCEK_KESINTI_YAZIM` 146 · ikinci kuru koşum ESKİ **0** · bağımsız kontrol: aynı 146 satışın NET-2'si **57.130,33 → 59.264,04 (+2.133,71)**, kargo alanı oynayan 0. ⭐ **GERİ ÇAĞIRMA:** `npx tsx scripts/canli-hb-gercek-kesinti-yaz.ts --geri-al --anlik="<yukarıdaki dosya>"`. ⚠ Yazım YEREL kodla yapıldı (gerçek kesinti mantığı henüz canlıda değil): yayından önce canlı kod bu satışlardan birinin kârını başka sebeple tazelerse o satış tahmine döner; yayından sonraki ilk HB çekimi onu yeniden düzeltmez (pencere 40 gün) — kuru koşum (`canli:hb-gercek-kesinti`) yayından sonra bir kez koşulup ESKİ 0 görülür.
─── ⑧ **22.10.2026 — SATIŞ ANINDA DA DOĞRU TABAN [YAZILDI — `gelistirme`; migration CANLIDA KOŞTU]** (kullanıcı tespiti + «problemi çöz»). Kullanıcı HB «Tutar detayı»ndan buldu: stopaj ve tahsilat **müşterinin ödediği satış fiyatından** (liste − HB indirimi) kesiliyor, biz liste fiyatından hesaplıyorduk — 09.10 ③'te görülmüş, ⑦ yalnız hakediş SONRASINI düzeltmişti. Örnekler: `4117722758` liste 26.479 · indirim 2.649,90 → stopaj 198,58 (bizde 220,66) · `4168914629` liste 5.484 · indirim 659,88 → stopaj 40,20 (bizde 45,70). Komisyon ve ciro liste fiyatında DOĞRU (HB indirimi hakedişte KAMPANYA satırıyla geri ödüyor). **Kod:** `SaleItem.channelDiscountAmount` (birim, KDV dahil; migration `20261022200000_kanal_indirimi`, yalnız boş sütun ekler — canlıda koştu 22.10, sağlık ✓) · HB içe aktarma `hbDiscount`ı yazar · motor `kanalIndirimi`: stopaj ve SALE_AMOUNT matrahı `satış − indirim`, ciro/komisyon değişmez. Eski satışlarda sütun BOŞ → onları hakediş gelince ⑦ düzeltir (geri doldurma yok). Bekçi `kar:dogrula` 109 (+7, 4117722758 birebir); mutasyon 7/7 (zararsız yeşil · stopaj/ödeme tabanı geri · işaret ters · ciro fazladan indirimli · içe aktarma yazmıyor · adet çarpımı yok).
─── ⑩ **23.10.2026 — CANLI ARIZA: HB HAKEDİŞ ÇEKİMİ 22.10 AKŞAMINDAN BERİ YARIDA KESİLİYOR + HB İNDİRİMİ ESKİ SATIŞLARA HİÇ YAZILMADI [YAZILDI — `gelistirme`; yayın + iki geçmiş yazımı onay bekliyor]** (kullanıcı bulgusu: `4168914629` stopaj bizde ₺45,70, HB'de ₺40,20). ÖLÇÜLDÜ (canlı, salt okuma): ① ⑧'in `channelDiscountAmount` alanı HB'nin BÜTÜN kalemlerinde BOŞ — içe aktarma onu yalnız YENİ satışa yazıyor ve migration'dan beri yeni HB siparişi gelmedi (son: 21.10). ② `HB_HAKEDIS_CEKIM_CALISTI` kalp atışı son kez **22.10 09:39** — ⑦ yayına çıkınca tazeleme kümesi 361 satıştı, döngü 60 sn `maxDuration`ı doldurdu, Vercel kesti, döngü ARDINDAKİ kalp atışı yazılmadı; satırlar yazılıyor (`HB_HAKEDIS_API_YENI_PARTI` 23.10 09:36), kârlar tazelenmiyordu → **361 satış gerçek kesintiyle tazelenmemiş**. MEKANİZMA: `butceliTazele` (`gercek-kesinti-tazele.ts`) — uç istek başından 45 sn bütçe verir, bütçe dolunca durur, kalanı `karKalan` olarak kalp atışına yazar, sonraki koşum kalanı hâlden yeniden bulur. Bekçi `hakedis:dogrula` 250 (+asenkron ölçütler özetten ÖNCE beklenir, sayaçla kanıtlı) · mutasyon 9/9 kırmızı + zararsız yeşil. GEÇMİŞ (onay bekler): (a) 361 satışın kârını yerelde (bütçesiz) tazelemek; (b) `scripts/canli-hb-indirim-doldur.ts` kuru koşum: son 60 gün 271 aday · yazılacak 135 · HB indirimsiz 87 · fiyatı eşleşmeyen 2 · engellenen 47 (hepsi (a)'nın hizmet bedeli farkı — (a)'dan sonra yeniden koşulacak) · stopaj ₺5.150,75 → ₺4.519,93 · NET-2 +₺1.135,54.
   **[YAYINDA 70afcb7a 23.10]** · **(a) [KOŞTU 24.10.2026 — kullanıcı «ilki en doğru sonuç, yaz»]:** `canli-hb-gercek-kesinti-yaz.ts --yakin-dahil --yaz` · 361 satış yazıldı, engellenen 0, hata 0 · NET-2 ₺144.825,26 → ₺149.332,64 (**+₺4.507,37**) · anlık görüntü `Documents\bezirga-geri-alma\k325-10-gercek-kesinti-2026-10-24.json` · doğrulama kuru koşumu: aday **0**. Geri alma: aynı betik `--geri-al --anlik=`. **(b) [KOŞTU] 24.10.2026** (kullanıcı «yaz»): `canli-hb-indirim-doldur.ts --yaz` → **178** satış yazıldı · hata 0 · engellenen 2 (`4522159514` · `4266694818` — HIZMET_BEDELI de oynuyordu, dokunulmadı) · fiyatı eşleşmeyen 2 · STOPAJ 6.251,56 → 6.153,95 · NET-2 81.875,20 → 82.075,10 (**+₺199,90**) · anlık görüntü `Documents\bezirga-geri-alma\k325-8-hb-indirim-2026-10-24.json` · doğrulama kuru koşumu: yazılacak **0**. _(Önceki kuru koşum 182 / +208,06 demişti; yazım anında 178 çıktı — 4 satışlık farkın sebebi ölçülmedi.)_ Açık kalan: engellenen 2 satış elle bakılacak.
─── ⑨ **23.10.2026 — TRENDYOL STOPAJ ÖLÇÜLDÜ: SORUN YOK [KOŞTU — salt okuma, yazım yok]** (kullanıcı «trendyol stopaj ölçümüne bakalım»). TY stopajı sipariş başına değil ÖDEME BAŞINA tek satır (`ETICARET_STOPAJI`, 104 satır, hiçbiri satışa bağlı değil). Kıyas ödeme başına: o ödemedeki siparişlerin `SaleFee STOPAJ` toplamı ↔ TY satırı, 100 ödeme. HB'deki taban hatası TY'de YOK (17/40 son ödeme ham hâlde kuruşu kuruşuna). Fark çoğunlukla iade: TY iadenin stopajını ödemede düşüyor, biz `ReturnFee STOPAJ_IADE` ile (satış stopajıyla birebir) — NET-2 aynı, yalnız yer farklı. İade düşülünce 100 ödemenin 53'ü birebir. **En yeni iki «fark» ölçüm hatasıydı:** 15.10 +12,30 ve 08.10 +7,11 = 19,41 = `11571791924` (2 adet) stopajı — TY iki adedi İKİ ödemede ödemiş, betik siparişin tüm stopajını iki ödemeye de yazmış. Kalan küçük farklar (Haz–Eyl ±40 TL'ye kadar) muhtemelen aynı tür, TEK TEK AÇILMADI. Kasım–Aralık 2025 büyük eksiler (−147…−1.264/ödeme; biz < TY) — o dönemin satışlarının bir kısmı defterde olmayabilir, ÖLÇÜLMEDİ. **Karar: kod değişmez.** Betikler scratchpad'de (depoya girmedi).
**Halil testi (yayından sonraki YENİ bir kampanyalı HB satışında, hakediş gelmeden):** Satışlar → siparişi aç → stopaj = HB «Tutar detayı»ndaki **Satış fiyatı ÷ 1,2 × %1** · ödeme gideri = **Satış fiyatı × %0,8** (liste fiyatı değil).
**Halil testi (yayından sonraki ilk HB çekiminden sonra):** Satışlar → `4117722758` → kesinti dökümü: stopaj **₺198,58** · ödeme gideri **₺190,63** · hizmet bedeli **₺0** · NET-2 **₺1.839,76** · HB hakediş ekranında aynı siparişin stopaj/tahsilat satırları aynı rakamlar.
---

## 🟢 K324 — KARGO TARİFESİ KARGOYA VERİLİŞ GÜNÜNE GÖRE + TY 05.10.2026 TARİFESİ · 07.10.2026 · [CANLIDA fbd47b5 — HALİL TESTİ GEÇTİ 09.10.2026; MİMAR ONAYI BEKLİYOR]

**Kullanıcı kararı 07.10.2026:** «Kargoya veriliş tarihi.» Önceki kural sipariş günüydü (K201-4). Trendyol PDF'i: «faturalandırma gönderinin çıkış yaptığı … fiyat listesine göre».
**Ölçüm:** HB 10.09 tarife sınırını aşan 6 siparişte sipariş-günü tarifesi gerçek kesintiyle **0** kez, kargo-günü tarifesi **3** kez tuttu.
**Kural** `src/lib/kargo/tarife-tarihi.ts` `kargoTarifeTarihi`: `shippedAt ?? soldAt`. İade kargosu bunu kullanmaz (ayrı gönderi). Bekçi + 3 mutasyon.
**TY 05.10.2026 tarifesi** PDF'ten yüklendi (`canli-ty-kargo-tarifesi-yukle.ts`, konumla hizalı, **3.709 satır**). **41 siparişin** tahmini yeni kurala göre tazelendi (anlık görüntü alınarak).
**Halil testi (canlı):** ① Ayarlar → Kargo tarifesi → Trendyol kartında **05.10.2026** başlangıçlı tarife görünür · ② 4 Ekim'de sipariş verilmiş ama 5 Ekim ve sonrasında kargoya verilmiş bir Trendyol siparişi aç → tahmini kargo, 05.10 tarifesindeki o firma × o desi fiyatı + %20 KDV ile birebir.

---

## 🟢 K323 — KARGODA YAZILAN AKTARILAN SİPARİŞ STOK DÜŞMÜYORDU · 07.10.2026 · [CANLIDA dcb3455 — İLK VAKA ONAYLANDI 07.10 — HALİL TESTİ GEÇTİ 09.10.2026; MİMAR ONAYI BEKLİYOR]

**Vaka:** HB `4664334412` sisteme kargoya verilmiş olarak düştü; onay kuyruğu «KARGOLANMIŞ» diye reddetti → stok düşmedi, maliyet yok kaldı.
**Kullanıcı kararı 07.10.2026:** «Onaya girsin.»
**Düzeltme** `onay-kuyrugu.ts`: «KARGOLANMIŞ» red sebebi kalktı; ayırt edici ölçüt **stok bağı** (siparişin stoğu düşülmüş mü) — kargo damgası değil (anayasa: alanın dolu olması olayın gerçekleştiğini göstermez). Çift düşüm emniyeti aynen duruyor.
**Ölçüldü 08.10 (canlı, salt okuma):** `4664334412` onaylandı 07.10 18:06Z · stok çıkışı **−1 SALE_OUT** (varyant `194644037581`) · kâr **CALCULATED** · NET-2 **₺192,78**.
**Halil testi (canlı):** ① Satışlar → `4664334412` → onaylı, maliyet görünür, NET-2 ₺192,78 · ② Stok → `194644037581` → hareketlerde 07.10 satış çıkışı −1 · ③ sonraki «kargoda gelen» sipariş onay listesinde görünür (reddedilmez); onaylayınca stok bir kez düşer.

---

## 🟢 K322 — TRENDYOL EXPRESS KARGOSU HİÇ DÜŞMÜYORDU (44 SİPARİŞ) · 07.10.2026 · [CANLIDA f3a3aa0 — GEÇMİŞ TAZELENDİ 07.10 — HALİL TESTİ GEÇTİ 09.10.2026; MİMAR ONAYI BEKLİYOR]

**Kök:** kanalın firma adı «Trendyol Express Marketplace» eşleme haritasında yoktu → **44 sipariş** `FIRMA_BILINMIYOR` ile SESSİZCE kargosuz kaldı (NET olduğundan yüksek). Haritaya → TEX eklendi; geri dönük araca `--firma` süzgeci.
**Kural (kullanıcı 07.10.2026):** kargo = giden firmanın o desideki tarifesi × netleşen desi + KDV.
**Geçmiş:** 44 sipariş canlıda tazelendi (anlık görüntü alınarak) · NET-2 toplam **−₺4.751,27**. Desisi sonradan K326 ile ayrıca düzeltildi.
**Halil testi (canlı):** ① Satışlar → `11665736194` (Trendyol Express) → kargo satırı DOLU (boş / «firma bilinmiyor» değil) · ② Panel çanı → «kargo firması bilinmiyor» uyarısında Trendyol Express siparişi yok.

---

## 🟢 K321 — ÜRÜNLER: «STOKTA OLMAYANLARI GİZLE» · 07.10.2026 · [CANLIDA 7e81093 — HALİL TESTİ GEÇTİ 09.10.2026; MİMAR ONAYI BEKLİYOR]

**Kural:** toplam stok > 0 (stok sütunuyla AYNI ölçü, `lib/stok.ts`) · adreste `stok=var` · arama, sayfalama ve Excel AYNI gövdeden süzer (sayı = liste). Bekçi `stok-suzgeci:dogrula` + 7 mutasyon; kategori-eşleşme ve ürün-arama çapaları yeni koşula taşındı (`d6823af`, niyet aynı, 8/8).
**Halil testi (canlı, telefon + bilgisayar):** ① Ürünler → «Stokta olmayanları gizle» → stok sütunu 0 olan satır KALMAZ · üstte «Yalnız toplam stoğu 0'dan büyük ürünler listeleniyor» · adres çubuğunda `stok=var` · ② bulunan sayı düşer; 2. sayfaya geç → süzgeç durur · ③ süzgeç açıkken bir ürün ara → yalnız stoklu sonuçlar · ④ «Excel indir» → satır sayısı ekrandaki sayıyla birebir · ⑤ «Stokta olmayanlar gizli — göster» → tam liste geri gelir.

---

## 🟢 K314 — AKTARILAN SİPARİŞ: «STOK YOK» YANLIŞI · 02.10.2026 · [CANLIDA 2aa8c75 — HALİL TESTİ GEÇTİ 02.10 (kullanıcı «ok»; kayıt doğrulandı); MİMAR ONAYI BEKLİYOR]

**Kayıttan doğrulama (02.10 21:45Z onay):** SALE_OUT −1 · iş tarihi **2026-10-02T15:34Z** (sisteme düştüğü an, 23.09 DEĞİL) · kaynak parti **28.09** · birim maliyet ₺499,90 · stok 2 → **1** · kâr CALCULATED, NET-1 ₺293,55 · NET-2 ₺243,17 · satış tarihi 23.09 08:24Z korundu.

**Kullanıcı:** HB `4622097086`: müşteri 23.09'da BAŞKA bir mağazadan aldı, mağaza gönderemedi, pazaryeri siparişi bize aktardı (gönderemeyen mağaza ceza alır). Seyrek ama tekrarlıyor. Entegra mevcut stoktan düşüyor, tarihi 23.09'da bırakıyor; HB de 23.09 listesinde gösteriyor. Bizde onay «Stok yetersiz (KAM-KR-KL-01: 0/1)» dedi; stokta 2 adet var.
**Sebep (ölçüldü):** stok 28.09'da girdi (2+2, 30.09'da 2 satıldı). Onay partiyi `gunSonu(soldAt)` = 23.09 sonuna kadar arıyor (29.08 arızasının sınırı) → 28.09 görünmüyor.
**Ölçüt:** 08.09'dan beri 348 satış: kayıt − satış farkı p50 0 · p99 0,10 gün; tek aykırı 9,30 gün (bu sipariş) → eşik gedikte **1 gün**. Yalnız kanal çekimi (`enumerasyon` · `hb-` · `n11-`); Excel/elle hariç. **Kanalın ilk çekim günü hariç** (bağlantı günü toplu geçmiş çekildi: TY 26.08 → 438, HB 07.09 → 2) — gün VERİDEN (`_min.createdAt`).
**Çare** `stok.ts` `satisStokZamani`: aktarılan siparişte parti sınırı = sisteme düştüğü İstanbul gününün sonu; stok çıkışının ve sayım korumasının tarihi = sisteme düştüğü an (yoksa «28.09'da giren mal 23.09'da çıktı», geçmiş günün stoğu −1). **Satış tarihi 23.09 KALIR** (kanalın etiketi; hakediş ona bağlı). Bağlananlar: onay · onay önizlemesi · otomatik onay kuyruğu · adet düzenleme. Yeni satış girişi değişmedi (`YENİ SATIŞ:` beyanı).
**Ekran:** listede/detayda «Aktarılan sipariş · sisteme {tarih}» rozeti + detayda açıklama; stok yetmeyip bugünkü stok yetiyorsa diyalog sebebini söyler («Satış gününde stok yoktu; bugün N adet var…»).
**Bekçi** `fifo-sinir:dogrula` 46 (kabul kullanıma bağlı · mevcut satışta çıplak `gunSonu(x.soldAt)` yasak · hareket tarihi `soldAt` yasak · taban ≥4 · saf gövde değerle) · `aktarilan-siparis-mutasyon` **15/15** (ilk turda 14/15: örnek veri ilk çekim kapısını hiç çalıştırmıyordu → veri düzeltildi).
⚠ **Bedeli beyan:** ① aynı kaynak geçmişi yeniden toplu çekerse o satırlar «aktarılan» sayılır — o gün ölçüt yeniden kurulur. ② Eylül cirosu/NET-2 bu satış onaylanınca geriye doğru değişir (HB de 23.09'a yazıyor — doğru). ③ Eylül muhasebe dönemi kapatılmışsa onay dönem kapısına takılır (dönem satış tarihine bakar; değiştirilmedi).
**Halil testi (deploy sonrası):** ① Satışlar → `4622097086` ara → tarih **23.09.2026 · 11:24**, altında mavi «Aktarılan sipariş · sisteme 02.10.2026» · ② Onayla → diyalogda «0/1» YOK; parti **28.09.2026**'dan 1 adet, maliyet görünür → Onayla · ③ Stok → KAM-KR-KL-01: **2 → 1** · ④ satış detayında «Aktarım» satırı ve açıklaması · ⑤ Satış listesinde başka hiçbir satırda rozet yok.

---

## 🟢 K313 — ÜRÜN AKTİFLİĞİNİN YAZICISI YOKTU · 02.10.2026 · [CANLIDA 2aa8c75 — HALİL TESTİ GEÇTİ 02.10 (kullanıcı «ok»: pasif rozeti yok, alımda aranıyor); MİMAR ONAYI BEKLİYOR]

**Kullanıcı:** «Pasif ürünü nasıl aktif yapacağız, HBCV00006G7MR1 bu ürüne alım gireceğim giremiyorum.» Ürün: Anker Soundcore Boom 2 A3138 (siyah) — kopya DEĞİL (aktif «Boom 2 SE» A3148 başka model); 26.09 toplu «uyuyan ürün» temizliğinde (stok 0 · 90 gün satış yok · kanalda açık değil) ürün + varyant pasife alınmış.
**Kusur:** düzenleme formu yalnız VARYANT aktifliğini yazıyordu; `Product.isActive`in arayüzde yazıcısı yoktu → varyant aktif edilince alım açıldı (arama varyanta bakıyor) ama ürün listede «pasif» kaldı; etiket ve SKU önizleme ürünü göstermedi.
**Çare:** `lib/urun-aktiflik.ts` `urunAktifMi` — ürün, en az bir varyantı aktifse aktif; oluşturma ve güncelleme yazar. Bekçi `urun-aktiflik:dogrula` 6 · mutasyon 4/4.
**Veri:** kullanıcı varyantı formdan aktif etti (15:24Z); ürün onayla aktif edildi (iz `URUN_AKTIF_EDILDI`). Kalan ters tutarsızlık **4 ürün** (ürün aktif, bütün varyantları pasif — yeni kural ilk kaydetmede pasife çevirir): Disney 'Up' House `axcali2601` · Comfort 3'lü Bıçak Seti `axcali3078` · Fisher-Price Eğlen&Öğren `0887961643367` · Philips BHD500 `HBCV00000R0H0K`. ⏭ **ONAY BEKLİYOR:** dördü toplu pasife çekilsin mi (yazıcısı olmayan eski hâl)?
**Halil testi:** Ürünler → `HBCV00006G7MR1` → «pasif» rozeti YOK · Alımlar → Yeni alım → ürün aramada çıkar.

---

## 💤 K310 — PAZARYERİNDE SİSTEMDEN YENİ İLAN AÇMAK · 02.10.2026 · [İLERİDE — kullanıcı «ekle»; AÇILIŞ ŞARTI AŞAĞIDA]

**Kullanıcı sorusu:** _«Dışarıdan alım yaptığım bir ürünü pazaryerlerine programdan açabiliyor muyum?»_ — **HAYIR (bugün).**
**Bugün olan:** ürün kartı + alım · mevcut ilanla eşleştirme (`/kanal-sku`) · eşleşmiş ilana stok (tek düğme) ve fiyat (kanal başına).
**Olmayan:** ilanın KENDİSİNİ açmak (ad · kategori · kategoriye özel zorunlu özellikler · görseller · marka onayı). Kodda kanallara giden TEK yazma stok/fiyat; `kanal-yazma:dogrula` yazıcı başına TEK POST'u BİLEREK denetliyor — ilan açma ayrı bir yazma yolu ve ayrı karar ister.
**Bugünkü yol:** ilanı kanalın satıcı panelinden aç → çekim görür → `/kanal-sku`de eşleştir → stok/fiyat sistemden.
**Büyüklük:** kanal başına AYRI proje (TY kategori ağacı + özellik şeması + onay süreci; HB ve N11 kendi şemaları). Üç kanal = üç iş.
**AÇILIŞ ŞARTI:** ① tek firma oturdu (CLAUDE.md: Faz 4 sonrası yeni büyük iş açılmaz) **ve** ② ihtiyaç ÖLÇÜLDÜ — ayda kaç yeni ilan açılıyor, kanal başına kaç dakika sürüyor. Ölçülmeden yazılmaz: olmayan ihtiyaca genel çözüm yazılmaz.
⚠ SaaS notu: «kendi siteni bağla» gibi satılabilir bir özellik adayı; ama SaaS'a özel iş bugün AÇILMAZ.

---

## 🟢 K308 — KART BORCU: ALIM TUTARI TEK GÖVDE, KARGO/VERGİ EKLENMEZ · 29.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 30.09.2026; MİMAR ONAYI BEKLİYOR]

**Bulgu (ölçüm):** kart borcunu kuran dört yerin ikisi (kart borcu ekranı · panel özeti) alım tutarına `shippingAmount` +
`taxAmount` ekliyor, ikisi (nakit takvimi · geçmiş ekstre) eklemiyordu. **Kullanıcı beyanı:** «alımda sadece alım tutarı
var; kargo, vergi hepsi o tutarın içinde, kargo bedava zaten.» **Çare:** `src/lib/kart-alim-tutari.ts` — tutar = Σ birim ×
adet, kargo/vergi EKLENMEZ; dört kurucu da onu çağırıyor. **Ölçüldü (canlı):** kartlı 625 alımın 625'inde iki alan BOŞ,
hiçbir kod yazmıyor → bugün HİÇBİR rakam değişmez; ileride doğacak çift sayım kapandı.
**Bekçi:** `kart-iadesi:dogrula` 4. bölüm (kurucu kümesi TARANIR, elle çarpma ve kargo/vergi okuma yasak) · mutasyon 13/13.
**Halil testi:** Kart borcu ekranı ve Panel → kart borcu kutusu: rakamlar deploy ÖNCESİYLE birebir aynı olmalı (değişirse test düşer).

---

## 🟢 K307 — SATIŞ DETAYI: «KARGO GİRİLMEDİ» YANLIŞ UYARISI · KARGO SATIRINA TABAN + TAHMİNİ ETİKETİ · 29.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 30.09.2026; MİMAR ONAYI BEKLİYOR]

**Kullanıcı bulgusu:** satış `11653860726` — «Kargo −106,75» düşülmüş dururken aynı kutu «Kargo girilmedi, kâr kargo
DÜŞÜLMEDEN hesaplandı» diyordu. Ölçüt `cargoAmount === null` idi; o sütun yalnız GERÇEKLEŞENİ tutar, tahmin NET'e girdiği
hâlde uyarı yanıyordu. **KDV sorusu ölçüldü — ÇİFT KDV YOK:** TY kargo faturası KDV DAHİL gelir (desi 1 Aras, 15 satış:
106,76), defter ÷1,20 saklar (88,9667), motor ×1,20 geri çevirir. Tarife 88,96 (KDV hariç) × 1,20 = **106,75** — kanalın
kestiğiyle 1 kuruş (yuvarlama). **Çare:** `kargoKesintiDurumu` (kâr kaydında KARGO kesintisi yoksa «düşülmedi»; varsa
gerçekleşen/tahmini) · kargo satırı «(KDV dahil · tahmini — kanal faturası gelince kesinleşir)».
**Bekçi:** `kargo-kaynagi:dogrula` 37 (eski tek adlı import ölçütü gerekçesiyle genişletildi) · mutasyon 14/14 + zararsız yeşil.
**Halil testi:** Satışlar → `11653860726` → Kâr kutusu: sarı «Kargo girilmedi» kutusu YOK · Sipariş kesintileri «Kargo (KDV dahil
· tahmini — …) −₺106,75» · NET-1 ₺128,64 (değişmez). Kanal faturası gelmiş eski bir TY satışında «tahmini» yazmaz.

---

## 🟢 K306 — MARKALAR: ÜRÜN BEKLEMEDEN «YENİ MARKA EKLE» · 29.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 30.09.2026; MİMAR ONAYI BEKLİYOR]

**Kullanıcı bulgusu:** «Yeni ürün yükleyeceğim, marka yok diye yüklemiyor.» ÇIKMAZ: Firma SKU zorunlu, kodu marka
tablosundan; tabloya marka yalnız o markayla KAYITLI ürün varsa ya da Excel listesiyle giriyordu — yeni markanın İLK ürünü
açılamıyordu (anayasa: «şunu tanımla diyorsam, tanımlayacak ekran var mı»). **Çare:** Markalar'da «Yeni marka ekle»
(ad + 3 harf kod, boşsa öneri). Aynı marka (yazım farkı dahil) tabloda varsa yeni kayıt AÇILMAZ. İzin `ayar.yaz`.
**Ölçüldü:** `marka-kodu:dogrula` 43 (eskiyen «üç eylem» ölçütü kaynaktan sayıya taşındı) · mutasyon 20/20.
**Halil testi:** Ayarlar → Markalar → «Yeni marka ekle» → yeni markanızın adı → kod boş → Markayı ekle → «… eklendi, kodu XXX»
→ Ürünler → Yeni ürün → marka alanına aynı adı yazın → «SKU öner» → XXX'li kod gelir → kaydet.

---

## 🔴 K305 — RAPOR: SAYIM FARKI KÂR DEĞİL · ALIM İADESİ GELİR DEĞİL, KART BORCUNDAN DÜŞER · 29.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ 30.09: 1–4 GEÇTİ · 5 (kart ekstresinde −₺799,91) KULLANICI KONTROLÜ BEKLİYOR — hesap iadeyi 7 Ekim ekstresine koyuyor, test tarifi «19.09 ekstresi» diyordu; ayrıca ekstre satırı bağlantı kusuru bulundu ve düzeltildi (b0a920f)]

**Kullanıcı bulgusu (eylül raporu):** GERÇEK NET'e **+₺34.398,61** (sayım/düzeltme) ve **+₺799,91** (tazminat) eklenmiş.
**Ölçüldü:** eylül düzeltme kazancı ₺54.047,97 (8 satır: Shark ×3 ₺26.997 · Anker ×5 ₺11.995 …) − kayıp ₺19.649,36.
Kek kalıbı: 6 sipariş, -16'nın hasarlı 1 adedi stoğa HİÇ girmedi (5 giriş = 5 satış) — maliyeti kâra yansımadığı hâlde
iadesi gelir sayıldı. Alım kalemine bağlı tahsil edilmiş tazminat: **5 kayıt · ₺13.001,61**, hepsi aynı durumda.
**Kullanıcı kararı:** fire/hasar/kayıp GERÇEK NET'ten düşer; sayım farkı + fazla çıkan mal «veri düzeltmesi» — AYRI satır,
GERÇEK NET'e girmez. Alım iadesi gelir değil; alımın ORİJİNAL kartının borcundan düşer (11.09 kararıyla uyumlu: seçim yok).
**Kod:** `rapor.ts` (eski gerekçe silinmedi, çevrildi) · `lib/kart-iadesi(.ts|-veri.ts)` · kart borcu ekranı ×2 · panel özeti ·
nakit takvimi (desen: gider ekleyen her gövde iadeyi de ekler). Eskiyen ölçütler gerekçesiyle taşındı (düzeltme ×2, rapor).
**Ölçüldü:** `kart-iadesi:dogrula` 13 · `rapor:dogrula` 98 · `duzeltme:dogrula` 97 · mutasyon **9/9** (3 bekçi) · 20 bekçi yeşil.
⚠ **YAN BULGU (dokunulmadı):** kart borcunu kuran gövdeler alım tutarını FARKLI hesaplıyor — panel özeti kargo+vergiyi
ekliyor, nakit takvimi eklemiyor. Ayrı kalem.
**Halil testi:**
1. Rapor → Bu ay → GERÇEK NET formülünde **+₺34.398,61 ve +₺799,91 YOK**; yalnız «− fire» (₺4.047,00) düşer.
2. «Fire ve düzeltme» kutusunda «Veri düzeltmesi (GERÇEK NET'e girmez)» = **+₺38.445,61** (6.212 + 47.835,97 − 15.602,36).
3. Tazminat kutusunda Tefal Delibake satırı «alım iadesi · karta döndü», altında «1 alım iadesi (₺799,91) … GERÇEK NET'e girmez».
4. Kart borcu → S.ahmet Garanti → 19.09'u kapsayan ekstrede «ALM-HB-260911-16 · iade» satırı **−₺799,91**.

─── ② **30.09.2026 — TEST 5 BULGUSU: İADE TAKSİTLİ DÖNÜYOR + 4 İADE BORÇTAN HİÇ DÜŞMÜYORDU** · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR]
- **Kullanıcı ekstresi:** ₺799,91 iade **3 taksitle** dönüyor (ilk taksit 266,65). Sistem tek çekim düşüyordu. → İade artık **alımın taksit sayısına** bölünüyor; eksi tutar alımın aynası bölünüyor (−799,91 → −266,63 · −266,63 · −266,65).
  ⚠ **AÇIK SORU 1:** «alımın taksit sayısı» mı «kalan taksit sayısı» mı? Tek vakada ikisi aynı (iade ilk ekstreden önce geldi); ayıran vaka gelince ölçülür.
  ✅ **SORU 2 KAPANDI (kuruş, 30.09.2026):** banka artan kuruşu İLK taksite koyuyor (266,65 + 266,63 + 266,63). Kullanıcı: «bankaya uysun». `taksitlereBol` artık kuruşu İLK taksite koyuyor — alımda da iadede de (10.08 varsayımı «SON taksite» çevrildi, gerekçesi `kart-borcu.ts` başlığında). Bekçi `kart:dogrula` bankanın kendi rakamıyla sınıyor; mutasyon «kuruş yine son taksite» kırmızı yandı.
  ⚠ **YAN ETKİ BULUNDU VE KAPANDI (30.09.2026, kullanıcı ekranından):** kuruş taşınınca eski ödemeler eski bölmenin toplamıyla kayıtlı olduğundan **30 tam ödenmiş ekstre ₺0,01–0,30 «ödenmemiş»** göründü (toplam ₺1,66; nakit takviminde «Kredi kartı · 29 kalem −₺1,63» gecikmiş). Eski kuralla aynı ölçüm **0** verdi → artığı hesap değişikliği üretti. **Kullanıcı kararı:** ödeme, KAYIT ANINDAKİ borcun (`KartOdeme.ekstreBorcu`) tamamını karşılıyorsa ekstre kapalıdır; sonradan yeniden hesap açmaz. Bedeli beyan edildi: tam ödenmiş ekstreye sonradan eklenen unutulmuş alım da borç görünmez (banka tahsil etmişti). Kısmi · ters kayıtla sıfırlanan · snapshot'sız ödeme eski hesapla. Ödeme dönüşümü 4 kopyadan tek gövdeye (`kartinEkstreOdemeleri`) + desen yasağı. Canlı ölçüm sonrası artık **0**. `kart:dogrula` 56 · mutasyon 20/20. ✅ **01.10.2026 kullanıcı: «nakit takvimi ok»** — kuruş artığı satırı kalktı.
- **Ölçüldü (canlı, salt okuma):** kartla ödenmiş 5 alım iadesinin **4'ünün tahsil izi YOK** (K209'dan önce kapatılmışlar) → `continue` ile **sessizce** kart borcundan düşmüyordu: ALM-HB-260811-01 ₺1.111 (Hasan Akbank, 1 taksit) · ALM-HB-260817-03 ₺759,90 ve -04 ₺1.519,80 (S.ahmet Vakıf, 3 taksit) · ALM-AMZ-260904-01 ₺8.811 (Murat Garanti, 9 taksit) = **₺12.201,70**. Daha önce raporlanan «5 kayıt · ₺13.001,61» TALEP sayısıydı, borca ulaşan değil.
- **Kullanıcı kararı:** kart sahiplerinin ekstresine bakmak yerine **pazaryerinin «iade edildi» bildirim tarihi** tahsil günü sayılır (para ~2 gün içinde düşer). Tazminat ekranında kapanmış her talebin satırında «Tahsil: gg.aa.yyyy» / «Tahsil günü girilmedi» alanı; gün İZİN İÇİNE yazılır (`tahsilGunu`), sıra hâlâ iz anıyla (geçmiş güne düzeltme de kazanır). Kart borcu ve rapor AYNI günü okur. Kart borcu ekranında «N alım iadesinin tahsil günü girilmedi» kutusu, satır tazminat kaydına götürür.
  ⚠ Bilinen sapma: bildirim kesim gününe 2 günden yakınsa iade bir sonraki ekstreye kayabilir — tarih kaydırılmadı (tahmin yok).
- Bekçiler: `kart-iadesi:dogrula` 35 (iki eskiyen ölçüt gerekçesiyle güncellendi) · `tazminat:dogrula` 84 · mutasyon kart-iadesi 17/17, tazminat 11/11.
**Halil testi:**
1. Kart borcu → üstte «4 alım iadesinin tahsil günü girilmedi» kutusu, dört satır yukarıdaki tutarlarla.
2. Satıra tıkla → tazminat ekranı o alımla süzülü → satırda turuncu «Tahsil günü girilmedi» → tıkla → pazaryeri e-postasındaki tarihi seç → Kaydet → «Tahsil: …» yazar.
3. Kart borcu → kutu 3'e iner; o kartın ekstrelerinde «… · iade» satırları taksit taksit görünür (Murat Garanti ₺8.811 / 9 ≈ ₺979 her ay).
4. S.ahmet Garanti → 7 Ekim ekstresinde «ALM-HB-260911-16 · iade» **−266,65** (bankayla aynı), sonraki iki ekstrede **−266,63**'er. ✅ **01.10.2026: −266,65 görünüyor** (kullanıcı teyidi).

---

## 🟢 K304 — FİNANSMAN: SERMAYE · ORTAK/ÜÇÜNCÜ KİŞİ BORCU · BANKA KREDİSİ · 28.09.2026 · [MIGRATION CANLIDA · KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 30.09.2026; MİMAR ONAYI BEKLİYOR]

**Kullanıcı isteği 28.09:** «firmaya sermaye artırımı olarak borç girecek, nerede gösteririz» → üç tür + banka kredisi
(faizli). Görmek istenen: toplam borç/sermaye listesi + nakit takviminde giriş/çıkış.

**Şema (canlıda, `20260928120000_finansman`, yedek alındı+geri okundu):** `Finansman` (tür · kimden · para birimi) +
`FinansmanHareketi` (giriş · geri ödeme/taksit · sermayeye mahsup; vade · gerçekleşme · anapara · faiz · vergi ·
faiz gideri bağı · ters kayıt). SAF EKLEME.

**Kural** (`lib/finansman/kural.ts`, saf): ⛔ kâra dokunmaz — yalnız gerçekleşmiş taksitin faiz+vergisi GİDER olur
(kart faizi deseni). Planlı hareket bakiyeye girmez, takvimde görünür. Sermaye geri ödenmez; mahsup yalnız ortak
borcunda. Faiz HESAPLANMAZ — bankanın planı yapıştırılır (belirsiz sayı reddedilir, tek bozuk satırda hiçbiri yazılmaz).
Gerçekleşmiş hareket değiştirilmez → ters kayıt (faizi de terslenir). Kaynak yalnız hiç gerçekleşmiş hareketi yoksa silinir.
**Nakit takvimi:** ikinci giriş kaynağı `FINANSMAN` — «tek giriş kaynağı» kararının kapsamı DARALTILDI (gerekçesi
satıştan tahmin idi; bu kullanıcı beyanı), çevrilmedi. **Yetki:** yeni `finansman.yonet` (SONRADAN_DOGAN).

**Ölçüldü:** `finansman:dogrula` **49** (değer testleri + kâr motoru finansman tablosunu OKUMAZ desen yasağı, 200+ dosya) ·
`finansman-mutasyon` **14/14** · el-kitabı bölümü · i18n · tsc · lint · yetki · panel · satir-karti · yerlesim ·
liste-aramasi · mutasyon-cakisma (SIRALI beyanı).

**Halil test listesi — A) iz bırakmayan deneme (şimdi):**
1. Sol menü → Para → **Finansman** açılır; açıklamada «Buradaki hiçbir tutar gelir değildir» yazar.
2. **Yeni kaynak** → Tür: Banka kredisi · Kimden: `DENEME` · TRY → Kaynağı kaydet → kaynak sayfası açılır.
3. **Ödeme planını yapıştır** → iki satır:
   `15.10.2026 8.333,33 2.450,00 122,50` ve `15.11.2026 8.333,33 2.310,00 115,50` → «2 taksit okundu» → Planı kaydet.
   Plan kutusu: **+₺0,00 · −₺21.664,66**; iki satır «Planlı».
4. **Nakit takvimi → 30 gün** → **15.10**'da «Finansman · DENEME» **₺10.905,83** çıkacak.
5. Kaynak sayfasında **Kaynağı sil** → onay → Finansman listesi boş; nakit takviminde satır kalmaz.

**B) gerçek para girince:** Giriş «gerçekleşti» → Kalan borç = giren · ilk taksitte **Gerçekleşti** + gider kategorisi →
Kalan borç anapara kadar düşer, Giderler'de faiz+vergi satırı · yanlışsa **Ters kayıt** → eksi gider satırı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** · **kullanıcı kolaylığı: ✓** (görünür eylemler · onay diyaloğu · arama ·
toplam süzgeçle · yer tutucular «örn.»)

─── ② **DÖVİZ VE ALTIN BORÇ — ÖZELLİK OLARAK (28.09.2026)** · [MIGRATION CANLIDA · KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR]

**Kaynak:** kullanıcının arkadaşının önerisi («borcu TL'ye sabitleme, kendi biriminde tut, TL karşılığını ayrıca göster»).
Kullanıcı kararı: USD ✓ · gram altın ✓ · **firma bazında aç/kapa özellik** («herkesin ihtiyacı olmayabilir»).

**Şema (`20260928180000_finansman_birim`, yedek alındı+geri okundu):** `Finansman.birim` (TRY·EUR·USD·ALTIN_GRAM_24·
ALTIN_GRAM_22) · `FinansmanBirimFiyati` (kullanıcının girdiği TL fiyatı) · `Company.finansmanCokBirim` (varsayılan KAPALI).
⛔ **GENİŞLET → DARALT:** eski `Finansman.currency` DÜŞÜRÜLMEDİ — canlıdaki K304 kodu (nakit takvimi dahil) onu okuyordu ve
migration kod yayından önce koşar; düşürülseydi aradaki dakikalarda panel 500 verirdi. **AÇIK: bu kod canlıya çıkınca
`currency` AYRI migration'la kaldırılır** (bekçi: yeni kod onu hiçbir yerde okumuyor).
**Sistem para kuralı (TRY|EUR) DEĞİŞMEDİ** — USD/altın yalnız finansmanda; gider defteri TL/EUR konuşur.

**Kural:** borç kendi biriminde · TL karşılığı = kalan × SON GİRİLEN fiyat, «tahmini · fiyat tarihi» · fiyatı olmayan birim
toplama girmez ve ADIYLA yazılır · USD/altın taksit faizinde kullanıcı o gün ödediği TL'yi girer (sistem çevirmez) ·
özellik kapısı SUNUCUDA · kapatmak veriyi gizlemez. **Yeni ekran:** Ayarlar → Özellikler (`ayar.yaz`).

**Ölçüldü:** `finansman:dogrula` **68** · mutasyon **19/19** (+5) · yedek (3 finansman tablosu) · el kitabı · i18n · tsc · lint.

**Halil test listesi (iz bırakmaz; fiyat kaydı kalır — gerçek fiyat girin):**
1. Sol menü → **Özellikler** → «Döviz ve altın borç» **Kapalı** → **Aç** → «Özellik açıldı», rozet **Açık**.
2. **Finansman** → «Birim fiyatları» bölümü görünür → Gram altın (24 ayar) · bugün · bugünkü gerçek fiyat → Fiyatı kaydet →
   kutuda «Son fiyat ₺… · 28.09.2026».
3. **Yeni kaynak** → Borç birimi listesinde **USD · Gram altın (24 ayar) · Gram altın (22 ayar)** var → Ortaktan borç ·
   `DENEME` · Gram altın (24 ayar) → kaydet → başlıkta «Gram altın (24 ayar)» rozeti.
4. **Hareket ekle** → Giriş · tutar `100` · «gerçekleşti» İŞARETSİZ → satır «Planlı», tutar **100 gr · 24 ayar**.
5. **Kaynağı sil** → onay → liste boş.
6. **Özellikler → Kapat** → Finansman → Yeni kaynak → birim listesinde yalnız **TL · EUR**.
─── ③ **ADETLİ ALTIN (29.09.2026)** · [MIGRATION CANLIDA `20260929090000_finansman_adet_altin` · KOD YAZILDI — DEPLOY BEKLİYOR]
Kullanıcı listesi: **Çeyrek · Yarım · Tam · Cumhuriyet · Ata lira** (adet) + gram 24/22. Gremse listeden ÇIKARILDI.
Adetli altın grama çevrilmez («5 adet çeyrek»), fiyat adet başına. ENUM değerleri SONA eklendi (sıra korunur).
✅ Eski `Finansman.currency`: ① şemadan çıktı (aa549e1 canlıda) → ② sütun düşürüldü **29.09** (`20260929120000_finansman_currency_dusur`,
yedek alındı; kullanıcı onayı; canlıda 0 kayıt; düşürme sonrası canlı liste+takvim sorgusu hatasız). Genişlet→daralt KAPANDI. Bekçi 73 · mutasyon 19/19.
Test ek adımı: 3. adımda birim listesinde beş adetli altın da görünür.

**Gerçek borçta:** giriş «gerçekleşti» → Kalan borç «X gr · 24 ayar» + altında «≈ ₺… (tahmini · fiyat …)»; taksit
gerçekleşirken «faiz + verginin ödenen TL karşılığı» sorulur, Giderler'e o TL tutarı düşer.

---

## 🔶 K303 — ÇOK FİRMALI YAPI (MULTI-TENANCY) · 28.09.2026 · [⏸ DALA TAŞIMA ERTELENDİ 23.10.2026 — kullanıcı «deneme dalı biraz daha bekleyebilir»: K347–K362 `main` değişiklikleri dala taşınmadı (şart ① bilerek askıda); çok firma işine dönüldüğü gün İLK iş bu taşıma. Aynı gün izolasyon yeniden sınandı: `izolasyon` 19/19 · `firma-suzgeci` 335/335 · `oturum-firmasi` 38/38 · `giris-firmasiz` 13/13 · dört firmanın süzgeçli görünümü 9 tabloda birebir (deneme DB artık örnek verili 4 firma — Axcali kopyası yok)] · [▶ AÇILDI 03.10.2026 — YALNIZ DENEME KURULUMUNDA; AŞAMA 0–3 ✓ · 4a ✓ (dal, yerel; deneme MariaDB 10.11.14) · 4b ✓ (dal; Damisell kuruldu, iki firmada izolasyon ölçüldü; Halil testi GEÇTİ 04.10)]

⏩ **KULLANICI KARARI 05.10.2026 — CANLIYA GEÇİŞ TARİHLENDİ:** _«bence bunu da canlı sisteme al ve devam edelim»_ → seçenekler sunuldu, seçilen: **önce test, sonra geçiş.** Şart: yeni firma açılışı Halil testi (TST2, deneme `localhost:3100/bezirga`) GEÇER → ertesi sabah, satışın en az olduğu saatte planlı geçiş: tam yedek · canlının güncel kopyasında son prova (7 migration: firma_alani · firma_doldur · firma_baglanti · firma_ici_tekil · firma_zorunlu · firma_bag_kapisi · super_admin) · migration · `k303-cok-firma` → `main` · deploy · `canli:yetki` · uçtan uca kontrol. Geri dönüş yolu: geçiş öncesi tam yedekten geri yükleme (aradaki pazaryeri siparişleri yeniden çekilir). Herkesin girişi firma kodu `AXC` ister — Halil/operasyona bildirilir. 03.10 gerekçesi («çalışan firmayı riske atma») SİLİNMEDİ: risk prova + yedek + geri dönüş planıyla karşılanıyor; ① firma kartı ve ③ yük/sağlık geçişten SONRA gelir (kabul edilen bedel: ilk günlerde süper admin paneli yalnız Firmalar listesi + yeni firma).

▶ **03.10.2026 kullanıcı kararı:** «Vazgeçmedim, hedefim bu; çalışan firmayı riske atmadan daha pasif çalışan bir firmada deneyelim.» Sıra: ① deneme kurulumu (ayrı domain + boş/kopya veritabanı + `k303-cok-firma` dalı; pazaryeri anahtarı ve zamanlanmış iş YOK) → ② canlı kopyası üzerinde Aşama 2–3 → ③ sahte ikinci firma + izolasyon bekçisi → ④ (İSTEĞE BAĞLI) gerçek pasif firma (Axcali kopyası anonimleştirilmiş/silinmiş, kanala yazma kapalı başlar) → ⑤ canlı Axcali geçişi (yedek + onay). **Canlı Axcali ⑤'e kadar değişmez.**
▶ **03.10.2026 kullanıcı kararı: ikinci firma DEMO — adı «Damisell».** ③ Damisell ile yapılır; ④ zorunlu değil. Demo firmanın sınayamadığı: kendi pazaryeri mağazası olmadığı için sipariş çekme / stok gönderme onun adına denenemez (kanalların deneme ortamı araştırılmadı). Yan fayda: tanıtım sayfasındaki «kendi rakamlarınızla görün» için örnek verili demo giriş — açılırsa ekranda «örnek veri» yazar.
▶ **03.10.2026 kullanıcı kararı: deneme kurulumu YEREL** («canlıda veritabanı hakkım yok, yerel kullansın») — Vercel/domain gerekmiyor.
**İLERLEME (03.10.2026, hepsi `k303-cok-firma` dalında, YEREL — GitHub'a gönderilmedi: dalda canlıda koşmamış migration var, push kapısı haklı olarak durdurur):**
· **① Deneme kurulumu ✓** — `Desktop\axcali-deneme` (git worktree) · yerel MySQL `selliora_deneme` · `.env` yalnız bu klasörde (pazaryeri anahtarı YOK, `.env.canli` kopyalanmadı) · giriş `localhost:3100` _(04.10 düzeltme: eski not `3001` diyordu; giriş dosyaları 3100)_, bilgiler `Desktop\axcali-deneme-giris.txt`.
· **Deneme ortamı kapıları ✓** `lib/deneme-ortami.ts`: `DENEME_ORTAMI="1"` iken `kimlikOku` (TY/HB/N11) kimlik VERMEZ (`.env.canli` bulunsa bile) · `/api/cron/*`, otomatik yedek, ölçüm → 404 (ölçüldü) · her ekranda «DENEME ORTAMI · Damisell» şeridi (ölçüldü). Bekçi `deneme-ortami:dogrula` 24 · mutasyon 11/11 (bir mutasyonun kendisi hatalıydı → düzeltildi).
· **② Canlı kopyası ✓** — `scripts/deneme-canli-kopya-kosum.ts`: sistemin kendi `yedekUret` (canlıdan SALT OKUMA) + `geriYukle` (hedef `selliora_deneme`ye iki kilitle). İlk koşum Decimal'i bellek nesnesiyle verdiği için reddedildi (tek işlem, hiçbir şey yazılmadı) → dosya yoluyla aynı (metin→çöz).
· **Aşama 2 ✓ (deneme)** — 46 tabloya `companyId` + AuditLog → 49 firma alanlı tablo. Üç migration: boş alan+dizin · geri doldurma (`LIMIT`siz alt sorgu: birden fazla firma varsa DURUR) · `Company` yabancı anahtarı. Canlıdaki sırayla prova: 65 eski migration → canlı kopyası → 3 yeni (79 sn). **Ölçüm:** 190.338 satırda boş firma alanı **0** · tek firma · 49/49 bağlantı · satış 8.280 / stok hareketi 15.472 kopyayla aynı · şema↔veritabanı farkı YOK · **tsc 0 hata.**
⚠ **Tasarımdan iki sapma (kullanıcıya bildirildi):** ① «sistemde tekil → firma içinde tekil» çevrimi Aşama 3'e kaydı (koddaki tekil aramaları bozardı) · ② `NOT NULL` Aşama 3'ün SON adımına kaydı (zorunlu alan 295 tip hatası / 131 dosya üretti; «davranış değişmez» sözü bozulurdu) — firma istemcisi her yazımda doldurduğu bekçiyle kanıtlanınca.
⚠ **Bulgu:** `prisma/seed-yetki.ts:33` firma adını koda yazmış (`{ name: "Axcalı", code: "AXC" }`) — «firma adı yapıya gömülmez» kuralına aykırı; Aşama 3'te veriye taşınır.
· **Aşama 3a ✓ (dal `bbe98be`)** — ortak `prisma` firmaya ait 49 modelde her sorguyu aktif firmaya süzer, her yazıma firmayı yazar (iç içe dahil); firma bilinmiyorsa sorgu `FIRMA_BAGLAMI_YOK` ile DURUR. `sistemPrisma` süzgeçsiz, her kullanımı `SISTEM:` gerekçeli (desen yasağı). Model haritası şemadan üretilir.
· **Aşama 3b ✓ (dal `1884bb3`)** — ⛔ BULGU: 7 zamanlanmış işin çağırdığı çekim betikleri kendi istemcisini kuruyordu, süzgeç onlara HİÇ ulaşmıyordu. Artık web + betik TEK süzgeç gövdesinden (`firma-istemcisi.ts`) geçer; işler firma firma döner, bir firmanın hatası ötekini durdurmaz. **Kanal anahtarı tek takım** olduğu için kanal çekimi YALNIZ anahtar firmasında koşar: tek firmada o firma (canlı davranışı aynen), iki firmada `PAZARYERI_KIMLIK_FIRMASI` beyanı olmadan HİÇ koşmaz (Axcali anahtarıyla Damisell'e yazım imkânsız). Tam yedek sistem kapsamlı; çok firmada ekrandan yedek/geri yükleme KAPALI (geri yükleme ham SQL ile bütün tabloları boşaltıyor). ⛔ BULGU: yedek sırasında `Company` bağımlılarından SONRA duruyordu → geri yükleme düşerdi; başa alındı. Ölçüm (deneme, salt okuma): döngü içi 8.280 = 8.280, bağlamsız sorgu HATA.
· **Aşama 3c ✓ (dal `e868c04`)** — ham SQL firmayı AÇIKÇA taşır: alım araması · şüpheli ürün son satışı · toplu güncelleme (`AND companyId = ?`, yanlış firmanın kimliği YAZILMAZ). Firmalar-üstü olanlar (bağlantı yoklaması, tam geri yükleme) gerekçeli beyanlı. Bekçi `src/` taramasıyla (liste yok); ölçüt «sütun + değer iki geçiş» (tek geçişli ölçütün körlüğü yazılırken bulundu). Süzgeç bekçisi 81/81 · mutasyon 33/33. Ölçüm: firmalı ham arama = firmasız arama (1=1, tek firma), bağlamsız arama HATA.
⚠ **3b turunda bulunan, 3a'dan kalan:** `fifo` · `iade` · `toplu` · `yedek` bekçileri ortak istemciyle bağlamsız koşuyordu (3a'da tam tur koşulmamıştı) → firma bağlamında koşuyorlar; `deneme-ortami`/`hb-sayfa` mutasyonları aynı dosyayı bozuyordu → sıralı gruba alındı.
· **Deneme kurulumu canlıyla aynı motora taşındı (03.10.2026, kullanıcı kararı)** — ⛔ BULGU: deneme MySQL 8.4'teydi, canlı **MariaDB 10.11.14**; bir kanıt canlıya birebir taşınmayabilirdi. Yerelde MariaDB 10.11.14 (sha256 doğrulandı) **3307** kapısında, MySQL 3306'ya dokunulmadı. Canlıdan ölçülen ayarlar eşitlendi: `sql_mode=IGNORE_SPACE,NO_ENGINE_SUBSTITUTION` (katı kip KAPALI) · veritabanı `utf8mb4_general_ci` · tablo adı harfi korunur (`lower_case_table_names=2`; Linux'taki 0 Windows'ta yok). Kopya `mariadb-dump --single-transaction` ile (canlıya kilit/yazım yok); 65 canlı migration + kopya + **5 K303 migration'ı gerçek canlı verisiyle canlının motorunda hatasız** (canlı geçişinin provası). 8.298 satış · 192.245 firmalı satır · boş firma 0.
· **Aşama 3d ✓ (dal `f76b3d3`)** — 26 kod «sistemde tekil» → «firma içinde tekil» (SKU · barkod · firma SKU · satış/alım/gönderi/sayım/talep kodu · raf · depo bölümü · kategori · marka · tedarikçi · gider kategorisi · düzeltme nedeni · rol · dönem · kanal hesabı/ücret/ceza). Çakışma sayımı 0; veri değişmedi; şema=veritabanı. 88 tip hatası düzeltildi (tekil aramalar firma içinde). ⛔ BULGU: tohumlar firmayı EN SON kuruyor, öteki tohumlar firmasız yazıyordu → firma önce, tohumlar firma istemcisiyle. Süzgeç bileşik anahtardaki (`companyId_sku`) firmayı da denetler.
· **Aşama 3e ✓ (dal `2c3d45d`)** — 46 tabloda firma BOŞ OLAMAZ: veritabanı `CHECK` kuralı (Prisma alanı isteğe bağlı kalır, firmayı süzgeç yazar; Prisma'da zorunlu yapmak 84 dosyada 190 hata demekti — kullanıcı «veritabanı kuralı»nı seçti). Ölçüldü: `ON UPDATE CASCADE` varken CHECK konamıyor (MariaDB hata 1901) → firma bağlantısı `RESTRICT`. Firmasız güncelleme/ekleme reddedildi (hata 4025); kayıt yazan 6 bekçi kural altında geçti. AuditLog gerekçeli muaf. Süzgeç bekçisi 177/177 · mutasyon 37/37.
· **Aşama 4a ✓ (dal `83abcf3`, 04.10.2026)** — firma bağ kapısı: bir kayıt BAŞKA firmanın kaydına bağlanamaz. 67 bağ, 30 tabloda 60 veritabanı tetikleyicisi şemadan üretilir (`firma-bag-tetikleyici-uret.ts` → `firma-baglari.uretilmis.ts`). Geri yükleme kapıyı yalnız KENDİ oturumunda susturur ve sonunda bağları toplu doğrular. İzolasyon bekçisi `izolasyon-dogrula` (gerçek veritabanı, iki yön, yazdığını geri alır) 19/19 · süzgeç bekçisi 186 · mutasyon 41/41.
· **`main` → dal taşıması (04.10.2026):** `ffca498` (rol ekranı izin metinleri) dala alındı → `c2c0ca0`; `izin-metni:dogrula` dalda yeşil. Şart ① tuttu.
· **Aşama 4b ✓ (dal `3ef4ff9` · `3fa14ed`, 04.10.2026)** — deneme şeridi firma adını OTURUMDAKİ firmadan okur (sabit `DENEME_FIRMA_ADI` iki firmada Axcali kullanıcısına da «Damisell» yazdırırdı); giriş ekranında firmasız metin. `deneme-damisell-kur.ts` koştu: Damisell (`DMS`) 4 ürün · 1 alım · 1 satış · 2 rol (seed'in Sahip + Operasyon'u) · giriş `damisell@damisell.local` yalnız DMS/Sahip (bilgiler `Desktop\axcali-deneme-damisell-giris.txt`). Yarım kurulumu atlamaz, DURUR.
  **İki GERÇEK firmada ölçüm (04.10, salt okuma, deneme MariaDB):** her firmanın kendi bağlamında gördüğü = veritabanında ona ait satır, 7 modelde birebir — AXC ürün 1.873 · varyant 1.884 · satış 8.301 · alım 2.266 · stok hareketi 15.505 · rol 3 · kanal hesabı 20; DMS 4 · 4 · 1 · 1 · 6 · 2 · 1. Öteki firmanın satırı 0. İki firmaya birden üye kullanıcı YOK.
  ⚠ Ad karışıklığı (hata değil): Axcali kopyasının giriş kullanıcısı `deneme@damisell.local` (yalnız AXC/CEO) — adresinde «damisell» geçiyor; ilk ölçümde maskeli e-posta yüzünden «Damisell kullanıcısı Axcali'ye de üye» sanıldı, ayrıştırınca iki ayrı kullanıcı çıktı. Yeniden adlandırmak kullanıcının kararı.
· **Giriş ekranı düşüyordu (dal `4032958`, 04.10.2026)** — ⛔ BULGU: kaba kuvvet kilidi (main 02.10, dala taşındı) girişten ÖNCE `AuditLog` okuyordu; firma yokken süzgeç `FIRMA_BAGLAMI_YOK` ile durdurdu, deneme girişi hiç açılmadı (hata 2371615829). Kilit artık firmalar-üstü okur (`sistemPrisma`, gerekçeli); başarısız deneme izi zaten firmasız yazıldığından süzgeçli okuma onu hiç göremez, kilit hiç tutmazdı. Ölçüldü: hatalı giriş 200 + firmasız iz. ⚠ Hiçbir bekçi yakalamadı — girişi süzgeç altında koşan ölçüt YOK (açık kalem).
· **Halil testi GEÇTİ (04.10.2026, kullanıcı «doğru»):** deneme `localhost:3100`'de iki girişle: Damisell şeridi + 4 ürün / 1 satış (NET-2 ₺664,90); Axcali şeridi + 1.873 ürün / 8.301 satış.
· **Giriş firmasız bekçisi ✓ (dal `e97df00`, 04.10.2026)** — kilidin okuması `lib/giris-kilidi-okuma.ts` gövdesine taşındı; `giris-firmasiz:dogrula` gövdeyi gerçek veritabanında firmasız ve firma bağlamında ÇAĞIRIR (desen aramaz), kendi izini yazar/siler: 13/13 · mutasyon 8/8 (zararsız yeşil; «süzgeçli istemci» mutasyonu kırmızı). Refaktörün yan etkisi: `erisim` bekçisi ve IP mutasyonu yeni yere taşındı (28/28 · 9/9), iki harness sıralı grupta. ⛔ Ayrıca: `supheli-urun` «iptal satışı işlem sayılıyor» mutasyonunun çapası 3c'den (`e868c04`) beri KOPUKTU — taşındı, 19/19.
▶ **KULLANICI KARARI 04.10.2026 — FİRMA GEÇİŞİ:** _«Selliora bildiğin gibi üst yapı olacak, Axcali'nin içinden başka firmaya geçilmemeli.»_ 28.09 kararı ② («üst çubukta firma seçici») bu kararla ÇEVRİLDİ; firma içinde firma değiştiren bir düğme olmaz, firma Selliora katmanında belirlenir. **Cevap (kullanıcı, 04.10.2026):** _«Firma kodu ve kullanıcı ve şifre girer ve kendi firmasına geçer.»_ (Sorulan iki seçeneğin ikisi de değil — giriş ekranında firma kodu.)
· **Aşama 4c-1 ✓ firma kodlu giriş (dal `b86b666`, 04.10.2026)** — giriş: firma kodu (harf/boşluk duyarsız, cihazda hatırlanır; kamera YOK, gerekçeli İlke #7 istisnası) + e-posta + parola; tek hata mesajı «Firma kodu, e-posta veya parola hatalı» (kod/e-posta sızmaz). Oturum jetonu firmayı taşır; **firmasız eski jeton GEÇERSİZ** — canlı geçiş günü herkes BİR KEZ firma koduyla yeniden girer. Yetki «ilk üyelik» tahmini (`orderBy createdAt`) KALDIRILDI; oturum her istekte üyeliği sorar (pasif rol/firma açık oturumu düşürür). Bekçi `oturum-firmasi:dogrula` gerçek veritabanında 26/26 + desen yasağı (firmalar-üstü üyelik okuması firma koşulsuz yazılamaz) · mutasyon 11/11 (bir kaçak: «4 parça» şartı «firma boş olamaz» şartının arkasında görünmezdi → 5 parçalı jeton ölçütü eklendi). Ölçüldü (deneme sunucusu): ` dms ` ile giriş 303 · AXC koduyla Damisell kullanıcısı reddedildi · Damisell oturumu yalnız kendi 4 ürününü gördü, Axcali ürünü 0 · firmasız eski jeton → `/giris` (307).
· **4c-1 Halil testi GEÇTİ (04.10.2026, kullanıcı).**
▶ **KULLANICI KARARI 04.10.2026 — SELLİORA = SÜPER ADMİN KATMANI:** _«Developer marka Selliora. Axcali ve Damisell kullanıcı firma olmalı; Selliora bir üst kısımda SaaS sağlayıcı, supportları alıp çözücü firma. Selliora ürün alıp satmayacak, developer firma yani süper admin; tüm firmaların izinlerini verecek, paketleri belirleyecek.»_ Sonuçlar: ① Selliora bir `Company` kaydı DEĞİLDİR (ticari verisi yok) — süper admin yetkisi KİŞİYE bağlanır (30.09 kararının uygulanışı) · ② müşteri firmaların HİÇBİR rolü sağlayıcı izni taşımaz (bugün Axcali CEO ve Damisell Sahip `destek.yonet` taşıyor — deneme kurulumunda kalkar; canlıda geçiş gününe kadar bilerek kalır) · ③ giriş AYRI ADRES `/selliora` (yalnız e-posta + parola; firma kullanıcıları görmez) · ④ süper admin müşteri firmanın ticari ekranlarını GÖRMEZ (şimdilik; bakmak gerekirse firmaya ayrıca üye olur) · ⑤ süper admin hesabı `ceo@dgmarkt.com` (Axcali hesaplarından bağımsız). _Ben önce «Selliora = sağlayıcı türünde firma» önermiştim; kullanıcı «ürün alıp satmayacak» diyerek çürüttü — öneri burada gerekçesiyle duruyor._
· **Aşama 4c-2 ✓ (dal, 04.10.2026)** — adım 1 süper admin işareti (`d378f35`) · adım 2 `/selliora` girişi + Firmalar listesi (`80b2be4`) · adım 3 sağlayıcı izni hiçbir firma rolünde yok (`54e5ede`) · **adım 4 yeni firma açılışı (`b23a881`)**: firma PASİF doğar, yönetici + üyelik + AKTİF + açıldı izi TEK işlemde, geçici parola işlemden sonra, kurulum durumu izden yeniden hesaplanır (YARIM/PASİF/TAM; yarım firma aktifleşmez). Bekçi 30/30 · mutasyon 12/12 · tsc 0. ⚠ Ölçülmeyen yol beyanlı: tam açılış bekçide koşmaz (TST1 ile deneme sunucusunda ölçüldü). **Halil testi bekliyor** (TST2 listesi kullanıcıda).
⚠ **Süper admin girişinde firma kodu YOKTUR** (kullanıcı sorusu 04.10): `/selliora` yalnız e-posta + parola; parola masaüstündeki `selliora-super-admin-giris.txt`te. `axcali-deneme-giris.txt` FİRMA girişinin dosyasıdır.
▶ **KULLANICI KARARI 04.10.2026 — SÜPER ADMİN PANELİ TAM OLACAK:** _«Süper admin kâğıttan kaplan; firma açacak, firmaların ayarlarını yapacak, paketleri kontrol edecek, support olacak, ödeme takip edecek, firmaların sisteme ne kadar yük olduğunu ölçecek… böyle bir ERP için gerekli best practice'lerin hepsini yapacak.»_ Harita (her modül ekranda görünür teslim edilir), **sıra kullanıcı onaylı:** ① firma kartı + ayarlar (kullanıcılar, roller, son giriş, kayıt sayıları, firma ayarları, veri dışa aktarma) → ② paketler ve haklar (= eski 4c-3) → ③ yük ölçümü + sağlık (firma başına satır/veritabanı payı, aktif kullanıcı, zamanlanmış iş süresi/hatası, kanal API çağrısı; ⚠ iş süreleri bugün HİÇBİR yere yazılmıyor — önce o kayıt kurulur) → ④ destek (firmalar-üstü talep kuyruğu = eski 4c-4) → ⑤ yönetim güvenliği (iki adımlı giriş, süper admin işlem izi) → ⑥ duyurular → ⑦ ödeme takibi.
⛔ **⑦ ÖDEME TAKİBİ — ANAYASA ENGELİ, KULLANICI KARARI «haritada dursun, en sona»:** CLAUDE.md «SaaS'a özel iş (kayıt, **faturalama**, plan) AÇILMAZ» kuralı GEÇERLİ kalır; ⑦'ye gelindiğinde ayrı kararla açılır (elle takip / tam faturalama o gün seçilir).
⚠ **④ İLE BUGÜNKÜ KARAR ÇATIŞIR (açık soru, ④'e gelince sorulacak):** 04.10 kararı ④ «süper admin müşteri firmanın ticari ekranlarını GÖRMEZ». Best practice'teki «firmaya destek girişi» (süreli, firma onaylı, izli) bu kararı çevirmeyi gerektirir — sessizce yazılmaz.
⚠ **Saat dilimi firma ayarı OLMAZ:** anayasa «iş saat dilimi Europe/Istanbul — SABİT». Firma başına saat dilimi istenirse bu ayrı bir anayasa kararıdır.
⏭ **Sıradaki: ① firma kartı + ayarlar.** **Açık kararlar (kullanıcı):** firma başına pazaryeri anahtarı (şifreli, şema ister) · firma başına yedek/geri yükleme (bugün çok firmada ekrandan KAPALI) · `seed-yetki` firma adını koda yazıyor (veriye taşınacak).
_(28.09 kaydı aşağıda olduğu gibi duruyor.)_

⏪ **AYNI GÜN GERİ BIRAKILDI.** 13.08 sırası yeniden geçerli (önce tek firma kanıtlanır). Hiçbir şema/migration
yazılmadı; tasarım + kararlar hazır bekler ve **yeniden tartışılmaz**, yalnız açılır. **Açılış şartı:** Faz 4
kapanır (HB yazma) ve kullanıcı «program oturdu» der. Açılınca ilk iş deneme ortamı (aşağıda).


**Kullanıcı kararı 28.09.2026:** çok-firma veri katmanına ŞİMDİ geçilir; 13.08 sırası çevrildi (gerekçesi
`CLAUDE.md`de, eskisi silinmeden). HB yazma ve testi bekleyen K222–K230 · K264 bilerek sonraya kaldı.
Seçimler: **otomatik firma süzgeci + desen yasağı bekçisi** · **ortak veri = kanal tanımları + izinler +
kargo firmaları/tarifeleri**, gerisi firmaya ait.

**Tasarım:** `docs/cok-firma-tasarimi.md` — sınıflandırma (51 model), tekillik çevrimi (~25 alan), mekanizma,
cron/kimlik, 3 adımlı geçiş, 4 aşama.

**Canlı prova (salt okuma):** firma 1 (`AXC`) · üyelik 3/3 `AXC` · `companyId` taşıyan model 3/51 ·
prisma kullanan dosya 233 · ham SQL 5 dosya · cron 7 · kimlikler `.env`de tek takım.
⛔ **BULGU:** `AuditLog.companyId` **76.310/76.310 BOŞ** — alan var, yazıcı geçirmiyor («şemadaki alan da bir
iddiadır»). Aşama 2'de geçmiş `AXC`ye bağlanır, Aşama 3'te bağlamdan OTOMATİK dolar.

**KARARLAR (kullanıcı, 28.09.2026):** ① roller firmaya ait, yeni firmaya üç rolün kopyası · ② üst çubukta
firma seçici _(⏩ 04.10.2026'da ÇEVRİLDİ — firma içinden geçiş yok, Selliora üst yapı; yukarıya bakın)_ · ③ sistem nedenleri firma açılışında kopyalanır. **Sıradaki: Aşama 2 — şema + geçiş (migration onayı).**

⭐ **DENEME ORTAMI ŞART — kullanıcı kararı 28.09.2026 («best practice takip edelim»).** Aşama 2–4 ÖNCE ayrı
ortamda: ① KAS'ta ikinci veritabanı (canlının kopyası) · ② ayrı dal `k303-cok-firma` + Vercel önizleme ·
③ deneme ortamında pazaryeri kimlikleri YOK, cron YOK (kopya kimlikle gerçek stok/fiyat gidebilir) ·
④ Vercel'de `DATABASE_URL` Preview kapsamı denemeye bağlanır (yoksa önizleme CANLI veritabanına bağlanır).
Gerekçe: asıl risk veri kaybı değil İŞİN DURMASI (Aşama 3'te süzgeç hatası ekranları boşaltır / kaydı engeller).
**BEKLİYOR — kullanıcı:** KAS veritabanı · Vercel değişken kapsamları · `.env.deneme`.
⛔ İlk şema düzenleme denemesi (2-A betiği) Claude Code izin denetimince reddedildi — deneme dalında, onayla yeniden.

---

## 🟢 K302 — ÜRÜNLER EXCEL'İ EKRANLA AYNI ARAMAYI YAPAR · 28.09.2026 · [CANLIDA a2926c8 — HALİL TESTİ GEÇTİ 28.09 (`HBCV00005YA7X6` ekranda 1 kayıt, Excel'de aynı 1 satır); MİMAR ONAYI BEKLİYOR]

**Kusur (K289'da ölçülmüş, dokunulmamıştı):** `/urunler` ürünü kanal SKU'su, eski kod (K287) ve
sipariş/gönderi numarasıyla da buluyordu; Excel dışa aktarması kendi dar koşulunu yazıyordu (ad · marka ·
SKU · Firma SKU · barkod). Ekranda bulunan ürün indirilen dosyada ÇIKMIYORDU — «sayı = liste» ihlali.

**Çare:** koşul ortak gövdeye (`lib/urun-arama.ts` · `urunAramaKosulu`); ekran ve Excel ikisi de onu
çağırıyor. Gerekçeler (pasif dahil · ad/marka ürün düzeyinde · satış kimliği · eşdeğer kodlar) gövdeye
taşındı, silinmedi.

**Ölçüldü:** `arama:dogrula` +10 ölçüt (150) · 3 ölçüt TAŞINDI (sayfadan gövdeye; gerekçe dosyada) ·
`kategori-eslesme:dogrula` çapası taşındı · yeni `urun-arama-mutasyon` **8/8** · kategori-eslesme-mutasyon 18/18 ·
tsc · lint · meta bekçiler.

**Halil test listesi:**
1. Ürünler → arama kutusuna `HBCV00005YA7X6` (Hepsiburada kodu) → «LEGO Harry Potter Uçan Ford Anglia 76424» listelenmeli.
2. Aynı aramada «Excel indir» → dosyada **aynı ürün** olmalı (eskiden boş gelirdi — kanal kodu Excel'de aranmıyordu).
3. Arama kutusuna `KOZ-PHL-0029` (K299 eski kodu) → Excel'de Philips QP630 satırı olmalı.

**mobil doğrulama:** ekran değişikliği yok · **i18n: ✓** (metin yok)

---

## 🟢 K301 — SKU ÖNİZLEMESİ: DOĞRU BİÇİMDEKİ KOD KORUNUR, SIRA HARCAMAZ · 28.09.2026 · [CANLIDA 1095736 — HALİL TESTİ GEÇTİ 28.09 (Kod alabilir 0 · Kodu zaten bu 1258 · ProMix 0044→0044); MİMAR ONAYI BEKLİYOR · başlıktaki «1258 kod alabilir» kutudaki «Kod alabilir 0» ile çelişiyordu → metin «{hazir} ürünün yeni kodu belirlenebiliyor» oldu, 28.09]

**Bulgu (28.09 test turu):** SKU önizlemesinde Philips ProMix `KUC-PHL-0044` «Kod alabilir → 0046» çıkıyordu.
Veri doğruydu: K294'te BHD500 elle `KUC-PHL-0045` aldı ve önizleme her koşumda numarayı BAŞTAN dağıttığı
için sıra kaydı. **Kural** (`lib/sku-onizleme.ts`): kodu bu ön ek + `-` + 4 hane olan kayıt kodunu KORUR
(«Kodu zaten bu») ve sıra numarası harcamaz; ön eki değişmiş ya da biçimi farklı kod korunmaz.

**Ölçüldü:** canlı (salt okuma) 1258 satırın **1258'i AYNI** (ProMix 0044 · BHD500 0045 dahil) ·
`sku-onizleme:dogrula` +8 ölçüt · eski «kendi kodu» ölçütü TAŞINDI (gerekçe dosyada) · mutasyon **18/18**
(+5: koruma kaldırıldı · hane · rakam · ön ek · sıra harcıyor).

**Halil test listesi:**
1. Ürünler → «SKU önizleme» → üstteki «Kod alabilir» kutusu **0** olmalı.
2. Arama kutusuna `KUC-PHL-0044` → ProMix satırı «Kodu zaten bu» yazmalı.

**mobil doğrulama:** ekran değişikliği yok · **i18n: ✓** (metin yok)

---

## 🟢 K300 — OKUYUCU KLAVYE DÜZENİ EMNİYETİ (`*`→`-`, `ı`→`i`) · 28.09.2026 · [CANLIDA edb0f00 — HALİL TESTİ GEÇTİ 28.09 (`KUC*PHL*0045` /okut ve stok araması · `axcalı2120` /okut); MİMAR ONAYI BEKLİYOR]

**Vaka (K291-②):** `OYU-LEG-0020` etiketi USB okuyucudan `OYU*LEG*0020` geldi — okuyucu ABD düzeni,
bilgisayar TR-Q. Kullanıcı okuyucuyu ayarlamıştı; kullanıcı kararı 28.09: sistem de emniyet alsın.

**Ölçüm (canlı, salt okuma):** 8955 kod · `*`/`ı` içeren **0** · okuyucu bozulunca etkilenen **3585 (%40)** ·
düzeltilince başka karta düşen **0** · rakamsız/boşluklu etkilenen **0** · raf 43 (3'ü `-`), satış kimliği
9174 (64'ü `-`, Amazon), ikisinde de çakışma 0.

**Kural** `okuyucuDuzeltmesi` (`varyant-arama-kurali.ts`): yalnız «kod gibi» girişte (boşluksuz + rakamlı)
— ürün adı araması genişlemesin. `kodEsdegerleri` üzerinden: ürün okutma · sayım · içe aktarma · arama kutuları.
`okunanKodlar` üzerinden: raf okutması (`/okut` · `/yerlestir` ×2) · sipariş/gönderi no · Raf Konumları araması.
⚠ Beyanlı sınır: ABD `.`→`ç`, `/`→`.` ölçülmedi, kural dokunmuyor — açılış şartı `ç`li bir okuma kaçması.

**Ölçüldü:** `arama:dogrula` +16 ölçüt (140) · `okuyucu-duzeltme-mutasyon` **10/10** (zararsız + kaldıran +
fazladan: «bıçak» genişlemesin) · arama · kod-cozumu · depo · okuma · paketleme · liste-aramasi · eski-kod ·
ice-aktarma · sayim-ekran · mutasyon-capa · mutasyon-cakisma · tur-secimi · kontrol-karakteri · lint · tsc.

**Halil test listesi** (okuyucu ayarına dokunmadan, elle yazarak):
1. `/okut` → kutuya `KUC*PHL*0045` yazıp Enter → «Philips BHD500» kartı açılmalı.
2. `/okut` → `axcalı2120` yazıp Enter → «Philips OneBlade QP630/51 Yedek Biçak Seti» açılmalı (K299'la birleşen kartın eski kodu).
3. Stok ekranı arama kutusuna `KUC*PHL*0045` → Philips BHD500 listelenmeli.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok)

---

## 🟢 K299 — KOPYA ÜRÜN KAYITLARI BİRLEŞTİ (9 ÇİFT) · 28.09.2026 · [KOŞTU — canlı yazım kullanıcı onayıyla; HALİL TESTİ GEÇTİ 28.09 (salata kurutucu tek kart · eski kod asıl kartı açıyor); MİMAR ONAYI BEKLİYOR]

**Kaynak:** HB EAN taraması (26.09, `hb-ean-taramasi-2026-09-26.xlsx`): HB'nin kendi siparişindeki
EAN başka bir kartın barkodunda → aynı ürün iki kartta. Satış geçmişi bölünüyordu.
⚠ **«13» RAKAMI YANLIŞTI:** Hatır Hüp iki kez sayılmıştı; gerçek 11 tarama satırı + Robochop = 12.

**Ölçüm (salt okuma):** bütün kopyaların stoğu **0**. Korbell (tarama 1. satır) kopya DEĞİL —
EAN'lı kart pasif ve BOŞ; açık tek soru hangi EAN doğru (HB `8809088141740` ↔ kart `6009631456297`).

**Yazım — `npm run canli:kopya-birlestir -- --uygula`** (TEK_SEFERLIK, sku'ya kilitli, çift başına tek işlem):
9 çift birleşti — Hatır Hüp Bronze · Philips QP630 · A4Tech FB2535C · Coffee Art · salata kurutucu ·
Tefal 3'lü bıçak · Jumbo rende · LEGO 76424 · Robochop (pasif kaldı, kullanıcı kararı).
Hareket/satış/iade/kanal kodu asıl karta; tarih·adet·tutar·maliyet DEĞİŞMEDİ. Kopyanın kodları asıl
kartın eski kodu oldu; boş kopya silindi. Görüntü `veri/ozel/kopya-birlestirme-2026-09-28T13-45-04-897Z.json`,
iz `KOPYA_BIRLESTIRME` (çift başına, taşınan satır kimlikleriyle).

**Doğrulandı (veri, iz değil):** asıl kart hareket sayıları = önce toplamı (ör. Philips 40+22=62) ·
stoklar değişmedi · `canli:defter-ayrismasi` önce 1764/1763 temiz → sonra 1755/1754 (tek sapma
`axcali2783`, ÖNCEDEN vardı) · ikinci koşum «zaten birleşmiş» · 11 eski kod `kodlaVaryantCoz` ile TEK → asıl kart.

**AÇIK — kullanıcı kararı «şimdilik ayrı kalsın»:** LEGO 76335 (TY'de iki gerçek ilan) ve Tefal kek
kalıbı (HB'de iki ilan). `ChannelSku` hesap×varyant TEKİL; birleştirmek eski ilanın bağını koparır.
⛔ AÇILIŞ ŞARTI: eski ilan kanaldan kaldırılınca ya da o ilandan sipariş gelmeyeceği ölçülünce.

**KAPANAN SORULAR (28.09):**
· **Korbell EAN'ı** — kullanıcı kutudan okudu: `6009631456297`, yani aktif kart DOĞRU. HB siparişindeki
  `8809088141740` yalnız pasif ve boş kayıtta; değişiklik YOK.
· **LEGO 76424 desi 0** — birleştirmeden geldi (asıl `null`, kopya `0`; betik boş alanı doldurdu).
  Kargo hesabında FARK YOK: `desiSecimi` 0'ı «bozuk kayıt» sayar ve `null` gibi küresel ortancaya (3)
  düşer. Excel'de «0» görünür; gerçek desi ürün kartından girilince düzelir (A4Tech ve salata kurutucuda
  0 birleştirmeden ÖNCE de vardı). ⚠ Betiğin kuralı «boşsa doldur» `0`ı değer sandı — ders: ürün
  alanı taşınırken `0` da boş sayılmalıydı (tek seferlik betik, tekrar koşmaz).

**Halil test listesi:**
1. Ürünler → `KOZ-PHL-0029` arayın → tek kart açılmalı: «Philips OneBlade QP630/51 Yedek Biçak Seti».
2. Ürünler → «Salata Kurutucu» arayın → **tek** kart kalmalı (eskiden iki).
3. `/okut` ekranında `HBV000018X1AO` okutun → «Hazneli Rende» açılmalı.

**mobil doğrulama:** ekran değişikliği yok · **i18n: ✓** (metin yok)

---

## 🟢 K265 — CİRO ve NET-2 KARTI SEÇİLİ DÖNEME BAĞLI, GÜNLER EKSENDE · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı 24.09: _«Paneldeki bu kart filtrelere bağlansın; operasyon ve diğer
kartlar gibi seçilen tarihe göre grafik güncellensin. Grafiğin altında günler
belirlensin.»_

### ⛔ K257 ÇEVRİLDİ — GEREKÇESİ DURUYOR

K257 kartı **bugüne kilitli 14 güne** bağlamıştı («dönem süzgecinden bağımsız»)
— demo öyleydi. Kullanıcı kartın öteki kartlarla **aynı evrende** olmasını
istedi (İlke #10). Ölçüldü ve bir kusur da çıktı: 14 günlük seri zaten **dönem
sorgusundan** besleniyordu (`satislar` dönem kapsamlı) — «Bugün» seçilince 14
günlük eksende tek gün doluydu, kart kendi başlığını tutamıyordu.

### YAPILAN

- `donemCiroNetSerisi(satislar, pencere, kırılım)` — saf gövde; kovalar operasyon
  grafiğiyle **aynı gövdeden** (`kova` · `sonrakiKova` dışa açıldı) ve **aynı
  kırılımdan** (`operasyonKirilimi`: ≤31 gün GÜN, ≤92 HAFTA, sonrası AY). Pencere
  dışı satış iki uçta da elenir; ilk/son kova pencereye kırpılır. NET-2 `null`
  sıfır sayılmaz. Değer testi 8 (İstanbul günü · null · boş gün · dışı · HAFTA
  kırpma) — K257'nin testleri aynı senaryolarla pencereye taşındı.
- Kart: başlık **«Ciro ve NET-2 — {pencere}»** (Son 30 gün / Bu ay / …), seri
  `donemSatislari` (kanal + para süzgeci, hüküm kartlarıyla aynı küme).
- **Günler eksende:** `CizgiGrafik` `etiketTavani` prop'u (varsayılan 12 = eski
  davranış, öteki grafikler değişmedi); bu kart 31 → günlük kırılımda **her gün**
  yazılır. Hafta/ay kırılımında kova başı tarih; tam aralık ipucunda.
- Bekçi: K257 bloğu K265'e taşındı (8 değer + 6 kaynak ölçütü); harness 4
  mutasyon taşındı + 1 yeni (her gün etiketi kalktı).

⚠ **Yazı boyu:** kart 3/5 sütunda 1240 px'lik kadrajı küçültüyor; eksen yazısı
telefonda küçük kalabilir. Bu turda geometri değişmedi (K258 sütun kipinde
yapıldığı gibi 3/5 için ayrı kadraj sonraki adım) — Halil testinde bakılacak.

### HALİL TEST LİSTESİ

1. `/` → «Son 30 gün» seçin → kart başlığı **«Ciro ve NET-2 — Son 30 gün»**,
   x ekseninde **30 gün numarası** (her gün), iki çizgi.
2. «Bu hafta» seçin → başlık değişmeli, eksen o haftanın günleri; «Bugün» → tek
   nokta (o günün cirosu = hüküm kartındaki Brüt ciro).
3. Kanal süzgeci Trendyol → çizgi yalnız Trendyol; hüküm kartlarıyla aynı toplam.
4. «Son 3 ay» → hafta kovaları (başlangıç tarihleri eksende); operasyon
   grafiğiyle **aynı kova sayısı ve aynı tarihler**.
5. Bir noktanın üstüne gelin → tam tarih (ya da hafta aralığı) ipucunda.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`Panel.ciroNetBaslik` tr+en;
`son14Baslik` silindi) · **kullanıcı kolaylığı: ✓** (İlke #10 · #12)

---

## 🟢 K266 — «KOMİSYON ORANI BOŞ» ve «KOMİSYON TARİFESİ» ŞERİTTEN ÇANA · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı 24.09: _«Bunları bildirimde gösterebilirsin, bugün yapacaklarımda
olmasına gerek yok: Komisyon oranı boş kanal SKU · Komisyon tarifesi.»_

### YAPILAN

- Şerit (`bugun-ne-yapmaliyim.ts`): iki anahtar çıktı (**7 → 5**); **süre/acele
  mekanizması** (yalnız tarife kullanıyordu) onlarla birlikte kalktı — yazıcısı
  kalmayan alan bırakılmadı. `CANA_TASINAN_GOREVLER` beyanı + **eski gerekçe
  aynen** kodda; K47/K230 adres gerekçeleri `UYARI_ADRESLERI`ne **taşındı**.
- Çan (`lib/uyari`): `oransizKanalSku` (amber · `/kanal-sku?eksik=1` · sayı
  gerçek: 38) ve `tarifePenceresi` (amber · `/ayarlar/komisyon` · **sayı bayrak:
  1**, kapsamsız kanal adedi değil — pencere yaklaşırken o sayı 0 olurdu ve aynı
  alan iki şey söylerdi; `UYARI_SAYISI_ANLAMSIZ`a girdi). İkisi de izinsiz görünür.
  «Acele» kararı yine saf kuraldan (`tarifeUyarisiVarMi`).
- Sayım **tek gövdeden**: `gorevSayilariniTopla` (tip genişledi) — iki yerde iki
  sayım yok. `tarifeKapsaminiOlc()` toplayıcının `Promise.all`ına girdi.
- Günlük özet: iki kalem «görev» bölümünden **uyarı** bölümüne geçti (aynı
  gövdeden besleniyor); `UYARI_BAGLAMI` +2, `GOREV_BAGLAMI` −2.
- `UyariOlcumleri`: taşınan iki ölçüm **isteğe bağlı** — eski ölçüm kümeleri
  (fixture'lar dahil) değişmeden derleniyor; taban doluluğu bekçide ayrı ölçülüyor.
- Sözlük: `Uyari.baslik_/eylem_` ×2 (tr+en); `Gorevler`den 4 anahtar + 2 kısa silindi.
- Bekçi: `uyari:dogrula` **7 ölçüt** (çanda · susma · taban · adres ekranı VAR ·
  toplayıcı besliyor · şeritte yok); `panel:dogrula` 6 ölçüt eskidi/çevrildi
  (gerekçeleri yorumda); harness süre mutasyonu «dal geri geldi»ye taşındı.

### HALİL TEST LİSTESİ

1. `/` → «Bugün ne yapmalıyım» şeridinde **5 çip**: Onay bekleyen · Paketlenecek
   · İade bildirimi │ Mal kabul · Kârı hesaplanamayan. «Komisyon oranı boş kanal
   SKU» ve «Komisyon tarifesi» **yok**.
2. Sağ üstteki **çan** → «38 kanal SKU'sunun komisyon oranı boş» (amber) satırı
   görünmeli; tıklayınca `/kanal-sku?eksik=1` açılmalı ve **38 satır** listelemeli.
3. Tarife penceresi bugün **temiz** olduğu için çanda «Komisyon tarifesi
   yenilenmeli» **görünmemeli**; pencere bitmeye 3 gün kalınca görünecek.
4. Çandaki toplam bir arttıysa artan o olmalı (oransız SKU).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`Uyari` ×4 tr+en; `Gorevler` −6) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #16)

---

## 🟢 K268 — ALIMLAR SATIRI: ÜRÜN/KALEM/KART ORTA SÜTUNA, SATIŞLAR DÜZENİ KORUNDU · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → KAPANDI 28.09: YERİNE K292 GELDİ (Alımlar satışlarla birebir tabloya döndü; K268'in sagGenis düzeni kaldırıldı, gerekçesi kodda) — bu kalem yeniden açılmaz]
Kullanıcı 24.09: _«alımlardaki ara boşluğa dikdörtgendeki bilgiler geçsin»_ ve
satışlar tablosunu göstererek _«buradaki düzeni koruyamaz mıyız»_. K235 alımları
satır kartına almıştı; ürün/adet/kalem/kart manşetin altındaki bağlam satırında,
tutar+durum+eylemler sağda — arada koca bir boşluk.

### YAPILAN

- `SatirKarti` **`sagGenis`** prop'u: sağ blok satırın kalanını alır
  (`sm:flex-[2] sm:min-w-0`); verilmezse eski davranış AYNEN — öteki 7 ekran
  değişmedi. Satışlar tablosuna dokunulmadı.
- Alımlar: ürün (kârlılık kartına bağlantı, uzun ad kırpılır) + altında
  «adet · kalem · kart» sağ ızgaranın **ilk, esnek** sütununda; sonra tutar ·
  durum · eylemler. Sütun sırası satışlar tablosuyla aynı okunur (tarih/kod ·
  hesap · ürün · tutar · durum · eylemler). Telefonda ızgara çözülür, akar.
- Bekçi (`satir-karti:dogrula`): `sagGenis` sınıfı · alımlar geniş+esnek ızgara ·
  ürün/kalem/kart bağlamda DEĞİL ortada.

### HALİL TEST LİSTESİ

1. `/alimlar` (masaüstü): her satırda solda **kod + sipariş no · tarih · hesap**,
   ortada **ürün adı** ve altında «N adet sipariş · N kalem · Kart ••1234», sağda
   tutar · durum rozeti · eylem düğmeleri — ortadaki boşluk kalmamalı.
2. Ürün adına tıklayınca kârlılık kartı açılmalı (K235 davranışı).
3. Uzun ürün adı kırpılmalı, üstüne gelince tam ad ipucu olarak çıkmalı.
4. `/satislar` tablosu **aynen** (değişiklik yok).
5. Telefonda alımlar satırı: bilgiler alt alta sarar, yatay kaydırma yok.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #3 · #9 · #12)

---

## 🔴 K264 — N11 «ÇEKİM KOŞMADI» YANLIŞ ALARMDI: BOŞ ÇEKİM DAMGA YAZAR, ROTA 503 · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → ÖLÇÜLDÜ 28.09 (salt okuma, canlı iz): N11 damgası 25.09'dan beri kesintisiz — 25.09: 707 · 26.09: 752 · 27.09: 748, hepsi boş çekim (apiPaket 0), en uzun ara 20 dk → yanlış «koşmadı» alarmı doğamaz. ⚠ Madde 4 (gerçek N11 siparişi) AÇIK: bu aralıkta N11 siparişi yok, yol tetiklenmedi]
Kullanıcı 24.09 09:58: panel _«N11 çekimi 660 DAKİKADIR koşmadı — zamanlayıcıyı
kontrol edin»_ diyor, cron-job.org her 2 dk **200 OK** — _«N11 normal çalışıyor
görünüyor, problem nedir?»_

### ÖLÇÜM (canlı iz, `scripts/tmp/n11-iz-olcum.ts`, salt okuma)

    N11_SIPARIS_ICE_AKTARMA  son damga 23.09.2026 23:58:13  (paket 1 · yazılan 0)
    damga/gün: 20.09 387 · 21.09 741 · 22.09 751 · 23.09 748  (= her 2 dk)
    24.09 00:00'dan sonra: 0 damga
    canli:n11-saglik → AÇIK/BOŞ  «paketler (200, kayıt yok)»

Zamanlayıcı ve N11 API sağlam. Çekirdek `sellerId`yi **paketlerden** okuyor;
paket yoksa `sellerIdler.length !== 1` → **`atlandi: "HESAP"`** → damga yok →
rota **200** → cron-job.org yeşil → panel damgaya bakıp _«koşmadı»_ dedi ve
kullanıcıyı zamanlayıcıya yolladı. Boş ile başarısız ayırt edilmiyordu
(anayasa: «boş sonuç ile temiz sonucu ayırt edemeyen denetim, denetim değildir»).

### YAPILAN

- `canli-n11-ice-aktar.ts`: **0 paket = başarılı koşum.** Hesap defterden çözülür
  (`channel N11` + `externalId` dolu, **tekil** — ölçüldü: AXCALI · 4534966; SEDA
  externalId'siz, kümeye girmez); damga `apiPaket: 0` ile yazılır; K168 onay
  kuyruğu boş çekimde de işler; özet `kip: YAZIM`. Tekil değilse HESAP dalı meşru.
- Üç cron rotası (`ty` · `hb` · `n11`): **`atlandi` → HTTP 503**, koştuysa 200.
  cron-job.org'un yeşili artık «koştu» demek; kimlik/hesap arızası kırmızı görünür.
- Bekçi: `ice-aktarma:dogrula` 5 ölçüt (dal sellerId kapısından ÖNCE · damga ·
  YAZIM özeti · hesap defterden · rota 503); `cron-yollari:dogrula` bölüm 3, küme
  desenden (`CekimKos(` çağıran her rota, taban ≥ 3). Mutasyon 2 (dal kapalı ·
  damga yok) `ice-aktarma-mutasyon`da; rota 503 elle mutasyonla sınandı.
- Panel cümlesi değişmedi: damga artık gerçekten «koştu» demek.

⚠ **TY ve HB aynı desende mi?** İkisi de `atlandi: HESAP` taşıyor; TY hesabı
hangi yoldan çözüyor ölçülmedi (siparişi hiç boş dönmedi). Açılış şartı: TY/HB'de
ilk boş çekim damgası kaçarsa aynı dal oraya da yazılır.

### HALİL TEST LİSTESİ

1. Deploy'dan 2–4 dk sonra `/` → sağ üstteki kırmızı **«N11 çekimi … DAKİKADIR
   koşmadı»** satırı **kaybolmalı** (N11 hâlâ 0 paket dönse bile).
2. cron-job.org → N11 işi geçmişi: koşumlar **200 OK** kalmalı; süre 1–3 sn.
3. Kontrol (isteğe bağlı): cron-job.org'da işi 1 kez elle tetikleyin → yine 200;
   panelde N11 damgası «1 dk önce» olmalı.
4. N11'de gerçek bir sipariş düşünce: paket sayısı > 0 → normal içe aktarma
   yolu; sipariş `/satislar`da onay kuyruğunda görünmeli (davranış değişmedi).

**mobil doğrulama:** ekran değişikliği yok · **i18n: ✓** (metin yok)

---

## 🟢 K298 — TARİFE EKRANI BAĞSIZ SATIRI BUGÜNKÜ KATALOGLA EŞLEŞTİRİR (YAZMADAN) · 28.09.2026 · [CANLIDA f941c59 — HALİL TESTİ GEÇTİ 28.09 (Philips BHD500 katalogda, dilimler %11,8·%9,5·%7,8; Test 24 NET dilim oranıyla); MİMAR ONAYI BEKLİYOR]

Kullanıcı (Tarife hesaplama, HB): Philips BHD500 `HBCV00000R0H0K` → «Bu ürün kataloğunuzda yok». Ölçüldü: pencere
23.09 00:07'de yüklendi, kodun aktif Philips'e kanal kodu olarak bağlanması 07:28 — satırın `variantId`si yükleme
anının fotoğrafı. Aynı durum N11 21.09 penceresinde **13 ürün** (11'i N11 listeleme senkronunun 22.09'da kurduğu
kanal kodlarıyla, 2'si HB kodlarıyla; 13'ü de ADLA doğrulandı — doğru ürünler).
- ⛔ **21.09 KARARI DARALTILDI, ÇEVRİLMEDİ:** «geçmiş penceredeki bağsız kalem fotoğraftır» DENETİM için geçerli ve
  dokunulmadı. Tarife ekranı «bugün bu fiyattan satarsam» diye soruyor → bağsız satırı OKUMA ANINDA bugünkü katalogla
  çözer, **hiçbir şey yazmaz**, satırda «Tarife yüklenirken eşleşmemişti; bugünkü kataloğa göre eşleşti» yazar.
- Kural TEK gövde `lib/komisyon/tarife-eslesme.ts` (+ `-veri.ts`): yükleyici ve ekran aynı kuralı çağırır (dört rol,
  bütün kanallar, çakışan kod bağlanmaz, kanal önce). `tarife-yaz.ts` davranışı değişmedi; gerekçe yorumları yerinde.
- Bekçi `tarife:dogrula` «dört rol» bölümü kaynak taramasından DEĞER testine taşındı (+ ekran 3 ölçüt: yalnız bağsızı
  çözer · hiçbir şey yazmaz · kaynağı yazar). Yeni harness `tarife-eslesme-mutasyon` **5/5** (zararsız dahil).
  `teklif-tanima-mutasyon`un 3 çapası refaktörle koptu → yeni yerlerine taşındı (34/34), silinmedi.
- 21.09 pano notu «kalan 11 kod gerçekten kataloğumuzda yok» ESKİDİ: 22.09 N11 senkronuyla hepsi katalogda.

─── ② 28.09 — HALİL TESTİ 23 · 24 · 25 GEÇTİ (Philips notu + NET hesapla; N11 «0 eşleşmedi») AMA Test 24 bir
KUSUR gösterdi: Philips NET satırlarının HEPSİ «komisyon %15», dilimler %11,8 · %9,5 · %7,8. Kök: dilimi okuyan İKİ
yer (fiyat denemesi zemini `simulasyonZeminleri` · satış kaydının oranı `satisTarihiTarifesi`) yalnız KAYITLI bağa
bakıyordu; ① yalnız «katalogda» işaretini düzeltmişti. Kullanıcı: «yanılgı istemiyorum, en doğrusu olsun» → ikisi de
ortak seçim kuralına bağlandı (`varyantKalemleriniSec`: bağlı satır önce, yoksa bağsız satır bugünkü katalogla;
YAZMAZ). Canlı salt okuma: HB dilimleri 15 · 11,8 · 9,5 · 7,8 bulunuyor; bağlı Grundig değişmedi.
Ölçüldü (geçmiş): bağsız satır yüzünden tek oranla kaydedilmiş satış kalemi **1** (HB 4711041918, ₺2.848 en üst
dilim → %15 zaten doğru) — düzeltilecek geçmiş YOK, mekanizma kuruldu. Bekçi +5, harness 5→**9/9**.
HALİL (yeniden): Tarife hesaplama → HB 23.09 → Philips → NET hesapla → kargo 110 → Göster: ₺2.708 satırı
«komisyon %11,8», ₺2.572 «%9,5», ₺2.437 «%7,8»; şu anki fiyat ₺2.649 → «%11,8».

### HALİL TEST LİSTESİ (canlı)
1. Fiyatlandırma ve Analiz → Tarife hesaplama → pencere «Hepsiburada · 23.09.2026 – 30.09.2026»: üstteki kutu
   «**0** ürün kataloğunuzla eşleşmedi»; Philips BHD500 kartında «Tarife yüklenirken eşleşmemişti; bugünkü kataloğa
   göre eşleşti» ve **NET hesapla** düğmesi var.
2. Philips'te NET hesapla → kargo `110` → Göster → dilim satırları gelir.
3. Pencere «N11 · 21.09 – 04.10»: «0 ürün eşleşmedi»; LEGO 42221 Artemis kartında aynı not ve NET hesapla.
4. Trendyol penceresi: hiçbir kartta bu not yok (hepsi yüklemede eşleşmişti).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`TarifeAynasi.bugunEslesti`) · **kullanıcı kolaylığı: ✓** (İlke #5 · #9)

---

## 🟢 K297 — NAKİT TAKVİMİ «+-₺…» ÇİFT İŞARET · 28.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (−₺4.472,69 kırmızı, «+-» yok; yürüyen −33.804,07 · −18.683,33 · 15.942,99 öncekiyle aynı); MİMAR ONAYI BEKLİYOR]
Kullanıcı ekran görüntüsü: `4114618000 +-₺4.472,69` · `4585707015 +-₺15.819,10`. İşaret YALNIZ yönden yazılıyordu,
tutar kendi işaretiyle biçimleniyordu; eksi GİRECEK (kesinti/iade mahsubu) iki işaret alıyordu. Yürüyen bakiye doğruydu.
Saf kural `lib/nakit-isaret.ts` (`nakitEtkisi`): kasaya etki = girecekse tutar, çıkacaksa −tutar; işaret ve renk
etkiden, tutar mutlak. Bekçi `panel:dogrula` +5 (4 değer · ekran gövdeyi çağırıyor), harness 89→**91** (yalnız yön ·
işaretli tutar — ikisi kırmızı).

### HALİL TEST LİSTESİ
1. Nakit takvimi → 28.09: `4114618000` satırı **−₺4.472,69** ve kırmızı (artık «+-» yok).
2. Gecikmiş kutusunda `4585707015` → **−₺15.819,10** kırmızı; yanındaki +₺15.819,10 yeşil kalır.
3. Günlerin «yürüyen» rakamları öncekiyle AYNI (yalnız gösterim düzeldi).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) · **kullanıcı kolaylığı: ✓** (İlke #5)

---

## 🟢 K296 — TELEFONDA «DÜZENLE» VE «PASİFE AL» AYNI KUTUDA (ALTI EKRAN) · 28.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (telefon: KDV kategorileri · düzeltme nedenleri · tedarikçiler · raf konumları)]
Kullanıcı (KDV kategorileri, telefon): _«görüntü problemli»_. «Pasife al» ortak eylem kutusundaydı (52 px, ikon
üstte), «Düzenle» düz yatay düğme — iki komşu iki biçim, eşit ızgara yok. Tarama aynı karışıklığı ALTI ekranda
buldu: KDV kategorileri · düzeltme nedenleri · tedarikçiler · raflar · kart detayı · kanal hesapları (sil düğmesi).
- Ortak bileşene `SatirEylemDugmesi` (tıklamayla düzenleme kipini açan eylem, `SatirEylemi` ile AYNI kutu);
  altı ekran `SatirEylemleri` eşit ızgarasına bağlandı. Masaüstünde düzenle de ikon (ötekilerle aynı, İlke #10).
- **Desen yasağı** (`satir-karti:dogrula`, dosya listesi yok): `<DurumDegistirButonu` çizen her dosya
  `<SatirEylemleri` kullanır ve çıplak `<Pencil` çizmez; taban ≥ 6 (bugün 7). Harness 39→**42** (düz düğmeye dönüş ·
  ızgaradan çıkma · ortak sınıfın kalkması — üçü kırmızı).

### HALİL TEST LİSTESİ (telefon, canlı)
1. Tanımlar → KDV Kategorileri: her satırda «Düzenle» ve «Pasife al» **aynı boyda**, yan yana iki eşit kutu.
2. «Düzenle»ye dokunun → satır düzenleme kipine geçer (davranış aynı).
3. Aynı görünüm: Düzeltme nedenleri · Tedarikçiler · Raf Konumları · bir kartın detayı · Kanal hesapları.
4. Bilgisayarda: bu ekranlarda Düzenle artık ikon (üstüne gelince «Düzenle» yazar), Pasife al'ın yanında.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) · **kullanıcı kolaylığı: ✓** (İlke #8 · #10)

---

## 🟢 K295 — TRENDYOL KATEGORİSİ «N ÜRÜN» → ÜRÜN LİSTESİ · 28.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (243 ürün → 243 kayıt, 2. sayfada süzgeç duruyor, «Süzgeci kaldır»)]
Kullanıcı (eşleşme ekranı, «243 ürün» işaretli): _«kategoriye tıkladığı zaman o kategorideki ürünleri
listelemeli»_ (İlke #16). Süzgeç sözleşmesinin sahibi `lib/ty-kategori-suzgeci.ts`: eşleşme sayımı
(`TY_KATEGORILI_URUN`), Ürünler listesi ve Excel AYNI koşuldan (yalnız AKTİF ürün — sayım öyle sayıyor;
Ürünler normalde pasifi de gösterir, süzgeç açıkken göstermez → sayı = liste).
- Eşleşme: «N ürün» bağlantı (0'da bağlantı yok). Ürünler: `?tyKategori=` · rozet «Trendyol kategorisi: X ·
  yalnız aktif ürünler» + «Süzgeci kaldır» · arama/sayfalama/Excel taşır · koşul AND ile (arama ezilmez).
- Yan düzeltme: Ürünler başlığındaki «N kayıt» SAYFANIN satır sayısıydı (≤50) → toplam.
- ⚠ Ölçülen ama bu pakette dokunulmayan: Ürünler Excel'inin arama koşulu ekranınkinden dar [→ KAPANDI 28.09: K302 — ekran ve Excel tek gövdeden] (kanal SKU,
  eski kod, satış kodu Excel'de aranmıyor) — «sayı = liste» ihlali, ayrı kalem.
- Bekçi `kategori-eslesme:dogrula` 2→3 bölüm (40) · harness 14→**18** (pasif açılır · adres kodlanmaz ·
  spread · sayfalama düşürür — dördü kırmızı). `arama:dogrula` «sayım ve liste aynı süzgeç» ölçütü ESKİDİ →
  `kosul`a taşındı (gerekçe dosyada; eski koşula dönüş mutasyonu kırmızı).

### HALİL TEST LİSTESİ (canlı)
1. Ayarlar → Kategoriler → Trendyol eşleşmesi: «243 ürün» yazısı bağlantı (altı çizili).
2. Tıklayın → Ürünler açılır; üstte «Trendyol kategorisi: Lego & Yapı Oyuncakları · yalnız aktif ürünler»;
   başlıkta **243 kayıt** (eşleşmedeki sayıyla aynı).
3. 2. sayfaya geçin → rozet durur, başlık yine 243.
4. Arama kutusuna «Ninjago» → hem kategori hem arama uygulanır; rozet durur.
5. «Süzgeci kaldır» → bütün ürünler, rozet yok.
6. Süzgeç açıkken «Excel indir» → dosyada yalnız o kategorinin ürünleri.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`Urunler.tyKategoriSuzgeci` · `suzgeciKaldir`) ·
**kullanıcı kolaylığı: ✓** (İlke #5 · #9 · #15 · #16)

---

## 🟢 K294 — PHILIPS BHD500 MARKASI BRAUN KAYITLIYDI · 28.09.2026 · [CANLI YAZIM YAPILDI — kullanıcı onayı «önerine katılıyorum»]

K231 testinde görüldü: adı Philips, markası «BRAUN» (ilk SKU `KUC-BR-BHD50-01` önekinden), resmi yok.
Ölçüldü: adı Philips olup markası Braun olan TEK ürün. Tek kayda kilitli betik (kuru koşum → `--yaz`):
marka Philips (tablo bağı PHL) · Firma SKU `KUC-BRN-0004` → **`KUC-PHL-0045`** (PHL'de 1–44 dolu; SKU/Firma
SKU/eski kodda çakışma 0) · eski kod `EskiKod`a (`FIRMA_SKU`) — okutulunca bulunur · resim pasif ikizin
(`HBCV00000R0H0K`) Trendyol resmi. Şartlı güncelleme, tek işlem, iz `MARKA_DUZELTILDI` (eski/yeni),
anlık görüntü `veri/ozel/k294-philips-anlik-*.json`. Satış/stok/kâr DEĞİŞMEDİ.
Rafta `KUC-BRN-0004` etiketi varsa çalışmaya devam eder; yenisi isteğe bağlı.

---

## 🟢 K293 — ÜRÜN ANALİZİ TELEFONDA: SÜZGEÇLER KATLANIR, LİSTE İLK EKRANDA · 28.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (telefon: liste ilk ekranda, kanal düğmeleri sarılı, Trendyol seçilince «Bu ay · Trendyol» + 1); MİMAR ONAYI BEKLİYOR]
Kullanıcı: _«mobilde ürün analizi filtrelerden dolayı çok verimsiz»_ · onay «başla». Ölçüm (kaynak): telefonda
listeden önce 9 süzgeç bloğu alt alta (Sırala/Yön/Satır/En az adet/En az ciro beşi TAM genişlik; 11 kanal
3–4 satır; dönem çipleri sarıyor) → ilk ürün 1,5–2 ekran aşağıda.

- **Telefon:** eksen sekmeleri (ve mevsim çeyrekleri) tek satır yana kayar · arama HEP açık · kalan her şey
  `TelefonSuzgecKabi` içinde, varsayılan KAPALI; düğmede açık süzgeçlerin ÖZETİ + sayısı («Süzgeçler (N)»).
  Açılınca: Sırala·Yön·Satır tek satır, En az adet·ciro tek satır, dönem/kanal/raf yaşı çipleri tek satır kayar
  («Özel aralık» kaydırılan satırın dışında — açılan form kırpılmasın), Uygula/Temizle eşit genişlik.
- **Masaüstü aynen** (`md:block`, iç kap `md:contents`, ızgara `sm:` üstü değişmedi).
- **Kural saf gövdede** `lib/rapor/analiz-ozeti.ts`: sayı yalnız VARSAYILANDAN sapanı sayar (Bu ay · tüm kanallar ·
  TRY sayılmaz; dönem yine de özette yazar); stok ekseninde dönem/kanal yok, kova yalnız stokta.
- **Bekçi** `urun-analizi:dogrula` 13→14 bölüm, 171 ölçüt · harness **21/21** (+4: varsayılan dönem sayılıyor ·
  kova her eksende · panel telefonda açık gelir · panel masaüstünde gizli — dördü kırmızı).

─── ② 28.09 (kullanıcı: «telefonda Trendyol yok»): kanal satırı yana KAYIYORDU, kaydırma çubuğu gizliydi;
alfabetik sırada Trendyol en sonda ekran dışında kaldı → kanal düğmeleri telefonda da SARAR (satışı olan
5 kanal). Bekçi +1 ölçüt, harness +1 mutasyon (22/22). Canlıda `a350144`.

### HALİL TEST LİSTESİ (telefon, canlı)
1. Ürün analizi: sekmeler tek satırda, parmakla yana kayıyor.
2. Arama kutusu görünüyor; altında «Süzgeçler» düğmesi; HEMEN ardından toplam kutusu ve liste — ilk ürün ilk
   ekranda.
3. Hiç süzgeç yokken düğmede «Bu ay» yazar, sayı rozeti YOK.
4. Düğmeye dokunun → süzgeçler açılır: Sırala · Yön · Satır sayısı üç kutu tek satırda; En az adet · En az ciro
   tek satırda; dönem ve kanal düğmeleri tek satırda yana kayıyor.
5. Kanal olarak Trendyol seçin → sayfa yenilenir, panel kapalı gelir; düğmede «Bu ay · Trendyol» ve rozet **1**.
6. Bir marka işaretleyip Uygula → rozet **2**, özette «Marka: 1».
7. Bilgisayarda aynı ekran: süzgeçler eskisi gibi açık, «Süzgeçler» düğmesi YOK.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`UrunAnalizi.suzgecler` · `ozetEtiketSayi`) ·
**kullanıcı kolaylığı: ✓** (İlke #8 · #9 · #10 · #12 · #13)

---

## 🟢 K292 — ALIMLAR SATIŞLARLA BİREBİR: MASAÜSTÜ TABLO + TELEFON KARTI · 27.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (bilgisayar tablo hizası + telefon kartı); MİMAR ONAYI BEKLİYOR]
Kullanıcı (ekran görüntüsü, /alimlar): _«burası düzensiz, satışlar sayfasını referans al — alım sayfasını
satışlara benzet»_ · onay 27.09. Kök: satır kartı (K235/K268) her satırda genişliği kendisi hesaplıyordu;
«Teslim alındı» rozeti ya da uzun tutar ürün sütununu satırdan satıra kaydırıyordu. Tablo tek hiza paylaşır.

- **Masaüstü** 7 sütun (tavan): Tarih (+sipariş no, kopyalanır) · Alım kodu · Kanal/hesap · Ürün (resim +
  ad → kârlılık kartı + «N adet · N kalem · kart») · Tutar · Durum · Eylemler. İptal satırı üstü çizili/soluk
  (satışlarla aynı; `iptalliMi` önceden tanımlı ama kullanılmıyordu).
- **Telefon** `ListeKarti` — satışlardaki kart (resim · başlık ürün · alanlar · eylemler).
- ⛔ **K235/K268 kararı çevrildi, gerekçesi kodda duruyor.** `SatirKarti.sagGenis` tek kullanıcısını kaybetti →
  kaldırıldı (eski gerekçe bileşende).
- **Bekçi** `satir-karti:dogrula` K268 ölçütü ESKİDİ → taşındı (tablo + ListeKarti · ürün hücresinde ad/adet/
  kalem/kart · başlık sütunu = satır hücresi ≤ 7 · sagGenis yok) · `urun-gorseli:dogrula` alımlar (1,0)→(1,1).
  Harness 36→**39** (kart bilgisi düştü · başlıksız sütun · telefon kartı kalktı — üçü kırmızı).
  ⚠ Yolda yine betik kaçışı bozuldu (ters bölü + b → backspace; bu satırın kendisi de ilk yazımda bozuldu); `kontrol-karakteri` + bekçi yakaladı, elle düzeltildi.

### HALİL TEST LİSTESİ (canlı)
1. Bilgisayarda **Alımlar**: üstte sütun başlıkları (Tarih · Alım kodu · Kanal hesabı · Ürün · Tutar · Durum ·
   Eylemler); bütün satırlarda ürün adı **aynı hizadan** başlıyor, «Teslim alındı» satırı kaymıyor.
2. Uzun ürün adı hep aynı genişlikte «…» ile kesiliyor; üstüne gelince tam ad.
3. Ürün adına tıklayınca kârlılık kartı; tarihe tıklayınca alım detayı; sipariş no ve alım kodunun yanında
   kopyala ikonu.
4. İptal edilmiş bir alım (süzgeçten «İptal») üstü çizili ve soluk.
5. Telefonda **Alımlar**: kartlar Satışlar'daki gibi — solda resim, başlık ürün adı, altında eşit kutular
   (Alım kodu · Sipariş no · Adet · Tutar · Durum · Kanal hesabı · Kart), düğmeler tek satırda.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) · **kullanıcı kolaylığı: ✓** (İlke #3 · #4 · #10 · #12)

---

## 🟢 K291 — ÜRÜN ETİKETİ BASIMI (XP-490B, FİRMA SKU BARKODU) · 27.09.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 27.09 (40×30 basıldı, kesilme yok, 3 adet ayrı etiket; USB okuyucuyla okundu); MİMAR ONAYI BEKLİYOR]

─── ② 40×30 KARAKODLU (`c9fb71e`, 27.09): kullanıcının ürün rulosu 40×30; Code128 çizgisi 203 dpi'de
~1,6 nokta (güvensiz) → 40×30 karekod + kod iki satır (ön ek / sıra no), VARSAYILAN ölçü. Bekçi 28,
harness 10/10. ⚠ Basılan ilk etiket `OYU*LEG*0020` okundu: etiket DOĞRUYDU, USB okuyucu ABD klavye
düzenindeydi (TR Q'da `-` tuşu `*` yazar; küçük `i` → `ı`). Kullanıcı okuyucuyu ayarladı, düzeldi.
Sistem tarafı emniyet («bulunamazsa `*`→`-`, `ı`→`i` ile bir kez daha ara») ÖNERİLDİ, onay yok —
açılış şartı: ikinci bir okuyucu/bilgisayarda aynı belirti.

Kullanıcı: yazıcı **Xprinter XP-490B** (termal, 4 inç); rulo kargo ölçüsünde (100×100 / 100×150);
içerik kararı «Firma SKU barkodu + kod + ürün adı» (raf YAZILMAZ — ürün taşınırsa etiket yalancı olur).

- **Gövde** `lib/urun-etiketi.ts`: raf etiketiyle AYNI Code128 çizici; ölçü seçilebilir (100×100 ·
  100×150 · 50×30); **sessiz bölge** denklemden (k = 10·en/(M+20)) — düz %6 kenar 50×30'da 10 modülün
  ALTINDA kalıyordu; basılamayan kod «BASILAMADI» (boş kâğıt yok); ad kelime sınırında kısalır.
- **Ekran** `/urunler/etiketler` (Ürünler sayfasında bağlantı, izin `urun.gor`): ortak arama (eski kod
  da bulur) → adet → Yazdır; her adet AYRI sayfa, `@page` = etiket ölçüsü; ölçü adreste.
- **Bekçi** `urun-etiketi:dogrula` 22 — ⭐ etiket **203 dpi'de resme çevrilip zxing ile OKUNUYOR** (3 ölçü ×
  2 kod, «aynı kodu veriyor») · harness **8/8**. Yolda iki kusur: satır sınırı İKİ kapıdaydı (biri
  ötekinin arkasında mutasyonu gizledi → tek kapı) · örnek ad sınırı hiç zorlamıyordu (veri düzeltildi).

### HALİL TEST LİSTESİ (canlı + gerçek yazıcı)
1. Ürünler → **Ürün etiketi bas** → ölçü **100×100** seçili.
2. Aramaya `OYU-LEG-0001` → ürün çıkar, önizlemede barkod + kod + ad.
3. Adet **1** → **Yazdır (1 etiket)** → yazdırma penceresinde yazıcı **XP-490B**, kâğıt **100×100 mm**,
   kenar boşluğu **yok**, ölçek **%100** → bas.
4. Basılan etiketi **Okut** ekranında kamerayla ya da USB okuyucuyla okutun → LEGO Ninjago Zilvar bulunur.
5. Adet 3 yapıp basın → üç ayrı etiket çıkar (üst üste binmez).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`UrunEtiketi`) · **kullanıcı kolaylığı: ✓** (İlke #5 · #7 · #17)

---

## 🟢 K290 — KATMANLI BEKÇİ TURU: PUSH HIZLI, GECE TAM + GERİYE TARAMA · 27.09.2026 · [KOD YAZILDI — İLK GECE TURU BEKLİYOR → 28.09 İLK GECE TURU: 174/177, üç harness (sayım · hata · ürün analizi) temiz kopyada CRLF yüzünden «0 kez geçiyor» dedi → desenNormalle'ye bağlandı (CRLF hedeflerle 22/22 · 24/24 · 22/22), mutasyon-capa'ya desen yasağı (iki yönlü). İKİNCİ GECE YEŞİL BEKLENİYOR → 29.09 İKİNCİ GECE TURU **182/182 YEŞİL** (iz `GECE_BEKCI_TURU`, 4186 sn, sha 260660e); MİMAR ONAYI BEKLİYOR]
Kullanıcı: _«her seferinde olunca işlem maliyeti çok uzuyor»_ · _«gün sonunda koşulmamış bekçilerde
problem varsa geriden süpüremez mi»_ → onay («evet»). Ölçüm: tur 171 kontrol, duvar saati 40–45 dk;
bekçiler ~9 dk, süreyi 46 mutasyon denetimi dolduruyor. 22.08 kararı («bütün bekçiler») özüyle
KORUNDU — CLAUDE.md'de eski gerekçe yerinde, yeni katman altında.

- **Push** (`.githooks/pre-push` → `bekci.ts --taban=<uzak sha>`): BÜTÜN bekçiler + yalnız değişen
  dosyalara DOKUNAN mutasyon denetimleri (`scripts/tur-secimi.ts`: bozduğu dosya · kendi dosyası ·
  bekçisi · bekçinin içe aktardığı kaynak). Emin değilsen KOŞ: aralık okunamazsa / çok dal /
  ortak harness aracı değişti / bağ çözülemedi → HEPSİ. `TAM_TUR=1` → tam tur.
  Ölçüm (K285–K288 üzerinde): 46 denetimin **12–16**'sı seçilirdi. ⚠ İlk hâlde «ortak altyapı»
  fazla genişti (`package.json` · `mutasyon-hedefleri.ts`) ve 4 paketin 4'ünde «hepsi»ne düşüyordu.
- **Gece** (`scripts/gece-turu.cmd` → `gece-turu.ts`, 00:30): canlı sürüm (`origin/main`) ayrı
  çalışma ağacında (`../axcali-gece`, yerel test veritabanı — canlıya dokunmaz), TAM tur; kırmızı
  mutasyon denetiminde `git bisect run` ile bozan push bulunur (denetim son yeşil gecede yoksa
  taranmaz — yanlış push suçlanmaz); sonuç canlı `AuditLog` → `GECE_BEKCI_TURU`; hazırlık düşse
  bile iz yazılır.
- **Görünürlük:** çan `geceTuruSorunlu` (amber, `ayar.yaz`; kırmızı sayısı · tur düştü · son iz
  36 saatten eski = KAÇTI) · ekran `/ayarlar/gece-turu` (menü: Veri → Gece bekçi turu; el kitabı).
- **Bekçi** `tur-secimi:dogrula` 26 — ⭐ **SÖZ GERÇEK VERİYLE:** 46 denetimin her biri, bozduğu HER
  dosya ve bekçi/kaynağı tek başına değişince SEÇİLİYOR · harness **12/12**.

**AÇIK:** ① zamanlayıcı görevi (`Selliora Gece Bekci Turu`, 00:30) kuruldu mu — kurulum bu paketin
son adımı · ② **ilk gece turu** ve kaydının ekranda görülmesi · ③ geriye taramanın GERÇEK bir
kırmızıda ilk koşumu (bugün tetiklenemiyor — tetiklenemeyen yol «geçti» sayılmaz) · ④ sonraki
adım: kontrolleri GitHub Actions'a taşımak (depo açık → ücretsiz; DB isteyen bekçiler ölçülmeli).

### HALİL TEST LİSTESİ
1. Bu paketin push'unda tur başında «KİP: PUSH — N değişen dosya · M mutasyon denetimi koşar ·
   K atlanır» satırı görünür; süre 40–45 dk yerine belirgin kısa.
2. Yarın sabah: Menü → Veri → **Gece bekçi turu** → bu gecenin satırı: «Yeşil · 17x/17x», sürüm
   kodu, süre. Çanda gece turu uyarısı YOK.
3. Bilgisayar bir gece kapalı kalırsa ertesi gün ekranda kırmızı «en az bir gece KAÇMIŞ» kutusu.

**i18n: ✓** (`GeceTuru` + çan + menü) · **kullanıcı kolaylığı: ✓** (İlke #5 · #13 · #16)

---

## 🟢 K288 — MARKA LİSTESİ GERİ YÜKLEME + ARAMA (İLKE #17) · 27.09.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 27.09 (Markalar arama/kod/sayılar/önizle kapalı; SKU önizleme arama); MİMAR ONAYI BEKLİYOR]

Kullanıcı: _«markalarda olmayanı indirebiliyoruz ama düzeltip yükleyemiyoruz, onu da kurgula»_ ·
_«Markalar kısmında arama tuşu yok, aradığım bir markayı bulmak saatler alır»_ · **KURAL:** _«birçok
verinin olduğu her sayfada mutlaka arama tuşu bulunsun»_ → **CLAUDE.md İlke #17** (kontrol listesi 17 madde).

- **Yükleme** (Markalar ekranı, izin `urun.yaz`): «markası boş ürünler» Excel'i doldurulup yüklenir →
  ÖNİZLEME (yazmaz) → onay → yazım. Saf plan `lib/marka-yukleme.ts`: kimliğe göre; tablodaki marka
  TABLONUN adıyla + bağlı; yeni marka kullanıcının yazımıyla, bağsız; DOLU marka EZİLMEZ; hatalı satır
  sebebiyle, yazılmaz. Yazım şartlı + izli (`MARKA_LISTE_YUKLENDI`). Şüpheli yükleyiciyle aynı düzen.
- **Arama** (ortak `KodAramaKutusu`, kameralı, adrese yazılır): **Markalar** (ad/yazım/anahtar/kod,
  büyük-küçük/Türkçe harf farksız) · **SKU önizlemesi** (ad · eski kod · SKU · yeni kod · marka) ·
  **Trendyol kategori eşleşmesi** (208 satır). Sayılar ve «hepsini ekle» TÜM kümeden.
- ⚠ **Sözlük denetçisi kusuru bulundu ve düzeltildi:** `i18n-kontrol` noktalı anahtarı
  (`t("yukleme.baslik")`) çözemiyor, sözlükte VAR olanı «EKSİK» sayıyordu (bugüne kadar sabit iç içe
  çağrı yazılmamıştı). Yol artık çözülüyor; nesneye düşen çağrı da eksik sayılıyor. İki mutasyon
  (iç içe anahtarı sil · nesneye düşen çağrı) kırmızı görüldü.
- **Bekçi** `marka-yukleme:dogrula` 24 · harness **14/14**.

**Bugünkü veri işi:** kullanıcının doldurduğu «Markası boş ürünler.xlsx» (621 satır) → **620 ürüne
marka** yazıldı (577 bağlı; FİSHER PRIZE → Fisher Price, LENOVO 600 → Lenovo kullanıcı onayıyla;
44 ürün 33 yeni markada bağsız). 618'i uyuyan PASİF kayıt — kategori yazmaya gerek görülmedi.

### HALİL TEST LİSTESİ (canlı)
1. Tanımlar → Markalar → arama kutusuna **philips** → yalnız Philips satırı; «"philips" için 1 marka».
2. Aynı kutuya **KRC** → Karaca çıkar (kodla arama).
3. Aramadayken üstteki kutular değişmez (Tabloda / Bağlanmayı bekleyen tüm sayı).
4. «Doldurduğunuz listeyi yükleyin» kartı → dosya seçmeden «Önizle» kapalı; markası boş listeyi
   indirip 1 satıra marka yazıp yükleyin → önizleme «1 ürüne marka yazılacak» → Uygula → onay → sonuç.
5. Ürünler → SKU önizlemesi → arama **axcali1665** → tek satır `→ OYU-LEG-0001`; **OYU-LEG-0001**
   yazınca da aynı ürün.
6. Ayarlar → Kategoriler → Trendyol eşleşmesi → arama **süpürge** → Dik Süpürge vb. satırlar.

**mobil doğrulama kullanıcıda** · **i18n: ✓** · **kullanıcı kolaylığı: ✓** (İlke #5 · #6 · #10 · #17)

---

## 🟢 K289 — İLKE #17 TARAMASI: ARAMASIZ BÜYÜYEN LİSTELER · 27.09.2026 · [HALİL TESTİ GEÇTİ 28.09 (dört ekran, raf araması dahil); MİMAR ONAYI BEKLİYOR · geçmiş: ③ RAF BİREBİR KOD; öteki üç ekran GEÇTİ → ⚠ 28.09 test tarifi DÜZELTİLDİ: Raf Konumları kullanıcının kayıtlı menü düzeninde «Ayarlar» grubunda (kod varsayılanı Tanımlar); tarif kayıtlı düzene bakılmadan yazılmıştı]
Canlı kayıt sayıları (27.09): **Hakediş** partileri **69** · **Raf konumları** **43** · **Giderler**
**24** · **Tazminat** **21** — hepsi büyüyen listeler, arama kutusu YOK. Küçük ve sabit kalanlar
(tedarikçi 10 · kart 11 · kategori 25 · düzeltme nedeni 11 · kullanıcı 3) şimdilik muaf; kayıt
büyüdükçe yeniden ölçülür. ⚠ Tarama kaba: `.map(` + arama deseni yokluğu; detay/form ekranları elle
elendi. **Açılış:** K288 Halil testinden sonra, dört ekrana `KodAramaKutusu`. İleride desen yasağıyla
bekçiye bağlanabilir (liste ekranı ⇒ arama zorunlu) — ölçütü önce tasarlanmalı.

─── ② 27.09.2026 — dört ekrana arama (kullanıcı: «sonrasında bunu bitir»):
**Raflar** (kod/ad; kamerayla raf etiketi okutulur) · **Giderler** (açıklama · kategori · şablon · kart;
arama SORGUDA → toplam şeridi aramayla değişir, İlke #15; Excel AYNI koşul `lib/gider-arama.ts`; ay/kategori
süzgeci aramayı artık SİLMİYOR) · **Tazminat** (ürün · SKU · alım/sipariş no · tedarikçi; iki listede; «açık
alacak» özeti TÜM taleplerden ve bunu yazar; boş arama «hiç kayıt yok» DEMEZ) · **Hakediş** — asıl liste
(ödeme özeti) ZATEN aranabilirdi; eksik olan **parti** listesiydi → `pq` parametresiyle, SORGUDA (en yeni
50 tavanı eski partiyi gizlemesin). Bekçi `liste-aramasi:dogrula` 13 · harness **9/9**.
HALİL: Raflar'da `A1` → tek raf · Giderler'de bir kategori adı → liste VE toplam şeridi değişir, sonra ay
değiştirin → arama kaybolmaz · Tazminat'ta bir ürün adı · Hakediş → Detay → Partiler'de `Trendyol`.

─── ③ 27.09.2026 — HALİL TESTİ: 8·9·10·11 + D (Markalar) + E (SKU önizlemesi) GEÇTİ; **7 DÜŞTÜ:** «A1 yazınca A1, A11, A12 geliyor». Arama «içinde geçen» çalışıyordu; raf kodu bir KİMLİK ve okutulan etiket birebirdir. Kural `lib/raf-arama.ts` (saf): kod BİREBİR tutuyorsa yalnız o raf, içinde geçenler SAYI olarak yazar («… N raf daha var»; 0 ise cümle yok — ICU çoğul); birebir yoksa eski davranış («A» → hepsi). Bekçi 13→23 (değer + cümlenin iki hâli next-intl ile çizilerek), harness 9→13. HALİL: Raflar'da `A1` → yalnız A1 + «2 raf daha var» · `A` → A ile başlayanların hepsi.

---

## 🟢 K287 — ESKİ KOD TABLOSU + ARAMADA ESKİ KOD + YENİ BİÇİMDE «SKU ÖNER» · 27.09.2026 · [KOŞTU — UYGULANDI: 1.255 aktif varyant yeni kodda, `SKU_YENIDEN_KODLANDI` izi 1.255, `EskiKod` 1.255; eski kodda kalan 623 kaydın HEPSİ pasif (ölçüldü 27.09) — HALİL TESTİ GEÇTİ 27.09 (yeni etiket «Firma SKU», eski `axcali…` etiket «eski kod» ile bulundu, stokta eski kodla arama, «Öner» KAT-MRK-NNNN); MİMAR ONAYI BEKLİYOR]

Kullanıcı kararları 26–27.09: yeni kod **Firma SKU**'ya; eski kod **silinmez**, aramada ve okutmada
çalışır. «Ek alan» yerine **tablo** (onaylı): ikinci bir yeniden kodlamada ilk eski kod kaybolmasın;
`kod` benzersiz — eski kod başka ürüne yeni kod olamaz.

- **Migration** `20260927090000_eski_kod` (SAF EKLEME, canlıda koştu, yerel diff BOŞ, 58/58):
  `EskiKod` (variantId · kod UNIQUE · kaynak · createdAt), `ProductVariant` RESTRICT.
- **Arama/okutma:** `KOD_ROLLERI` + `eskiKodlar` (VARYANT kapsamı) → `kodKosulu` · `kodKosuluToplu`
  (TY/HB/N11 sipariş ve alış aktarımı) · `aramaKosulu` (tüm listeler) tek kaynaktan. Okutma ekranı
  «eski kod (önceki Firma SKU)» der; güncel kod önce söylenir. `arama:dogrula` ölçütü «dört ürün
  rolü» → «beş» (eskidi, gerekçesiyle güncellendi — susturulmadı).
- **«SKU öner»:** KAT-MRK-NNNN; marka kodu TABLODAN (addan kısaltma YOK), sıra SKU/Firma SKU/eski
  kodda aranır, çakışma barkod + eski kod dahil; marka tabloda yoksa sebebi + Markalar bağlantısı.
  Form öneriyi Firma SKU'ya yazar, SKU'yu yalnız BOŞSA (pazaryeri kodu ezilmez). ⚠ «Özdeşlik dalı»
  (12.08) kaldırıldı; eski gerekçe dosyada. **Bu yol önceden HİÇBİR bekçiyle korunmuyordu.**
- SKU önizlemesi eski kodu DOLU sayar · yedek `EskiKod` (varyantlardan sonra).
- **Bekçi** `eski-kod:dogrula` 16 · harness **12/12**.

**SIRA (kural):** önce bu kod CANLIYA çıkar (eski kodu tanıyan arama), SONRA uygulama betiği
koşar: her varyant için `EskiKod` ← eski Firma SKU, Firma SKU ← önizlemedeki yeni kod; şartlı,
satır satır, izli (`SKU_YENIDEN_KODLANDI`), anlık görüntülü. Kuru koşum kullanıcıya gösterilir.

### HALİL TEST LİSTESİ (uygulamadan SONRA, canlı)
1. `/okut`ta rafta duran bir ürünün **eski** etiketini okutun (ör. `axcali1665`) → ürün bulunur,
   altında «eski kod (önceki Firma SKU) ile eşleşti».
2. Aynı ürünün **yeni** kodunu okutun (ör. `OYU-LEG-0001`) → «Firma SKU» ile eşleşti.
3. Stok listesinde eski kodla arayın → ürün çıkar.
4. Ürünler → Yeni ürün: kategori + tablodaki bir marka seçip «Öner» → Firma SKU'ya `KAT-MRK-NNNN`
   gelir; SKU alanı doluysa değişmez.
5. Tabloda olmayan bir marka yazıp «Öner» → «markası tabloda yok» + «Markalar ekranında ekleyin».
6. SKU önizlemesi: bütün ürünler «Kodu zaten bu».

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`Okuma.alanEskiKod` + 3 `Urunler` anahtarı) ·
**kullanıcı kolaylığı: ✓** (İlke #5 · #7 · #9 · #10)

---

## 🟢 K286 — SKU ÖNİZLEMESİ (KAT-MRK-NNNN) · 26.09.2026 · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (1.256 «Kodu zaten bu»). ⚠ GÖRÜNTÜ KUSURU: 1 ürün «Kod alabilir» (Philips ProMix HR2520 KUC-PHL-0044 → 0046) — K294 BHD500'ü Philips sırasına sokunca önizleme baştan saymayı kaydırdı; veri doğru, hiçbir şey uygulanmıyor. ÖNERİ (onay bekliyor): kodu zaten kendi öneki ile doğru biçimde olan ürün «Kodu zaten bu» sayılsın, yeniden sayılmasın]
Kullanıcı kararları 26.09: model parçası **addan tahmin edilmez** (canlıda «1000W» güç değeri,
«KX» marka harfleri model sanıldı) → **sıra no**; yeni kod **Firma SKU**'ya; eski kod silinmez,
aramada çalışmaya devam eder (uygulama AYRI paket).

- **Kural** `lib/sku-onizleme.ts` (saf): `KAT-MRK-NNNN`, ön ek başına sıra, verilen KALICI sırayla.
  Kod alamayan UYDURULMAZ: `KATEGORI_YOK` · `KATEGORI_KODSUZ` · `MARKA_YOK`. Başka kayıttaki kod
  ATLANIR (kendi kodu hariç), sıradaki verilir.
- **Veri** `lib/sku-onizleme-veri.ts`: aktif varyant · kalıcı sıra (ürün giriş anı → varyant →
  kimlik) · çakışma kümesi BÜTÜN kayıtların (pasifler dahil) SKU/Firma SKU/barkodu. HİÇBİR ŞEY YAZMAZ.
- **Ekran** `/urunler/sku-onizleme` (izin `urun.gor`; Ürünler sayfasında bağlantı): durum kutuları
  (sıfırken de durur) · kod alamayanların TAMAMI · ilk 50 örnek · Excel «sku-onizleme».
- **Canlı (26.09):** 1.255 aktif ürün → **1.255 kod alabilir**, tekrar eden kod **0**, 172 ön ek
  (OYU-LEG ×245 · KUC-KRC ×112 · MUT-KRC ×60 …).
- **Bekçi** `sku-onizleme:dogrula` 21 · harness **13/13**.

**AÇIK:** ① uygulama paketi (Firma SKU'ya yazım + eski kodun aramada yaşaması — `kodKosulu`na
«eski kod» rolü; şema kararı gerekir) · ② `sku-oner.ts` yeni ürün için hâlâ ESKİ biçimi (2 harfli,
addan) öneriyor — uygulama paketiyle birlikte tabloya bağlanır · ③ etiket basımı (yazıcı/ölçü kararı).

### BUGÜNKÜ VERİ İŞLERİ (26.09, canlı, hepsi izli · şartlı · anlık görüntülü)
- **EAN — 391 ürün** (şüpheli listesi): HB sipariş detayı `productBarcode` **367** (K284-hb-ean) ·
  `alislar (5).xlsx` md5 b4ccfd3b…, tedarikçi sipariş no eşleşmesi **10** · HB katalog (mpop) **1** ·
  kullanıcı beyanı **13** (3'ü web teyitli: LEGO 42160, Grundig VCP 3930, Dolu 1848; Iceflow'da baştaki
  0 düşmüştü → `041604375644`, eBay teyidi). İş gören şüpheli ürünlerde EAN eksiği **0**.
  ⚠ Ölçüm: HB listeleme ucu barkod DÖNMÜYOR; sipariş detayı dönüyor (2024-06'ya kadar geriye).
- **Marka:** TY ürün kaydı `brand.name` ile **108** ürün (K285-ty-marka) · kullanıcı: Shark,
  Lamborghini ×3, Tefal · LG=LGE · «hepsini ekle» ile 6 marka + Lamborghini=LMB → tabloda **109** marka.
- **KDV — 21 ürün istisnası** (muhasebeci listesi + Oral-B D100 kullanıcı mesajı); kategoriye
  dokunulmadı, geçmiş satış değişmedi.
- **Pasif — 619 uyuyan kayıt** (kategori/marka boş · stok TAM 0 · 90 gün satış yok · HİÇBİR kanalda
  açık değil; ⚠ sipariş aktarımı yalnız AKTİF varyantı eşleştiriyor — kanalda açık 1 ürün hariç tutuldu).
- **TY eşitlemesi elle koşuldu:** 31 kategori + 31 görsel.

### HALİL TEST LİSTESİ (canlı)
1. Ürünler → başlığın altında **«SKU önizlemesi»** bağlantısı → tıklayın.
2. Üstte altı kutu: «Kod alabilir» **1.255** · diğer beşi **0** (Kategorisi yok, Markası tabloya bağlı
   değil, … hepsi görünür, sıfır yazar).
3. «Kod alamayan ürünler (0)» — «Kod alamayan ürün yok» yazmalı.
4. Örnek listede ilk satırlar: `axcali1719 → MUT-TFL-0001` (Tefal Optiss) · `axcali1665 → OYU-LEG-0001`.
5. «Excel indir» → 1.255 satır; «Önerilen yeni Firma SKU» sütunu dolu, aynı kod iki satırda yok.
6. Sayfayı yenileyin → aynı kodlar (sıra değişmemeli).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`SkuOnizleme`) · **kullanıcı kolaylığı: ✓**
(İlke #5 · #12 · #13 · #16)

---

## 🟢 K285 — MARKA KOD TABLOSU (3 HARFLİ, BENZERSİZ) · 26.09.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 26.09 (Karcher KRH→KAR→KRH izli; çakışma reddi ekranda görüldü); MİMAR ONAYI BEKLİYOR]

Kullanıcı: _«axcali21232 gibi anlamsız SKU istemiyorum»_ → SKU sistematiği KAT-MRK-MODEL-NN; marka
parçası için kod tablosu (şema onayı 26.09). Eskiden kod her seferinde ADDAN hesaplanıyordu
(`urunKisaltmasi`, 2 harf) ve çakışıyordu (Karaca/Karcher → KR).

- **Migration** `20260926140000_marka_kod_tablosu` (SAF EKLEME, canlıda koştu, yerel diff BOŞ,
  `migration:kontrol` 57/57): `Brand` (ad · yazım anahtarı UNIQUE · kod 3 karakter UNIQUE) ·
  `Product.brandId` (boş bağ, marka silinirse NULL). `Product.brand` serbest metni OLDUĞU GİBİ kaldı.
- **Kural** `lib/marka-kodu.ts` (saf): anahtar = katlanmış yazım (ANKER = Anker, Türkçe harf,
  rakam kalır); «Philips» ≠ «Philips Avent» — birleştirme kullanıcının. Kod önerisi: okunaklı sabit
  (KRC · KRH · PHL) → kural; aday yoksa `null` — kod uydurulmaz. ⚠ Dosya adı: `src/lib/marka/`
  klasörü ZATEN VAR ve uygulamanın görsel kimliğini taşıyor → yeni kavram `marka-kodu`.
- **Veri** `lib/marka-kodu-veri.ts`: üç küme tek gövdeden — tabloda · bağlanmayı bekleyen ·
  markası boş. Öneriler SIRAYLA (aynı kod iki öneriye düşmez).
- **Yazım** `lib/marka-kodu-yaz.ts`: kod denetimi yazımdan ÖNCE, bağ ŞARTLI (`brandId: null`),
  kod değişimi ŞARTLI, hepsi İZE (`MARKA_EKLENDI` · `MARKA_BAGLANDI` · `MARKA_KODU_DEGISTI`).
  Ürün kaydı (yeni + düzenle) bağı marka metninden YENİDEN hesaplıyor.
- **Ekran** `/ayarlar/markalar` (menü: Tanımlar → Markalar, izin `ayar.yaz`): kutucuklar ·
  markası boş uyarısı + Excel · bağlanmayı bekleyenler (EN ÜSTTE, öneriyle ekle / bağla,
  «önerilen kodlarla hepsini ekle» onaylı) · tablodaki markalar (kod düzenlenir).
- El kitabı bölümü `marka` · yedek listesi `Brand` (ürünlerden önce) · Excel «markasiz».

**Canlı ölçüm (26.09, salt okuma):** 1.866 ürün · **733'ünde marka BOŞ** · 102 marka (18'i birden
çok yazımla) · kuralın kod bulamadığı **1** marka. Tablo BOŞ — dolum kullanıcı düğmesiyle.

**Bekçi** `marka-kodu:dogrula` 37 · harness **18/18** (üç yön).

**AÇIK:** ① kodlar henüz SKU üretimine bağlı DEĞİL (SKU önizlemesi ayrı paket; kimlik kuralı
«SKU doğduktan sonra değişmez» ile yeniden kodlama çelişkisi orada konuşulacak) · ② markası boş
listenin geri yüklenmesi (K284 deseni).

### HALİL TEST LİSTESİ (canlı)
1. Sol menü → Tanımlar → **Markalar**. Üstte üç kutu: Tabloda **0** · Bağlanmayı bekleyen **102**
   (altında ürün sayısı) · Markası boş **733**.
2. Turuncu kutu «733 ürünün marka alanı boş» → «Excel indir»: 733 satır, ilk sütun Kimlik, son
   sütun «Marka (doldurun)» boş.
3. «Bağlanmayı bekleyen» listesinde bir markanın kod kutusunu değiştirin (örn. PHL → PHX) → «Ekle»
   → altında «Eklendi · kod PHX · N ürün bağlandı»; marka alttaki «Tablodaki markalar»a geçer.
4. Başka bir markada kod kutusuna az önce verdiğiniz kodu yazıp «Ekle» → kırmızı «Bu kod başka bir
   markada kullanılıyor».
5. «Önerilen kodlarla hepsini ekle» → onay → sonuç satırı: «N marka eklendi · N ürün bağlandı ·
   … 1 markanın kodu elle girilmeli». Kalan tek marka listede, uyarısıyla durur; kodu elle girip ekleyin.
6. Tablodaki bir markanın kodunu değiştirip «Kaydet» → «Kod … olarak kaydedildi».
7. Bir ürünü düzenleyip markasını tablodaki başka bir markanın adıyla kaydedin → Markalar
   ekranında iki markanın ürün sayısı 1 kayar.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`MarkaKodu` + menü/başlık) · **kullanıcı
kolaylığı: ✓** (İlke #5 · #6 · #8 · #11 · #12 · #16)

---

## 🟢 K284 — ŞÜPHELİ ÜRÜN LİSTESİ: İNDİR · DOLDUR · GERİ YÜKLE · 26.09.2026 · [CANLIDA — HALİL TESTİ GEÇTİ 28.09 (şüpheli önizleme ekranı); MİMAR ONAYI BEKLİYOR]

Kullanıcı: _«EAN ile çekebildiklerinin haricindeki hepsi şüpheli»_ · _«sistemimizi kuralım, bu ürünlerin
EAN'ları gelince doğru yere kaydolur»_. K283'ün devamı: şüpheli listesinin ekrandan indirilip
doldurulup geri yüklenmesi. **Şema değişikliği YOK.**

- **Kural** `lib/supheli-urun.ts` (saf): TEMİZ = barkod gerçek EAN (biçim + **kontrol hanesi**) VE
  ürünün TY kategorisi okunmuş. Sebep ölçülür: `BARKOD_YOK` · `EAN_DEGIL` · `TY_BULUNAMADI`.
  Geri yükleme planı: kimliğe göre eşleşir; hatalı satır YAZILMAZ ve sebebi söylenir
  (bilinmeyen ürün · aynı ürün iki satırda · geçersiz EAN · EAN başka üründe · aynı EAN iki
  satırda · anlamsız cevap · «hayır» + EAN çelişkisi). Hiçbir değer düzeltilerek uydurulmaz.
  ⚠ Excel sayı hücresinde baştaki sıfır kaybolursa 13 haneye tamamlanır (kontrol hanesi tutarsa);
  12/13 hane ayrımı sayıdan bilinemez — ekran «başına ' koyun» diyor.
- **Veri** `lib/supheli-urun-veri.ts`: liste ve sayı TEK aday koşulundan (`SUPHELI_ADAY_KOSULU`);
  «işlem görüyor» = stokta ya da son 90 günde iptalsiz satılmış.
- **Excel** «supheli» (Dışa aktarma kaydı): ilk sütun Kimlik, son iki sütun boş (Doğru EAN · Bu ürün
  sizin mi) — ekranla aynı gövde.
- **Ekran** `/urunler/supheli` (izin `urun.yaz`): sebep kutucukları (+ işlem gören sayısı) · 1) indir ·
  2) yükle → ÖNİZLEME (hiçbir şey yazmaz) → onay diyaloğu → uygula. Yazım şartlı (arada değişen
  barkod ezilmez, atlanır ve sayılır), her değişiklik eski/yeni değerle İZE (`SUPHELI_EAN_YAZILDI` ·
  `SUPHELI_PASIF` · `SUPHELI_URUN_PASIF`). «Hayır» → varyant pasif; aktif varyantı kalmayan ürün de
  pasif. Stoğu olan ürün pasife alınacaksa önizleme ayrıca uyarır.
- **Ürünler** sayfasında «Şüpheli ürünler: N» bağlantısı (aynı sayaç, yalnız `urun.yaz`).

**Bekçi** `supheli-urun:dogrula` 46 (kural her dal değerle + zincir) · harness **18/18** (üç yön).
Hızlı turda iki kör nokta yakalandı: sözlük denetçisi dosyada tek `t` görüyordu (değişken
`tSupheli` oldu) · `kod-cozumu` ile aynı dosyayı mutasyona uğratıyor (sıralı gruba beyan).

### HALİL TEST LİSTESİ (canlı)
1. Ürünler sayfası, başlığın altında «Şüpheli ürünler: 708» civarı bir bağlantı → tıklayın.
2. Açılan sayfada üç kutu: «Barkod yok» · «EAN değil» · «Trendyol'da bulunamadı»; toplamları
   üstteki sayıyla aynı olmalı.
3. «1. Listeyi indirin» → Excel: ilk sütun Kimlik, son iki sütun boş. Satır sayısı = üstteki sayı.
4. Excel'de 2 satır doldurun: birine gerçek EAN (başına ' koyarak), birine «Bu ürün sizin mi» =
   «Hayır». Bir üçüncüsüne kasıtlı yanlış EAN yazın (son haneyi değiştirin).
5. Kaydedip «2. Dosyayı yükleyin» → dosya seçin → «Önizle»: «1 EAN yazılacak · 1 ürün pasife
   alınacak · 1 satırda hata» ve hata listesinde üçüncü satır «EAN geçersiz» sebebiyle.
6. «Uygula» → onay → sonuç satırı. EAN yazdığınız ürünü Ürünler'de arayın: barkod yeni EAN.
   «Hayır» dediğiniz ürün listede görünmemeli; şüpheli sayısı 2 azalmış olmalı.
7. Aynı dosyayı tekrar yükleyip önizleyin: yazılacak 0 — «zaten aynı» sayılır.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`SupheliUrun`) · **kullanıcı kolaylığı: ✓**
(İlke #5 · #6 · #8 · #11 · #16)

---

## 🟢 K283 — ÜRÜN KATEGORİSİ TRENDYOL'UN KENDİ KATEGORİSİNDEN (EŞLEŞME TABLOSU) · 26.09.2026 · [KOD + MIGRATION + BAŞLANGIÇ VERİSİ KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (eşleşme ekranı + karşılık seçme)]
Kullanıcı: _«ürün isminden karar vermemiz saçma, pazaryerleri ürünleri zaten kategorize etmiş»_ ·
_«kesinlikle tahmin istemiyorum; bilmiyorsak liste yap dolduralım»_ · _«sistemimizi kuralım, EAN'lar
gelince doğru yere kaydolur»_. Bağlam: SKU sistematiği (KAT-MRK-MODEL-NN) için kategori doğru
olmalı; `Küçük Ev Aletleri`nde 964 ürün vardı (içe aktarma varsayılanı), LEGO'ların 48'i dahil.

**① K282 (25–26.09, tek seferlik):** 734 ürünün kategorisi Trendyol eşleşmesine göre güncellendi
(KDV'si değişen hiçbir ürün yazılmadı — KDV kapısı + tartışmalı liste dışarıda). Parti
`K282-kategori-ty-20260926`, ürün başına iz `KATEGORI_TY_ESLESME` (eski/yeni), yazım öncesi anlık
görüntü dosyada; plana uymayan 0.

**② SİSTEM (K283):**
- Migration `20260926120000_ty_kategori_eslesme` (SAF EKLEME, canlıda koştu, yerel diff BOŞ):
  `TyKategoriEslesme` (TY kategorisi → bizim kategori; `categoryId=null` = KARŞILIK SEÇİLMEDİ) ·
  `Product.tyKategori` (ölçülen olgu) · `Product.kategoriKaynak` (`ELLE`|`TRENDYOL`) + `…At`.
- Saf karar `lib/kategori-eslesme.ts` (`kategoriKarari`): karşılık yok → YAZMAZ (tahmin yok) ·
  aynı → yok · ELLE ya da kaynağı bilinmeyen dolu kategori → DOKUNMAZ · KDV değişecekse YAZMAZ
  (istisna > kategori > %20; kategorisiz ürün %20 sayılır — bu kapı K282 kuru koşumunda iki
  ürünü sessizce %10'a geçirecekti, yazımdan ÖNCE yakalandı).
- Yazıcı `lib/kategori-eslesme-yaz.ts`: TY listeleme senkronu her gece çağırır; yeni görülen TY
  kategorisi tabloya KARŞILIKSIZ girer; güncelleme şartlı (arada elle değişen ezilmez); tavan 300;
  iz. Ekran girişi `eslesmeyiUrunlereUygula` aynı çekirdek.
- Ekran `/ayarlar/kategoriler/trendyol` (izin `ayar.yaz`; Kategoriler sayfasında kart): her TY
  kategorisi · ürün sayısı · seçici · KDV bekleyen / elle sayısı; karşılıksızlar EN ÜSTTE.
- Çan uyarısı `tyKategoriKarsiliksiz` (amber, `ayar.yaz`) — kartla AYNI sayaç.
- Yedek listesi + çakışma grubu + uyarı harness çapası güncellendi (hızlı bekçi turu yakaladı).

**③ BAŞLANGIÇ VERİSİ (canlı, 26.09):** 208 TY kategorisi → 176 karşılıklı (kullanıcının onayladığı
eşleşme) · **32 KARŞILIKSIZ** (benim «Genel Ürünler» yedek kuralımla düşenler dahil — tahmin
sayılıp seçime bırakıldı). 734 ürün `TRENDYOL` kaynaklı işaretlendi. 1.218 ürüne TY kategorisi
yazıldı; kategori değişen **0** (1.184 zaten doğru · 18 karşılıksız · 14 elle · 2 KDV kapısı).

**Bekçi** `kategori-eslesme:dogrula` 28 (kural her dal iki yönden DEĞERLE + zincir) · harness
**14/14** (bir kör nokta mutasyonla bulundu: yazıcı kuralı çağırıp sonucunu yok sayabiliyordu).

**AÇIK — KULLANICIDA (doldurulacak listeler, Masaüstü):** `doldurulacak-liste-2026-09-26.xlsx`
(KDV 33 · karşılığı yok 18 · kategorisi bilinmeyen 23 · sahipliği bilinmeyen 17) ·
`supheli-urunler-2026-09-26.xlsx` (708 şüpheli, 38'i işlem görüyor — «Doğru EAN» sütunu) ·
`muhasebeci-kdv-sorusu-v2.xlsx`. **Sıradaki paket:** şüpheli listesi Excel'inin geri yüklenmesi
(EAN + «sizin mi» → pasif) **→ K284'te yazıldı** · ardından marka kod tablosu ve SKU yeniden kodlama önizlemesi.

### HALİL TEST LİSTESİ (canlı)
1. Ayarlar → Kategoriler: üstte «Trendyol kategori eşleşmesi» kartı — «N Trendyol kategorisi · M
   karşılığı seçilmedi»; «Eşleşmeyi aç».
2. Açılan sayfada en üstte karşılığı seçilmemiş kategoriler. Birinde seçiciden kategori seçin →
   altında «Kaydedildi · N ürünün kategorisi güncellendi» (+ varsa KDV/elle notu).
3. O kategorideki bir ürünü Ürünler'de açın → kategori seçtiğiniz olmuş.
4. Çan: karşılıksız kategori varken «N Trendyol kategorisinin karşılığı seçilmedi» → tıklayınca
   eşleşme sayfası.
5. Bir ürünün kategorisini ürün formundan ELLE değiştirin → ertesi gün (gece senkronundan sonra)
   değişmemiş olmalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`KategoriEslesme` + 2 uyarı anahtarı) ·
**kullanıcı kolaylığı: ✓** (İlke #5 · #9 · #16)

---

## 🟢 K281 — MENÜ ROZETLERİNDE SAYI OKUNMUYORDU (TANIMSIZ RENK) · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı (telefon menüsü ekran görüntüsü): _«uyarının içindeki numaralar belli olmuyor»_. Rozet
`text-destructive-foreground` kullanıyordu; bu temada **o renk tanımlı değil** (`globals.css`te
`--color-destructive-foreground` yok — shadcn'in yeni sürümü kaldırmış). Sınıf SESSİZCE hiçbir şey
yapmadı; sayı koyu kırmızı zeminde koyu kaldı. Çare: `text-white`, 20 px rozet, 11 px sayı, kart
renginde halka (ikon kutusundan ayrışsın).

⚠ **Genel ölçüt, tek vaka değil:** `satir-karti:dogrula` yeni bölüm — `src`nin TAMAMINDA kullanılan
her `*-foreground` renk sınıfı `globals.css`te tanımlı olmalı (dosya listesi yok; taban doluluğu
iki yönden). Bugün taranan: 10 farklı renk, 1 tanımsız (bu vaka) → 0. Harness **36/36** (+1).

### HALİL TEST LİSTESİ (telefon, canlı)
1. Alt bar → «Menü»: Paketle · Mal kabul · İadeler üstündeki kırmızı rozetlerde **beyaz sayı**
   net okunuyor.
2. Sayılar paneldeki «Bugün ne yapmalıyım» kutularıyla aynı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (metin yok)

---

## 🟢 K280 — TELEFON HALKASINDA YÜZDELER %1 · %0 · %0 · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı (telefon ekran görüntüsü, «Bugün»): _«pasta grafikte hâlâ oranlar yanlış»_ —
Hepsiburada ₺16.010 **%1**, Trendyol ₺12.440 **%0**, Elden ₺3.100 **%0** (doğrusu %51 · %39 · %10).
Kök K270'teydi: kompakt halka `yuzdeMetni(d.tutar / toplam)` ile 0–1 ORAN veriyordu;
biçimlendirici (`bicim.yuzde`) 0–100 bekliyor, masaüstü halkası öyle veriyordu.

⚠ **Bekçi neden görmedi:** ölçütler kompakt halkanın ÇİZİLDİĞİNİ ölçüyordu, yüzdesinin DEĞERİNİ
değil. Çare: birim tek gövdede (`dilimYuzdesi`, iki halka da çağırıyor) ve 25.09 canlı rakamıyla
DEĞER testi (16.010 / 31.550 = %50,7). ⚠ İlk yazılan kaynak ölçütü kendi YORUMUNDA geçen eski
ifadeyi buldu ve kırmızı yandı — ölçüt yorumsuz kaynağa bağlandı (anayasa: "yasağı anlatan yorum").

Bekçi `panel:dogrula` +4 (899). Harness **89/89** (+2: telefon yine oran · gövde 100'le çarpmıyor).

### HALİL TEST LİSTESİ (telefon, canlı)
1. Panel → «Bugün» → «Ciro kanala göre»: yüzdeler toplamı ~%100 (ör. %51 · %39 · %10), %0/%1 yok.
2. «Bu ay»ı seçin: yüzdeler yine anlamlı ve halkadaki dilim büyüklükleriyle uyumlu.
3. Bilgisayarda aynı kart: yüzdeler telefondakilerle AYNI.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (metin yok)

---

## 🟢 K279 — GÖREV KUTUSU «MAL KABUL» → «MAL KABUL BEKLEYEN» · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
K277'nin yan bulgusu, kullanıcı kararı («yap»): panelde İKİ «Mal kabul» vardı — huni kutusu
(bugün stoğa GİREN adet, K277) ve «Bugün ne yapmalıyım» kutusu (teslim alınmayı BEKLEYEN alım).
Aynı ad iki farklı sayıyı taşıyordu. Görev kısa etiketi `Gorevler.kisa.malKabulBekleyen` →
«Mal kabul bekleyen» (uzun adı zaten «Mal kabul bekleyen alım»dı).

Bekçi `mal-kabul:dogrula` +2 (DEĞERLE: iki etiket aynı olamaz · görev etiketi «bekleyen» der),
49/49. Harness **16/16** (+1: etiket eskiye döner → kırmızı).

### HALİL TEST LİSTESİ
1. Panel → «Bugün ne yapmalıyım»: kutu **«Mal kabul bekleyen»** yazıyor; dokununca teslim
   alınmayı bekleyen alımlar açılıyor (davranış aynı).
2. Üstteki huni kutusu hâlâ **«Mal kabul»** (bugün giren adet) — iki kutu artık ayrı adla.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (değer değişti, anahtar aynı; en boş) ·
**kullanıcı kolaylığı: ✓** (İlke #10 · #16)

---

## 🟢 K278 — TELEFONDA MENÜ SEÇİMDEN SONRA KAPANMIYORDU · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı: _«mobilde menü açılıyor, herhangi bir menüye basıyoruz, altta sayfa açılıyor ama
menünün kapanması için boşluğa basılması gerekiyor — bu bir hata»_. Telefonda kenar menü bir
çekmece (`openMobile`); bağlantılar sayfayı değiştiriyordu ama çekmeceyi kapatan yoktu.

Çare: `app-sidebar.tsx` — her bağlantı (menü öğeleri + logo) `onClick={menuyuKapat}`; kapatan
YALNIZ telefonda (`isMobile`) ve YALNIZ çekmeceyi kapatır. Tıklamaya bağlı, adres değişimine
değil: bulunduğun sayfaya basınca adres değişmez ama menü yine kapanır. Masaüstünde daraltma
kullanıcının tercihi — dokunulmaz.

Bekçi `satir-karti:dogrula` +1 bölüm (sayaçlı 5 → 6, 72 kontrol; «her bağlantı» ölçütü taban
doluluğuyla). Harness **35/35** (+3: öğe · logo · masaüstünde daralma).

### HALİL TEST LİSTESİ (telefon, canlı)
1. Sol üstteki menü düğmesiyle menüyü açın → «Stok»a dokunun: sayfa açılır ve menü **kendiliğinden
   kapanır**.
2. Menüyü açın → zaten bulunduğunuz sayfaya dokunun: menü yine kapanır.
3. Menüyü açın → üstteki logoya dokunun: panel açılır, menü kapanır.
4. Bilgisayarda kenar menü eskisi gibi açık kalıyor (tıklayınca daralmıyor).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (metin yok) · **kullanıcı kolaylığı: ✓** (İlke #8 · #9)

---

## 🟢 K277 — PANEL «MAL KABUL» = LİSTENİN GELEN ADETİ (K220 REGRESYONU) · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı (telefon): _«buradaki 17 mal kabul /mal-kabul?pencere=BUGUN'e geliyor, doğru değil
sanki»_. Ölçüldü (canlı, bugün): panel **17 = ALIM kaydı**; açılan liste **9 ürün · 27 adet** —
17 listede hiçbir yerde yok (İlke #16). Karar (kullanıcı): **panel adet göstersin**.

⛔ **REGRESYON:** aynı şey 16.09'da K220 ile düzeltilmişti (`e30048d`, `urunAdedi`); panel demo
iskeletine taşınırken (K252, `74947e3`) çip yeniden `alim.adet` yazdı. **Hiçbir ölçüt çipin
hangi alanı yazdığını sınamıyordu** — düzeltme sessizce düştü. Ayrıca K220'nin `urunAdedi`
SİPARİŞ adedini sayıyordu (bugün 29), liste ise ledger'dan (27): o düzeltme de tam tutmazdı.

Çare: ortak `kabulHareketKosulu` (`panel/kabul-sayimi.ts`) — liste ve panel ikisi de bu gövdeden;
panel `stockMovement.aggregate` ile `gelenAdet`; kıyas rozeti de adetle.
**Ölçüldü, canlı, gövdeler çağrılarak:** BUGÜN 27 = 27 · BU HAFTA 82 = 82 · SON 30 GÜN 337 = 337.

Bekçi: `mal-kabul:dogrula` 5. bölüm (sayaçlı 4 → 5, 47/47) — koşul DEĞERLE, iki tüketici,
çipin yazdığı alan. Harness **15/15** (+5: çip yine kayıt · sipariş adedi · listenin kendi
koşulu · iptal · kabulsüz alım). «Satın alınan» kutusuna dokunulmadı (kayıt sayısı; açtığı
alım listesinin kayıt sayısıyla tutuyor).

### HALİL TEST LİSTESİ (canlı)
1. Panel `/` → «Bugün» → «Mal kabul» kutusu bir sayı gösteriyor (25.09 için 27).
2. Kutuya dokunun → `/mal-kabul` açılır; üstteki **«Gelen adet»** kutusu AYNI sayı.
3. «Bu hafta» ve «Son 30 gün» için de 1–2'yi tekrarlayın — iki sayı her seferinde eşit.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) · **kullanıcı kolaylığı: ✓** (İlke #16)

---

## 🟢 K276 — PAKET DÜĞMESİ EYLEM ADI · PANEL HUNİ KUTULARI EŞİT BOY · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı (telefon ekran görüntüleri): _«Paketlenmedi değil Paketlendi olmalıydı buton»_ ·
_«kare diğerlerinden farklı boyutta»_.

① **Paket düğmesi** iki hâlde de «Paketlendi» (eylemin adı); durum renk + ikonla: işaretliyken
DOLU + onay ikonu, değilken çerçeveli. İpucu ne yapacağını söylemeye devam ediyor.
② **Huni kutuları** (Satın alınan · Mal kabul · Kargoya verilen · Kargo bekleyen): kap masaüstü
için `items-center` taşıyordu, telefon ızgarasında kutular içerik boyunda kaldı → tek satırlık
«Mal kabul» kısa. `max-sm:items-stretch`. ⚠ Ölçüt "4 EŞİT kutu" diyordu ama yalnız SÜTUN
sayısını ölçüyordu — BOY eşitliği ölçülmüyordu; bekçi yeşildi. Ölçüt genişletildi.

Bekçi: `satir-karti:dogrula` +1 ölçüt · `panel:dogrula` huni ölçütü. Harness: satır kartı
**26/26** (+2), panel **87/87** (+1).

✅ **«Mal kabul 17» SORUSU KAPANDI → K277** (kullanıcı kararı: panel adet göstersin). Eski not: panel
teslim alınan ALIM sayısını (17) yazıyor, açılan `/mal-kabul` listesi ürün (9) ve adet (27)
gösteriyor — 17 listede hiçbir yerde yazmıyor → İlke #16 ("sayı = liste") çiğneniyor.
Ölçüldü 25.09 canlı: 17 alım · hepsi RECEIVED · stok girişi olmayan 0 · sipariş adedi 29,
giren 27. Seçenek: panel adet göstersin ya da liste «kabul edilen alım» kutusu alsın.

### HALİL TEST LİSTESİ (telefon, canlı)
1. `/satislar`: paketlenmemiş satışta düğme «Paketlendi» (çerçeveli); dokunun → dolu renk +
   onay ikonu, yazı yine «Paketlendi». Tekrar dokunun → çerçeveliye döner.
2. Panel `/` → dört huni kutusu (Satın alınan · Mal kabul · Kargoya verilen · Kargo bekleyen)
   **aynı boyda**.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) · **kullanıcı kolaylığı: ✓**
(İlke #10 · #12)

---

## 🟢 K275 — SATIŞ KARTI: KARGO DÜĞMESİ PAKETLENDİ'NİN ÜSTÜNE BİNİYORDU · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı (telefon ekran görüntüsü): _«Kargoya verildi butonu diğer butonun üzerine gelmiş;
"Kargoya verilecek" yerine "Kargolanacak" olarak değiştirebilirsin»_. Kök K272'deydi: satır
eylemleri telefonda eşit ızgaraya girdi, ama METİNLİ iki durum düğmesi (Kargo · Paketlendi)
o kutu sınıfını almadı; kargo düğmesinde satır hizası için konmuş `min-w-[8.75rem]` telefonda
da geçerliydi → ~75 px'lik hücreden taşıp komşunun üstüne biniyordu.

Çare: ortak `DURUM_EYLEMI_SINIFI` (yalnız `max-md:` — masaüstü AYNEN) + `DURUM_EYLEMI_KABI`;
asgari genişlik `md:`'ye taşındı; etiket «Kargolanacak» (durumu söyler — Paketlendi /
Paketlenmedi ile aynı dil), ipucu «Kargoya verildi olarak işaretle» (ne yapacağını söyler).
Kargolanmış satışta telefonda tarih + kaldırma TEK kutu (tarih + 44 px ✕ hücreye sığmıyordu).

Bekçi: `satir-karti:dogrula` yeni bölüm (sayaçlı 3 → 4, 47 → 57). Harness +6, **24/24**.

### HALİL TEST LİSTESİ (telefon, canlı)

1. `/satislar`: kargolanmamış bir satışın kartında eylemler **tek satır, eşit kutular**:
   «Kargolanacak» · «Paketlendi/Paketlenmedi» · «Detay» · «İade Al» — hiçbiri üst üste binmiyor.
2. «Kargolanacak»a dokunun → kutu **bugünün tarihi + ✕** olur. Tekrar dokunun → işaret kalkar.
3. Bilgisayarda aynı satır: düğme «Kargolanacak» yazıyor, üstüne gelince «Kargoya verildi
   olarak işaretle»; başka hiçbir şey değişmemiş.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (2 yeni anahtar) · **kullanıcı kolaylığı: ✓**
(İlke #5 · #8 · #10)

---

## 🟢 K274 — HALKA SARMALAYICISI GENİŞLİKSİZDİ (K270 artığı) · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı 25.09 (ekran görüntüsü): _«halka kareli alan kadar olmalı, 2 pazaryeri veya 3
pazaryeri eklenmiş olması halkayı büyütüp küçültmemeli»_. Kök K270'teydi: telefon/masaüstü
ayrımı için halkanın çevresine eklenen `div` genişlik taşımıyordu; SVG genişliği o `div`in
İÇERİĞİNDEN (yazılardan) alıyordu. Sonuç: halka küçük ve kanal adlarının uzunluğuna göre boy
değiştiriyor. Çare iki sarmalayıcıya `w-full` — halka yine kartın tam genişliğinden ölçekleniyor.

Bekçi: `panel:dogrula` ölçütü + panel harness'ine «HALKA SARMALAYICISI GENİŞLİKSİZ» mutasyonu
(kırmızı yandığı görüldü).

### HALİL TEST LİSTESİ

1. Masaüstü `/` → «Ciro kanala göre»: halka kartın genişliğini dolduruyor (K271 boyu).
2. Dönem süzgecini değiştirin (2 kanallı ve 3 kanallı bir dönem) — halka boyu **değişmemeli**.

**mobil doğrulama:** kompakt halka ayrı gövde, değişmedi · **i18n: ✓** (metin yok)

---

## 🟢 K273 — ÜRÜN KÜÇÜK RESMİ: PAZARYERİNDEN OTOMATİK, LİNK OLARAK · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı 25.09: _«ürünlerin küçük resmini getirebilir miyiz… otomatik yüklemeyi tercih
ederim, sıralı olarak herhangi birinde varsa alıp… hangi firmadan alındığı mühim değil…
database'e link olarak depolayabiliriz»_ · kırık link için: _«tekrar aynı sıralama ile ilk
Trendyol'a bakar»_ · _«best practice çalış»_.

**Karar ve gerekçe:**
- **Link saklanır, kopya değil.** Kopyalamak için kendi depomuz gerekir (Blob K206'da askıda);
  link bugün çalışır, kırığı ekran fark edip bildirir. Kopya kararı K206 açılınca yeniden verilir.
- **Kaynak sırası: ELLE → Trendyol → N11.** Hepsiburada ELENDİ — katalog ucu yalnız dosya adı
  veriyor, adres vermiyor (ölçüldü).
- **Sabitlik:** çalışan görsel yerinde kalır; yalnız daha öncelikli kaynak ya da kırık hâl
  değiştirir. Bilinen kırık adres bir daha kabul edilmez (N11'e düşmüş ürün, Trendyol aynı
  bozuk adresi yollayınca kırığa dönmesin). Elle yüklenene senkron dokunmaz.
- **Küçük sürüm:** Trendyol CDN küçültmesi `mnresize/128/192/` — **749 KB → 7,5 KB** ölçüldü.
  N11'in küçültme yolu çalışmıyor (106 KB, aynen).
- **Güvenlik:** yalnız izinli `https` sunucular (Trendyol: `cdn.dsmcdn.com` + ürünü Trendyol'a
  yükleyen XML entegratörü `cdnN.xmlbankasi.com` — 1.673 görselin 5'i; adres Trendyol'un kendi
  API'sinden geliyor; N11: `n11scdnN.akamaized.net`).
- **Kırık bildirimi istemciye güvenmez:** sunucu adresi kendisi yoklar (GET, HEAD değil — bazı
  sunucular HEAD'e 405 döner); **ağ hatası kırık yazmaz**, yalnız sunucunun hata kodu.

**Şema (canlıda koştu, onaylı):** `ProductVariant` + `gorselUrl` · `gorselKaynak` ·
`gorselAt` · `gorselKirikUrl`; enum `GorselKaynagi`. Migration `20260925120000_urun_gorseli`.

**Yazım:** Trendyol ve N11 listeleme senkronları aynı taramadan (ek istek yok) barkodla eşleyip
yazar; satır satır, tekrar koşulabilir; **koşum başına 150 tavan**. Senkron **günde bir** koşar
(04:50 UTC) — ilk raporda yazılan _"5 dk'da bir, ~45 dk'da dolar"_ **YANLIŞTI** (rota ölçülmemişti;
bu tavanla dolum ~9 gün sürerdi). Bu yüzden **ilk dolum 25.09 tek seferlik betikle yapıldı**:
Trendyol **1.227** + N11 **1** = **1.228 / 1.874**; örnek 28 adres yoklandı, 28'i de açıldı.
Yeni ürünün resmi ertesi gece gelir. Resmi olmayan ürün baş harfli gri kutu gösterir.

**Kalan 646 resimsiz (ölçüldü 25.09):** 599'u barkodsuz, 612'sinin hiçbir kanal kaydı yok —
çoğu içe aktarılmış eski ürün. **Son 90 günde satılan ya da stokta olan yalnız 23.** Yol
önerisi kullanıcıya sunuldu (HB dosya adı · link yapıştırma · Excel ile toplu); karar bekliyor.

**Ekran:** ürünler · stok · satışlar · alımlar — masaüstünde adın solunda 40 px, telefon
kartında başlığın solunda 48 px (`ListeKarti` yeni `gorsel` yuvası). Satış/alımda ilk kalemin
resmi. Tembel yükleme.

Bekçi: `urun-gorseli:dogrula` (41 kontrol — kural DEĞERLE, zincir yorumsuz kaynakla:
senkron → yazıcı → ekran → kırık bildirimi) · harness `urun-gorseli-mutasyon:kontrol` 14/14
(zararsız · 10 kaldıran/fazladan zincir · 3 kural).

### HALİL TEST LİSTESİ (canlı — ilk dolum yapıldı, hemen denenebilir)

1. `/urunler` (bilgisayar): ad sütununun solunda küçük resimler. Resmi olmayan ürünlerde
   adın **baş harfi** gri kutuda — kırık resim ikonu **hiçbir yerde** olmamalı.
2. Aynı sayfayı telefonda açın: her kartın başlığının solunda resim.
3. `/stok`, `/satislar`, `/alimlar`: aynı resimler (satış/alımda ilk ürünün resmi).
4. Trendyol'da satılan bir ürünü seçin, resmin Trendyol'daki ana görselle **aynı** olduğunu
   kontrol edin.
5. Sayfa yavaşlamamalı: 50 satırlık listede kaydırırken resimler aşağı indikçe yükleniyor.
6. `/stok`'ta aşağıdaki satılan/stoklu ürünlerden birini arayın (ör. `axcali2242` Waffle
   Makinesi): baş harf görünmeli — bu 23 ürün iki kanalda da eşleşmiyor.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok; resim süs, ekran okuyucu adı
okur) · **kullanıcı kolaylığı: ✓** (İlke #3 · #8 · #9 · #10)

─── ② KUTUYU DOLDURMA + ÜSTÜNE GELİNCE BÜYÜME · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR]

Kullanıcı (ekran görüntüleri): _«resimler kutucuğun içine dolmalı»_ · _«üzerine gelince
büyüyebilir mi»_. Sebep: pazaryeri resimleri dikey (2:3), kare kutuda `object-contain` iki
yanda boşluk bırakıyordu → `object-cover`. Önizleme: fareyle üstüne gelince yanında 288 px,
ürün kırpılmadan (`object-contain`); telefonda dokununca açılır, ikinci dokunuş / başka yere
dokunma / kaydırma kapatır. Ekran kenarında sola döner, altta yukarı çekilir; `fixed` →
tablo kaydırma alanı kesmez. Önizleme resmi Trendyol `mnresize/600/900/` (ölçüldü **27–82 KB**,
orijinal 128–327 KB) ve **yalnız açılınca** iner.

⚠ Dokunma tarayıcıda hem "üstüne gelme" hem "tıklama" üretir; ikisi işlenseydi önizleme
açılıp hemen kapanırdı → fare olayları yalnız fareyle, tıklama yalnız dokunmayla.

Bekçi: 41 → **55** kontrol (konum hesabı DEĞERLE; bileşen kullanım bloklarıyla). Harness
14 → **20/20** (+6: sığdırmaya dönüş · koşulsuz büyük resim · fare kapısı · dokunma kapısı ·
sola dönme · küçük adres).

**HALİL TEST LİSTESİ ②**
1. Bilgisayar `/urunler`: resimler kutuyu **kenardan kenara** dolduruyor, beyaz yan boşluk yok.
2. Bir resmin üstüne gelin → sağında büyük resim, ürün **tam** görünüyor; fareyi çekince kapanıyor.
3. Sayfayı daraltın ya da en sağdaki bir resmi deneyin → önizleme ekrandan taşmıyor.
4. Telefon `/stok`: resme dokunun → büyük resim açılıyor; tekrar dokunun ya da sayfayı
   kaydırın → kapanıyor. Satır bağlantısı (ürün adı) eskisi gibi çalışıyor.

─── ③ RESİMSİZ 646'NIN TEŞHİSİ + "RESİM EKLE" ROZETİ · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR]

Kullanıcı: _«tüm ürünlerin EAN kodu var, pazaryerinde resmi olmaması mümkün değil»_. **Ölçüldü:**
resimsiz 646'nın **606'sı tek günde (03.09.2026) içe aktarmayla** doğmuş, SKU'su Hepsiburada
kodu (HBCV 379 · HBV 120), **barkodsuz** — içe aktarılan dosyada EAN yoktu. Ürünün gerçekte
EAN'ı VAR; bizim kaydımızda yok, eşleme EAN ile yapıldığı için bulunamıyor. İkinci sebep:
pazaryeri API'leri yalnız ŞU AN listelenen ürünleri veriyor; **500'ünün son satışı 2026
öncesi**, 622'sinin sistemde hiç alımı yok. HB sipariş detayı EAN vermiyor (oradaki 14 haneli
`barcode` KARGO paketinin barkodu), resim alanı da yok. TY'de adla eşleşme: birebir **9**,
benzer 120 — benzer ad aynı ürün değil, yazılmadı.

**Excel verildi:** `Masaüstü/resimsiz-urunler-2026-09-25.xlsx` (depoya girmez) — 646 satır,
öncelik sırasıyla: güncel (satılıyor/stokta) 23 · 2026'da satılmış 49 · eski 500 · hiç
satılmamış 74; kodlar, stok, son satış, boş «Resim linki» sütunu.

**Rozet:** resimsiz (ya da açılmayan) kutunun **sağ alt köşesinde** küçük «+» rozeti; kutunun
TAMAMI düğme (İlke #8). Tıklayınca «Resim ekle» diyaloğu: link yapıştır → **tarayıcıda
önizleme** → açılırsa «Kaydet». Kaynak `ELLE` → senkron bir daha dokunmaz; iz
`URUN_GORSELI_ELLE` (eski + yeni adres). İzin `urun.yaz`; izni olmayan rozeti görmez.
⛔ **Sunucu kullanıcının adresine istek ATMAZ** (SSRF — sunucuyu iç ağa istek atan araca
çevirirdi); biçim saf kuraldan: https · ≤500 · kimlik bilgisi yok · yerel adres yok.
Dosya yükleme YOK — depolama (K206) askıda; link yolu bugün çalışıyor.

Bekçi 55 → **80** · harness 20 → **30/30** (+10: izin · ELLE · SSRF · önizlemesiz kayıt ·
izinsiz rozet · rozet köşesi · tazeleme · http · yerel adres · stok izni). Kayan iki çapa taşındı.

**HALİL TEST LİSTESİ ③**
1. Excel'i açın: ilk 23 satır «1 - Güncel»; ör. `axcali2755` Soundcore Q21i.
2. `/stok`'ta `axcali2755` arayın → baş harfli kutunun **sağ altında «+»**.
3. Kutuya tıklayın → «Resim ekle». Pazaryeri sayfasında resme sağ tıklayıp «Resim adresini
   kopyala», yapıştırın → önizlemede resim görünmeli; «Kaydet».
4. Diyalog kapanır, kutuda **resim**, «+» **yok**. `/urunler`'de de aynı resim.
5. Sayfa linki yapıştırın (resim değil) → «Bu linkte resim açılmadı», «Kaydet» kilitli ve
   altında nedeni yazıyor.
6. Ertesi gün aynı ürün: resim **değişmemiş** olmalı (senkron elle ekleneni ezmez).

---

## 🟢 K272 — İÇ SAYFALAR TELEFON ①: BEŞ ORTAK BİLEŞEN · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı 25.09 (alımlar · ürünler · stok · iade ekran görüntüleri): _«panel kartlarındaki
yapıyı iç sayfalarda da yapabilir miyiz? Çok dağınık, farklı boylarda, farklı genişlikte,
yazılar taşıyor»_. Demo (tuval Telefon ④–⑥) onaylandı. Kök ortak bileşenlerdeydi;
önce onlar — masaüstü AYNEN, hepsi `max-sm` / `max-md` / `md:`.

| bileşen | telefonda | kapsadığı |
|---|---|---|
| `SatirEylemleri` + `EYLEM_SINIFI` | tek satır EŞİT ızgara, ikon üstte ad altta, 52 px | 7 sayfa (alımlar · giderler · iadeler · kartlar · satışlar · stok · ürünler) |
| `ListeKarti` | alanlar eşit kutu (3'ün katıysa 3 sütun, tek kalan satırı doldurur), eylemler tek satır, başlık 2 satırda kırpılır | 13 sayfa |
| `SatirKarti` | sağ blok tam genişlik — alımlardaki taşan ürün adı (K268 artığı) | 11 sayfa |
| `KodAramaKutusu` | tam genişlik, «Ara» / «Temizle» ikon | 13 sayfa |
| `ExcelIndir` | ikon, 44 px | 7 sayfa |

Bekçi: `satir-karti:dogrula` yeni bölüm (sayaçlı, 36 → 47): eylem sınıfı DEĞERLE (52 px ·
tam genişlik · masaüstü md:h-8 md:w-8) + bileşen kullanım blokları. Harness +7 mutasyon,
18/18; kayan bir eski çapa (sağ blok) taşındı.

### SIRADAKİ (aynı iş, ayrı paketler)
② stok süzgeçleri tek satır kayan gruplar · ③ iade kartı eylemleri («İtiraz sonucu» 3 eşit
kutu) · ④ sayfa başlıkları ve kalan formlar (tek tek bakılır, düzgünse dokunulmaz).

### HALİL TEST LİSTESİ (telefon, canlı)

1. `/alimlar`: her kartta eylemler **tek satır, 4 eşit kutu** (Detay · Düzenle · İptal · Mal
   kabul); «Mal kabul» alt satıra düşmüyor. Ürün adı kartın içinde, taşmıyor.
2. `/urunler`: Detay · Alım gir · Düzenle · Sil **tek satır**; «Sil» dokununca onay soruyor.
3. `/satislar`, `/stok`: kartın bilgileri **eşit kutularda**; boş kutu yok; eylemler tek satır.
4. Arama kutusu tam genişlik, ipucu yazısı kesilmiyor; sağında kamera ve **büyüteç ikonu**.
   Bir şey arayınca **X** çıkıyor, dokununca temizliyor.
5. Başlıkta «Excel indir» **ikon** (dokununca dosya iniyor).
6. Masaüstünde hiçbir şey değişmemiş olmalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) · **kullanıcı kolaylığı: ✓**
(İlke #1 · #8 · #10 · #12)

─── ②③ STOK SÜZGEÇLERİ · İADE GEÇİŞ DÜĞMELERİ · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR]

② `/stok` süzgeçleri (3 sıralama + sıfırı gizle · 7 raf yaşı · kanalda kodu yok): telefonda
15 çip 5–6 satıra kırılıp listeyi aşağı itiyordu → her grup KENDİ satırında, başında etiketi,
**yana kayar**; çip ezilmez. Masaüstü AYNEN: grup sarmalayıcısı `contents` (kutusuz).
③ İade bildirimi geçiş düğmeleri: telefonda farklı genişliklerde dağınıktı, «İtiraz KAZANILDI
olarak işaretle» gibi uzun etiketler taşıyordu → **eşit iki sütun**, etiket kutu içinde kırılır,
≥44 px; «İadeyi işle» tam satır. Masaüstü AYNEN (yalnız `max-md:`).

Bekçi `satir-karti:dogrula` +1 bölüm (sayaçlı 4 → 5, 68 kontrol). Harness **32/32** (+6).

④ **Sayfa başlıkları ve formlar — KODDAN BULGU YOK, ekran bekleniyor.** Tarama (sabit genişlik ·
mobil karşılığı olmayan çok sütunlu ızgara) 18 aday verdi; hepsi 358 px içerik alanına sığıyor ya
da telefona özel tasarlanmış. Ekranı görmeden "düzgün" hükmü verilmiyor → kullanıcı dağınık
gördüğü sayfanın ekran görüntüsünü gönderir, o sayfa ele alınır. (Açılış şartı bu.)

**HALİL TEST LİSTESİ ②③ (telefon, canlı)**
1. `/stok`: süzgeçler üç satır — «Sırala», «Raf yaşı», «Kanalda kodu yok»; her satır parmakla
   yana kayıyor, çipler ezilmiyor. Bir çipe dokunun → liste süzülüyor (davranış aynı).
2. `/iadeler` → açık bir bildirim: «İadeyi işle» tam genişlik, altında geçiş düğmeleri iki
   eşit sütun; uzun yazı kutunun içinde iki satır, taşmıyor.
3. Bilgisayarda iki ekran da eskisi gibi.

---

## 🟢 K271 — HALKA KADRAJIN %39'U → %47'Sİ · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı 25.09: _«pazaryeri arttıkça yuvarlak ufalıyor»_. Sebep: halka kadrajın
GENİŞLİĞİNE göre ölçekleniyor; pazaryeri kartı uzayınca halka kartı da uzuyor
ama halka büyüyemiyordu. Darboğaz okların iki yanda ayırdığı ~100 birimlik yazı
payıydı. **Ölçüldü:** en uzun ad/tutar ≈ 80 birim. Oklar kısaldı (dirsek halkadan
22, yatay 12), yazı payı 90; R 76→95, kalınlık 30→32 → dış çap **182 → 222**
(kadrajın %47'si). Merkez rakam delikten türediği için kendiliğinden büyüdü.

Bekçi: oran ≥ %45 ve yazı payı ≥ 80 birim değerle sınanıyor; sınır testleri artık
sabit sayı değil dışa açılan sınırları okuyor. Mutasyon: R 76'ya dönüş → kırmızı.

### HALİL TEST LİSTESİ

1. Masaüstü `/` → «Ciro kanala göre»: halka belirgin büyük; kanal adları ve tutarlar
   kesilmeden okunuyor (sol/sağ kenarda).
2. «Bu hafta» ve «Son 30 gün» arasında geçin — halka boyu değişmemeli.
3. Merkezdeki toplam deliğin içinde; %59/%39 bant yazıları okunur.

**mobil doğrulama:** telefonda kompakt halka (K270), değişmedi · **i18n: ✓**

---

## 🟢 K270 — TELEFON DÜZENİ: EŞİT KUTU IZGARASI, HIZLI İŞLEMLER, SABİT ALT BAR, MENÜ · 25.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (telefon + bilgisayar test listesi A–H, kullanıcı: «hepsi tamam»); MİMAR ONAYI BEKLİYOR]
Kullanıcı 25.09: Entegra / Trendyol / Hepsiburada satıcı uygulamalarını gösterip
_«alt butonların fonksiyonelliği, kartların boyutlarının düzenli olması hem güven
veriyor hem kullanım kolaylığı… bizde kartlar ve içindeki yazılar çok büyük, boşluk
çok, kart boyutlarındaki farklar özensizlik hissi veriyor… özellikle hızlı menü
tuşları çok efektif olabilir»_. Önce HTML demo istendi; tasarım tuvaline üç telefon
ekranı eklendi (açılış · aşağı kaydırınca · menü). Kullanıcı: _«sadece pasta dilimi
biraz büyüyebilir, bu şekilde mobili onaylıyorum»_ — halka büyütüldü, koda geçildi.

### YAPILAN — MASAÜSTÜ AYNEN, her değişiklik `max-sm` / `max-md` / `md:hidden`

- **Alt bar** (`alt-cubuk.tsx`): sabit, 5 sekme — Panel · Satışlar · **Okut** (ortada)
  · Alımlar · Menü; güvenli alan, 44+ px; içerik `pb-24` ile barın arkasına kaymaz.
- **Menü sayfası** (`/menu`): 4 sütunlu gruplar, sıra/gruplar sol menüyle **aynı
  kaynaktan** (`menuDuzeni` — `/ayarlar/menu`den değişince ikisi birlikte değişir);
  bekleyen iş ikon üstünde **rozet** (paketle · mal kabul · iadeler · kanal SKU, panel
  sayacıyla aynı gövde); arama ortak `KodAramaKutusu` (kamera).
- **İkon kataloğu** (`lib/menu/ikonlar.ts`): harita sol menünün içindeydi, üç
  tüketici doğunca tek gövdeye çıktı; sol menüde kopya kalmadı (ölçütü var).
- **Panel — telefon:** başlık yalnız ekran okuyucuda, alt satır gizli (çekim uyarısı
  görünür) · **dönem çipleri hep görünür**, tek satır, yatay kayar (kanal/kıyas
  «Süzgeçler»in arkasında) · **KPI 6 sütun: [ciro] [NET-1 · NET-2] [marj · satış ·
  iade]** — satırlar tam ve eşit; açıklama satırları telefonda gizli, rakam bir kademe
  küçük · **huni 4 eşit kutu** (iki tarih ekseni notu altta, 14.08 kuralı) · **görev
  3×2 eşit kutu** (Paketlenecek geniş; temiz kutu bağlantı değil) · **Hızlı işlemler**
  (Okut koyu · Paketle · Mal kabul · Yerleştir) · kanal sırası tek satır üç eşit düğme
  · **pazaryeri yatay kayan kartlar** (%80, bir sonraki kartın kenarı görünür) ·
  **kompakt halka** (halka solda, liste sağda — ok çizgili kadraj 358 px'te okunmuyordu).
- **Telefonda gizlenenler** (demo dışı; masaüstünde ve menüde duruyor): «Rafta var,
  vitrinde yok» afişi · günlük operasyon grafiği · ürün analizi · 12 aylık grafik.
- **44 px:** demo dönem çiplerini 36 px çizmişti — kural demodan önce gelir, çipler
  `h-11` (İlke #8). Bekçi ikisini de sayıyor.

### BEKÇİ

`panel:dogrula` **+26 ölçüt** (866 → 892): değer testleri (`sekmeAktifMi` · alt bar
sırası · hızlı işlemlerin adres+ikon tabanı) ve kullanım bloğuna daraltılmış kaynak
ölçütleri — KPI satır toplamları **6 · 3+3 · 2+2+2** tek ölçütte (boş hücre yok).
Eskiyen iki ölçüt gerekçesiyle çevrildi: ikon ölçütü artık DEĞERİ sınıyor (harita
kataloğa çıktı), huni penceresi sabit 3500 karakter yerine bloğun gerçek sonuna bağlı
(telefon sınıfları eklenince not pencereden düşmüştü — «pencere ölçülür»).
Harness: **+14 mutasyon** — 84/84 (14 yeni hepsi kirmizi yandi; iki kor nokta — ayni desen telefon + masaustu IKI yerde — harness yakaladi, olcutler yer basina sayiyor).

### HALİL TEST LİSTESİ (telefon, canlı adres)

1. `/` açılış: üstte **dönem çipleri tek satır** (Dün · Bugün · Bu hafta · Son 30 gün
   · Bu ay · Özel ▾), sağa kaydırılabilir; «Panel» başlığı ve uzun alt satır **yok**.
2. Para kartı: **ciro tam genişlik**, altında **NET-1 | NET-2 yan yana**, altında
   **marj | satış | iade üçü eşit**. Hiçbir satırda boş kutu yok; rakamlar tek satır.
3. Altında huni: **4 eşit kutu** (Satın alınan · Mal kabul · Kargoya verilen · Kargo
   bekleyen), kargo bekleyende yalnız sayı; tarih ekseni notu altta.
4. «Bugün ne yapmalıyım»: **3×2 kutu** — Paketlenecek iki kutu genişliğinde, diğerleri
   eşit; temiz olanlar soluk + ✓ ve **tıklanmaz**, bekleyenler tıklanınca listesi açılır.
5. **Hızlı işlemler**: 4 daire (Barkod okut koyu) — her biri kendi ekranını açmalı.
6. Pazaryeri: kanal sırası **tek satır üç düğme**; kartlar **sağa kaydırılıyor**, bir
   sonraki kartın kenarı görünüyor.
7. Ciro kanala göre: **halka solda, kanallar sağda liste** (ad · tutar · yüzde).
8. En altta **sabit bar**: 5 sekme; sayfa kaydırılınca bar yerinde kalır, son satır
   barın altında kalmaz. Bulunduğunuz sekme vurgulu (Satışlar'a girince Satışlar).
9. **Menü** sekmesi: arama (kamera ikonlu) + gruplar 4 sütun; Paketle / Mal kabul /
   İadeler / Kanal SKU üstünde **bekleyen sayısı rozeti** — panel şeridindeki sayılarla
   **birebir**.
10. `/ayarlar/menu`de bir öğenin grubunu değiştirin → telefon menüsünde de değişmeli.
11. Masaüstünde **hiçbir şey değişmemeli** (alt bar yok, eski düzen).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`AltCubuk` ×6 · `MobilMenu` ×4 ·
`Basliklar.menu` · `Panel.hizliIslemler`; tr+en) · **kullanıcı kolaylığı: ✓**
(İlke #1 · #2 · #7 · #8 · #9 · #10 · #12 · #13)

---

## 🟢 K269 — `uyari:dogrula` ve `cron-yollari:dogrula` MUTASYON HARNESS'İ YOK · 24.09.2026 · [KALICISI YAZILDI 25.09 — 10/10]

K264 ve K266 bu iki bekçiye **11 yeni ölçüt** ekledi; ikisinin de mutasyon
harness'i yok (ölçüldü: `scripts/*mutasyon*.ts` içinde ikisine de çapa yok).
Anayasa «yeni ölçüt mutasyonsuz teslim edilmez» diyor, bu yüzden bu turda
**elle mutasyon turu** koşuldu ve sonuç GÖRÜLDÜ:

    10/10 beklendigi gibi  ·  2 ZARARSIZ YESIL (harness saglamasi) + 8 ISIRDI
      - oransiz SKU candan dustu            - can adresi olmayan ekrana gidiyor
      - toplayici olcumu beslemiyor         - TY rotasi atlandi'da yine 200
      - tarife sayisi bayrak degil          - TY hakedis rotasi dusen saymiyor
      - anahtarlar serite geri geldi        - N11 rotasi 503 dalini kaybetti

Tur, harness disiplininin üç şartını taşıdı: deseni SAYAR (1 değilse
«UYGULANAMADI», yeşil saymaz) · mutasyonun diske YAZILDIĞINI doğrular ·
geri almayı **kopyadan** yapar (`git checkout` DEĞİL — commit edilmemiş işi
silerdi) ve geri yazıldığını doğrular. Bekçinin ÇÖKMESİ «ısırdı» sayılmaz.

⚠ **AMA ELLE TUR BİR SEFERLİKTİR — REGRESYONDA KIRMIZI YANMAZ.** Bugün
ölçüldü, yarın bu ölçütlerden biri körelirse kimse görmez.

**YAPILACAK:** `scripts/uyari-cron-mutasyon-kontrol.ts` (bu turun betiği
TS'e çevrilir), `package.json`a bekçi olarak eklenir — böylece
`npm run bekci` turuna girer ve `bekci-yetim:dogrula` onu yetim saymaz.

**AÇILIŞ ŞARTI:** bu iki bekçiye bir sonraki ölçüt eklendiğinde (ya da
K262/K263 paketi açıldığında — üçü de «bekçi altyapısı» ailesi).

─── ② YAPILDI · 25.09.2026 — `scripts/uyari-cron-mutasyon-kontrol.ts` (`uyari-cron-mutasyon:kontrol`)

Elle koşulan Python turunun birebir TS hâli; bekçi turuna girer. Her mutasyon KENDİ bekçisini
koşturur (uyari · cron-yollari · ice-aktarma); çöken bekçi «ısırdı» sayılmaz. **10/10** (2
zararsız yeşil + 8 ısırdı).

---

## 🟢 K263 — HARNESS YAZIMLARI ORTAK DAYANIKLI KAPIDAN · 24.09.2026 · [KOD KOŞTU 25.09]

K251-②'nin genel hâli. Ölçüldü (24.09): **36 mutasyon harness'i** kaynağa
çıplak `writeFileSync` ile yazıyor; Windows geçici kilidi (`UNKNOWN`, errno
-4094) herhangi birini turun ortasında düşürebilir — ve **geri alma yazımı**
düşerse mutant diskte kalır. Panel harness'i bugün `dayanikliYaz` ile korunuyor.

**YAPILACAK:** bütün harness'ler `dayanikliYaz`a bağlanır; **desen yasağı**
bekçisi: `scripts/*mutasyon*.ts` içinde `writeFileSync` doğrudan içeri
alınamaz (istisna yalnız kapının kendisi, `mutasyon-deseni.ts`). Mutasyon:
kapıyı atlayan yeni harness kırmızı. Dosya listesi tutulmaz.

**AÇILIŞ ŞARTI:** bir sonraki harness paketi ya da bir başka harness'in aynı
imzayla çökmesi — hangisi önce gelirse. K262 (okuma kapısı) ile aynı pakette
gidebilir: ikisi de «bekçi altyapısı tek kapıdan» ailesi.

─── ② YAPILDI · 25.09.2026 (K262 ile tek paket)

**36 harness'te 73 yazım** → `dayanikliYaz` (aynı ayrıştırıcı dönüşümü, çevrilemeyen 0).
Harness'ler OKUMAK için `readFileSync` tutar — geri alma baytı birebir olmalı, normalleşmiş metin
dosyanın satır sonunu değiştirirdi. Desen yasağı `bekci-kapisi:dogrula` ②: `scripts/*mutasyon*.ts`
`writeFileSync`i içeri alamaz (tek istisna `mutasyon-deseni.ts`). Çakışma tarayıcısı
(`mutasyon-hedefleri.ts`) artık `dayanikliYaz` çağrısını da hedef sayıyor — yoksa yalnız onunla
yazan harness'in hedefi görünmez, çakışma bekçisi körleşirdi (ayrı mutasyonla sınandı).

---

## 🟢 K262 — BEKÇİLERE ORTAK OKUMA KAPISI: KAYNAK SATIR SONUNDAN BAĞIMSIZ OKUNUR · 24.09.2026 · [KOD KOŞTU 25.09 — kullanıcı komutu «yapalım bunları»]

K258-②'nin genel hâli. Ölçüldü (24.09): **87 bekçide 613** çıplak
`readFileSync` çağrısı; **12 bekçide** `\n` taşıyan dize çapası (api ·
cron-yollari · depo ×2 · gecmis · kanal-yazma ×2 · kart-odeme · rma · talep ·
tazminat · urun-analizi ×2 · yedek). Bugün hepsi yeşil — dosyaların **şu anki**
satır sonuyla. Bir dosyanın satır sonu değişirse (betikle yazım LF, git
dokunuşu CRLF) çapası ortada `\n` olan ölçüt **sessizce kırılır**: kırmızı
yanarsa şans, `indexOf → -1` ile boş dilime bakıp **yeşil kalırsa** felaket.

**YAPILACAK:** `scripts/kaynak-oku.ts` → `kaynakOku(yol)` (CRLF→LF, tek gövde);
bekçiler ona bağlanır; **desen yasağı** bekçisi: `scripts/*-dogrula.ts` içinde
`readFileSync` doğrudan içeri alınamaz (`hamOku` istisnası yalnız kapının
kendisinde). Mutasyon: kapıyı atlayan yeni bekçi kırmızı. Dosya listesi
tutulmaz — desen yasağı yarın eklenen bekçiyi de kapsar.

**AÇILIŞ ŞARTI:** bir sonraki bekçi paketi ya da ikinci bir satır sonu
kırılması — hangisi önce gelirse. Panel bekçisi bugün kendi kapısıyla korunuyor
(K258-②); bu kalem o kapıyı ORTAK yapar.

─── ② YAPILDI · 25.09.2026 (K263 + K269 ile TEK paket)

`scripts/kaynak-oku.ts` → `kaynakOku` (CRLF · tek CR · BOM normalleşir) ve `hamOku` (bayt).
Dönüşüm **düz metin değişimiyle DEĞİL, TypeScript ayrıştırıcısıyla** yapıldı (çok satıra yayılan
çağrılar düz metinle bozulurdu): **88 bekçide 645 okuma** → `kaynakOku`, çevrilemeyen **0**.
Panel bekçisinin K258-② yerel kapısı ortak kapıya taşındı (gerekçe yorumu yerinde bırakıldı).

⭐ **KARŞILAŞTIRMA TABANI:** paketten ÖNCE ve SONRA 111 hızlı bekçi koşuldu; çıkış kodları ve
özet satırları **birebir aynı** (0 fark) — normalleşme hiçbir bekçinin saydığını değiştirmedi.
Tek fark `mutasyon-capa:dogrula` oldu ve GERÇEK bir bulguydu: yeni kapı harness'imin bir
çapası, hiç dosya okumayan `rapor-dogrula`yı varsaymıştı → çapa kopuk, «ölçülemedi» dendi,
yeşil sayılmadı. Çapa doğru bekçiye taşındı.

**Desen yasağı** — `bekci-kapisi:dogrula` (22 kontrol, sayaçlı): `scripts/*-dogrula.ts`
`readFileSync`i doğrudan içeri alamaz (takma ad · ad alanı · `require` dahil); yorumsuz taranır;
taban doluluğu iki yönden. ⚠ İLK KOŞUMDA GERÇEK İHLAL BULDU: panel bekçisi `readFileSync`i takma
adla almıştı (yerel kapı) — kaldırıldı. Harness `bekci-kapisi-mutasyon:kontrol` **5/5**.

---

## 🟢 K261 — HALKA YAZILARI: OK ETİKETLERİ AYRIK, MERKEZ TOPLAM DELİĞE SIĞAR · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı 24.09: _"Pasta grafiğin yanındaki yazılar problemli."_ Ekran
görüntüsü henüz gelmedi; **sebep tahmini, teyit Halil testinde**. K256'nın ok
uçları dilimin açısından türetiliyordu: iki küçük dilim yan yanaysa oklar aynı
noktaya varır ve yazılar **üst üste biner**; uç kadraj kenarına yakınsa ad
**kesilir**. İkisi de "yazılar problemli" görüntüsünü üretir.

### YAPILAN

- `halka-grafik.tsx`: saf gövde **`okEtiketleriniAyir`** — aynı taraftaki uçlar
  y'ye göre sıralanır, aralarında en az **`OK_ETIKET_ARALIGI = 30`** birim
  (iki satırlık etiket ≈ 28) bırakılır; x, yazı payı (96) kadar kadraj içine
  kırpılır. Sıra korunur (girdi indeksine göre döner); SVG'den bağımsız,
  **değer testiyle** sınandı (3 ölçüt: yakınlar itiliyor · uzak dokunulmuyor ·
  iki kenar kırpılıyor) + gövdenin çizime **bağlı** olduğu ölçülüyor.
- Ok, dirsekten **ayrılmış** uca gider; halkanın kendisi, dilimler, yüzdeler,
  merkez toplam ve dipnot değişmedi.
- Mutasyonla: ayırma çağrısı kaldırıldı · gövde aralığı uygulamıyor.

### ─── ② GÖRÜNTÜ GELDİ — SEBEP BAŞKAYDI: MERKEZ TOPLAM DELİĞE SIĞMIYORDU

Ekran görüntüsü (24.09, `?pencere=SON_15_GUN`): ok etiketleri **düzgündü**;
sorun **merkezdeki toplam**. `₺622.904,97` sabit 20 birimle **133 birim**
genişliğe yayılıyor, delik **98** — yazı halkaya taşıp soldaki **%42**
bandının üstüne biniyordu. ① tahmini yanlış hedefti; gövde zararsız, kalıyor
(iki küçük dilim yan yana gelince yine gerekecek), ama sorunu o çözmedi.

- `merkezYaziBoyu(metin)` — saf gövde: boy = (delik − pay) / (0,6 em ×
  karakter), tavan 20, taban 10, yarım birime yuvarlı. 0,6 em **ekran
  görüntüsünden ölçüldü** (11 × 20 → 133), uydurulmadı. Kısa toplam (`₺9`)
  tavanda kalır — küçültme yalnız gerekince.
- Bugünkü toplam için boy **13** (11 karakter × 0,6 × 13 = 86 ≤ 98): bant
  yüzdesiyle aynı boy, deliğin içinde. Değer testi 3 + kullanım ölçütü 1;
  mutasyon 2 (sabit 20'ye dönüş · boy uzunluğa bakmıyor).

### HALİL TEST LİSTESİ

1. `/` → "Ciro — kanala göre" halka kartı: **merkezdeki toplam deliğin içinde**
   kalmalı, halkaya taşmamalı; "%42" / "%58" bant yazıları tam okunmalı.
   Toplam, hüküm kartındaki **Brüt ciro** ile birebir.
1b. Her dilimin oku ayrı bir etikete gitmeli; hiçbir yazı bir başkasının
   üstüne binmemeli.
2. Kanal adları kartın kenarında **kesilmemeli** (soldaki ve sağdaki en uç
   etiketler tam okunmalı).
3. Etiketteki tutarların toplamı (Diğer dahil) merkezdeki toplamla birebir.
4. Kanal süzgeci tek kanal yapıldığında tek dilim + tek etiket; yazı yerinde.
5. Dönem süzgecini "Bugün" yapın (kısa toplam) → merkez yazı **büyük** (20),
   yine deliğin içinde.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #12)

---

## 🟢 K260 — GÜNLÜK OPERASYON YIĞILMIŞ SÜTUN, GÜNÜN TOPLAMI TEPEDE · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı 24.09: _"Renklendirmesi güzel fakat hangi gün toplam ne yapıldığı
belli olmuyor; birbirinin üstüne eklenen bir grafik daha iyi."_ K258'in dört
çubuğu yan yanaydı; günün toplamı hiçbir yerde okunmuyordu.

### YAPILAN

- `UcSeriliGrafik` sütun kipi **adet görünümünde YIĞILMIŞ**: dört seri üst
  üste, çubuğun boyu günün toplamı, **tepesinde rakam** (`bicimle(yiginUstu)`).
  Yığın tabanları `reduce` ile (render içinde değişken mutasyonu yok —
  PastaGrafik dersi). Yuva 28 birimden darsa rakam yazılmaz (11 px yazı üç
  haneyi taşıyamaz); altta tablo zaten söyler.
- Kesikli **"Toplam" çizgisi** ve göstergedeki karşılığı yığılmışken **çizilmez**
  — çubuğun boyu zaten toplam, ikinci kez söylemek gürültü.
- Tıklama hedefleri (her dilim kendi süzülmüş listesine), gösterge, özet satırı,
  tablo **aynen**.

### ⛔ CİRO KİPİ GRUPLU KALDI — BİLEREK

Ciro görünümünde alım (para çıkıyor) ile satış (para giriyor) **zıt akışlardır**;
üst üste koymak _"para hangi yöne aktı"_ sorusunu bulandırır. `toplamVar` o kipte
zaten `false` (`serileriKur` kararı, 21.08); yığın yalnız `sutunMu && toplamVar`
ise açılır. Mutasyonla sınandı (3): yığın kalktı · toplam etiketi kalktı ·
kesikli toplam yığılmışken geri geldi (FAZLADAN). Panel harness'i tek başına:
**62/62 (K259 1 taşınan · K260 3 · K261 2 — hepsi kırmızı yandı)**.

### HALİL TEST LİSTESİ

1. `/` → "Günlük operasyon" kartı, **Adet** sekmesi: her gün **tek çubuk**,
   içinde dört renk dilim (mor sipariş · yeşil mal kabul · mavi satış · turuncu
   kargo) üst üste; çubuğun **tepesinde günün toplamı** yazılı.
2. Bir günün tepesindeki rakam, aynı gün için açılır tablodaki dört sütunun
   **toplamına birebir** eşit olmalı.
3. Göstergede "Toplam" (kesikli) artık **olmamalı**; dört seri adı durmalı.
4. **Ciro** sekmesine geçin → çubuklar yine **yan yana** (gruplu), tepede rakam
   yok — bilerek.
5. Bir dilime tıklayınca o günün ve o serinin süzülmüş listesi açılmalı.
6. Telefonda çubuklar okunur; günler sıkışınca tepedeki rakamlar kaybolabilir,
   tablo açılınca değerler orada.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #10 · #15)

---

## 🟢 K259 — GÖREV ŞERİDİ: ① TÜRLERE GÖRE SATIRLAR → ② DEMO BİREBİR TEK SATIR · 24.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı 24.09: _"Bugün ne yapalım kartı biraz karmaşık; türlerine göre
düzenlemek gerek."_ K254 iki grubu (sevkiyat · tedarik) **tek satırda** ince
bir ayraç ve ikonla ayırıyordu; iki emek göz için karışıyordu.

### YAPILAN

- `gorev-kutusu.tsx`: başlık satırı (ad + bekleyen/temiz rozeti) ayrı; altında
  **her grup kendi satırında** — başında ikon + **görünür grup adı** + o grubun
  bekleyen sayısı `(n)`, ardından çipler. Başlık sabit genişlikte (`sm:w-48`)
  ki iki satırın çipleri aynı hizadan başlasın. Telefonda çipler satır içinde
  sarar; yatay kaydırma yok.
- Çiplerin kendisi, ilerleme bağlantısı, sıfır çipin `<span>` kalması, `sinif`
  renkleri **aynen** (K254).

### ⚠ ÖLÇÜT ESKİDİ, SUSTURULMADI (①)

K254'ün _"gruplar ayraç + ikonla AYRILIYOR"_ ölçütü ayracı arıyordu; ① onu
başlığa taşıdı, ② ayraca geri getirdi — her seferinde gerekçesiyle.

### ─── ② «ÇOK KARIŞIK OLDU, ANLAMLANDIRAMIYORUM» — ① ÇEVRİLDİ, DEMO BİREBİR

①'in bedeli aynı gün çıktı. «Türlerine göre düzenlemek gerek» isteğini **iki
satır + görünür grup başlığı** diye yorumlamıştım; sonuç: üst başlığın altında
ikinci bir «Bugün ne göndermeliyim» cümlesi, «Mal ve kayıt» gibi belirsiz bir
başlık, yedi **uzun** çip («Onay bekleyen sipariş (API)», «Kargoya verilmemiş
sipariş 3 · 0 paketlendi», «Komisyon oranı boş kanal SKU 38») ve elma+armut
toplayan bir «75 bekleyen» rozeti. Demoyla yan yana konunca fark netti: demo
**tek satır, dört kısa çip** — «Onay bekleyen 3 · Paketlenecek 11 · Mal kabul 2
· Kârı hesaplanamayan 0 · temiz». Kullanıcıya üç şekil sunuldu, **demo birebir**
seçildi; toplam rozeti için de **kaldır**.

- Tek satır; **kısa etiketler** `Gorevler.kisa.*` (Onay bekleyen · Paketlenecek
  · İade bildirimi · Mal kabul · Kârı hesaplanamayan · Oransız kanal SKU ·
  Komisyon tarifesi); uzun ad `title`da (üstüne gelince).
- Gönderim işleri önce, tedarik sonra, **arada ince ayraç** — 20.08 «iki emek»
  gerekçesi sırada ve ayraçta yaşıyor; grup adı ekran okuyucuya `sr-only`
  (`baslikSevkiyat` → «Gönderim», `baslikTedarik` → «Tedarik»).
- **Toplam rozeti yok**; hepsi sıfırsa yalnız «Hepsi temiz». `Gorevler.bekleyen`
  anahtarı silindi (başka kullanıcısı yoktu).
- «0 paketlendi» **sıfırda çizilmez** — çipin dediğini tekrar ediyordu; ilk
  paket çıkınca rakam belirir.
- Bekçi: 5 ölçüt değişti/eklendi (tek satır+ayraç · sr-only grup adı · rozet
  yok · kısa etiket sözlükten, taban doluluğu ile · sıfır ilerleme yok);
  mutasyon 1 taşındı + 4 yeni (rozet geri · uzun etiket · 0 ilerleme · sr-only).

> **DERS:** kullanıcının isteğini demonun DIŞINA çıkacak biçimde yorumlama.
> Demo onaylı iskelet; «türlerine göre» demonun içinde de karşılanabiliyordu
> (sıra + ayraç). Önce demoya bak, sonra yorumla. _(Bellek: demo-iskelet-birebir.)_

### HALİL TEST LİSTESİ (② için)

1. `/` → hüküm kartlarının altında **tek satır**: solda «Bugün ne yapmalıyım»,
   yanında çipler; «N bekleyen» rozeti **yok**.
2. Çip metinleri kısa: «Onay bekleyen 1», «Paketlenecek 3», «İade bildirimi 1» │
   «Mal kabul 31», «Kârı hesaplanamayan 1», «Oransız kanal SKU 38», «Komisyon
   tarifesi ✓ temiz» — sayı çipin sağında, aynı satırda.
3. Bir çipin üstünde bekleyin → uzun ad ipucu olarak çıkmalı («Onay bekleyen
   sipariş (API)»).
4. Gönderim çipleri ile tedarik çipleri arasında **ince dikey çizgi** (masaüstü).
5. «Paketlenecek» yanında «0 paketlendi» **görünmemeli**; bir sipariş
   paketlenince «1 paketlendi» belirmeli ve tıklanınca listesi açılmalı.
6. Bir çipe tıklayınca o işin süzülmüş listesi açılmalı; temiz çip tıklanmaz.
7. Telefonda çipler alt alta sarar, yatay kaydırma yok.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (`Gorevler.kisa.*` 7 anahtar tr+en;
`bekleyen` silindi; 2 değer değişti) · **kullanıcı kolaylığı: ✓** (İlke #2 · #8 · #12)

## 🟢 K258 — PARA ve OPERASYON YAN YANA, OPERASYON SÜTUN (DÖRT SERİ) · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Demonun son bloğu: **"Ciro ve NET-2 — son 14 gün"** çizgi (3/5) ile **günlük
operasyon sütunları** (2/5) aynı satırda. K257'de ikisini de "bilerek
yapmıyorum" demiştim; kullanıcı _"demoyu sen çizdin, neden yapamıyorsun"_ dedi
ve haklıydı — engel bir karar değil, bir bileşen geometrisiydi. Çözüldü.

### YAPILAN

- `UcSeriliGrafik` **`sekil="sutun"`** kipi aldı: her kova için **gruplanmış
  dört çubuk** (sipariş · mal kabul · satış · kargo). Seriler, tıklama hedefleri
  (`<a>` çubuğu sarıyor), gösterge, özet ve tablo **aynen** — yalnız şekil ve
  geometri değişti. 2/5 sütun için ayrı geometri (640 px); çizgi kipi 1240'ta
  kaldı, öteki kullanımlar değişmedi.
- Panelde 14 gün kartı `xl:col-span-3`, operasyon `xl:col-span-2`, tek ızgara.

### ⛔ DÖRT SERİ KORUNDU — DEMO İKİ SERİYDİ

Kullanıcı isteği 21.08.2026: _"günlük kaç mal aldığımı, kaç mal sattığımı ve
kaç kargo verdiğimi AYNI grafikte görmek istiyorum."_ Demonun sütunu iki
seriliydi (kargoya verilen · bekleyen); birebir alınsaydı kayıtlı istek
yarıya inerdi. Sütun **dört seriyle** çizildi — demonun şekli, kullanıcının
içeriği. Mutasyonla: sütun kipini iki seriye indiren senaryo kırmızı.

### ⚠ NİYE ŞEKİL AYRI

Para **sürekli** bir değer (çizgi), operasyon **sayılabilir** bir olay (sütun).
İki tam genişlik çizgi alt alta durunca göz aynı şeyi iki kez çizilmiş
sanıyordu ("iki grafik akışı bozmuş"). Çare birini saklamak değil: sipariş
artarken cironun yerinde sayması ancak ikisi **birlikte** görülünce fark
edilir. Çare şekli ayırmak.

### ─── ② ÖLÇÜT GELİŞ BİÇİMİNE BAĞLIYDI — PUSH REDDEDİLDİ (24.09.2026)

K259–261 push'unda tur `panel:dogrula`yı **kırmızı** yaktı (3/857) — oysa aynı
bekçi commit'ten önce tek başına **yeşildi**. Ağaçta mutant yoktu; dosya
içeriği aynıydı. Değişen tek şey **satır sonuydu**: `uc-serili-grafik.tsx`
betikle LF yazılmıştı, lint kıyası için yapılan `git stash/pop` (autocrlf)
onu CRLF'e çevirdi. K258'in _"sutun dali bulundu"_ çapası
`"sutunMu" + "\n          ? "` — `\n` çapanın **ortasında**, CRLF'de tutmadı;
iki alt ölçüt de boş dilime bakıp düştü.

> Bu, 24.08 kuralının aynısı: _"metni okuyan kontrol, metnin geliş
> biçiminden bağımsız okur; düzeltme deseni yamamak değil OKUMA KAPISI
> kurmaktır."_ Kapı kuruldu: `panel-dogrula.ts`te `readFileSync` tek gövdeden
> geçiyor (CRLF→LF), 90 okumanın hepsi. Ayırt edici: `\n` çapanın **başında**
> ise (`\nexport`) CRLF'de de bulunur, **ortasında** ise kırılır.

İki yönde sınandı: dosya CRLF → 857 yeşil · dosya LF → 857 yeşil · kapıdaki
`.replace` kaldırılınca → **3 kırmızı** (kapı yük taşıyor). Öteki bekçiler
→ **K262**.

### HALİL TEST LİSTESİ

1. `/` → afiş/özetin altında **tek satırda iki kart**: solda "Ciro ve NET-2 —
   son 14 gün" (çizgi), sağda "Günlük operasyon" (**sütun**).
2. Operasyon kartında her gün için **dört çubuk** (mor sipariş · yeşil mal
   kabul · mavi satış · turuncu kargo); göstergede dört ad.
3. Bir çubuğa tıklayınca o günün **süzülmüş listesi** açılmalı (çizgideki
   noktayla aynı davranış).
4. "Adet / Ciro / KDV" sekmeleri çalışmaya devam etmeli; altta özet satırı ve
   açılır tablo aynen durmalı.
5. Telefonda iki kart alt alta; sütunlar okunur (yazılar küçülmemeli).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #10)

---

## 🟢 K257 — AFİŞ/ÖZET AŞAĞI, CİRO VE NET-2 SON 14 GÜN · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Demonun kalan sırası: hüküm → görev → pazaryeri + halka → **afiş + özet** →
**grafikler**. Afiş ("Rafta var, vitrinde yok") ve Günlük özet pazaryeri
satırının **altına** indi; yeni kart **"Ciro ve NET-2 — son 14 gün"** günlük
operasyon grafiğinin **üstüne** geldi.

### YAPILAN

- `lib/panel/son-gun-serisi.ts` — saf gövde: bugüne kilitli 14 gün, gün
  kovalama **İstanbul günü** (`isTakvimGunu` + `gunDegeri`, `operasyonSerisi`
  ile aynı). Dönem süzgecinden bağımsız; kanal + para birimi süzgeci uygulanır
  (hüküm kartlarıyla aynı küme). Kaynak, aylık grafiğin zaten çektiği 12 aylık
  `satislar` — ikinci sorgu yok.
- **NET-2 `null` sıfır sayılmaz**: kârı hesaplanamayan satış toplama girmez,
  `net2Var` günün hesaplı satışı olup olmadığını söyler. Değer testi: 00:30
  İstanbul'daki satış BUGÜNE yazılıyor (UTC'ye göre düne düşerdi); null NET-2
  dışarıda; pencere dışı satış eleniyor. Mutasyonla: 13 gün · null=0 · kart
  kalktı · kanal süzgeci düştü.

### ⚠ İLK TESLİMDE İKİ ŞEY ERTELENMİŞTİ — AYNI TURDA K258 KAPATTI

İlk yazımda «operasyon sütuna çevrilmesin, yan yana konmasın» demiştim;
gerekçe bir bileşen geometrisiydi (1240 px viewBox 2/5'te okunmaz) ve
21.08 dört seri isteğiydi. Kullanıcı _"demoyu sen çizdin, neden
yapamıyorsun"_ dedi; haklıydı — engel karar değil geometriydi. **K258**
sütun kipini ayrı geometriyle ve **dört seriyle** kurdu; bu kart onunla
yan yana (3/5 + 2/5). Aşağıdaki test listesinin 2. ve 6. maddeleri K258'e
göre okunur (kart tam genişlik değil, satırın sol yarısı).

### HALİL TEST LİSTESİ

1. `/` → pazaryeri + halka satırının **altında** "Rafta var, vitrinde yok" afişi
   ve Günlük özet yan yana olmalı (artık üstte değil).
2. Onların altında, satırın SOLUNDA **"Ciro ve NET-2 — son 14 gün"** kartı;
   x ekseninde gün numaraları (10 … 23), iki çizgi (ciro · NET-2).
3. Dönem süzgecini "Dün" yapın → 14 gün grafiği **değişmemeli** (bugüne kilitli).
4. Kanal süzgecini Trendyol yapın → 14 gün grafiği **yalnız Trendyol**u çizmeli.
5. Son noktanın (bugün) cirosu, "Bugün" süzgeciyle hüküm kartındaki **Brüt
   ciro** ile birebir aynı olmalı.
6. Aynı satırın SAĞINDA günlük operasyon grafiği — sütun, dört seri, sekmeler (K258).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (1 yeni anahtar, tr+en) ·
**kullanıcı kolaylığı: ✓** (İlke #13 — sıra: hüküm → grafik)

---

## 🟢 K256 — CİRO KANALA GÖRE: OK ÇİZGİLİ HALKA, KENDİ KARTINDA · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı demo turunda açıkça istemişti: _"yuvarlak olmaz mı, her renkten
ok'la pazaryeri ismi çıkacak şekilde."_ K247 bunu **mevcut pasta + yan
liste** ile geçiştirmişti — ok yoktu, isim dilimin yanında değildi; bu kalem
o borcu kapatıyor.

### YAPILAN

- Yeni bileşen `components/halka-grafik.tsx`: her dilimden bir ok çizgisi,
  ucunda kanal adı + tutar; bantta yüzde; ortada toplam ciro. **Sunucuda
  çizilir** — fonksiyon prop yok, RSC sınırı yok (K247'deki "ekran çizilemedi"
  tuzağının tam tersi kurgu). Karanlık tema `currentColor` sınıflarıyla.
- Halka **kendi kartında** (2/5), pazaryeri kartı 3/5 — demo düzeni. K247'nin
  "aynı düzlem" kararı korunuyor (yan yana, `h-full` ile aynı boy) ve
  **K126-C geri geldi**: iki sütun aynı yerde biter.
- **Dördü aşan dilimler «Diğer»de toplanır ve dipnot bunu yazar**: 11 kanalda
  11 ok birbirine girerdi. Toplanan şey sessizce kaybolmaz (değer testi +
  dipnot mutasyonu).

### ⚠ ESKİ PASTA KALKMADI — HAKEDİŞ ONU KULLANIYOR

`PastaGrafik` / `KanalDagilimiGrafigi` `/hakedis`te duruyor; panelden yalnız
o sarmalayıcının ithali kalktı. K249'un efsane düzeltmesi orada yaşıyor.

### HALİL TEST LİSTESİ

1. `/` → "Pazaryeri performansı" kartının **sağında** ayrı bir kart: **"Ciro
   kanala göre"**, içinde halka. İki kart aynı yerde bitmeli.
2. Her dilimden bir **ok** çıkmalı, ucunda **kanal adı + tutar**; bantta yüzde.
3. Ortadaki toplam, hüküm kartlarındaki **Brüt ciro** ile birebir aynı olmalı.
4. Dilim renkleri, soldaki kanal kartlarının **kenar çizgisi ve çubuk
   renkleriyle** aynı olmalı (Trendyol mavi, HB turuncu, N11 sarı).
5. Beşten fazla kanalda satış varsa 4. dilim **"N kanal daha"** olmalı ve
   altta **"En küçük N kanal tek dilimde toplandı"** yazmalı.
6. Telefonda halka pazaryeri kartının **altına** inmeli, oklar okunur kalmalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (5 yeni anahtar, tr+en) ·
**kullanıcı kolaylığı: ✓** (İlke #10 — aynı kanal her yerde aynı renk)

---

## 🟢 K255 — KANAL KARTI DEMO ANATOMİSİ + NET-2'YE GÖRE SIRALAMA · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Eski kart aynı bilgiyi beş ayrı rakam satırında dağıtıyordu; hiçbir şey öne
çıkmıyordu. Demo anatomisi: **renk noktası + ad · marj çipi · NET-2 büyük ·
gri satırda ciro/satış/iade · iki renkli çubuk · hüküm cümlesi.** Göz sırayla
okuyor: kim · ne kadar kârlı · kaç lira · hacim · pay · hüküm.

### ⛔ ÇEVRİLEN KARAR — GEREKÇESİ `PayCubugu`DE DURUYOR

> _"Kanala ayrı KİMLİK RENGİ verilmedi: 11 kanal için 11 ton, dört durum
> rengiyle karışır ve 'yeşil = iyi' anlamı çökerdi."_ (K247'de mutasyonla
> korunuyordu.)

Kullanıcı demoyu onayladı: çubuklar kanalın **kimlik** rengini taşıyor (halka
ile aynı palet — aynı kanal her yerde aynı renk, İlke #10). «Yeşil = iyi»
çökmüyor, çünkü kartta iyi/kötüyü söyleyen şey renk değil **marj çipi (durum
paleti) ve hüküm cümlesi**. Kategori paleti ile durum paleti karışmıyor.
K247'nin FAZLADAN mutasyonu **yön değiştirdi** (KALDIRAN): rengin düşmesi
artık hatadır. `renk` verilmezse `PayCubugu` eski nötr tonda — öteki
kullanımlar değişmedi.

### ⚠ 13.08 KURALI KAZANDI: GRİ SATIRDA `CiroSunumu`

Demonun gri satırı tek satırdı («₺17.890 ciro · 16 satış · 1 iade»). Mimar
kuralı: _panelin ciro gösterdiği her yerde aynı sunum (brüt · iade · net)._
Kural kazandı; gri satır `CiroSunumu` + «N satış · N iade». Mutasyonla
korunuyor (`<CiroSunumu\b`).

### ⚠ MARJ ÇİPİ — BÖLME KAPISI VE DURUM RENGİ

Oran `NET-2 ÷ ciro`; ciro sıfırsa çip **çizilmez** (NaN/∞ uydurulmaz). Renk
`marjDurumu(marj, ortalamaMarj)`'dan: zarar kırmızı, ortalamanın altı amber,
üstü yeşil — sabit yeşil değil. İkisi de mutasyonla korunuyor.

### ⚠ SIRALAMA: SABİT DÜZEN KALKMADI, NET-2 EKLENDİ

Demo iki düğme (NET-2'ye göre · Ciroya göre); K106 kararı («Trendyol'u nerede
bulacağım», yer sabit) yaşıyor → üç kip: **Sabit düzen · NET-2'ye göre ·
Ciroya göre.** Değer testi: NET-2 kipi kâra göre sıralar, eşitlikte sabit
düzen; ciro kipinden **ayrışan** örnekle sınandı.

### ⚠ ALT SATIR: SATIŞI OLMAYAN KANALLARIN ADI

Tavanlı panelde açık sıfır kartları çizilmiyordu (K124) ve «N11 neden yok?»
sorusu cevapsızdı. Alt satır adları yazıyor + «Tümünü gör». Mutasyonla.

### HALİL TEST LİSTESİ

1. `/` → her kanal kartının **sol kenarında** kanal renginde çizgi, adın
   yanında renk noktası, sağda **"%16,7 marj"** çipi.
2. Çip rengi: zararda kırmızı, dönem ortalamasının altında amber, üstünde
   yeşil. Satışı olmayan kanalda çip **olmamalı**.
3. Kartta **NET-2 büyük** rakam; altında gri kutuda ciro (brüt · iade · net) +
   "N satış · N iade".
4. İki çubuk **kanal renginde**: ciro payı soluk, NET payı tam. Hüküm cümlesi
   altta.
5. "Kanal sırası" düğmeleri: **Sabit düzen · NET-2'ye göre · Ciroya göre**;
   NET-2'ye göre seçince kartlar kâra göre dizilmeli.
6. Kartların altında **"Bu dönemde satışı olmayan N kanal · Amazon · …"** ve
   sağda "N kanal daha" bağlantısı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (6 yeni anahtar + 1 metin
değişti, tr+en) · **kullanıcı kolaylığı: ✓** (İlke #2 · #5 · #10 · #12)

### ÖLÇÜLDÜ (iki paket birlikte)

    panel:dogrula            837 ölçüt (K255 12 · K256 9 · K257 12 yeni; K247'nin 1 ölçütü çevrildi, 2'si taşındı)
    panel-mutasyon:kontrol   57/57 (K255 5 · K256 3 · K257 4 · K258 4 yeni; K247'nin 4'ü taşındı, 1'i yön değiştirdi)
    i18n · lint · kontrol-karakteri · mutasyon-cakisma · tsc   0

## 🟢 K254 — GÖREV ŞERİDİ: İKİ KART → TEK SATIR ÇİP · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Demonun ikinci bloğu. Görevler artık tek satır: **"Bugün ne yapmalıyım · 3
bekleyen · ⛟ Onay bekleyen 3 · Kargoya verilmemiş 2 · 3 paketlendi · … ·
📦 Mal kabul 31 · …"**, hüküm kartının hemen altında, tam genişlik.

### ⛔ ÇEVRİLEN KARAR — GEREKÇESİ KODDA DURUYOR

> _"İki kart, iki farklı emek"_ — kullanıcı isteği 20.08.2026: sevkiyat ile
> tedarik günün farklı saatlerinde, çoğu zaman farklı kişilerce yapılıyor.

Karar **çevrildi** (kullanıcı demoyu onayladı) ama gerekçesi **yaşıyor**:
şerit iki grubu ince ayraç + grup ikonuyla ayırıyor. Kaybolan şey iki kartın
kapladığı yer; kalan şey iki emeğin ayrımı. Bekçisi var: ayraç kalkarsa
kırmızı.

⚠ **K248 ÖNCEKİ TESLİMDE «şeridi kartın İÇİNE» almıştı** ve gerekçesi
K126-C'ydi (iki sütun aynı yerde biter). Demo o iki sütunu (görev | pazaryeri)
ortadan kaldırdığı için K126-C bu satırda **kapsam dışı** — kural, ait olduğu
düzenle birlikte gitti; ilke genişletilmedi.

### ⚠ SIFIR ÇİP BAĞLANTI DEĞİL (İlke #2) — ESKİ KUTUCUK BAĞLANTIYDI

Eski kutucuk sıfırda da tıklanıyordu ("listeleri yine de görebilirsiniz").
Demo ve İlke #2 bunu çevirdi: açılacak liste yoksa tıklanacak şey de yok.
Ama çip **kaybolmuyor** — «temiz ✓» yazıyor (açık sıfır). İki yön de
mutasyonla korunuyor.

### ⚠ ESKİYEN ÖLÇÜTLER SUSTURULMADI, GÜNCELLENDİ

| ölçüt | niye eskidi | yeni hâli |
|---|---|---|
| `z-10` + `absolute inset-0` (yayılan bağlantı) | çipte yayılan bağlantı yok; ana ↔ ilerleme KARDEŞ `<a>` | «ana bağlantı ilerlemeden ÖNCE kapanıyor» + «hile kalmadı» |
| `sr-only` etiket kopyası | etiket artık bağlantının İÇİNDE, kopya adı iki kez okuturdu | «etiket görünür ve içeride» + «kopya YOK» (yön FAZLADAN'a döndü) |
| «600 karakter öncesinde `karGorunur` yok» | şerit hüküm kartının altına gelince pencereye kartın kuyruğu girdi | yapısal: son `karGorunur ? (` şeritten önce `) : null}` ile kapanmış mı |

⚠ **BEKÇİ GERÇEK BİR GERİLEMEYİ YAKALADI:** ilerleme bağlantısı koşulunu
`!== null && !temizMi` yazmıştım; bekçinin çapası `!== null ?` idi ve kırmızı
yandı. Davranış doğruydu, çapa kopmuştu — kod çapaya uyduruldu (iç içe
koşul), ölçüt gevşetilmedi.

### HALİL TEST LİSTESİ

1. `/` → hüküm kartlarının hemen altında **tek satır** görev şeridi olmalı:
   solda "Bugün ne yapmalıyım" + "N bekleyen" rozeti, sonra çipler.
2. Şeritte **iki grup** ince bir çizgi ve ikonla (kamyon / paket) ayrılmalı.
3. Sayısı 0 olan çip **gri, "temiz ✓"** ve **tıklanmamalı**; sayısı olan çip
   **amber ve bağlantı** — tıklayınca süzülü liste açılmalı.
4. "Kargoya verilmemiş" çipinin yanında **"N paketlendi"** ayrı bir bağlantı
   olmalı; tıklayınca hazırlananların listesi açılmalı (ana çipin listesi değil).
5. Tarife çipi 0 iken **"N gün kaldı" / "Bugün son gün"** yazmalı (rakam değil).
6. Telefonda çipler alt alta sarmalı, yatay kaydırma olmamalı; her çip rahat
   dokunulmalı (44 px).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #8 · #12)

---

## 🟢 K253 — ALTI HÜKÜM KARTI + HUNİ İNCE SATIR · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Demonun birinci bloğu. Hüküm ızgarası **Brüt ciro · NET-1 · NET-2 · NET-2
marjı · Satış adedi · İade** — altı kart, tek sıra. Üç huni sayısı (satın
alınan · mal kabul · kargoya verilen · kargo bekleyen) ızgaranın **altında
ince bir satır** çip.

### ⚠ 01.09 KARARI ÇEVRİLMEDİ — KULLANICI SEÇTİ

01.09.2026: _"7 kart istiyorum — 4 huni + ciro + NET-1 + NET-2."_ Demoda huni
yoktu. Kullanıcıya üç seçenek sunuldu (yalnız demo · huni altta ince satır ·
hepsi tek şeritte); **"6 demo kartı + huni altta ince satır"** seçildi. Huni
sayıları, adresleri ve kıyas rozeti **aynen** taşındı — yalnız yer değişti.

### ⚠ İADE KENDİ KARTI — VE ROZETİ TERS YÖNLÜ

Eskiden satış adedinin altında küçük nottu. Artış **kötüdür**: rozet
`artisIyiMi = false` — iade artınca yeşil yanan bir rozet yanlış müjde olurdu.
Mutasyonla korunuyor. Adres iade listesine, aynı dönem + kanal süzgeciyle
(İlke #16: kartta 2 yazıyorsa liste 2 satır açar).

### ⚠ ROZET BİÇİMİ DEMODAN: «▲ %8 · önceki 29.150»

Eskisi «▲ ₺2.330 · %8». ORAN hükümdür, ÖNCEKİ DEĞER kanıtıdır; mutlak fark
ikisinden türetilir ve üçüncü sayı olarak gürültüydü. Yüzde kurulamıyorsa
(önceki 0) mutlak fark yazılır — rozet boş kalmaz. Tek gövde (`kiyasRozeti`),
bütün kartlar aynı anda değişti (İlke #10).

### ⚠ İKİ TARİH EKSENİ NOTU HUNİYE TAŞINDI

Kargo kutusunun altındaki _"kargoya verme tarihine göre"_ notu ve "tüm
kanallar" satırı **kaybolmadı** — huni satırının sonunda duruyor. 14.08 kuralı:
satış SATIŞ tarihine, kargo SEVKİYAT tarihine göre; not olmayınca "satış 2
kargo 6 neden tutmuyor" sorusu döner. Mutasyonla korunuyor.

⚠ **BEKÇİ İKİ GERİLEMEYİ YAKALADI:** ① kargo çipinin süzgeç açıkken KANAL
ADINI yazması düşmüştü (eski kutuda vardı) — geri kondu; ② eski sıra ölçütü
(adet → kargo → ciro → net) kırmızı yandı — niye eskidiği yazılarak yeni
sıraya güncellendi, susturulmadı. ⚠ **LİNT DE BİR GERİLEME YAKALADI:** mal
kabul kutusunun kıyas rozeti çipe geçerken düşmüş, `kiyasAlim` ölü kalmıştı
— rozet çipe geri kondu.

### HALİL TEST LİSTESİ

1. `/` → süzgeçlerin altında **altı kart tek sırada**: Ciro · NET-1 · NET-2 ·
   NET-2 marjı · Satış adedi · İade.
2. Karşılaştır açıkken her kartın altında rozet **«▲ %8 · önceki 29.150»**
   biçiminde olmalı (yüzde önce, önceki değer sonra).
3. İade kartı: iade **artınca kırmızı**, azalınca yeşil.
4. İade kartındaki sayıya tıklayınca iade listesi **aynı dönemle** açılmalı ve
   satır sayısı karttaki sayıya eşit olmalı.
5. Kartların altında ince satır: **Huni: Satın alınan N · Mal kabul N · Kargoya
   verilen N · Kargo bekleyen N** + "kargoya verme tarihine göre" notu. Her
   sayı tıklanınca kendi listesi.
6. Kanal süzgeci açıkken kargo çipi **"Kargoya verilen (Trendyol)"** yazmalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (4 yeni anahtar, tr+en) ·
**kullanıcı kolaylığı: ✓** (İlke #12 · #15 · #16)

---

## 🟢 K252 — ÜST KABUK + TEK SATIR SÜZGEÇ (HER EKRANDA) · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı canlı panele bakıp **tek bir lira görmeden yedi satır kabuk** saydı:
açık dönem · N11 çekimi · başlık+aralık · 11 dönem düğmesi · kanal · 3 kıyas
düğmesi · afiş. Demo: başlık + tek alt satır, sağda çekim rozeti, altında
**bir satır** süzgeç. Kullanıcı kararı: süzgeç **her ekranda** böyle (İlke #10).

### YAPILAN

- **Başlık bloğu:** `Panel` + alt satır «aralık · dönem · kanal · (kıyas) ·
  açık dönem». Sağda çekim rozeti (nokta + metin; rutin kaçmışsa kırmızı —
  "kaçışın kendisi görünür kılınır"). Üç satır bire indi, hiçbir bilgi
  kaybolmadı; muhasebe dönemi satırı K108 gereği kutu değil bağlam olarak
  alt satırın sonunda.
- **Süzgeç tek satır (`SuzgecCubugu`, 9 ekran):** 5 hızlı dönem (Dün · Bugün ·
  Bu hafta · Son 30 gün · Bu ay) + **«Özel aralık ▾»** + ayraç + kanal + ayraç
  + kıyas yuvası. Kalan dört dönem (Son 15 gün · 3 ay · 6 ay · 1 yıl) açılırın
  içinde, tarih alanlarının yanında.
- **Kıyas düğmeleri aynı satırda** (`kiyas` yuvası, yalnız panel verir):
  Önceki dönem · Geçen yıl. «3 ay öncesi» **kalkmadı** — adreste seçiliyse
  düğmesi çizilir (İlke #5), yalnız varsayılan sırada yok.

### ⛔ `LISTE_PENCERELERI` DEĞİŞMEDİ VE DEĞİŞEMEZ

O liste yalnız düğme sırası değil, **adres doğrulaması** (`liste-suzgeci` ·
`iadeler` · dışa aktarma). Daraltılsaydı yer imindeki `pencere=SON_3_AY`
sessizce «tanınmadı»ya düşerdi. Yeni `HIZLI_PENCERELER` o sıranın bir **alt
kümesi**; `KATLANAN_PENCERELER` **türetiliyor** (elle liste değil) — yarın
eklenen pencere kendiliğinden açılıra düşer. Değer testleri: alt küme · aynı
sıra · DÜN önde (21.08) · hızlı + katlanan + OZEL = LISTE.

### ⚠ SEÇİLİ ŞEY GÖRÜNMEZ OLAMAZ (İlke #5)

Seçili pencere açılırın içindekilerden biriyse «Özel aralık» düğmesi **onun
adını** yazar. Mutasyonla korunuyor.

### HALİL TEST LİSTESİ

1. `/` → başlığın altında **tek satır**: "23.09.2026 – 23.09.2026 · Bugün ·
   Tüm kanallar · Açık dönem: Eylül 2026 · …"; sağda **"N11 çekimi: N dk önce"**
   yeşil noktayla.
2. Süzgeç **tek satır**: Dün · Bugün · Bu hafta · Son 30 gün · Bu ay ·
   **Özel aralık ▾** · | · Kanal · | · Karşılaştır: Önceki dönem · Geçen yıl.
3. «Özel aralık ▾» → açılan kutuda **Son 15 gün · Son 3 ay · Son 6 ay · Son 1
   yıl** düğmeleri + başlangıç/bitiş tarihleri.
4. "Son 3 ay" seçin → ana satırdaki düğme **"Son 3 ay"** yazmalı, "Özel
   aralık" değil.
5. Adrese `?kiyas=ucAy` ekleyin → "3 ay öncesi" düğmesi **görünmeli** ve
   seçili olmalı.
6. `/satislar`, `/alimlar`, `/iadeler` → süzgeç orada da **tek satır**.
7. Telefonda süzgeç düğmesi açılınca aynı satır sarmalı; dokunma 44 px.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (1 yeni anahtar; `altBaslik`
yetim kaldığı için silindi) · **kullanıcı kolaylığı: ✓** (İlke #5 · #10 · #12)

### ÖLÇÜLDÜ (üç paket birlikte)

    panel:dogrula            801 ölçüt (39'u yeni · 4'ü güncellendi)
    suzgec:dogrula           136 (3 ölçüt güncellendi, 1 yeni)
    donem · operasyon · rapor · vitrin · gunluk-ozet   hepsi yeşil
    panel-mutasyon:kontrol   41/41 (14'ü yeni · 4 K248 mutasyonu çipe taşındı · 1'i yön değiştirdi)
    i18n · lint (0 hata) · kontrol-karakteri · mutasyon-cakisma · tsc   0

## 🟢 K251 — TUR, KIRMIZI BEKÇİNİN TAM ÇIKTISINI SAKLIYOR · 23.09.2026 · [KOD KOŞTU → KAPANDI 28.09: tur 27.09 gecesi reddedilen push'ta kırmızı bekçinin TAM satırını raporladı («BEKLEYENLER.md:207 → 0x08»), sebep turun kendi çıktısından bulundu]
### ⛔ VAKA — BİR TUR BOŞA GİTTİ

`panel-mutasyon:kontrol` turun içinde **27,9 saniyede çöktü** ve push düştü.
Tur özetinde tek satır vardı:

    panel-mutasyon:kontrol   ... KIRMIZI 27.9s  Node.js v24.18.1

`ozetle()` çıktıyı 64 karaktere indiriyor ve bilinen kalıp bulamayınca SON
satırı alıyor — bir Node dökümünde o satır sürüm numarasıdır. **Tur, kırmızı
yandığını söyledi ama NİYE yandığını söylemedi.** Aynı bekçi tek başına üç
kez 27/27 geçti; yani "ayrıntı: `npm run panel-mutasyon:kontrol`" tavsiyesi
de işe yaramadı — çıktı yalnız TUR SIRASINDA oluşmuştu ve atıldığı anda bir
daha ele geçmedi.
_(Anayasa: "hata mesajını kısaltan her işlem teşhisi kısaltır — kısaltma
yalnız gösterimde yapılır, kayıtta asla.")_

### YAPILAN

`scripts/bekci.ts`: her koşucu tam çıktıyı `Sonuc.cikti`de taşıyor; kırmızı
yanan bekçinin **son 25 satırı ekrana**, **tamamı `scripts/tmp/bekci-<ad>.log`**
dosyasına yazılıyor. Yazamazsa bunu da söylüyor (sessiz geçmez).

⚠ **KIRMIZI DAL HENÜZ TETİKLENMEDİ.** K251'den sonraki tam tur 154/154 yeşil
geçti; yeni kod yalnız `tsc` ile sınandı, kırmızı bekçi yolu bir kez bile
koşmadı. Tam turu bilerek kırmızıya boyamak 34 dakika; ilk gerçek kırmızıda
görülecek ve o gün buraya yazılacak. _(Anayasa: "sınanmayan dal sınanmamış
koddur" — beyan ediliyor, geçmiş sayılmıyor.)_

### ⚠ ÇÖKÜŞÜN KENDİSİ AÇIKLANAMADI — VE KAPATILMADI

Eşzamanlılık hipotezi **ölçüldü ve çürüdü**: panel + 4 paralel harness aynı
anda koştu, beşi de 0 döndü. K251'den sonraki tam tur `panel-mutasyon`'ı
**yeşil** geçti (103,6 sn). Elde kalan: bir kez, tur içinde, 27,9 sn'de,
çıktısı yok.

> **"Bir kez tesadüf, iki kez örüntü."** Kalem açık kalıyor; ikinci kez
> olursa artık çıktısı var ve o zaman teşhis edilir. Tahmin yazılmadı.

⚠ **BU TURDA KENDİ HATAM:** teşhis için tur koşarken ikinci bir mutasyon turu
başlattım — depoda yasak (iki tur aynı dosyaları bozup geri yazar). Fark
edip durdurdum; panelin dosyalarında mutant kalmadı, `git status` ile
doğrulandı.

### ─── ② İLK ÇÖKÜŞÜN SEBEBİ OKUNDU: WINDOWS GEÇİCİ KİLİDİ (24.09.2026)

K251 işini yaptı: harness tek başına koşarken **ikinci kez** çöktü ve bu kez
tam çıktı vardı —

    Error: UNKNOWN: unknown error, open 'src/app/page.tsx'   (errno -4094)
        at writeFileSync   ← 4. mutasyonu UYGULAYAN yazım

Harness aynı dosyayı saniyeler içinde onlarca kez yazıp geri alıyor;
Windows'ta bir tarayıcı/izleyici dosyayı bir an tutunca `open` düşüyor. Dosya
sağlam (`finally` geri yazdı; `cmp` HEAD ile bit-bit eşit). 23.09 turundaki
«Node.js v24.18.1» çöküşü aynı imza — o gün «açıklanamayan tek seferlik»
yazılmıştı; artık açıklandı. **Mekanizma:** `mutasyon-deseni.ts` →
`dayanikliYaz` (yalnız UNKNOWN/EBUSY/EPERM/EACCES'te 10 × 200 ms yeniden
dener; başka hatada anında fırlar); panel harness'i uygulama VE geri alma
yazımında onu kullanıyor. _(«Yönetilemeyen bağımlılık — üçüncü şans
verilmez»: iki tekrar, bizim taraf ölçüldü, teşhis var.)_ Öteki 36 harness
→ **K263**.

⚠ **VE BENİM HATAM:** çöken harness'in ardından zincir `;` ile bağlıydı, commit
**çöküşe rağmen** atıldı (`2b3d2bd`, yerel). Çıktıyı commit'ten SONRA okudum.
Push'a gitmedi; düzeltme sonraki commit'te, harness yeniden koştu. _(Anayasa:
«ölçüm ile karar arasındaki boru da ölçümün parçasıdır» — `&&` yerine `;`.)_

**Halil testi:** yok — tur aracı, ekran değil.

## 🟢 K250 — PARA EN ÜSTTE: 14.08 KARARI ÇEVRİLDİ · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı canlı panele bakıp **"dağ fare doğurdu mu demek lazım"** dedi. Haklıydı
ve sebebi K245–K249'un küçüklüğü değildi: **ekranda tek bir lira görmeden önce
yedi satır kabuk vardı** — dönem satırı · N11 çekimi · başlık · 11 dönem
düğmesi · kanal süzgeci · karşılaştır satırı · afiş. Para katlanın altındaydı.

### ⛔ ÇEVRİLEN KARAR VE ESKİ GEREKÇESİ (SİLİNMEDİ)

> _"Panel açılışında **EYLEM üstte, rapor altta**"_ — mimar kararı 14.08.2026

O gün doğruydu: panel bir **iş listesi** gibi kurulmuştu ve sorduğu soru
"şimdi ne yapacağım"dı. **Niye çevrildi:** o tarihten sonra panel bir HÜKÜM
yeri oldu (İlke #13), döküm kendi sayfalarına taşındı (K244), NET-2 marjı
(K245) ve kanal hükmü (K246) buraya geldi. Artık ilk soru **"bugün ne
kazandım"**. Eylem kutuları kaybolmadı, bir satır aşağı indi.

⚠ **KARAR KULLANICININ, BENİM DEĞİL.** Sıra çevrilmeden önce üç seçenek
sunuldu (para üstte · şimdiki sıra · ikisi yan yana) ve kullanıcı **"para en
üste"** dedi. Kayıtlı bir mimar kararını sessizce çevirmek yasak.

⚠ **"HÜKÜM → GRAFİK" SIRASI BOZULMADI (21.08.2026).** O kuralın koruduğu şey
grafiğin hükümden ÖNCE gelmemesiydi. Hüküm yukarı çıktı, grafik hâlâ ALTINDA —
araya afiş ve eylem kutuları girdi, sıra değişmedi. _(Anayasa: "ilke, kendi
kapsamının dışına uygulanırsa hatayı korur" — kapsam sorgulandı, genişletilmedi.)_

### ⛔ BU SIRANIN BEKÇİSİ YOK — VE NİYE YOK

Sıra ölçütü **yazılmadı**, çünkü tek bir `replace` ile bir BLOĞU taşıyan
mutasyon kurulamıyor; mutasyonu olmayan ölçüt de teslim edilmez (anayasa).
`indexOf` ile yazılan naif bir sıra ölçütü ayrıca **"yok" ile "önce"yi
ayırt edemez** (`-1 < n` doğrudur). Sıra bugün **kod yorumu + bu pano kaydı**
ile korunuyor.
⛔ **AÇILIŞ ŞARTI:** blok taşımasını tek adımda ifade edebilen bir mutasyon
biçimi (ör. çapa-arası kesip yapıştıran harness yeteneği) eklendiği gün ölçüt
yazılır.

### HALİL TEST LİSTESİ

1. `/` (Panel) → süzgeçlerin hemen altında **"Seçili dönem · TRY"** kartı
   olmalı; içinde Ciro · NET-1 · NET-2 · **NET-2 marjı** kutuları.
2. Onun ALTINDA "Rafta var, vitrinde yok" afişi + Günlük Özet.
3. Onun altında "Bugün ne göndermeliyim" / "Mal ve kayıt" ile
   "Pazaryeri performansı" yan yana.
4. Daha aşağıda günlük operasyon grafiği — **hükümden sonra** olmalı.
5. Telefonda aynı sıra korunmalı, yatay kaydırma olmamalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) ·
**kullanıcı kolaylığı: ✓** (İlke #12 · #13)

---

## 🟢 K249 — EKRANDAKİ İKİ GÖRÜNÜR KUSUR · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcının canlı ekran görüntüsünden çıktı; ikisi de **ölçüldü**, tahmin değil.

### ① HALKA EFSANESİ KIRPILIYORDU

Sütun 240 px · halka 128 + boşluk 16 → efsaneye **96 px** kalıyor, satır
(renk + ad + tutar + yüzde) ~130 px istiyor. Kap `min-w-0 flex-1` ile 0'a
kadar eziliyor ama **içindeki kalemler `shrink-0`** — yani ezilmiyor,
TAŞIYOR ve kart kenarı kesiyor. Canlıda kanal adı tamamen yok olmuştu, yüzde
yarım kalmıştı (`%3`, `%`).

⚠ **ÇARE GENİŞLETMEK DEĞİL, SARMAK:** efsaneye taban genişlik (`min-w-[11rem]`)
kondu; sığmazsa kabın `flex-wrap`ı devreye girer ve efsane halkanın ALTINA
iner. Geniş kapta (hakediş) hiçbir şey değişmez.

### ② "GÜNLÜK ÖZET" HAM MARKDOWN BASIYORDU

Ekranda **`**Kırmızı**`** yazıyordu. İki kusur tek satırda:
· metin MARKDOWN ama kutu DÜZ YAZI — yıldızlar **karakter** olarak çizildi;
· seçilen satır bir **BAŞLIKTI** — kutu doluydu ama hiçbir şey söylemiyordu.

Kural saf gövdeye taşındı (`lib/ozet/teaser.ts`) ki **değerle** sınanabilsin.

⛔ **ÖLÇÜT UZUNLUK DEĞİL, YAPI.** _"4 kelimeden kısa satırı atla"_ gibi bir eşik
uydurma olurdu. Markdown'ın kendi yapısı kullanıldı: `#` ile başlayan **ya da
TAMAMI kalın** olan satır BAŞLIKTIR. Cümle İÇİNDEKİ kalın parça başlık yapmaz —
yoksa gerçek cümleler de atlanır ve kutu hep boş kalırdı.
⚠ **HEPSİ BAŞLIKSA KUTU BOŞ KALMAZ:** temizlenmiş ilk satır basılır. Sessizce
boşalan bir kutu "bugün özet üretilmedi" ile karışırdı (açık sıfır).

### ÖLÇÜLDÜ

    gunluk-ozet:dogrula          33/33 (8'i yeni · 7'si DEĞER testi)
    gunluk-ozet-mutasyon         8/8 (3'ü yeni)
    panel:dogrula                770 ölçüt (2'si yeni)
    panel-mutasyon:kontrol       27/27 (1'i yeni)

⚠ **HARNESS "GEÇTİ" DEMEDİ, "ÖLÇÜLEMEDİ" DEDİ.** Markdown söken mutasyonun
deseni çift kaçırılmıştı ve hedefle eşleşmiyordu; harness bunu yeşil saymadı,
`desen 0 kez geçiyor (1 olmalı)` diye durdurdu. Yeşil sayılsaydı o davranış
**korumasız kalır ve kimse göremezdi.**

### HALİL TEST LİSTESİ

1. `/` → "Pazaryeri performansı" kartındaki halkanın sağındaki liste
   **kırpılmamış** olmalı: kanal adı + tutar + yüzde üçü de tam görünmeli.
2. Dar ekranda (telefon) efsane halkanın **altına** inmeli, yanında ezilmemeli.
3. `/hakedis` sayfasındaki pasta grafiği **değişmemiş** olmalı.
4. Sağ üstteki **"Günlük Özet"** kutusunda `**` yıldızları GÖRÜNMEMELİ.
5. Aynı kutuda yazan satır bir **cümle** olmalı ("Kırmızı" gibi tek kelimelik
   başlık değil).
6. Hiç özet üretilmemişse kutu **"henüz yok"** demeli, boş kalmamalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #5 — sessiz/anlamsız çıktı yok)

---

## 🟢 K248 — GÖREV KUTUCUĞU ŞERİT BİÇİMİNDE · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Panel demosunun dördüncü paketi. Eski hâl: **büyük rakam ÜSTTE, 11 px etiket
ALTTA** — iki satır, ve dar hücrede etiket harf harf sarıyordu
("Kargo | ya verilm | emiş"). Bu zaten belgelenmiş bir sorundu. Şimdi
**etiket önde, rakam yanında, tek satır.**

### ⛔ DEMODAKİ "TAM GENİŞLİK ŞERİT" BİREBİR ALINMADI — VE SEBEBİ ÖLÇÜLDÜ

Demonun tek satırlık tam genişlik şeridi **iki kayıtlı kullanıcı kararını
sessizce geri alırdı**:
· **20.08.2026** — iki ayrı kart, çünkü sevkiyat ile tedarik _"günün farklı
  saatlerinde, çoğu zaman farklı kişilerce"_ yapılıyor;
· **K126-C, 01.09.2026** — _"Mal ve kayıt kartının bitişi ile pazaryeri
  performansı kartının bitişi aynı yerde olmalı."_ Sol sütunu inceltmek o
  hizayı bozardı — üstelik K247 sağ sütunu daha da uzattı.

Bu yüzden şerit **kartların İÇİNE** alındı: gruplama ve sütun hizası duruyor,
kazanılan şey okunabilirlik.

### ⚠ ÖLÇÜT YAZARKEN YAKALANAN İKİ KUSUR

**① "Görünür etiket var" ölçütü `{etiket}` SAYIYORDU.** Sınıfı `sr-only`
yapan mutasyon sayıyı değiştirmiyor — **yeşil geçerdi.** Ölçüt görünür span'in
kendisine bağlandı (desen VARLIĞI değil KULLANIMI).

**② Sıra ölçütü YAZILMADI.** Tek `replace` ile gerçek bir yer değiştirme
mutasyonu kurulamıyor; mutasyonsuz ölçüt teslim edilmez.

### ⛔ GÖRÜNÜR ETİKET, `sr-only`NİN YERİNE GEÇMEZ

Yayılan bağlantı (`absolute inset-0`) kutunun tamamını kaplıyor ve görünür
etiket onun **İÇİNDE DEĞİL** — dolayısıyla bağlantının erişilebilir adı ondan
gelmez. `sr-only` düşseydi ekran okuyucu "bağlantı" deyip NEREYE gittiğini
söyleyemezdi; hiçbir göz testi bunu göstermez. Ayrı mutasyonla korunuyor.

### ÖLÇÜLDÜ

    panel:dogrula                768 → 770 ölçüt (4'ü K248)
    panel-mutasyon:kontrol       26/26 (4'ü K248)
    taban yeşilliği              mutasyon turundan HEMEN ÖNCE ölçüldü

### HALİL TEST LİSTESİ

1. `/` → "Bugün ne göndermeliyim" ve "Mal ve kayıt" kartları. Her kutucukta
   **etiket ÖNDE, rakam YANINDA** tek satırda olmalı.
2. Hiçbir etiket harf harf sarmamalı ("Kargo | ya verilm | emiş" olmamalı).
3. "Kargoya verilmemiş sipariş" kutucuğundaki **"N paketlendi"** bağlantısı
   çalışmalı ve süzülü listeyi açmalı.
4. Sıfır olan kutucuk **kaybolmamalı**, yeşil ✓ "temiz" demeli.
5. Tarife kutucuğu 0 iken **"N gün kaldı"** yazmalı (rakam değil).
6. **Telefonda** her kutucuk rahat dokunulabilmeli (44 px) ve "N paketlendi"
   bağlantısına basınca ana kutunun hedefi DEĞİL, kendi listesi açılmalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #8 · #12)

## 🟢 K247 — CİRO HALKASI PANELDE, KANAL KARTLARIYLA AYNI DÜZLEMDE · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Panel demosunun üçüncü paketi. Kullanıcı kararı: _"pazaryeri performansı ile
ciroya göre kanal aynı düzlemde olamaz mı"_.

### ① NİYE AYNI DÜZLEM

İkisi **aynı soruyu** cevaplıyor: _hangi kanal ne getiriyor._ Ayrı kartlarda
dursalardı göz, halkadaki `%57`'yi karttaki NET payı `%57,5` ile birleştirmek
için ekranı iki kez dolaşırdı — oysa **asıl bilgi o iki sayının FARKINDA**
(K246 tam bunu cümleye çevirmişti).

Halka `xl` ve üstünde kartların **sağında** 240 px'e sabit duruyor, dar
ekranda kartların altına iniyor.

### ⛔ DEMODA VAR AMA YAPILMADI — VE SEBEBİ ÖLÇÜLDÜ

Demoda operasyon grafiğini çizgiden **sütuna** çevirmiş ve "iki grafik akışı
bozmuş" sorununu öyle çözmüştüm. Gerçek panelde o sorun **yok**:

    günlük operasyon   ~2988. satır
    ürün analizi       ~3178. satır
    son N ay           ~3657. satır

Üçü arasında yüzlerce satırlık başka blok var; demodaki sıkışıklık demonun
kendi kurgusundan geliyordu. **Sebebi olmayan bir değişiklik**, çalışan çizgi
grafiğini ve onun açılır tablosunu bozardı.
_(Anayasa: "bir sınırın yönü ölçülmeden çevrilmez" — burada ölçüm değişikliği
eledi.)_

### ⛔ RENK KARARI KAPSAMIYLA BİRLİKTE UYGULANDI

Kanal renkleri **halkada** kullanılıyor, **kartlarda kullanılmıyor**. Kodun
kendi kararı duruyor:

> _"Kanala ayrı KİMLİK RENGİ verilmedi: 11 kanal için 11 ton, dört durum
> rengiyle karışır ve 'yeşil = iyi' anlamı çökerdi. Bilgiyi taşıyan renk
> değil UZUNLUK."_

Halka bir **KATEGORİ** grafiği — dilimleri ayırmaktan başka işi yok ve
`KANAL_RENKLERI` zaten tam bunun için var; hakediş pastası da aynı paleti
kullanıyor, yani **aynı kanal her ekranda aynı renkte**.
Bu bir "dokunmuyor" iddiası olduğu için **FAZLADAN yönlü mutasyonla**
korunuyor: kart çubuklarına kanal rengi sızdıran senaryo kırmızı yanıyor.

⚠ **TANINMAYAN KANAL ÜRETİLMİŞ RENK ALMAZ.** Paletin sırası renk körlüğü
ayrımı ölçülerek seçilmişti; aradan bir ton uydurmak o ölçümü bozar. Palet
dışı kanal `KANAL_RENGI_VARSAYILAN`'a düşer. Varsayılan olmasaydı renk
`undefined` olur ve **dilim hiç çizilmezdi** — ciro toplamdan düşmeden, sessizce.

### ⚠ BEKÇİ YAZILIRKEN YAKALANAN KENDİ HATAM

"Kart çubukları nötr kaldı" ölçütü bloğu şöyle kesiyordu:

    sayfa.indexOf("  return (")

`indexOf` satır başına çapalanmaz: derin girintili bir `      return (` de bu
diziyi **içerir** ve bloğun ÖNÜNDE bir konum döndürür. Dilim boş kaldı ve
ölçüt `!"".includes(...)` ile **her zaman yeşil yanacaktı.** Yakalayan şey
taban doluluk beyanı oldu (`bas >= 0 && son > bas`) — boş küme her koşulu
sağlar. Çapa `search(/\r?\n {2}return \(/)` ile satır başına bağlandı.
_(Anayasa: "ölçüt kullanıma bağlanır, ada ya da dizeye değil" + "`every`
kapısı taban doluluğunu ayrıca kanıtlar".)_

### ÖLÇÜLDÜ

    panel:dogrula                764 ölçüt (7'si yeni)
    panel-mutasyon:kontrol       22/22 (4'ü yeni — 3 KALDIRAN · 1 FAZLADAN)
    tsc --noEmit                 çıktı BOŞ
    taban yeşilliği              mutasyon turundan HEMEN ÖNCE ölçüldü (0)

### HALİL TEST LİSTESİ

1. `/` (Panel) → **"Pazaryeri performansı"** kartı. Geniş ekranda kanal
   kartlarının **sağında** bir halka (donut) olmalı.
2. Halkanın dilim renkleri kanal renkleriyle aynı olmalı: Trendyol **mavi**,
   Hepsiburada **turuncu**, N11 **sarı**, Amazon **yeşil**.
3. Aynı renkler `/hakedis` sayfasındaki pastada da aynı kanala denk gelmeli —
   iki ekranda aynı kanal aynı renkte.
4. Halkanın ortasındaki toplam, kartın üstündeki **brüt ciro** ile birebir
   aynı olmalı.
5. Dilim yüzdeleri, aynı kanalın kartındaki **ciro payı** çubuğunun yüzdesiyle
   birebir tutmalı.
6. Kanal **kartlarındaki çubuklar renkli OLMAMALI** — nötr kalmalı.
7. Telefonda halka kartların **altına** inmeli, yan yana sıkışmamalı.
8. Dönemde hiç satış yoksa halka yerine **"Bu dönemde satış yok"** yazmalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni anahtar yok, `donemBos`
yeniden kullanıldı) · **kullanıcı kolaylığı: ✓** (İlke #10 — aynı kanal her
ekranda aynı renk · İlke #12 — boşluk bilgi taşımıyordu, halka o alanı
dolduruyor)

### KALAN PAKET

    K248  görev kutusu şeridi  ✓ (kart İÇİNDE — tam genişlik şerit
          iki kayıtlı kullanıcı kararını çevirirdi, ölçüldü)

## 🟢 K246 — İKİ PAY ÇUBUĞUNUN FARKI ARTIK CÜMLE · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Panel demosunun ikinci paketi. Kullanıcının demoda en çok beğendiği şey
kanal kartındaki hüküm satırıydı.

### ① FARK ZATEN ÖNEMLİYDİ — AMA OKUNMUYORDU

Kanal kartı iki pay çubuğu çiziyor (cironun yüzde kaçı · NET-2'nin yüzde
kaçı) ve kodun kendi yorumu niye çizdiğini yazıyor:

> _"Biri hacmi, diğeri gerçek kazancı gösterir ve FARKLI OLABİLİRLER — o
> fark önemlidir: cironun %60'ını taşıyan kanal kârın %40'ını getiriyor."_

Gerekçe doğruydu, **teslim eksikti**: fark ÇUBUKLARDAN okunuyordu. İki
uzunluğu gözle kıyaslayıp aradaki birkaç pikseli yorumlamak gerekiyordu.

> **PANEL BİR HÜKÜM YERİDİR.** Cironun %31,6'sını taşıyan kanal NET'in
> %31,1'ini getiriyorsa **lira başına daha az kazandırıyor** demektir.
> Bunu okuyucunun çıkarmasına bırakmak, çoğu zaman çıkarılmaması demek.

### ② YAPILAN

`lib/panel/pay-farki.ts` — saf gövde, kartın altına tek cümle:

    NET payı ciro payının 0,7 puan ÜSTÜNDE      (olumlu tonu)
    NET payı ciro payının 0,5 puan ALTINDA      (olumsuz tonu)
    NET payı ciro payıyla aynı hizada           (nötr)

### ⚠ ÜÇ KURAL — ÜÇÜ DE MUTASYONLA KORUNUYOR

**KÂR HESAPLANAMADIYSA HÜKÜM YOK.** `net2Payi === null` ise cümle hiç
çizilmez. "Aynı hizada" demek, defterin bilmediği bir kanal hakkında
olmayan bir bilgiyi varmış gibi sunmak olurdu.
_(Anayasa: "sistem, kendi defterinde takip etmediği şey hakkında iddia
kurmaz".)_

**YUVARLAMA ARTIĞI HÜKÜM DEĞİLDİR.** İki pay yuvarlama yüzünden neredeyse
hiç kuruşuna eşit olmaz; eşik olmasaydı HER kartta "0,01 puan üstünde"
yazar ve cümle gürültüye dönerdi.

**EŞİK K245'İN ROZET EŞİĞİYLE AYNI (0,05 puan).** İki yerde iki eşik
olsaydı aynı kanal için kutu "değişim yok" derken kart "0,03 puan üstünde"
diyebilirdi.

### ⛔ DEMODAN ALINMAYAN ŞEY — VE NİYE

Demoda kanal kartlarında **kanal renkleri** kullanmıştım. Kodda bunun
aksine bilinçli bir karar var ve gerekçesi yazılı:

> _"Kanala ayrı KİMLİK RENGİ verilmedi: 11 kanal için 11 ton, dört durum
> rengiyle karışır ve 'yeşil = iyi' anlamı çökerdi. Bilgiyi taşıyan renk
> değil UZUNLUK."_

Gerekçe sağlam; çubuklar nötr kaldı. Kanal renkleri **halkada**
kullanılacak — orası bir KATEGORİ grafiği ve `KANAL_RENKLERI` zaten tam
bunun için var, hakediş pastasında da öyle kullanılıyor.
_(Anayasa: "ilke, kendi kapsamının dışına uygulanırsa hatayı korur" —
burada tersi: kapsamı içindeki bir ilkeyi demo uğruna çiğnememek.)_

### ÖLÇÜLDÜ

    panel:dogrula                757 ölçüt (13'ü yeni · 7'si DEĞER testi)
    panel-mutasyon:kontrol       18/18 (3'ü yeni, üç yön)
    i18n:kontrol                 tr/en eşit · 0 eksik
    tsc --noEmit                 çıktı BOŞ

### HALİL TEST LİSTESİ

1. `/` (Panel) → "Pazaryeri performansı" kartı. Her kanal kartının
   ALTINDA tek satırlık cümle olmalı: **"NET payı ciro payının X puan
   ÜSTÜNDE/ALTINDA"**.
2. Cümlenin rengi yönle uyumlu olmalı: üstünde yeşil, altında kırmızı,
   aynı hizada gri.
3. Cümledeki puan, üstteki iki çubuğun yüzdelerinin FARKINA eşit olmalı.
   Örnek: ciro %31,6 · NET %31,1 → **0,5 puan ALTINDA**.
4. Kârı hesaplanamamış bir kanal varsa (NET çubuğu hiç çizilmiyorsa)
   cümle de **HİÇ ÇIKMAMALI** — "aynı hizada" yazmamalı.
5. Satışı olmayan kanalın kesik çizgili kartında cümle olmamalı.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (3 yeni anahtar, tr+en) ·
**kullanıcı kolaylığı: ✓** (İlke #16)

### KALAN İKİ PAKET

    K247  ciro halkası panele  ✓ (operasyon sütuna ÇEVRİLMEDİ — ölçüm eledi)
    K248  görev kutusu → tek satırlık şerit

---

## 🟢 K244 — PANEL BİR HÜKÜM YERİDİR: DÖKÜM KANAL LİSTELEMEYE TAŞINDI · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 27.09 (bilgisayar panel turu 19 adım); MİMAR ONAYI BEKLİYOR]
Kullanıcı aynı turda iki bildirim gönderdi; ikisi de panelin İLK EKRANINI
yiyen kutulardı ve tek satırda çözüldüler.

**①** _"bu bölüm Kanal Listeleme sekmesine alınabilir: panelde sadece küçük
bir uyarı olur."_ (Rafta var, vitrinde yok)
**②** _"yapay zeka günlük verisi çok yer kaplıyor, sağ tarafa alınabilir."_

### NİYE HAKLI — SATIR SAYISI VERİYLE BÜYÜYOR

"Rafta var, vitrinde yok" kutusu **kanal başına BİR kart** çiziyor ve her
kartta dört kutucuk var. Bugün 3 kanal = 3 kart · 12 kutucuk. Hedef **11
kanal**: aynı kutu panelin tamamını yerdi.

> **İlke #13 tam bunu yasaklıyor:** _"satır sayısı veriyle birlikte BÜYÜYEN
> hiçbir şey özet ekranına konmaz — bugün 3 satırla masum görünen liste,
> hacim artınca ekranı yutar."_ Kural yazılıydı; kutu yine de panelde
> doğmuştu çünkü doğduğu gün TEK kanal vardı.

Günlük Özet de tam genişlikteydi ve altındaki asıl iş kutularını katlanın
altına itiyordu (İlke #12: alanı verimli kullan).

### YAPILAN

· Döküm `/kanal-listeleme`ye taşındı — o sayfa zaten _"hangi ürün hangi
  kanalda ne durumda"_ sayfası; döküm orada **bağlamın içinde** duruyor,
  panelde bağlamsızdı.
· Panelde tek satırlık **şerh** kaldı: rakam + gerekçe + bağlantı.
· Şerh **solda 3/5**, Günlük Özet **sağda 2/5** — ızgara alttakiyle AYNI
  (5 sütun), yoksa kartların kenarları alt alta gelmezdi.

### ⛔ İKİ ŞEY PANELDEN KAYBOLMADI — İKİSİ DE ÖLÇÜLMÜŞ UYARI

① rafta yatan sermaye (adet + tutar),
② ölçümün **bayat ya da hiç yapılmamış** olması.

İkincisi gizlenseydi kaçırılan bir gece koşumu panelde hiçbir iz bırakmaz ve
rakam TAZE sanılırdı. _(Anayasa: "kaçışın kendisi görünür kılınır".)_

⚠ **SIFIRDA BAĞLANTI YOK** (İlke #2): açılacak liste yokken tıklanabilir
görünmek, kullanıcıyı boş ekrana yollamaktır. Ama ölçüm şüpheliyse bağlantı
KALIR — orada bakılacak bir şey vardır.

### ⭐ ÖLÇÜT ORTAK GÖVDEYE ÇIKTI — ÇÜNKÜ İKİNCİ OKUYUCU DOĞDU

Eşik (`BAYAT_SAAT = 48`) ve _"bu kanalın ölçümü şüpheli mi"_ ölçütü kutunun
İÇİNDE yerel bir ifadeydi. Şerh aynı soruyu sormak zorunda kalınca ikisi de
`lib/panel/vitrin-serhi.ts`e taşındı.

> İki yerde iki ölçüt olsaydı **panel "taze" derken kutu "bayat" derdi** —
> ve iki ekran aynı kanal için farklı hüküm verirdi.

Bekçi bunu iki parça hâlinde ölçüyor: gövde ölçüyü **kuruyor mu**, ve kutu
onu **çağırıyor mu**. Biri olup öteki olmayınca ölçüt sessizce düşer.

### ⚠ İKİ MUTASYON KAÇTI — İKİ ÖLÇÜT EKSİKMİŞ

Yeni harness ilk koşumda **6/8** verdi ve kaçanlar şunlardı:

    ✗ ŞERHE VERİ GİTMİYOR     `veri={[]}` ile besleme YEŞİL geçti
    ✗ SIFIRDA DA BAĞLANTI      Ilke #2 hiç ölçülmüyordu

Birincisi klasik tuzak: ölçüt **niteliğin varlığını** arıyordu (`veri={`),
değerini değil. Nitelik duruyor, içi boş — panel her zaman "temiz" der ve
rafta yatan sermaye hiç yazılmaz. Ölçüt `veri={vitrin}`e bağlandı.
_(Anayasa: "ölçüt kullanıma bağlanır — ada ya da dizeye değil".)_

### ⭐ TABAN KAPISI İŞİNİ YAPTI

Ölçütleri sıkılaştırırken bekçiyi bir tırnak hatasıyla çökerttim. Harness
mutasyonları koşmadı, **"TABAN KIRMIZI — ölçüm GEÇERSİZ"** deyip durdu.
K243'te eklenen kapı, eklendiğinin ertesi paketinde gerçek bir vakada
ısırdı.

### ÖLÇÜLDÜ

    vitrin:dogrula                 129 ölçüt (16'sı yeni · 11'i DEĞER testi)
    vitrin-mutasyon:kontrol        8/8 (YENİ harness · taban kapılı)
    panel:dogrula                  yeşil (renk jetonları)
    i18n:kontrol                   tr/en eşit · 0 eksik
    tsc --noEmit                   çıktı BOŞ

### HALİL TEST LİSTESİ

1. `/` (Panel) → üstte **tek satırlık** şerh olmalı: mağaza ikonu + "Rafta
   var, vitrinde yok" + **33 ürün · ₺105.613,16** (3 kanalın toplamı: 19+13+1 · 69.549,88 +
   25.267,28 + 10.796,00). ⚠ Bu rakam kullanıcının 23.09 ekran görüntüsünden
   toplanmıştır; defter o günden beri değiştiyse sayı da değişir — önemli
   olan **şerhin toplamı ile `/kanal-listeleme`deki üç kartın toplamının
   BİREBİR TUTMASI** +
   sağda **"Kanal listeleme →"**.
2. Aynı satırda ölçüm uyarısı: HB ve N11'de koşum izi yok, yani
   **"2 kanalın ölçümü şüpheli"** yazmalı ve satır turuncu olmalı.
3. Panelde **üç büyük kart artık OLMAMALI**. Günlük Özet kutusu **sağda**,
   şerhin yanında ve dar olmalı.
4. **"Kanal listeleme →"**ye bas. `/kanal-listeleme` açılmalı ve üç kanal
   kartı **başlığın hemen altında** durmalı — panelde görünenlerin aynısı.
5. Telefonda: şerh ile Günlük Özet alt alta sarmalı, yatay kaydırma
   ÇIKMAMALI.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (3 yeni anahtar, tr+en) ·
**kullanıcı kolaylığı: ✓** (İlke #2 · #12 · #13)

---

## 🟢 K243 — DESİ VE KANAL KARGO FİRMASI DEFTERDE VARDI, EKRAN GÖSTERMİYORDU · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ GEÇTİ 28.09; MİMAR ONAYI BEKLİYOR]

**KULLANICI:** HB siparişi `4328856038` detayının ekran görüntüsü —
_"burada ürünün desisi ve kargo firması da çıkmalı; bunları API'den alıyor
olmalısın, kontrol eder misin?"_

### ① İLK ŞÜPHEM YANLIŞTI — VE ÖLÇÜM ÇÜRÜTTÜ

Kodu okuyunca çekim tarafında bir kör nokta göründü ve _"muhtemelen
çekilmemiş"_ dedim. **Ölçüm tersini söyledi** — defter O SİPARİŞTE DOLUYDU:

    kanalKargoDesi        5
    kanalKargoFirmasi     hepsiJET
    cargoDesi (tahmin)    5
    cargoCarrier (BİZİM)  SEÇİLMEDİ

API da veriyordu: sipariş detayında `cargoCompanyModel.name = hepsiJET`,
`/shipped` ucunda `Deci = 5` (17/17 kayıtta `Deci` dolu).

> **KUSUR ÇEKİMDE DEĞİL, GÖSTERİMDEYDİ.** İki bilinen değer, TEK bir koşulun
> (bizim firma seçimimiz) arkasında saklanıyordu. _(Anayasa: "bir ekranın ne
> gösterdiği, ölçülmeden iddia edilmez" — ve bu kez iddiayı BEN kurmuştum.)_

### ② YAPILAN — EKRAN

· **Desi artık firma seçimine bağlı değil**, ayrı satır.
· **Kaynağıyla yazılıyor:** `5 — kanal tartımı` ile `5 — tahmini` farklı
  şeylerdir ve hangisi olduğu yazılmazsa okuyanın kafasında çözülür.
· **Kanalın kargo firması AYRI satır.** Şema bunu açıkça ayırıyor:
  `cargoCarrierId` tarife/maliyet/kârın okuduğu BİZİM seçimimiz,
  `kanalKargoFirmasi` kanalın FİİLEN gönderdiği firma. İkisi ayrıştığında fark
  tam da tarife hatasının çıktığı yerdir — ve o fark ancak İKİSİ DE ekranda
  dururken görülür.
· **Bilinmiyorsa satır HİÇ çıkmıyor** — boş bir "—" kanalın bir şey
  söylemediğini değil, bizim bakmadığımızı düşündürürdü.

### ③ YAPILAN — ÇEKİM KÖR NOKTASI (gerçekti, ama başka satırlarda)

Geri doldurma döngüsü **İKİ ŞEY** yazıyor (takip kodu VE kargo firması) ama
seçimi yalnız `shipmentCode: null` diyordu. Kodu bir kez yazılmış sipariş bir
daha SEÇİLMİYOR ve firması sonsuza kadar boş kalıyordu.

    HB toplam satış                     3376
    kanalKargoFirmasi DOLU                84
    kanalKargoDesi DOLU                   76
    ── kör nokta ──
    takip kodu DOLU + firma BOŞ           53   ← bir daha hiç seçilmiyordu
    kargolanmış + desi BOŞ                59
    (TY kıyası: 4649 satış · firma 651 · desi 641)

Seçim artık iki alanı birden soruyor; **yazma İKİ AYRI sorgu kaldı** (tek
sorguda yazmak öbür alanı haksız ezerdi — dosyanın kendi yorumu bunu zaten
yazıyordu, eksik olan SEÇİM tarafıydı).

### ⚠ AÇIK KALAN — KANAL İKİ FARKLI DESİ SÖYLÜYOR

Aynı sipariş için sipariş detayı `deci = 15`, `/shipped` ucu `Deci = 5`
diyor; biz `/shipped`i alıyoruz (tartılmış, gerçekleşen desi). Hangisinin ne
olduğu **ölçülmedi** ve bu kalem açık. Kargo maliyeti bu sayıdan hesaplandığı
için önemsiz değil.
⛔ **AÇILIŞ ŞARTI:** kanalın kestiği gerçek kargo bedeliyle çapraz bir ölçüm
(hakediş satırı), yani hangisinin faturaya dönüştüğünü kanalın KENDİ belgesi
söyleyene kadar hüküm verilmez.

### ⭐ TUR SIRASINDA ÇIKAN ÜÇ BULGU — ÜÇÜ DE YALANCI YEŞİL AİLESİNDEN

**(a) TABAN KIRMIZIYKEN HER MUTASYON "YAKALANDI" GÖRÜNÜR.** K242'de bir çapa
taşınınca `stok-siralama:dogrula` ölçütü eskidi ve KIRMIZI kaldı; harness yine
de **"32/32 yakalandı"** dedi. Çünkü harness "bekçi kırmızı yandı → yakalandı"
diyor ve bekçi ZATEN kırmızıydı.
→ Harness'e **taban yeşili kapısı** eklendi ve kapı sınandı (kasten kırmızı
yapılıp "TABAN KIRMIZI — ölçüm GEÇERSİZ" dediği GÖRÜLDÜ).
⚠ **35 harness'in 34'ünde bu kapı YOK** — açık kalem, aşağıda.

**(b) KENDİ AÇIKLAMA YORUMUM BİR BEKÇİYİ KÖR ETTİ.** Taban yeşile dönünce
gerçekten korumasız bir mutasyon ortaya çıktı: `useState`i koddan tamamen
kaldıran senaryo bekçiyi yeşil bıraktı — çünkü K242'de yazdığım yorumda
`useState(baslangic)` geçiyordu ve desen dosyada AYAKTA kalıyordu.
→ Bekçi artık **yorumsuz koddan** okuyor. _(Anayasa'da yazılıydı; yine de
düşüldü — bu kez kuralı çiğneyen şey kuralı ANLATAN cümleydi.)_

**(c) 463 ÖLÇÜTLÜ BİR BEKÇİNİN HİÇ MUTASYONU YOKTU.**
`ice-aktarma:dogrula` en büyük bekçilerden biri ve hiçbir ölçütü mutasyonla
sınanmamıştı. Bu turda harness açıldı (3/3, taban kapılı) ama kapsamı
**yalnız K243 ölçütleri**; kalan 461 ölçüt hâlâ mutasyonsuz ve harness bunu
başlığında YAZIYOR.

### ÖLÇÜLDÜ

    kargo-kaynagi:dogrula            28 ölçüt (6'sı yeni)
    kargo-kaynagi-mutasyon:kontrol   10/10 (3'ü yeni)
    ice-aktarma:dogrula              463 ölçüt (2'si yeni)
    ice-aktarma-mutasyon:kontrol     3/3 (YENİ harness · taban kapılı)
    stok-siralama:dogrula            64 ölçüt (1'i güncellendi)
    stok-siralama-mutasyon:kontrol   32/32 (taban kapısı eklendi)
    i18n:kontrol                     tr/en eşit · 0 eksik
    tsc --noEmit                     çıktı BOŞ

### HALİL TEST LİSTESİ

1. `/satislar` → **4328856038**'i aç. Üç satır birden görünmeli:
   **Kargo firması: Kargo firması seçilmedi** · **Toplam desi: 5 — kanal
   tartımı** · **Kanalın kargo firması: hepsiJET**.
2. Kendi kargo firmanızı seçin. Beklenen: desi satırı **DEĞİŞMEZ** (5 — kanal
   tartımı), üstteki satır firmayı yazar.
3. Kanalın firmasını BİLMEDİĞİMİZ eski bir satış açın. Beklenen: o satır
   **HİÇ ÇIKMAZ** (boş "—" yok).
4. Elle girilmiş (kanalsız) bir satış açın. Beklenen: desi satırı ya
   **"— tahmini"** der ya hiç çıkmaz; "kanal tartımı" YAZMAZ.
5. Bir sonraki HB çekiminden sonra `/satislar`da takip kodu dolu ama firması
   boş bir sipariş açın — firma **dolmaya başlamış** olmalı (53 satırlık kör
   nokta tur tur kapanır, tavan 100/tur).

**mobil doğrulama kullanıcıda** · **i18n: ✓** (2 yeni anahtar, tr+en) ·
**kullanıcı kolaylığı: ✓**

### AÇIK KALEM — 34 HARNESS'TE TABAN KAPISI YOK

Ölçüldü: **35 mutasyon harness'inin 1'inde** taban yeşili kapısı var (bu
turda eklenen). Kalan 34'ünde bekçi zaten kırmızıysa tüm mutasyonlar
"yakalandı" görünür ve tur kusursuz raporlanır.
⛔ **TEK TEK YAMANMADI ÇÜNKÜ:** 34 dosyanın yapısı aynı değil (kimi tek
bekçi, kimi liste); körlemesine yama harness'leri bozabilir ve bozuk bir
harness, kapısız harness'ten kötüdür. Doğru şekil kapıyı **ortak gövdeye**
(`mutasyon-deseni.ts`) taşıyıp tek tek bağlamak.

---

## 🟢 K242 — BİR BAĞLAMIN DEĞERİ ÖTEKİNE SIZIYORDU: İKİ EKRAN, TEK KÖK · 23.09.2026 · [KOD KOŞTU — HALİL TESTİ GEÇTİ 28.09 (tarife alanları yeni üründe boş; stok Temizle kutuyu boşaltıyor, «Adet» sıralaması kalıyor); MİMAR ONAYI BEKLİYOR]

Kullanıcı aynı turda iki ayrı ekran bildirdi; ikisi de **aynı sınıf**:
bir bağlama ait değer, bağlam değiştikten sonra ekranda kalıyor.

### ① TARİFE HESAPLAMA — ve bu YANLIŞ RAKAM ÜRETİYORDU

**KULLANICI:** _"Bir ürün için yazdığımız kargo ve satış fiyatı, diğer bir
ürüne geçtiğimizde de kalmaya devam ediyor."_

`kargo` ve `guncelFiyat` **LİSTE seviyesinde tek durumda** tutuluyor, ürün
başına değil. Açma/kapama yalnız `sonuc`u sıfırlıyordu.

> ⛔ **BU KOZMETİK DEĞİL.** A ürününün fiyatıyla B ürününün NET'i
> hesaplanır ve ekranda **makul görünür** — yanlış rakam, yanlış olduğunu
> söylemez. Kullanıcı bu ekrana _"fiyatı 1095 yap, daha fazla kazan"_ demesi
> için bakıyor; girdisi başka üründen geliyorsa öneri de yanlıştır.

**YAPILAN:** ürün değişince `setKargo("")` · `setGuncelFiyat("")` ·
`setSonuc(null)` birlikte koşuyor.

### ② `/stok` TEMİZLE — VE BU HATA 24.08'DE BİR KEZ DÜZELTİLMİŞTİ

**KULLANICI:** _"Barkod arattıktan sonra temizleme yaptığımız hâlde liste
yenileniyor fakat aranan barkod kalmaya devam ediyor."_

Sebep görünmez: Temizle bir `<Link>`ti; istemci tarafı yönlendirmede bileşen
yeniden **KURULMUYOR**, dolayısıyla `useState(baslangic)` ilk değerinde
kalıyor. Liste boşalıyor, kutu dolu duruyor.

⛔ **AYNI HATA 24.08.2026'DA ORTAK GÖVDEDE (`KodAramaKutusu`) DÜZELTİLMİŞTİ.**
`/stok` kendi kutusunu yazdığı için düzeltme oraya **hiç ulaşmadı** — ve bunu
bir ay boyunca hiçbir şey söylemedi.
_(Anayasa: "düzeltme yolu, TÜM OKUYUCULARA ulaştığı ölçülmeden 'var' sayılmaz".)_

**ÇARE DOSYA LİSTESİ DEĞİL, DESEN YASAĞI:**

> Sorguyu yerel durumda tutan **her** arama kutusu, temizlemeyi durumu da
> sıfırlayan bir **düğme** ile yapar. `<Link>` ile temizleyen kutu YASAK.

Bugün kapsamda üç kutu var ve bekçi taban doluluğunu ayrıca kanıtlıyor
(`kod-arama-kutusu` · `stok-arama` · `analiz-arama-kutusu`). Yarın açılan
dördüncü kutu da kendiliğinden kapsama girer; kimsenin listeye eklemeyi
hatırlaması gerekmez.

### ⭐ REFAKTÖR BİR ÇAPAYI SİLDİ — MUTASYON TAŞINDI, SİLİNMEDİ

`<Link>` kaldırılınca `stok-siralama-mutasyon:kontrol` içindeki bir mutasyonun
çapası yok oldu ve harness **"geçti" demedi, "ÖLÇÜLEMEDİ" dedi**:

    ⛔ temizle yine duz /stok'a gidiyor (her seyi supurur)
         desen src/app/stok/stok-arama.tsx icinde 0 kez geciyor (1 olmali)

Mutasyonun niyeti aynı kaldı (_"temizle her şeyi süpüren düz `/stok`'a
gitmemeli"_), çapası yeni koda taşındı: `router.push(adresKur(""))`.
_(Anayasa: "refaktör, çapalı harness'i de taşır".)_

### ÖLÇÜLDÜ

    arama:dogrula                   122 ölçüt (3'ü yeni · taban 3 kutu)
    tarife:dogrula                  225 ölçüt (4'ü yeni)
    stok-siralama-mutasyon:kontrol  32/32 (2'si yeni)
    teklif-tanima-mutasyon:kontrol  34/34 (2'si yeni)
    tsc --noEmit                    çıktı BOŞ

### HALİL TEST LİSTESİ

1. `/tarife` → bir üründe **Net hesapla**, kargo `110` ve fiyat `1102` yaz.
   **Kapat**'a bas, başka bir üründe **Net hesapla**'ya bas.
   Beklenen: iki alan da **BOŞ**, yer tutucu ("örn. 110") görünüyor.
2. Aynı üründe hesaplat, sonra aynı ürünü kapatıp yeniden aç.
   Beklenen: yine boş — yeni bir hesap yeni başlar.
3. `/stok` → bir barkod arat, sonuç gelsin. **Temizle**'ye bas.
   Beklenen: liste tamamlanır **VE kutu boşalır**.
4. `/stok` → sıralamayı "Adet" yap, sonra barkod arat, sonra Temizle.
   Beklenen: sıralama **"Adet" olarak KALIR** (temizle yalnız aramayı siler).
5. Telefonda aynı iki akış.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) ·
**kullanıcı kolaylığı: ✓** (İlke #5 · #10)

---

## 🟢 K239 — HB ÖDEMESİ "GEÇMİŞ"E GEÇMEDİ: SEBEP KANALIN KENDİ UCUNDA · VE ÖLÇERKEN BİR GÜN KAYMASI BULUNDU · 23.09.2026 · [KOD KOŞTU → HALİL TESTİ GEÇTİ 28.09 (22.09 ödemesi ₺84.680,85 «Geçmiş»te, «Ödeme yapıldı»)]
**KULLANICI BİLDİRİMİ (Halil #5):** _"HB ödeme geçmiş sekmesine GEÇMEMİŞ."_
HB panelinde 22 Eylül ₺84.680,85 **Ödendi** yazıyor; bizde hâlâ "Gelecek".

### ① SEBEP BİZDE DEĞİL — KANALIN UCU HENÜZ ÇEVİRMEMİŞ

K232-②'de yazılan "ödendi geçişi" **çalıştı ve bugün koştu** (23.09 04:35,
`tazelenen: 0`). Çevirecek satır YOKTU. HB API'sine doğrudan soruldu:

    vade 2026-09-15 · Paid       · pay=2026-09-15 · 100 kayıt   ← mekanizma çalışıyor
    vade 2026-09-22 · Paid       · pay=2026-09-22 ·   1 kayıt
    vade 2026-09-22 · WillBePaid · pay=-          · 106 kayıt   ← panelde "ödendi"
    vade 2026-09-23 · WillBePaid · pay=-          ·   4 kayıt

**Panel ile API aynı şeyi söylemiyor:** panel ödemeyi gösteriyor, uç hâlâ
`WillBePaid` diyor. Aynısı dün de ölçülmüştü. Uç çevirdiği an satırlar
kendiliğinden "Geçmiş"e geçer — kodda yapılacak bir şey yok.
⚠ **VE UYDURULMAZ:** panelde gördüğümüz için `paidAt` yazmak, kanalın
söylemediği bir şeyi deftere yazmak olurdu _(anayasa: "sistem, kendi
defterinde takip etmediği şey hakkında iddia kurmaz")_.

### ② ÖLÇERKEN ÇIKAN GERÇEK KUSUR — ORTAMIN SAATİ DEFTERE SIZIYORDU

Defteri API ile yan yana koyunca her kova **tam bir gün** kaymış göründü
(API 16.09/18 kalem ↔ defter 15.09/18 kalem; 22.09/106 ↔ 21.09/106). Tek
satır kimliğiyle karşılaştırıldı:

    API     dueDate  "2026-09-16T00:00:00"     ← saat dilimi YOK
    OKUNAN  vade      2026-09-15T22:00:00.000Z  ← Europe/Berlin (UTC+2)
    DEFTER  dueDate   2026-09-15T22:00:00.000Z

`new Date(ham)` saat dilimsiz damgayı **makinenin saatinde** okuyordu. Aynı
satır Vercel'de (UTC) `2026-09-16T00:00:00Z` olarak yazılıyordu — yani **aynı
kayıt, yazıldığı makineye göre iki farklı değerle** deftere giriyordu.
Anayasanın adıyla yasakladığı şey: _"çalışma ortamının saat dilimi ASLA
kullanılmaz."_

📏 **ÖLÇÜLDÜ (3379 HB kalemi):**

    vade  UTC 00:00 → 1180   (doğru, Vercel'den)
    vade  UTC 22:00 → 2193   (kaymış, yerel koşumlardan)
    vade  UTC 23:00 →    6
    ödeme UTC 00:00 → 1048 · 22:00 → 1660 · 23:00 → 2

⚠ **EKRANDA GÖRÜNMÜYORDU** çünkü gösterim İstanbul gününe normalize ediyor
(`gunDegeri(isTakvimGunu(...))`, K222-④). Kusur ham `dueDate` ile SÜZEN her
sorguda yaşıyordu — bu ölçümde tam da o oldu ve teşhisi bir gün kaydırdı.

**YAPILAN:** `tarihCoz` artık tarih parçasını okuyup `gunDegeri` ile UTC gece
yarısına damgalıyor — makineden bağımsız. İş tarihi SAAT TAŞIMAZ (`donem.ts`
kuralı).

⛔ **GEÇMİŞ DÜZELTİLMEDİ VE BU BİR KARAR:** gösterim zaten doğru, düzeltme
bugün verilecek hiçbir kararı değiştirmiyor; 3379 satıra dokunmanın riski
kazancından büyük. _(Anayasa: "geçmişi düzeltmek ile mekanizmayı kurmak ayrı
kararlardır.")_ Bundan sonra yazılan her satır doğru; sayı yukarıda duruyor
ki altı ay sonra yeniden keşfedilmesin.

### BEKÇİ — GÖVDE HİÇ ÖLÇÜLMÜYORDU

`hbApiSatiriniOku` için TEK bir ölçüt yoktu; hata tam orada yaşadı.
`hakedis:dogrula` 10. bölüm (6 değer testi, 190) ·
`hakedis-ozeti-mutasyon:kontrol` **10/10** — yeni üç yön: `new Date(ham)`
geri gelsin · iş tarihi saat taşısın · `Paid` kapısı düşsün.
⭐ **VE BİR ÖLÇÜT BİLEREK İKİ TANE:** "gece yarısına damgalanır" ölçütü TEK
BAŞINA **UTC makinede eski kodla da geçerdi**. Diş, "SAATLİ damga da güne
indirilir" ölçütünde: `21:00` her iki makinede de ayrışır.

### HALİL TEST LİSTESİ

1. `/hakedis` → Kanal: **Hepsiburada** → **Detay** → Gelecek: 22.09 grubu hâlâ
   orada. **Bu doğru** — HB'nin ucu henüz "ödendi" demedi.
2. HB panelinde ödeme göründükten **1–2 gün sonra** tekrar bakın: satır
   kendiliğinden **Geçmiş**e geçmiş olmalı (gece çekimi yazar).
   ⛔ Bir hafta geçip hâlâ geçmediyse söyleyin — o zaman uçta başka bir şey
   var demektir ve yeniden ölçeriz.
3. Tarihlerin gün kayması: ekranda zaten doğruydu, değişiklik görünmez.

---

## 🟢 K238 — TAZMİNAT TUTARLARI ×10.000 YAZILMIŞ: FORM NOKTAYI ONDALIK, SUNUCU BİNLİK SANIYORDU · 23.09.2026 · [KOD + CANLI ONARIM KOŞTU → HALİL TESTİ GEÇTİ 28.09 (açık alacak ₺16.015,10, milyonluk tutar yok)]
**KULLANICI BİLDİRİMİ:** _"Uçuk fiyatlar var tazminatta."_ Ekranda tazminat
geliri **₺7.999.100** ve GERÇEK NET **₺8.085.623,47**.

### ÖLÇÜM — TAM ×10.000, DÖRT KAYIT

    2026-09-14   7.999.100  ←  799,91     Tefal Delibake Kek Kalıbı 27 cm
    2026-09-07  88.110.000  ←  8.811,00   Philips i9000 SkinIQ
    2026-08-20   7.599.000  ←  759,90     DeliBake Kek Kalıbı 24 cm
    2026-08-11  11.110.000  ←  1.111,00   Tefal Easyblend Blender
    (aynı gün 2 adetli bir talep ORAN 1,00 — elle virgüllü yazılmış, doğruydu)

### KÖK — İKİ YARI AYNI EKRANDA FARKLI BİÇİM KONUŞUYORDU

    varsayilanTalepTutari  →  "799.9100"   nokta = ONDALIK (Decimal(18,4))
    tutaraCevir            →  .replace(/\./g, "")   nokta = BİNLİK AYIRACI
                           →  7999100

İkisi de KENDİ İÇİNDE doğruydu ve **ayrı ayrı sınanıyordu**: bekçi
`varsayilanTalepTutari(3, 149.9) === "449.7000"` diyordu, çözücünün TR biçimi
doğru okuduğu da doğruydu. **Kimse ARADAKİ BAĞI ölçmemişti.**
_(Anayasa: "zincir, halkalarının varlığıyla değil BAĞLANTISIYLA sınanır" ·
"iki halka ayrı ayrı doğru olabilir — aradaki bağ yanlış".)_

### YAPILAN

- **Çözücü saf gövdeye alındı** (`talepTutariniCoz`, `lib/tazminat.ts`) ve
  deponun ORTAK sayı çözücüsüne bağlandı (`sayiCoz`). İkinci bir çözücü
  yazmak yerine var olanı kullanmak: Excel okuyucuları yıllardır onu
  kullanıyor, tazminat formu kendi kopyasını yazdığı için ayrışmıştı.
  Artık iki biçim de doğru okunuyor: `799.9100` ve `1.234,56`.
- **Bekçi — ZİNCİR ÖLÇÜTÜ:** `tazminat:dogrula` (69) artık formun ÜRETTİĞİ
  değeri sunucunun OKUDUĞU sayıyla karşılaştırıyor (7 vaka + elle yazım
  biçimleri + boş alan NaN). Eylemin kendi çözücüsünü kurması da yasak.
- **Yeni harness** `tazminat-mutasyon:kontrol` **5/5** — ilk mutasyon
  **hatanın tam kendisini** geri getiriyor (`.replace(/\./g,"")`) ve bekçi
  kırmızı yanıyor. Yani yeni ölçüt bu hatayı yakalardı.
- **CANLI ONARIM** (kullanıcı onayı "onarım yaz"):
  `npm run canli:tazminat-katsayi` · ölçüt _"alım kalemine bağlı ∧ oran TAM
  10.000"_ (yeniden hesaplanabilir, saklanan liste değil) · yerel anlık
  görüntü + iz + tek komutla geri alma.
  **4 kayıt onarıldı: ₺114.818.100 → ₺11.481,81.**
  Doğrulama: beş alım kaynaklı talebin beşi de ORAN **1,00**; tahsil edilmiş
  tazminat toplamı **₺86.443,86**.

### ⚠ BENİM HATAM — TUR KOŞARKEN KAYNAĞA DOKUNDUM

K237 push'u bekçi turundayken bu paketi yazmaya başladım. `stok-siralama-
mutasyon:kontrol` çöktü ve mutasyonunu diskte bıraktı:
`src/app/kart/[variantId]/page.tsx` benim dokunmadığım hâlde "değişmiş"
göründü (`xl:grid` → `grid`). Geri alındı, harness 30/30 yeşil.
> **KURAL PEKİŞTİ:** bekçi turu koşarken kaynağa DOKUNULMAZ — harness'ler
> dosyayı mutasyona uğratıp geri yazıyor; araya giren her düzenleme ya
> kaybolur ya da mutasyonu diskte bırakır. Tur bitene kadar hazırlık
> çalışma alanında yapılır.

### HALİL TEST LİSTESİ

1. `/tazminat` → "Talepler" listesi: dört satır artık **₺799,91 · ₺8.811,00 ·
   ₺759,90 · ₺1.111,00**. Milyonluk rakam KALMADI.
2. Üstteki **"Açık alacak"** ve `/rapor` → **GERÇEK NET** rakamı 114 milyonluk
   şişkinlikten kurtulmuş olmalı (tazminat geliri artık ₺86.443,86 üzerinden).
3. **Yeni talep aç:** "Talep bekleyen hasar" bloğunda **+ Talep aç** → tutar
   alanı önerilen değerle dolu gelir (ör. `799.9100`) → **hiç dokunmadan**
   kaydet → listede **₺799,91** yazmalı (eskiden ₺7.999.100 yazardı).
4. Aynı formda tutarı **elle** `1.234,56` yaz → kaydet → **₺1.234,56**.
   Tutarı boş bırak → "tutar sayı olmalı" uyarısı çıkmalı, 0 TL talep
   AÇILMAMALI.

---

## 🟢 K235 — SATIR KARTI: LİSTE ANATOMİSİ TEK GÖVDEYE ÇIKTI · 22.09.2026 · [① CANLIDA 9079642 · ② KOŞTU (7 ekran daha) · ③ SAĞ SÜTUNLAR SABİTLENDİ — HALİL TESTİ GEÇTİ 28.09; MİMAR ONAYI BEKLİYOR]

**KULLANICI KARARI:** _"Bu sayfalar ve diğer sayfalardaki kart yapısını yeni
yaptığın hakedişler sayfasındaki kart yapısına göre tekrar tasarla. Tüm
sistemdeki liste biçimlerini gözden geçir ve yeni hale uyarla, çünkü
hakedişlerdeki kart yapısı çok daha okunaklı ve düzenli."_
(Ekran görüntüleri: `/tazminat` · `/nakit-takvimi` · `/ayarlar/donemler` · `/hakedis`.)

### ANATOMİ — `src/components/satir-karti.tsx`

    ┌────────────────────────────────────────────────────────────┐
    │ BAŞLIK (iri/koyu)            SAĞ BLOK (tutar · rozet · eylem) │
    │ bağlam · bağlam · bağlam                            (⌄ açılır) │
    └────────────────────────────────────────────────────────────┘

`SatirKarti` + `SatirListesi`. Dört prop: `baslik` (+`vurgulu`) · `baglam[]`
(null/false girdiler ELENİR — koşullu bağlam için dışarıda dizi kurulmasın) ·
`sag` · `acilir` (+`acikMi`). Açılır satır `<details>`: JavaScript yok,
klavyeyle çalışır. Dokunma hedefi 56 px (İlke #8).

⛔ **KAYNAĞIN KENDİSİ DE ORTAK GÖVDEDEN BESLENİYOR:** `/hakedis` ödeme satırı
(hem Özet hem Detay) artık `SatirKarti` çağırıyor. Anatomi orada bırakılıp
bileşene KOPYALANSAYDI, "biri düzeltilir öteki unutulur" (İlke #10) — ve üç
ay sonra hangisinin doğru olduğu sorulamazdı.

⭐ **TEK RENDER — İKİNCİ KOPYA KALKTI.** Depoda yerleşik desen aynı listeyi
İKİ KEZ çiziyordu: masaüstü `<Table>` + telefon `ListeKarti`. Satır kartı
`flex-wrap` ile iki ekranda da çalışıyor; `/tazminat`ta 7 sütunluk tablo ve
onun telefon kopyası TEK listeye indi.

⚠ **TABLO YASAK DEĞİL — KAPSAM AYRIMI YAZILI.** Satır kartı, satırın BİR
manşet değeri + bağlamı olduğu listeler içindir. Sütunları KARŞILAŞTIRMAK
işin kendisiyse (stok · ürün analizi · rapor · envanter) tablo doğru
araçtır; oraya kart uygulamak ekranı uzatır ve karşılaştırmayı zorlaştırır
_(İlke #12: "ekranda boşluk bilgi taşımaz")_. Bu ayrım bileşenin başlığında
duruyor — yarın "hepsini karta çevirelim" diyen okusun.

### ÇEVRİLEN (4 ekran)

| ekran | ne değişti |
|---|---|
| `/hakedis` Özet | "Kanal ödemeleri" gelecek/geçmiş satırları → `SatirKarti` |
| `/hakedis` Detay | ödeme özeti satırları (açılır) → `SatirKarti` |
| `/tazminat` | "Talep bekleyen hasar" satırları + "Talepler" **çift render → tek liste** |
| `/ayarlar/donemler` | 4 sütunluk tablo → satır kartı (durum + rapor + kapat sağda) |
| `/nakit-takvimi` | gün kartları → satır kartı, **açık başlayan** açılır döküm |

### BEKÇİ

`satir-karti:dogrula` (22 ölçüt) — **çoğu DEĞER testi**: gövde ÇAĞRILIP dönen
React ağacı okunuyor (saf bileşen, kanca yok). Açılır/düz ayrımı · boş dize
açılır içerik hâlâ açılır (`!acilir` yazılsaydı sessizce düz kutuya düşerdi) ·
bağlam süzgeci · ayıraç yalnız araya · vurgulu/vurgusuz manşet · dokunma
hedefi. İkinci bölüm **çift render envanteri**: sayı ekranda yazar ve
çevrilmiş ekranın geri dönmediği ölçülür.
`satir-karti-mutasyon:kontrol` **6/6** (zararsız yeşil · açılır ölçütü gevşet ·
bağlam süzgecini kaldır · dokunma hedefini küçült · her manşeti irileştir ·
çift render'ı geri getir).

⚠ **BEKÇİ KENDİ KURALINI İLK KOŞUMDA YAKALADI:** tarama yorumları da
sayıyordu; `/tazminat`a yazdığım _"masaüstü `<Table>` ve telefon
`ListeKarti`"_ açıklaması, çevrilmiş ekranı "çift render" sanıp kırmızı
yaktı. Yorumsuz metne bağlandı. _(Anayasa: "bir yasağı ANLATAN yorum, o
yasağı ÇİĞNEMİŞ sayılmaz".)_

⚠ **ÖLÇÜT TAŞINDI, GEVŞETİLMEDİ:** `hakedis:dogrula` ham `<details>` arıyordu;
anatomi ortak gövdeye çıkınca o desen ekranda kalmadı. Ölçülen şey aynı
kaldı (bir satır bir ödeme + açılabilir), çapa `SatirKarti`ye taşındı ve
pencere ÖLÇÜLDÜ (973 → 1400). Aynısı `hakedis-ozeti-mutasyon` çapalarına da
uygulandı; ikisi de silinmedi.

─── **② YEDİ EKRAN DAHA ÇEVRİLDİ (kullanıcı onayı: "önerine katılıyorum")**

| ekran | ne değişti |
|---|---|
| `/kartlar` | 8 sütun + telefon kartı → satır; kesim/ödeme · limit · alım sayısı bağlamda |
| `/ayarlar/konumlar` | raf KODU manşet (depoda aranan o), biçim uyarısı rozetiyle |
| `/kanal-listeleme` | ürün manşet, kodlar bağlamda, durum rozeti sağda — **kapalı satırın zemini korundu** (`zemin` prop) |
| `/giderler` | 8 sütun → satır; kategori manşet, tutar sağda kalın, oran/KDV/net düşen bağlamda |
| `/kanal-sku` | 4 sütun → satır; **ayrışma bitti** — "oranı eksik" rozeti eskiden YALNIZ telefondaydı |
| `/alimlar` | 7 sütun → satır; adet/kalem/kart artık hücreye sıkıştırılmıyor |
| `/iadeler` ana liste | 9 sütun → satır; **ayrışma bitti** — "ceza" eskiden YALNIZ masaüstündeydi |

⭐ **ÇİFT RENDER'IN ÜRETTİĞİ İKİ SESSİZ AYRIŞMA ÖLÇÜLDÜ VE KAPANDI.** Aynı
listeyi iki kez çizmek bir stil tercihi değil, bir HATA KAYNAĞIYDI: kanal
SKU'da eksik oran rozeti yalnız telefonda, iadede ceza sütunu yalnız
masaüstünde vardı. Tek render bunu yapısal olarak imkânsız yapar (İlke #10).

⛔ **ÖNERİM İKİ EKRANDA ÖLÇÜMLE ÇÜRÜDÜ — ÇEVRİLMEDİ.** `/alimlar/[id]`
(beklenen · sağlam · hasarlı · kalan) ve `/satislar/[id]` (FIFO parti dökümü:
tarih · kaynak · raf · adet · birim maliyet) SAYI KARŞILAŞTIRMA ızgaralarıdır;
kart anatomisi o dört sayıyı bağlam satırına akıtır ve satırlar arası
karşılaştırmayı bitirir. Kullanıcıya önerdiğim listede "çevrilecek" yazıyordu,
ölçüm tersini söyledi ve **öneri geri alındı** _(anayasa: "onay da bir
referanstır — ve referans doğrulanır")_. Aynı gerekçeyle `/iadeler`in iki
analiz tablosu (kanal kırılımı · en çok iade edilen ürün) tablo kaldı.

### BEKÇİ — ② TURUNDA TAŞINAN ÖLÇÜTLER

Hiçbiri gevşetilmedi; hepsi **gerekliliğe** yeniden bağlandı ve gerekçesi kodda:
- `arama:dogrula` kanal-SKU bölümü baştan sona tablo şeklindeydi (`<TableHeader>`
  kes, KOMİSYON sütunu ara…). Gereklilik aynı kaldı: kanal kodu + komisyon
  listede, kopyalanabilir, oran hizalı, ürün adı kırpılmıyor.
  ⛔ **VE TAŞIRKEN ESKİ ÖLÇÜTÜN YALANCI YEŞİLİ GÖRÜLDÜ:**
  `slice(indexOf("md:hidden"))` — `indexOf` bulamayınca `-1` döner, `slice(-1)`
  son karakteri verir, `length > 0` DOĞRU çıkar. Mobil blok HİÇ YOKKEN bile
  "kesilebildi" diyordu.
- `arama:dogrula` kârlılık kartı bağlantısı: sabit "2 çağrı (tablo + mobil)"
  beklentisi tek render'da doğru kodu kırmızı yakıyordu → ölçüt **ekranın kendi
  şeklinden** türetiliyor (çift render varsa 2 ve mobil blokta; tek render varsa
  1 ve İKİNCİ KOPYANIN OLMAMASI).
- `rma:dogrula` iade sebebi: iki kopyayı ayrı ayrı arıyordu → satır bağlamında
  aranıyor + ikinci kopyanın yokluğu.
- `yerlesim:dogrula` taban **yeniden ölçüldü**: `<TableHeader>` taşıyan dosya
  24 → **19**; eşik 20 → 12, gerekçesiyle. Düşüş arıza değil karar.
- `satir-karti:dogrula` 26 ölçüt (yeni: `zemin` prop'u, boş dize bağlam) ·
  `satir-karti-mutasyon:kontrol` 6/6; iki çapa refaktörle taşındı.

### AÇIK — ③ TABLO KALAN EKRANLAR (karar: dokunulmuyor)

    stok · stok/[variantId] · urunler · urunler/[id] · rapor · rapor/urunler ·
    envanter-degeri(+aralik) · satislar · satislar/[id] · alimlar/[id] ·
    hakedis(kontrol sekmesi) · ayarlar/kanallar

Hepsinde iş **sütun karşılaştırması**. Çift render envanteri: **12**
(`satir-karti:dogrula` her koşumda yazar). Kullanıcı tek tek "şunu da çevir"
derse bu liste küçülür.

### HALİL TEST LİSTESİ

### HALİL TEST LİSTESİ — ② (yeni çevrilen yedi ekran)

6. `/kartlar` → her satır kart etiketi manşet; altında banka · son 4 (kopya
   ikonlu) · sahibi · `Kesim/Ödeme: 5 / 15` · `Limit: ₺…` · `Alım: 12`;
   sağda Aktif/Pasif rozeti + detay/düzenle/pasife al ikonları.
7. `/ayarlar/konumlar` → raf kodu manşet (kopyalanabilir), standart dışı
   kodda turuncu "biçimsiz" rozeti manşetin yanında; sağda durum + düzenle.
8. `/kanal-listeleme` → ürün manşet; **kanalda kapalı satırların zemini
   turuncu kaldı** (tabloda da öyleydi), rozet sağda.
9. `/giderler` → kategori + sabit/değişken rozeti manşet; tutar sağda kalın;
   bağlamda tarih · açıklama · ödeme yöntemi · oran · KDV · net düşen.
10. `/kanal-sku` → **oranı olmayan kayıtta turuncu rozet artık masaüstünde
    de var** (eskiden yalnız telefonda). Oran sağda, güncelleme tarihi
    bağlamda.
11. `/alimlar` → alım kodu manşet (kopya ikonlu); sipariş no · tarih · kanal
    hesabı · ürün (kârlılık kartına gider) · `Toplam adet` · `N kalem` ·
    kart bağlamda; tutar + durum rozeti + eylemler sağda.
12. `/iadeler` → sipariş no manşet; **ceza artık telefonda da görünür**;
    adet rozetleri (sağlam/hasarlı/talepsiz) ve NET-2 etkisi sağda.
13. **Tablo kalanlar değişmedi:** `/stok` · `/urunler` · `/satislar` ·
    `/rapor/urunler` · `/envanter-degeri` · alım ve satış DETAY sayfaları —
    oralarda sütunları yan yana karşılaştırmak işin kendisi.

### HALİL TEST LİSTESİ — ① (ilk dört ekran)

1. `/tazminat` → "Talep bekleyen hasar (3)": her satır **ürün adı** manşet,
   altında `Hepsi Burada · 11481463029 · [iadeden] · Hasarlı: 1 · Talep
   edilebilir: 1`, sağda **+ Talep aç**. "Talepler (20)": her satır ürün adı +
   `14.09.2026 · Hepsi Burada · ALM-HB-260911-16 · Adet: 1`, sağda
   **₺7.999.100,00** (açık talepte kalın) + durum seçici + not. **Tablo yok.**
2. Aynı sayfayı **telefonda** aç → aynı satırlar, yatay kaydırma yok,
   durum seçici ve not tıklanabiliyor. _(mobil doğrulama kullanıcıda)_
3. `/ayarlar/donemler` → her satır **"Eylül 2026"** manşet, sağda
   **Açık/Kapalı rozeti · Raporu aç · Kapat**. Kapalı dönemde bağlam satırı
   "kapatan · tarih (· not)" yazar.
4. `/nakit-takvimi` → gün satırları: manşet **22.09.2026**, bağlam
   `Girecek: ₺5.620,60`, sağda **Yürüyen: −₺43.076,63** (eksiyse kırmızı).
   Satırın sağındaki **oka** bas → gün kapanır, tekrar bas → açılır. Günler
   **açık başlar**.
5. `/hakedis` → Özet "Kanal ödemeleri" ve Detay "Ödeme özeti" satırları
   önceki hâliyle AYNI görünür (anatomi taşındı, görünüm değişmedi):
   **22.09.2026 · Hepsiburada · 138 kalem · ₺84.680,85 · Tahmini**.

### ─── ③ SAĞ SÜTUNLAR SABİTLENDİ — KULLANICI BİLDİRİMİ 23.09.2026

**KULLANICI:** tazminat ekranının ekran görüntüsü, sağ taraf kırmızıyla
çerçevelenmiş — _"burada problem var, kutular sabit olmalı değil mi"_. Evet.

#### SEBEP — SAĞ BLOK İÇERİĞİNE GÖRE GENİŞLİYOR

Satır `flex`; sol blok `flex-1`, sağ blok içeriği kadar yer kaplıyor ve
sağa yaslanıyor. Dolayısıyla **son öğenin sağ kenarı sabit, öndekilerin
konumu değişken.** Tazminatta sıra `[tutar][durum seçici][not]`:

    ₺799,91      → dar tutar   ┐
    ₺15.819,10   → geniş tutar │→ seçici her satırda BAŞKA x konumunda
    "Not ekle"   → dar not     │
    iki satırlık hepsijet kodu → geniş not ┘

⚠ **VE EN KÖTÜ ÖĞE ORTADAKİYDİ:** kayan şey bir rakam değil, bir
**KONTROL**— tıklanacak kutu. Göz her satırda onu yeniden arıyor.

#### ÇARE ORTAK GÖVDEDE, EKRANDA DEĞİL

`SatirKarti` yeni bir seçenek aldı: **`sagIzgara`**. Verilirse sağ blok
`sm:` ve üstünde SABİT sütunlu ızgaraya dönüşüyor; verilmezse davranış
**aynen** eskisi gibi kalıyor — 12 ekranı birden bozma riski yok.

⚠ **TELEFONDA SARMA KALDI:** 30rem'lik sabit sütun 360 px ekrana sığmaz;
dar ekranda `flex-wrap` doğru davranıştır ve zaten sorun orada değildi.
⚠ **GENİŞLİKLER UYDURULMADI:** tutar `8rem` (`₺123.456,78` 11 hane sığar),
seçici `10rem` (`w-40`, zaten öyleydi), not `12rem` (`w-48`).
⚠ **`max-w` YETMEDİ:** not alanı `max-w-48` idi, yani KİSA notta daralıyordu.
`sm:w-48` yapıldı.

#### ÖLÇÜLDÜ

    satir-karti:dogrula              33 ölçüt (7'si yeni)
    satir-karti-mutasyon:kontrol     11/11 (5'i yeni, üç yön)
    tsc --noEmit                     çıktı BOŞ

⭐ **BEYAN İLE GERÇEK GENİŞLİK BİRBİRİNE BAĞLANDI:** ızgara "seçici 10rem"
diyorsa bekçi seçicinin gerçekten `w-40` olduğunu da ölçüyor. `w-40`ı
`w-44` yapan mutasyon KIRMIZI yandı — yoksa ikisi ayrışır ve kayma
sessizce geri gelirdi. _(Anayasa: "iki yerde iki ölçüt olmaz".)_

#### ⚠ AYNI KUSUR BAŞKA EKRANLARDA DA VAR — ÖLÇÜLDÜ, DEĞİŞTİRİLMEDİ

`sag` bloğuna BİRDEN ÇOK öğe veren **12 ekran** var. Tazminat dışında
kaymaya açık olanlar:

| ekran | sağ blok | kayan |
|---|---|---|
| `/alimlar` | tutar · rozet · eylemler | tutar, rozet |
| `/giderler` | tutar · eylemler | tutar |
| `/kanal-sku` | komisyon · düzenleyici | komisyon |
| `/iadeler` | adet · rozetler · (koşullu kâr) | hepsi |
| `/hakedis` (Özet · 2 yer) | tutar · 2 rozet | tutar, ilk rozet |
| `/hakedis` ödeme özeti | kanal rozeti · durum rozeti | kanal adı değişken |

Kaymayanlar (tek öğe ya da eşit genişlikte rozet): `/kanal-listeleme` ·
`/nakit-takvimi` · `/kartlar` · `/ayarlar/konumlar` · `/ayarlar/donemler`.

⛔ **NİYE ŞİMDİ DEĞİŞTİRİLMEDİ:** her ekranın sütun genişliği O EKRANIN en
uzun içeriğine göre seçilmeli; körlemesine seçilen dar bir sütun **rakamı
kırpar** ve kırpılmış rakam yanlış okunur — hizasızlıktan kötü. Altı
ekranı görmeden değiştirmek "sınanmamış ekran, ekran değildir" kuralına da
aykırı. **Mekanizma hazır**; sıra kullanıcının hangisini istediğine göre.

#### HALİL TEST LİSTESİ (③)

1. `/tazminat` → Talepler listesi. **Bütün açılır kutular alt alta AYNI
   hizada** başlamalı — tutarı `₺799,91` olan satırla `₺15.819,10` olan
   satır dahil.
2. Tutarlar sağa dayalı ve alt alta okunabilir olmalı (`8rem` sütun).
3. Not sütunu: "Not ekle" yazan satırla iki satırlık not taşıyan satır
   **aynı genişlikte** olmalı.
4. Telefonda aynı ekran: yatay kaydırma ÇIKMAMALI; öğeler alt alta sarmalı.
5. Hiçbir rakam kırpılmamalı — en uzun tutar tam görünmeli.

**mobil doğrulama kullanıcıda** · **i18n: ✓** (yeni metin yok) ·
**kullanıcı kolaylığı: ✓** (İlke #10 tutarlılık · #12 alanı verimli kullan)

---

## 🟢 K232 — HAKEDİŞ "DETAY" PAZARYERİ PANELİ DÜZENİNE ÇEVRİLDİ · 22.09.2026 · [① CANLIDA e5b59ab · ② CANLIDA 9b2ef78 — HALİL TESTİ BEKLİYOR → HALİL TESTİ GEÇTİ 28.09 (TY 93 ödeme · ₺7.517.920,14 iki sayfada aynı; ₺52.928,97 kalem dökümü toplamı birebir; sipariş no araması tek ödeme); MİMAR ONAYI BEKLİYOR]
**KULLANICI BİLDİRİMİ (Halil testi #13):** _"Çok karışık, anlamak mümkün
değil. Müşteri alışık olduğu arayüzde hakedişlerini görsün. Toplam
hakedişler zaten özet duruyor, gerekirse ora ile de ilgileniriz."_
Trendyol panelinin **Ödeme Özeti** ekranı örnek verildi; HB ve N11'inki
**sonra** gelecek.

### ÖLÇÜM — VERİ DOĞRUYDU, SUNUM YANLIŞTI

Defterdeki TY ödeme emirleri (`paymentOrderId` ile gruplanınca) kanalın
kendi panelindeki satırlarla **kuruşuna** tutuyor:

    emir      ödeme günü   kalem  sipariş   defter          TY paneli
    77398614  21.09.2026     49     31     90.739,15 ₺     90.739,15 ₺
    77305532  17.09.2026     28     20     42.233,41 ₺     42.233,41 ₺
    77191081  14.09.2026     26     18     61.958,33 ₺     61.958,33 ₺
    77146154  10.09.2026     26     18     46.022,33 ₺     46.022,33 ₺
    77041243  07.09.2026     49     33     69.800,24 ₺     69.800,24 ₺

    toplam 8747 kalem · TY 92 ödeme emri (4995 ödenmiş, hepsi emirli) ·
    HB 2710 ödenmiş kalem → 30 ödeme günü (emir no yok) · bekleyen TY 379, HB 663

Eski "Detay" aynı veriyi **satış bazlı karşılaştırma + kalem dökümü** olarak
basıyordu — doğru ama operasyoncunun aradığı şekil değil.

### YAPILAN

- **`/hakedis` → Detay** artık **"Ödeme özeti"**: Geçmiş / Gelecek ödemeler
  sekmesi · **"Sipariş / fatura no ile ara"** (ortak kod kutusu, kamera
  dahil — İlke #7) · **bir satır = bir ödeme** (iri tutar · ödeme günü ·
  kanal rozeti · "Ödeme yapıldı" / "Tahmini hesaplanmıştır") · sağdaki ok
  ile açılınca **kalem dökümü** (kanalın kendi tür adlarıyla, toplam satırı
  satırın rakamına eşit) ve **siparişler** (sistemdeki satışa bağlıysa link,
  değilse kopyalanabilir no) · sayfalama (50/sayfa) · **süzgecin toplamı**
  üstte yazar, sayfa değiştikçe DEĞİŞMEZ (İlke #15).
- Eski Detay içeriği (Beklenen vs gerçekleşen · eşleşmemiş kalemler ·
  yüklenen raporlar · bekleyen kalem dökümü) **"Kontrol"** sekmesine taşındı —
  silinmedi.
- Özet'teki "Kanal ödemeleri" kartına **"Tüm ödemeleri gör →"** bağlantısı
  (İlke #13: döküm kendi sekmesinde). Özet'in kendisine DOKUNULMADI —
  kullanıcı kararı.
- **Grup anahtarı tek gövdeye taşındı** (`lib/hakedis/model.ts` →
  `gecmisOdemeAnahtari` · `gelecekOdemeAnahtari`): satırın rakamı ile
  açılan kalem listesi aynı anahtardan gelir; iki formül olsaydı sayı ile
  liste sessizce ayrışırdı. Arama ve toplam da saf gövdede
  (`odemeleriSuz` · `odemeToplamlari` · `kalemTuruDokumu` · `siparisDokumu`).
- **Bekçi:** `hakedis:dogrula` 9. bölüm (20 ölçüt, 166/166) +
  `hakedis-ozeti-mutasyon:kontrol` **7/7** (zararsız yeşil · toplam sayfadan ·
  arama yanlış parametreye · rozet yanlış iddia · arama kapalı · zincir
  koptu · siparişsiz kalem dökümde).

### HALİL TEST LİSTESİ — tıklama düzeyinde

1. `/hakedis` → Kanal: **Trendyol** → **Detay** sekmesi. "Ödeme özeti"
   kartı açılır, üstte "Geçmiş ödemeler" seçili. İlk beş satır **TY
   panelinizle birebir**: **₺90.739,15 · Ödeme günü 21.09.2026 · Ödeme
   emri 77398614 · Ödeme yapıldı** → ₺42.233,41 (17.09) → ₺61.958,33
   (14.09) → ₺46.022,33 (10.09) → ₺69.800,24 (07.09).
2. Üst satırda **"92 ödeme · toplam ₺…"** yazar; en altta "92 kayıt ·
   sayfa 1/2" ve ok düğmeleri. 2. sayfaya geçince üstteki toplam
   **DEĞİŞMEZ**.
3. İlk satırın sağındaki **oka** tıkla → "Kalem dökümü": Satış **33** satır
   ₺97.096,02 · Kupon **13** satır −₺177,63 · stopaj −₺874,90 · platform
   −₺414,88 · kargo faturası −₺4.889,46; **Toplam 49 · ₺90.739,15**.
   Altında **"Siparişler (31)"**; sipariş no'ları tıklanınca satışa gider.
4. **Arama:** açık satırdan bir sipariş no'sunu kopyala, "Sipariş / fatura
   no ile ara" kutusuna yapıştır, Ara → listede **yalnız o ödeme** kalır,
   üstte "1 ödeme · toplam ₺90.739,15". Kutuya **77398614** (emir no)
   yaz → aynı sonuç. "xyz" yaz → _"xyz" ile eşleşen ödeme yok_ ve
   "0 ödeme · toplam —". **Temizle** → tam liste.
5. **"Gelecek ödemeler"** sekmesi → satırlar "Tahmini ödeme günü" ve
   "Tahmini hesaplanmıştır" rozetiyle; ilk satırın **tarihi ve rakamı**
   Özet'teki **"En yakın ödeme"** kutusuyla aynı (TY'de Pazartesi/Perşembe
   günleri). Satırı açınca "brüt … − tahmini kesinti …" şerhi görünür.
6. **Kontrol** sekmesi → eski içerik aynen: "Beklenen vs gerçekleşen
   (4497)", "eşleşmemiş 10 kalem", "Yüklenen raporlar (42)", "Bekleyen
   para". Hiçbir rakam kaybolmadı.
7. **Özet** sekmesi → "Kanal ödemeleri" kartının altında **"Tüm ödemeleri
   gör →"** → Detay'a götürür.
8. Kanal: **Hepsiburada** → Detay → geçmiş satırlar **"Ödeme günü"** ile,
   **emir no yok** (HB API'si vermiyor), rozet "Ödeme yapıldı"; en yeni
   satır **15.09.2026**; 30 satır.
9. Kanal süzgeci **temizle** (Tümü) → TY ve HB satırları tarihe göre
   karışık, her satırda kanal rozeti; alt satırda "122 kayıt · sayfa 1/3".
10. **Telefon:** satıra dokununca açılır, ok döner; arama kutusundaki
    kamera simgesi çalışır. _(mobil doğrulama kullanıcıda)_

─── **② HB ÖDENDİ GEÇİŞİ HİÇ YAZILMIYORDU · 22.09.2026 · [KOD KOŞTU — ilk gerçek geçiş gece çekiminde]**

**BULGU (HB panel ekranı ile karşılaştırınca):** HB "Ekstreler" **22 Eylül
2026 · ₺84.680,85 · Ödendi** diyor; bizde aynı rakam hâlâ **"Gelecek"te**.
Sebep bir gecikme değil, **mekanizma yokluğu**: `canli-hb-hakedis-cekim.ts`
yalnız YENİ satır yazıyordu; `WillBePaid` görülüp yazılmış bir satır sonradan
`Paid` olunca `paidAt` **hiçbir zaman** dolmuyordu. Eldeki geçmiş ödemeler
doğruydu çünkü 19.09'daki ilk taramada **zaten Paid** görülmüşlerdi — hata
ilk günlerde görünemezdi; bugünden sonra hiçbir HB ödemesi "Geçmiş"e
geçmeyecekti. _(Anayasa: "yokluk iddiası da iddiadır" — başlıktaki "yalnız
yeni satır yeter" gerekçesi silinmedi, altına düzeltmesi yazıldı.)_

**ÖLÇÜM (API, 22.09 13:10 İstanbul):** 22.09 vadeli 104+2 satır API'de
**hâlâ `WillBePaid`** — panel "Ödendi" derken uç henüz dönmemiş. Yani geçiş
bugün yazılamadı; kod hazır, gece çekimi (04:35/04:45 UTC) uç döndüğünde
yazar. Kuru koşum: `YENİ 4 · TAZELENECEK 0 · ZATEN AYNI 799 · TUTARSIZ 1`.

⚠ **İKİNCİ BULGU — PENCERE GEÇİŞİ GÖREMEZDİ:** çekim kayıt tarihine göre 45
gün geriye bakıyor; HB siparişten ~35-40 gün sonra ödüyor → satır Paid'e
döndüğünde pencerenin **kıyısında** (ölçüldü: 22.09 vadeli 104 satırın kayıt
yaşı 29-45 gün). Uç bir hafta geç işaretlese ya da cron bir gün kaçırsa satır
pencereden çıkar, geçiş bir daha görülmezdi. Uç `dueDateStart/End` süzgecini
destekliyor (`UCLAR.hakedis`, ölçüldü) → **①b:** defterde `paidAt` boş ∧
vade ≤ bugün olan satırların vade aralığı ayrıca sorulur (yeniden
hesaplanabilir ölçüt, saklanan liste değil). Kuru koşum: _"138 satır → vade
penceresi 15.09→21.09 soruldu, 132 kayıt geldi"_.

**YAPILAN:** K220-①'in HB karşılığı — `paidAt` **yalnız boşsa** dolar, doluya
dokunulmaz, tutarı farklı satır tazelenmez; satır başına iz
`HB_HAKEDIS_ODENDI_TAZELE`; özet alanı `tazelenen`. **Bekçi:**
`hakedis-yazici:dogrula` ③b (koşul+küme+update+iz, kullanıma bağlı) + ①b;
bellek-içi mutasyonlar: koşul öldür · "boşsa" kapısını kaldır · iz sil ·
vade sorgusunu ödenmişe daralt · uca vade süzgeci gönderme — **beşi de
kırmızı yandı.**

**HB PANELİ ↔ DEFTER (ödenmiş 4 ekstre + bugünkü):**

    25.08.2026   panel 80.473,32   defter 80.473,32   ✓
    01.09.2026   panel 37.346,29   defter 37.346,29   ✓
    08.09.2026   panel 39.868,20   defter 39.868,19   −1 kuruş
    15.09.2026   panel 88.867,93   defter 88.867,94   +1 kuruş
    22.09.2026   panel 84.680,85   defter 84.680,85   ✓ (henüz "Gelecek"te)

1 kuruş: bütün kalemler 2 basamaklı (ölçüldü, 4 basamaklı kalem 0); HB'nin
ekstre toplamı yuvarlanmamış bileşenlerden geliyor olabilir — **AÇIK**,
kapatma yolu HB "Dışa Aktar" ekstre dosyasını satır satır karşılaştırmak.
Ayrı not: `TUTARSIZ 1` = Kargo Bedeli DB −325,19 ↔ API −423,58 (dokunulmaz,
raporlanır — tutar değişikliği ayrı karar).

**N11 (kullanıcı panel ekranı geldi):** düzen aynı mantık — _Transfer
Tarihi · Ödeme Türü · Transfer Durumu · Transfer Tutarı · Banka_, her
**Perşembe** (27.08 ₺5.056,56 · 10.09 ₺2.840,42 · 17.09 ₺1.424,58). Ama N11
hakediş verisi sistemde **HİÇ YOK**: `SettlementItem`da N11 satırı 0, API'de
hakediş ucu **bulunamadı** (`docs/a3-hb-n11-api-kesif.md`). Yol: panelin
**"Excel'e Aktar"** dosyası için okuyucu (`HakedisOkumasi.kanal`e N11) —
**YENİ KALEM, açılış şartı dosya.** Kullanıcıdan istenen: N11 → Arama Sonuç
Listesi → "Excel'e Aktar" dosyası + bir transferin üstüne tıklayınca açılan
detay (varsa onun da dışa aktarımı). `Ertelenen Tutar` ve `Kargo Hizmet
Bedeli` kesintileri panelde açıklanıyor; okuyucu yazılırken kalem kodlarına
eşlenecek.

**Halil test listesine ek (HB):** Kanal: Hepsiburada → Detay → Gelecek
ödemeler: ilk satır **22.09.2026 · ₺84.680,85 · Tahmini hesaplanmıştır**
(panelde "Ödendi" — uç dönünce Geçmiş'e geçer; **23.09 sabahı** yeniden
bakın: Geçmiş'te ilk satır 22.09 ₺84.680,85 "Ödeme yapıldı" olmalı, Gelecek'in
ilk satırı 29.09 ₺38.490,82).

### AÇIK

- ~~HB ve N11 panel ekranları bekleniyor~~ → **ikisi de geldi (22.09)**; HB ölçüldü
  ve ②'de, N11 dosyası geldi → okuyucu **K233**'te.
- N11 için otomatik hakediş çekimi yok; Detay'da N11 seçilince ekran
  bunu **yazar** ("gruplanamıyor, dosyalar elle yükleniyor").
- Özet sekmesi kullanıcı kararıyla dokunulmadı; "gerekirse ora ile de
  ilgileniriz".

---

## 🟢 K230 — TEK KAPI SÖZÜ TAMAMLANDI + TARİFE AYNASI · 21.09.2026 · [KOD KOŞTU — HALİL TESTİ GEÇTİ 01.10.2026 («Yüklü pencereler» anlık tazelenme · «Tarife hesaplama» bağlantısı)]

**KULLANICI SORUSU:** _"Bu ikisi arasındaki fark nedir, neden iki tane var?"_
(menüde `Komisyon tarifesi` ve `Komisyon yükleme`).

⛔ **SORU HAKLIYDI VE KUSUR BENDEYDİ.** K226'da _"tek kapı"_ sözü verildi ama
`/ayarlar/tarife`'nin KENDİ yükleyicisi yerinde bırakıldı. Menüde iki yükleme
yolu kaldı — yani karışıklığı bitirmesi gereken paket, karışıklığın yeni bir
biçimini üretti. **Yarım uygulanan söz, söz olmaktan çıkar.**

**A) DURUM EKRANI ARTIK YALNIZ DURUM.** `/ayarlar/tarife`'den yükleyici
kaldırıldı, yerine tek kapıya bağlantı kondu; adı **"Tarife pencereleri"**
oldu. Yükleme tek kapıdan, kapsam/boşluk kaydı kendi ekranında.

**B) TARİFE AYNASI — `/ayarlar/tarife/[id]`.** _(Kullanıcı isteği: "aynı
şekilde pazaryerini taklit eden arayüz"; kararı: **ayna + bizim NET'imiz**.)_
Yüklü tarife pazaryeri panelinin dilinde açılıyor: ürün ürün fiyat aralıkları
ve her aralığın komisyonu. Satır açılıp kargo yazılınca her aralıkta **NET-2**.

⭐ **EKRANIN VARLIK SEBEBİ TEK ÖLÇÜMDE GÖRÜNDÜ** (Stanley French Press, N11,
kargo ₺110 — gerçek veriyle):

    fiyat 4.174,00   komisyon %16     NET-2  800,78   ← bugünkü
    fiyat 3.026,14   komisyon %3,81   NET-2  333,38
    fiyat 2.933,17   komisyon %3,31   NET-2  273,41
    fiyat 2.840,20   komisyon %3      NET-2  208,16

**Komisyon %16'dan %3'e düşerken NET adet başına ₺592 eriyor.** Pazaryeri
paneli bunu gösteremez — senin maliyetini bilmiyor. _"Komisyonu düşürüyoruz"_
teklifi cazip görünür; karar veren rakam komisyon değil NET'tir.

⚠ **İKİNCİ BİR HESAP YAZILMADI.** NET, fiyat denemesinin MEVCUT motorundan
(`simulasyonKarsilastir`), maliyet `urunZemini`den geliyor. Kopya yazılsaydı
iki ekran aynı ürün için iki farklı rakam gösterebilirdi.

⚠ **KARGO SORULUYOR, UYDURULMUYOR.** `urunZemini` kargo taşımıyor (ölçüldü).
Sıfır varsayılsaydı her dilim olduğundan kârlı görünürdü — ekranın engellemek
için var olduğu yanılgının ta kendisi. Boş bırakılırsa hesaplanmıyor.

⚠ **ÜST UCU AÇIK DİLİMİN FİYATI SON SATIŞTAN** geliyor ve ekranda öyle
etiketleniyor — `ChannelSku` fiyat tutmuyor (ölçüldü), uydurma baz yazılmadı.

─── ② HALİL TESTİ RAKAMI ÖLÇÜLÜRKEN **SESSİZ BİR KUSUR** ÇIKTI

Teste yazacağım beklenen rakamları ölçtüm ve Braun'da NET **hiçbir dilimde**
hesaplanmıyordu. Tanı:

    girdiEksikMi: true   ·   eksikSebebi: FIYAT

Sebep: ayna NET'i `kanalFiyatlari: { [kanal ADI]: fiyat }` ile istiyordu; motor
ise fiyatı `SIMULASYON_KANALLARI`nin **KODUYLA** arıyor (`elleFiyat(k.kod, …)`).

    TRENDYOL    / Trendyol
    HEPSIBURADA / Hepsiburada     ← kod ≠ ad, eşleşme HİÇ tutmadı
    N11         / N11             ← kod = ad, orada TESADÜFEN çalışıyordu

⛔ **KUSUR KENDİNİ EN AZ GÖRÜNÜR KILAN KANALDA SAKLIYORDU** — ve sessizdi:
hata vermiyor, NET yalnızca boş çıkıyordu. _(Anayasa: "benzer ad aynı kimlik
değildir" · "kimlik varken dizeyle aranmaz" — K13b dersinin bu depoda kaçıncı
tekrarı olduğu ayrıca düşünülmeli.)_

Düzeltildikten sonra ölçülen (Braun · HB · kargo ₺110 · maliyet ₺1.024):

    1.801,01 ve üstü      %18     fiyat —          NET —   (ürün hiç satılmamış)
    1.711,01 – 1.801,00   %8,8    1.801,00      359,83  ◆
    1.621,01 – 1.711,00   %7,2    1.711,00      321,48
    1.621,00 ve altı      %6      1.621,00      273,76

⚠ **VE BU TUR BİR DİSİPLİN HATASI DA GÖSTERDİ:** düzeltmeyi **push turu
koşarken** yaptım; tur kaynağı yarım hâlde okudu ve `tarife:dogrula` kırmızı
yandı. Push durdu — ki doğrusu buydu, çünkü o commit kusurlu hâli taşıyordu.
**Tur koşarken kaynağa dokunulmaz.**

### BEKÇİ + MUTASYON

    tarife:dogrula   187 → 196 ölçüt
    teklif-tanima-mutasyon:kontrol   23/23 → 28/28

⛔ **"TEK KAPI" SÖZÜ ARTIK ÖLÇÜLÜYOR:** durum ekranına yükleyici geri koyan
mutasyon kırmızı yanıyor. Söz bir kez yarım uygulandı; ikinci kez olmasın diye
beyan değil **bekçi** kondu.

⛔ **VE KİMLİK/AD TUZAĞI DA ÖLÇÜLÜYOR:** kanalı yeniden ADLA arayan iki
mutasyon (fiyat anahtarı ve sonuç eşleşmesi) kırmızı yanıyor. Bu kusur hata
vermediği için yalnız mutasyonla yakalanabilirdi.

─── ③ AYNI SORU **İKİNCİ KEZ** SORULDU — İKİ EKRAN TEK EKRAN OLDU

**KULLANICI:** _"Tarife penceresi ile komisyon yüklemenin farkı ne?"_

⛔ **İKİNCİ KEZ SORULMASI, CEVABIN DEĞİL TASARIMIN SORUNU OLDUĞUNU GÖSTERİR.**
②'de verilen cevap _"biri yükleme kapısı, öteki durum ekranı"_ idi ve doğruydu —
ama bir ayrımı **her seferinde ANLATMAK** gerekiyorsa o ayrım ekranda GÖRÜNMÜYOR
demektir. Menüde hâlâ iki kalem vardı ve ikisi de "komisyon/tarife" diyordu;
kullanıcı hangisine gideceğini kodun gerekçesinden değil MENÜDEN okuyor.

**YAPILAN:** iki menü kalemi **tek kaleme** indi — `Komisyon yükleme`. Yüklü
pencereler, K49 kapsam boşluğu tutanağı ve tarife aynası bağlantıları artık
kanal kartlarının **üstünde**, aynı ekranda.

⚠ **GÖVDE TAŞINDI, YENİDEN YAZILMADI.** 394 satırlık durum gövdesi
`src/app/ayarlar/tarife/durum.tsx`e olduğu gibi çıktı (`TarifeDurumu`).
Özetleyerek taşımak, neyin kaybolduğunu ölçülemez yapardı. Ölçüldü — düşen
tek şey ekranın KENDİ başlığı ve "yükleme şurada" bağlantısıydı:

    düşen sözlük anahtarları : baslik · aciklama · yuklemeNerede · komisyonKapisi
    düşen bileşenler         : Button · ExternalLink
    düşen ölçüt              : YOK — K49 mantığı satır satır aynı

⚠ **ESKİ ADRES SİLİNMEDİ, YÖNLENDİRİYOR.** `/ayarlar/tarife` → `/ayarlar/komisyon`.
Yer imi ya da eski bir bağlantı 404 görmez. **Ama görev adresi yönlendirmeye
bel bağlamaz:** panelin `tarifePenceresi` görevi hedefin KENDİSİNİ gösteriyor
artık — yönlendirme kalktığı gün uyarı sessizce boşluğa götürürdü.

⛔ **SESSİZ BİR KUSUR DAHA KAPANDI: TAZELENECEK ADRES.** Yükleme sonrası
`revalidatePath` hâlâ `/ayarlar/tarife`'yi tazeliyordu. Liste artık orada
çizilmiyor — yani yükleme BAŞARILI olur, liste ESKİ hâlinde kalırdı. Hata
vermeyen, _"yüklemedi sandım"_ diye okunan bir ayrışma.

⭐ **EN KRİTİK ÖLÇÜT: GÖVDE ÇAĞRILIYOR MU.** Bu deponun en pahalı yalancı
yeşili tam bu sınıftaydı — _"tur 98/98 yeşildi ve panelde kutu YOKTU; gövdeler
kusursuz çalışıyordu ve onları kimse çağırmıyordu."_ 394 satırlık görünür bir
blok başka dosyaya taşındığında aynı tuzak açılır. Bekçi import satırını değil
**JSX'te çizildiğini** arıyor ve `<TarifeDurumu />`'yu `{null}` yapan mutasyon
kırmızı yanıyor.

⛔ **VE PUSH KAPISI BİR ŞEY YAKALADI — YÖNLENDİRME DE BİR SAYFADIR.**
`yetki:dogrula` kırmızı yandı: yönlendirme gövdesinde `sayfaIzni` yoktu
(72 korumalı · **1 KORUMASIZ**). Muafiyet beyan etmek daha kolaydı ama YANLIŞ
sınıfı kayda geçirip **meşrulaştırırdı**. Kapı kondu — ve kapı yalnız bir
tören değil: kapısız hâlde yetkisiz bir ziyaretçi yönlendirilip HEDEFTE 404
alırdı, yani **sıçramanın kendisi orada bir şey OLDUĞUNU söylerdi**. Artık
istek ilk adımda 404 alıyor. Ölçüm: **73 korumalı · 0 KORUMASIZ.**

**ÖLÇÜLDÜ:** `tarife:dogrula` 198 ölçüt · `teklif-tanima-mutasyon` **29/29**
(zararsız sağlama dâhil) · `el-kitabi` · `i18n` · `build` yeşil.

⚠ **REFAKTÖR ÇAPALI HARNESS'İ DE TAŞIDI.** Değişen her dosya için
`scripts/*mutasyon*.ts` tarandı; eski sayfaya çapalı iki mutasyon **silinmedi**,
niyeti korunup şekli yeni koda taşındı.

⚠ **EL KİTABI DA BİRLEŞTİ** — iki bölüm tek bölüm oldu, beş sık hata tek
listede. Kod düzeltilip belge eski hâlinde kalsaydı ikinci bir ayrışma doğardı.

### AÇIK
- [x] ~~**Halil testi ③**~~ — GEÇTİ 22.09 (3·4·5 ok). ~~menüde `Tarife pencereleri` kalemi GÖRÜNMEMELİ.~~
      `Ayarlar → Komisyon yükleme` açılınca ÜSTTE "Yüklü pencereler" kartı,
      ALTINDA kanal kartları olmalı. Bir pencere satırındaki **"Tarife aynası"**
      hâlâ çalışmalı. Adres çubuğuna elle `/ayarlar/tarife` yazınca
      `/ayarlar/komisyon`'a düşmeli (404 DEĞİL).
- [ ] **Halil testi ③-b** — bir tarife dosyası yükleyin; **aynı ekranda**
      "Yüklü pencereler" listesi yeni pencereyle tazelensin (eski adres
      tazeleniyordu, liste kalırdı).
- [x] ~~**Halil testi**~~ — GEÇTİ 22.09 (6·7 ok: Braun aynası 359,83 ◆, N11 teklif oranı).
- [ ] **⭐ İSTEK (kullanıcı, 22.09): aynada ÜRÜN ARAMA.** _"çok güzel olmuş ama
      ürün arama yeri lazım, tek tek listeden bulmak çok zor."_ HB aynası 44,
      N11 46 ürün; kod/ad kutusu + kamera (İlke #7) — küçük paket.
- [ ] **Braun hiç satılmamış** → üst dilimin fiyatı yok, NET de yok. Bu DOĞRU
      davranış (uydurma baz yazılmıyor) ama satılmamış ürünlerde tepe dilim
      hep boş kalacak. Kanal liste fiyatı tutulsaydı dolardı — ayrı kalem.
- [ ] Ayna listesi sayfalanmıyor — HB'de 43 ürün bugün sorun değil; ürün sayısı
      büyürse sayfalama gerekir _(anayasa: "satır sayısı veriyle birlikte
      BÜYÜYEN şey")_.

---

─── **Halil 22.09 (#6): "çok güzel olmuş ama ürün arama yeri lazım, tek tek
listeden ürün bulmak çok zor."** Tarife aynası (`/ayarlar/tarife/[id]`)
sayfalı liste; kod/ad araması yok. **AÇIK:** ortak kod kutusu (kamera dahil)
eklenecek — K121 desen yasağı gereği `KodAramaKutusu` + ortak çözüm gövdesi.

## 🟢 K225 — LİSTELEME SENKRONU ZAMANLANDI · 21.09.2026 · [OTOMATİK KOŞUYOR — ölçüldü 03.10.2026]

**Ölçüm (canlı iz, 03.10.2026):** `HB_LISTELEME_YAZIM` + `N11_LISTELEME_YAZIM` her gün ~04:50Z (cron) ve ~11:10–11:40Z (GitHub yedek iş) — 30.09, 01.10, 02.10'da kesintisiz. Ekrandaki «otomatik zamanlama henüz yok» metni ve el kitabı cümlesi bayattı; ikisi de düzeltildi.

K224'ün açık bıraktığı madde kapandı: _"senkron zamanlanmış değil; bugün elle
koşuldu, yarın yine bayatlar. Ekran bunu söylüyor ama söylemek çözmek
değildir."_

**İKİ BETİK ÇAĞRILABİLİR ÇEKİRDEĞE ÇEVRİLDİ.** İkisi de yalnız `main()`
taşıyordu; `void main()` / `main().catch()` kaldırıldı ve yerine
_"içeri alındığında koşmaz"_ kapısı geldi — cron ucu dosyayı **import**
ediyor ve yan etkiyle koşsaydı sunucu her ısındığında sessiz bir tarama
başlatırdı. Desen `canli-hb-hakedis-cekim.ts` ile AYNI (İlke #10).

**TEK UÇ, İKİ KANAL — BİLİNÇLİ AYRIM.** Sipariş/hakediş çekimleri kanal
başına ayrı uçlar çünkü farklı kadanslı farklı işler. Listeleme durumu ise
**her kanala sorulan TEK soru** ve ekran üçünü birlikte gösteriyor. N11
senkronu yazıldığı gün buraya **bir satır** eklenir; yeni rota + vercel
girdisi + Action üçlüsü açılmaz.

    POST yok — iki betik de yalnız GET; pazaryerine hiçbir şey yazılmıyor
    vercel.json  04:50 UTC   (birincil)
    GitHub Action 05:20 UTC  (yedek — Vercel Cron 18-19.08'de HİÇ tetiklenmedi
                              ve Hobby planında logu olmadığı için sebebi
                              ÖĞRENİLEMEDİ; anayasa "üçüncü şans verilmez")

⛔ **BİR KANALIN DÜŞMESİ ÖTEKİNİ DURDURMAZ** ve düşen kanal **500** döndürür —
`200` dönseydi Action yeşil yanar, yarısı koşmayan bir senkron "başarılı"
sayılırdı. Tetikleyicinin gördüğü tek şey durum kodudur.

⭐ **VE YOL ÜSTÜNDE GERÇEK BİR GÜVENLİK BOŞLUĞU BULUNDU.** `api:dogrula`nın
sır kapısı kontrolü **yalnız "SALT OKUMA" beyanlı uçlara** bakıyordu. Cron
uçlarının hepsi YAZAR — yani beyanlı değiller — ve **altısı da hiç
denetlenmiyordu.** Korumasız bir cron ucu, internete açık bir "defteri
değiştir" düğmesidir. Yeni bölüm dizinden türetiliyor (elle liste yok):
her `src/app/api/cron/**/route.ts` için üç ölçüt — sır ORTAMDAN okunuyor ·
karşılaştırılıyor · reddedilen istek **404** alıyor (401 değil; "yetkiniz
yok" demek orada bir şey OLDUĞUNU söyler).

**MUTASYON — 6 senaryo:** sır kapısı kalksın 🔴 · 404 yerine 401 🔴 · sır
sabitten okunsun 🔴 · küme boşalsın 🔴 · taban doluluğu kapısı kalksın 🟢
(EŞDEĞER — küme doluyken kapıyı kaldırmak davranışı değiştirmiyor; işi
boşalmayı yakalamak ve o kırmızı) · zararsız yorum 🟢 (harness sağlaması).

`api:dogrula` 187 → **237** ölçüt.

⛔ **VE PUSH KAPISI DÖRT BEKÇİYLE DAHA DURDURDU — DÖRDÜ DE HAKLIYDI.** İkisi
KAYIT eksikliği, ikisi REFAKTÖRÜN SİLDİĞİ ÇAPA:

| bekçi | ne dedi | ne yapıldı |
|---|---|---|
| `cron-yollari:dogrula` | uç `ACIK_YOLLAR`da değil | eklendi |
| `yetki:dogrula` | uç muafiyet listesinde değil | gerekçesiyle eklendi |
| `hb-listeleme:dogrula` | "varsayılan KURU" ölçütü düştü | ölçüt TAŞINDI |
| `vitrin:dogrula` | "çöküş de iz yazıyor" çapası düştü | ölçüt TAŞINDI |

⭐ **İLK İKİSİ DÖRDÜNCÜ KEZ ÖĞRETİLMEDİ — BEKÇİ ÖĞRETTİ.** `ACIK_YOLLAR`a
eklenmemiş bir cron ucu, kendi sır kapısına HİÇ ulaşamadan oturum duvarında
**401** düşer. Bu hata K166'da, K-HB-CRON'da ve `/api/olcum`da üç kez
yaşanmış; HB ucu **iki gün boyunca her koşumda sessizce 401 almış.** Bu sefer
kimse fark etmek zorunda kalmadı: push durdu.

⚠ **SON İKİSİ ANAYASADAKİ "REFAKTÖR, ÇAPALI HARNESS'İ DE TAŞIR" VAKASI.**
`const UYGULA = process.argv…` ve `main().catch(` çapaları refaktörle
silindi; **kod doğruydu, ölçütün tutunacağı yer kalmamıştı.** İkisi de
SUSTURULMADI, davranışa yeniden bağlandı — ve ÇAĞIRANA da: yalnız gövdeye
baksalardı, çağıran `yaz: true` sabitiyle çağırsa ölçüt bunu göremezdi.
Dört mutasyonla sınandı (CLI hep yazsın · gövde kapısı kalksın · çöküşte iz
yazılmasın · CLI korumasız gövdeyi çağırsın), dördü de kırmızı.

⛔ **İLK GERÇEK TETİK 504 VERDİ — VE ÜÇ AYRI KUSUR ÇIKTI.**

**① "~40 sn" İDDİASI YANLIŞ ÖLÇÜLMÜŞTÜ.** Koda _"ölçüldü, ikisi birlikte
~40 sn"_ yazmıştım; o ölçüm **yerel makinede** yapılmış ve sunucuya aitmiş
gibi yazılmıştı. Süre artık cevapta dönüyor (`tyMs`/`hbMs`) — 504 hiçbir
zamanlama bilgisi vermiyor ve elimizde tek sayı yoktu.

**② TY HER SATIRI KOŞULSUZ YAZIYORDU.** İlk başarılı koşum gerçeği söyledi:

    TY  120.871 ms   yazılan 1083      ← her satır, koşulsuz
    HB    3.836 ms   yazılan 0         ← yalnız değişen

Ölçüldü: 1097 satırın **1082'si BİREBİR AYNI**, yalnız 1'i farklı. Tek satır
güncellemesi **130 ms** → 1096 satır = 142 sn. Artık değişmeyen satıra
dokunulmuyor; gövde **1.134 ms**'ye indi.

**③ DAMGA "DEĞİŞTİM" DİYORDU, "KONTROL ETTİM" DEMİYORDU.** HB bir turda 0
satır değiştirdi ve **hiçbir damga tazelenmedi**: kanal 1 dakika önce
kontrol edilmişken ekran _"son ölçüm 154 dakika önce"_ diyordu ve bir süre
sonra BAYAT diye sarı yanacaktı. **Az önce teslim ettiğim ekran yalan
söyleyecekti.** Artık kontrol edilen HER satır tek toplu sorguyla
damgalanıyor.

⭐ **VE BİR HAYALET KOVALANMAKTAN DÖNÜLDÜ.** Yerel `--yaz` koşumu **251 sn**
sürüyordu ve bunu "optimize edilecek iş" sanmak kolaydı. Ölçüldü: yazım
gövdesi **1.134 ms**, tarama 8 sn — kalan ~242 sn **iş bittikten sonra
sürecin kapanmamasıydı** (yazım yolunda Prisma bağlanıyor, hiç kapatılmıyor;
kuru koşumda Prisma HİÇ yüklenmiyor, o yüzden 8 sn görünüyordu).
`$disconnect` CLI sarmalayıcısına kondu — **gövdeye konamaz**, aynı gövdeyi
cron ucu da çağırıyor ve orada `prisma` sunucunun PAYLAŞILAN istemcisi.
**251 sn → 10 sn.**

⚠ **VE YAZIM GÖVDEYE TAŞINDI, BETİKTE BIRAKILMADI:** toplu damgayı önce
betiğe koymuştum; `api:dogrula` + `hb-listeleme:dogrula` ikisi birden
kırmızı yandı (_"ölçüm betiği deftere yazmaz"_). Gövdeye taşındı.

**BEKÇİ — 5 yeni ölçüt, 5 mutasyon (hepsi kırmızı):** toplu damga kalksın ·
damga başka alana vurulsun · çağıran BOŞ küme geçirsin (gövdedeki kapı
gizlenir) · TY koşulsuz yazıma dönsün · TY damgası kalksın.

### AÇIK
- [ ] **İlk otomatik koşum 22.09 sabahı** — `AuditLog`dan doğrulanacak.
      Koşmazsa Vercel Cron yine kaçırmış demektir ve Action'ın tuttuğu
      görülür (ikisi birden kaçarsa sebep ORTAK, ayrıca ölçülür).
─── ② **N11 SENKRONU YAZILDI · 22.09.2026 · [KOD KOŞTU — İLK OTOMATİK KOŞUM BEKLENİYOR]**

Önce fark ölçüldü (21.09): **TY 1099/1096 (%99,7) · HB 1111/1110 (%99,9) ·
N11 51/0 (%0)** — listelemelerimizin canlıda olup olmadığını hiç bilmediğimiz
tek kanal. Uç 22.09'da ilk kez sondalandı (`GET /ms/product-query`, keşif
belgesinde 🟡 idi): **113 listeleme**, tek satıcı `4534966` =
`ChannelAccount.externalId` (kimlikle eşleşme hazırdı). Alan doluluğu 113/113;
`saleStatus` ⇔ `quantity` birebir (58 Out_Of_Stock/0 · 55 On_Sale/>0);
`status` **yalnız "Active"** — başka değer hiç görülmedi, bu yüzden "Active"
dışı → `BILINMIYOR`, PASIF değil (ölçülmemiş şey hakkında hüküm yok).

**KURU KOŞUM (canlı):** `kanalda bulunan 51/51` — defterdeki `channelSku` ile
N11 `stockCode`u AYNI; **51 satırın 51'i değişecek** (bugün hepsi BILINMIYOR).
⚠ **Ve 62 listeleme defterde HİÇ YOK** — N11'de satışta olup kanal SKU kaydı
açılmamış ürünler; tarife bağsızlarının kökü de bu.

Üçlü kalıp HB'nin aynası: `lib/kanal-listeleme-n11` (saf) ·
`canli-n11-listeleme-yaz` (tarayıcı, yalnız GET, hesap kimlikle) · yazıcı
ortak (`izAdi` parametresi: iz `N11_LISTELEME_YAZIM`, HB'nin izine yazmaz).
Cron `listeleme-cekim` ucuna üçüncü satır olarak girdi. `n11-listeleme:dogrula`
28 ölçüt (çeviri gövde çağrılarak) + `n11-listeleme-mutasyon` harness.

⛔ **YAZIM ELLE KOŞULMADI, BİLEREK.** TY/HB için onaylı mekanizma cron; N11
aynı uca girdi, ilk yazımı o yapacak. Sıfır eşleşmede tarayıcı yazımı kendisi
durdurur (anahtar uyuşmazlığı sessizce "YOK" yazmasın).

- [x] ~~**İlk OTOMATİK koşum (N11)**~~ — **GEÇTİ 22.09 04:50 UTC.** `AuditLog`: `KANAL_KARSILASTIRMA` (TY) · `HB_LISTELEME_YAZIM` yazılan 9 · `N11_LISTELEME_YAZIM` yazılan 0 / istenen 0 (1,5 saat önce elle koşmuştu, değişen yoktu — koştuğu ve karşılaştırdığı izde). Üç kanal, tek cron, aynı dakika. ~~cron `listeleme-cekim` gece koşacak;~~
      `AuditLog action=N11_LISTELEME_YAZIM` **ikinci** kez düşmeli (ilki elle).
      ⭐ **İLK YAZIM ELLE KOŞULDU 22.09.2026** (kullanıcı: _"senkron çalışmalı
      değil mi"_; gecelik mekanizmanın aynısı): 113 listeleme · **109/109
      eşleşti** · 109 satır güncellendi · hata 0. Deftere bakıldı: N11'de
      ölçülmüş **109/109** (sabah 0/51'di) — **ACIK 54 · STOKSUZ 55** (defterden; ilk yazımda tersini yazmıştım, düzeltildi).
      Kanalda var, defterde yok: 4 (katalogda olmayanlar).
- [x] ~~**62 listeleme defterde yok**~~ — **58'İ AÇILDI 22.09.2026 03:21** (kullanıcı onayı: _"bağla tabi"_). Kuru koşum → `--uygula`: 58 eşleştirme, K231 kapısı 0, iz `N11_ESLEME`, yerel görüntü `veri/ozel/n11-esle-2026-09-22T03-21-28-616Z.json`. **Doğrulandı veriden:** N11 kanal SKU 51 → **109**; tekrar kuru koşum 0 açılacak. Geri alma: `--geri --parti=2026-09-22T03:21:28.616Z` (yeniden hesaplanabilir ölçüt; senkron koştuktan sonra ölçülmüş satırı SİLMEZ). Kalan **4 katalogda yok** — ayrı kalem, ürün açmak gerekir. Ölçüm kaydı aşağıda:
      Barkod + stockCode, dört rol, eşdeğerlerle:

          TEK varyanta çözülüyor (bizde VAR, eşlenmemiş)   58
          birden çok varyanta (çakışma)                     0
          hiç çözülmüyor (katalogda YOK)                    4
          62'nin N11'de şu an SATIŞTA olanı                22

      Yani "N11'de bilmediğimiz ürünler" değil — **bizim ürünlerimiz N11'de
      satışta, defter bilmiyor.** Somut risk: o 22'ye sipariş gelince içe
      aktarma kodu tanımaz, satır düşer (tarife bağsızlarının kökü).
      **Öneri:** 58 eşleştirmeyi betikle aç — `channelSku = stockCode`, her
      biri K231 yazma kapısından; kuru koşum → onay → `--uygula`; geri alma
      ölçütü yeniden hesaplanabilir (API'deki 58 kod ∩ N11 hesabı ∩ parti
      damgası). Komisyon oranı ve `externalListingId` YAZILMAZ — ikisinin
      kendi kaynağı var, ikinci kaynak sessiz çakışma üretirdi.
      Katalogda olmayan 4'ü ayrı iş (Shark IZ380 · Hot Wheels · Arzum AR3081 ·
      Shark PX250): ürün açmak gerekir, otomatik yapılmaz.
      Yazıldığında bu uca bir satır eklenir.

⚠ **İKİ BETİK AYNI İŞİ FARKLI BAYRAKLA YAPIYOR** (`--uygula` ve `--yaz`) —
İlke #10'a aykırı. Bu turda DEĞİŞTİRİLMEDİ: bayrak adını çevirmek belgeleri
ve kas hafızasını kırar, ve cron ucu ikisini de `yaz: true` ile çağırdığı
için otomatik koşum bundan etkilenmiyor. Kalem açık.

---

## 🟢 K224 — KANAL LİSTELEME SAĞLIĞI EKRANI · 21.09.2026 · [KOŞTU — HALİL TESTİ GEÇTİ 01.10.2026 (sayı = liste · eski kod araması · ölçüm yaşı · telefon)]

`/kanal-listeleme` — **salt okuma**, kanala hiçbir şey yazmaz.

⛔ **NİYE DOĞDU:** K194-HB (HB'ye stok/fiyat gönderimi) açılacaktı; SIT ortamı
**401** döndü ve çekirdek soru (`stock-uploads` fiyat göndermeden kabul ediyor
mu) yalnız SIT'te ölçülebiliyor. Kullanıcı kararı: yazma beklesin, **okuma
ekranı şimdi yapılsın** — zaten yazmanın GİRDİSİ, neyin güncellenebileceği
bilinmeden gönderim yapılamaz.

⭐ **EKRANIN TEK SORUSU PARA SORUSU** — ölçüldü 21.09.2026, canlı:

    stok var, kanalda KAPALI     27 listing   ₺120.535,46
      ↳ fiyatı bilinmeyen          7          (toplamda YOK, ekranda yazar)
    satışa açık                 398
    stoksuz                    1662
    pasif                       123
    ölçülmemiş                   52          (hüküm YOK — "temiz" değil)

En büyüğü: `OYU-LG-598P-01` · 12 adet · Trendyol · durum **YOK** (hiç
listelenmemiş) · ₺38.040. Sayı = liste sözleşmesi ölçüldü: 27 = 27 ✓.

⚠ **AŞILAN RAKAM — SESSİZCE DEĞİŞTİRİLMEDİ.** İlk ölçüm **₺132.296,46** dedi
(6 fiyatsız); geçerli olan **₺120.535,46** (7 fiyatsız). Fark **₺11.761**, ve
sebebi bir kusurdu: "son satış fiyatı" sorgusu İPTAL EDİLMİŞ ve KALDIRILMIŞ
kalemleri de sayıyordu. `iptal:bekci` ve `kalem-gecerli:dogrula` yakaladı —
ikisi de push kapısında kırmızı yandı. Olmamış bir satışın fiyatı, fiyat
değildir. _(`axcali1664` · ₺10.685 böyle düştü.)_

⛔ **VE ASIL BULGU VERİNİN BAYATLIĞIYDI.** Listeleme durumu 07.09'dan beri
deftere yazılıyordu, **hiçbir ekran göstermiyordu** ve senkronu ÇAĞIRAN da
yoktu:

    Hepsiburada   son ölçüm 07.09  (14 gün bayat)
    Trendyol      son ölçüm 31.08  (21 gün bayat)
    N11           HİÇ ölçülmemiş

Kaydedilen ≠ görünen. İki senkron elle koşuldu (HB 106 satır, TY 1083 satır);
veri artık taze. **Ölçümün YAŞI ekranda yazar** ve 2 günü geçerse sarı yanar —
şemanın kendi şartıydı, tutulmuyordu.

**BEKÇİ:** `kanal-listeleme:dogrula` — 27 ölçüt, hepsi DEĞER testi (kaynak
taramaz, gövdeyi çağırır). 10 mutasyon, 10'u da kırmızı.

⛔ **VE PUSH KAPISI DÖRT BEKÇİYLE DURDURDU — DÖRDÜ DE HAKLIYDI:**
`iptal:bekci` + `kalem-gecerli:dogrula` (iptal/kaldırılmış kalem süzgeci
yoktu — rakamı ₺11.761 şişiriyordu) · `panel:dogrula` (ham Tailwind rengi
kullanmışım, palet jetonu var) · `el-kitabi:dogrula` (menüye ekran eklenip
kitaba yazılmamıştı). El kitabı bölümü `null` ile geçiştirilmedi, YAZILDI.

⛔ **VE İKİNCİ TUR BİR BEKÇİ DAHA DURDURDU — `arama:dogrula`.** Arama koşulunu
ELLE yazmıştım: `barcode` alanında düz `contains`. Bu, UPC-A ↔ EAN-13
eşdeğerliğini bilmiyor — katalogda 12 haneli `194644037598` dururken okuyucu
13 haneli `0194644037598` döndürürse UZUN sorgu KISA alanda bulunamaz ve
ekran susmaz, **yanlış cevap verir** (K100 canlı vakası: Halil `/yerlestir`de
okuttu, "bulunamadı" dedi, baştaki sıfır elle silinince ürün çıktı). Ortak
gövdeye bağlandı (`aramaKosulu` + `kodEsdegerleri`).

⭐ **VE O BEKÇİ İKİNCİ BİR KUSURU AÇIĞA ÇIKARDI:** `q` parametresini
okuyordum ama ekranda **onu girecek kutu YOKTU** — kurulamayan bir süzgeç,
tutulmayan bir sözdür. `KodAramaKutusu` eklendi; kamera da onunla geliyor
(İlke #7).

⚠ **PASİF VARYANT ELENMİYOR, BEYAN EDİLDİ** (`PASİF DAHİL:`) — ve gerekçe
ÖLÇÜLDÜ, varsayılmadı: bir varyantı pasife almak rafı boşaltmaz; stoğu duran
pasif bir varyant hâlâ bağlı paradır ve elenirse EKRANDAN KAYBOLUR. Ayrıca
arama bir süzgeçtir, aradığı SKU'yu bulamayan kullanıcı sistemi bozuk sanır.
Bugünkü etki ölçüldü ve küçük (2258 kanal SKU'sunun 1'i pasif, stoğu yok,
kapalı kovada değil) — karar bugünü değil yarını koruyor.

⭐ **BİR EŞDEĞER MUTASYON GERÇEK BİR EKSİĞİ GÖSTERDİ:** `if (fiyat !== null)
topla` yerine `topla(stok × (fiyat ?? 0))` yazan mutasyon YEŞİL kalıyordu ve
bu DOĞRUYDU (`stok × 0` eklemek ile eklememek aynı). Ama `?? 0` biçimi
"ölçtüm, sıfır çıktı" gibi okunur. Fiyatı bilinmeyen satırlar AYRICA sayılıp
ekrana yazıldı — **doğru bir sayı, kapsamı görünmezse yanlış bir hüküm
üretir.** Mutasyon artık eşdeğer değil ve ısırıyor.

### AÇIK — HALİL TESTİ
- [ ] `/kanal-listeleme` gerçek cihazda AÇILIYOR mu (bekçi yeşili ekranın
      çizildiğini kanıtlamaz)
- [ ] İlk kutudaki **27 / ₺120.535,46** — "aç"a basınca gelen liste **27
      satır** mı
- [ ] `OYU-LG-598P-01` gerçekten Trendyol'da listelenmemiş mi (kanal panelinden)
- [ ] Telefonda kartlar okunuyor mu, kod kopyalama çalışıyor mu

### AÇIK — SONRAKİ ADIMLAR
1. ~~⛔ **SENKRON ZAMANLANMIŞ DEĞİL.**~~ → **ZAMANLANDI 21.09.2026 (K225):** `listeleme-cekim` cron + GitHub yedek iş; 22.09'dan itibaren N11 de aynı uçta. Bu satır 19.09'dan kalmaydı — bayat bir "açık" okuyanı olmayan bir işe yollardı.
2. ~~**N11 listeleme senkronu YOK**~~ → **YAZILDI 22.09.2026** (K225-②): 51/51 eşleşti, cron'a girdi; ilk otomatik koşum bekleniyor. Yeni açık: 62 listeleme defterde yok.
3. **K194-HB SIT 401'de bekliyor** — kullanıcı HB'den SIT erişimini
   yeniletecek. Ölçülenler orada duruyor (`shippingProfileName` 2202/2202
   dolu, kargo firması alanı yalnız 253'ünde — kargo eşleştirme kuralından
   kaçılabilir).
4. **Kanal fiyatı defterde YOK.** Tutar SON SATIŞ fiyatından türetiliyor ve
   ekranda öyle yazıyor. Şema merdiveni inildi; sütun açmak gerekmedi.

---

## 🟢 K222/K223 — TRENDYOL HAKEDİŞ TURU · 20-21.09.2026 · [KOŞTU — HALİL TESTİ GEÇTİ 01.10.2026 (21.09 ödemesi TY dökümüyle ₺90.739,15 · «Gelecek ödemeler» notu · takvim günleri · nakit takviminde pazaryeri adı)]

Bir günde üç ayrı kusur ölçüldü ve düzeltildi. **Üçü de canlıda; hiçbiri
henüz gerçek kullanımda doğrulanmadı — paket bu yüzden AÇIK.**

**① GELECEK ÖDEME BRÜT GÖSTERİLİYORDU (K222-⑨).** TY `/settlements` gelecek
ödemede yalnız Satış/Kupon/İade veriyor; kargo · platform hizmet · stopaj
ÖDEME ANINDA doğuyor. Ekran TY'nin kendi rakamından sürekli yüksekti.
Artık kendi kesinti tahminimiz düşülüyor ve **brüt de kesinti de ekranda
yazıyor** (para rakamı tabanıyla taşınır).

    21.09 · TY · 46 kalem
      ₺90.721,41   ← TY'nin kendi ekranı ₺90.739 diyordu (18 TL)
      brüt ₺96.918,39 − tahmini kesinti ₺6.196,98
    ortalama sapma 7.860 → 3.340

⚠ **KALAN SAPMA KAPATILAMAZ VE ÖYLE YAZILDI:** TY kargo faturasını ödemelere
DÜZENSİZ bindiriyor (24.09'da ₺8.703, 21.09'da ₺6.179). Rakam TAHMİNDİR.

**② ÖDEME GÜNÜ VADEDEN YAZILIYORDU (K223).** `ty-api-oku.ts` vade ile ödeme
gününü AYNI alandan (`paymentDate`) okuyordu ve dosyanın kendi yorumu
_"`paymentDate` bu durumda gerçek ödeme günüdür"_ diyordu. **Çürütüldü:**

    emir 76313675 · 112 kalem · ₺205.691,63
      GERÇEK    2026-08-11 (TEK gün, PaymentOrder kaydı)
      defterde  10·11·17·18·19·20·22·23·24·25 Ağu + 3 Eyl

Bir ödeme emri = BİR gün. 91 emrin 91'i de yanlıştı. Gerçek gün
`/otherfinancials?transactionType=PaymentOrder` kaydında; o kayıtlar KALEM
OLARAK YAZILMAZ (emrin toplamını taşır), yalnız tarihi için okunur.
**Gün bilinmiyorsa kalem ödenmiş yazılmaz** — vade uydurulmaz.

**③ GEÇMİŞ ONARILDI (K223-②).** Kaynak %100 mevcut olduğu için geçmiş de
düzeltildi: **4486 kalem · 91 emir.** Ölçüldü — geçmiş ödeme grupları
**118/118 tek güne düşüyor** (önceden 27). Son 8 TY ödemesi artık
17.09 · 14.09 · 10.09 · 07.09 …; defterde 20.09 · 16.09 · 13.09 · 09.09 yazıyordu.
Geri alma: `npm run canli:ty-odeme-gunu-onar -- --geri` (yerel anlık
görüntüden; iz TEŞHİS için, geri alma listeye BAĞLI DEĞİL).

**BEKÇİ:** `ty-api-oku.ts` bugüne kadar **hiç sınanmamıştı** — yanlış iddianın
ayakta kalma sebebi buydu. `hakedis:dogrula` 8. bölüm eklendi (146 ölçüt).
Mutasyon: 13 senaryo, 13'ü de kırmızı.

⭐ **İKİ KAPI AYRI İZOLE EDİLDİ:** "ödenmemiş kaleme gün yazılmasın" kuralını
iki kapı koruyordu ve biri ötekini gizliyordu — okuyucu kapısını kaldıran
mutasyon **YEŞİL KAÇTI**, çünkü harita zaten `"null"` anahtarını tutmuyor.
Her kapı ÖTEKİNİ BYPASS EDEN örnekle sınandı; ikinci turda kırmızı yandı.

⛔ **VE BİR HATAM PANOYA YAZILIYOR:** onarımın ilk koşumunda gün ölçütünü
**UTC'de** kurmuşum, ekran **İstanbul** gününde gruplar. `2026-07-27T21:30Z`
damgalı iki kalem UTC'de hedefle aynı gündü, İstanbul'da 28 Temmuz'du;
"zaten doğru" sayılıp atlandılar ve 5 emir iki güne yayılmış kaldı. Ölçüt
İstanbul'a çevrildi, 7 kalem ikinci koşumda düzeldi. Betik tekrar-koşulabilir
tasarlandığı için bedelsiz oldu — **(b) şartının niye var olduğunun kanıtı.**

### AÇIK — HALİL TESTİ

- [ ] **21.09 ödemesi bugün düştü.** Bankadaki GERÇEK tutar ile ekrandaki
      ₺90.721,41 karşılaştırılacak. _Bu tek ölçüm hem kesinti tahminini hem
      ödeme gününü birden sınar._
- [ ] ⛔ **DÜŞTÜ 22.09 (#13):** kullanıcı: _"çalışmıyor, karma karışık orası."_
      **VERİ ÖLÇÜLDÜ (22.09, sayfanın kendi gruplamasıyla):** 7705 kalem →
      **122 satır** = TY 92 (ödeme emri başına bir, **hiçbiri iki güne
      bölünmüyor**) + HB 30 (emir numarası yok → gün kovası). Son satırlar
      bankayla tutuyor (21.09 TY ₺90.739,15 · 17.09 ₺42.233,41). Yani "karma
      karışık" olan VERİ değil, büyük ihtimalle GÖRÜNÜM — HB'nin 129 kalemlik
      gün satırları TY'nin emirleriyle iç içe, emir numarasız. Görüntü gelince
      hangisi olduğu belli olacak.
      Ne gördüğü henüz belli değil — ekran görüntüsü istendi. Bilinen
      şüpheli: gelecek ödemeler bir ödeme emrini iki tarihe bölüyor (TY
      tahmini ₺6.197,07 eksik). Sayfa `paymentOrderId` ile grupluyor
      (`hakedis/page.tsx:389-444`); görüntü gelince ölçülecek.
      TY panelindekiyle aynı mı?
- [ ] `/nakit-takvimi`: geçmiş ödemeler artık günlere dağılmıyor mu?

### AÇIK — SONRAKİ KANAL

⚠ `gelecekOdemeBrutMu` yalnız **Trendyol**'a `true` dönüyor; HB ölçüldü ve
düşülmemesi doğru. **N11 hakedişi çekilmeye başladığı gün** o kanal brüt
görünecek ve bugünkü hatanın aynısını yaşayacak. Açılış şartı budur.
N11 ödeme günü YÖNÜ de ölçülmedi (kodda beyanlı: varsayılan İLERİ).

---

─── ③ **30.09.2026 — HALİL TESTİ (kısmen):** ① 21.09 ödemesi TY'nin kendi dökümüyle DOĞRULANDI — `OdemeDetay_TR_2026-09-21_870249_77398614.xlsx` (md5 `a88bf8aa…`, 49 satır) «Satıcı Hakediş» toplamı **₺90.739,15**, defterle kuruşuna aynı. ⚠ **Bulgu:** nakit takviminde girecek hakediş satırları HANGİ PAZARYERİNDEN olduğunu yazmıyordu (satır yalnız sipariş no taşıyordu; öbek yön+kaynakla kurulduğu için TY ve HB parası tek «N kalem»de karışıyordu). Düzeltildi: satır «Trendyol · 11552654933», öbek «Trendyol · Hakediş · N kalem»; kanal ayrı öbek. `panel:dogrula` +5 (909), mutasyon: anahtardan kanal kalkınca · veri kanal taşımayınca kırmızı, zararsız yeşil. Kalan: banka tutarı (kullanıcıda) ve ②③ adımları.

## 💤 K212-② — ÜRÜN ANALİZİNDE OTOMATİK MEVSİM ÖNERİSİ · 11.09.2026 · [UYUR — açılış şartlı]

K212'nin ana kısmı (arama, favori/incelenecek, mevsim sekmesi, filtre paneli)
19.09.2026'da Halil testini geçip kapandı (bkz. ARSIV.md). Otomatik mevsim
ÖNERİSİ bilerek yazılmadı: canlıda ölçüldü, ürünlerin %79'u yalnız 1-2 farklı
ayda satılmış — örneklem küçüklüğü gerçek mevsimsellikle karışıyor; en az 4
farklı ayda satılmış 163 üründe dağılım düz/rastgele çıktı, net sinyal yok.

**Açılış şartı:** örneklem büyüdükçe (daha çok ürün 4+ farklı ayda satıldıkça)
yeniden ölçülecek. Bugün yapılacak bir iş yok.

---

## 🔶 K206 — `/api/yedek/otomatik`: BLOB DEPOSU ASKIYA ALINMIŞ · 10.09.2026 · [ARA ÖNLEM KOŞTU — ASIL SEBEP AÇIK]

K205 sırasında (ARSIV.md) rastlantısal bulundu, KENDİSİYLE İLGİSİZ:
canlıda `curl` ile test edilince `"Error: Vercel Blob: This store has
been suspended."` döndü. `list()` yasağı hâlâ temiz (`yedek:dogrula`
ölçtü) — bugünkü kod bunu tetiklemiyor; K192'nin (08.09.2026) eski bir
kalıntısı ya da yeni bir sebep olabilir, **henüz ölçülmedi, sebep
uydurulmadı.**

⛔ **KULLANICI BULDU: HEM OTOMATİK HEM ELLE YEDEK ÇALIŞMIYORDU.** İkisi de
aynı `gunlukYedekYaz()`'ı çağırıp aynı Blob deposuna yazıyor
(`yedek-al-actions.ts`'in kendi yorumu: "kopya mantık yok") — depo
askıdayken ikisi de aynı anda düştü.

### ARA ÖNLEM — "HEM YEREL HEM BLOB" (kullanıcı kararı 10.09.2026)

⛔ **VERCEL'DE (ÜRETİMDE) KALICI DİSK YOK** — bu yüzden "yerel" seçeneği
Vercel'deki otomatik/elle düğmeye uygulanamaz, yalnız **bilgisayardan
koşan** bir yol anlamına gelir. Mevcut `canli-yedek-dosya.ts` (K119b,
31.08.2026'daki İLK Blob askısından kalma) tam bunu yapıyor: canlıdan
SALT OKUR, yerel diske yazar, geri okuyup **doğrular** (boyut · JSON ·
kayıt sayıları · rastgele 5 kayıt alan alan).

**Yeni görev: `Selliora Yerel Yedek`** (`scripts/yerel-yedek-al.cmd`,
`kanal-sik-cekim.cmd` ile aynı desen — klondan koşar). Günde bir (03:00,
orijinal Vercel yedeğiyle aynı sıklık). İlk koşum elle doğrulandı:

    47.107.394 B · StockMovement 14961=14961 · Sale 7976=7976 ·
    Purchase 2075=2075 · ProductVariant 1851=1851 · 5/5 alan birebir

Dosyalar `C:\Users\yapra\Desktop\axcali-operasyon\veri\yedek-yerel\`
altında (klonun kendi kopyası — dev ağacındaki `veri/yedek-yerel/`den
AYRI).

⚠ **BU BİR NİHAİ ÇÖZÜM DEĞİL, TEK NOKTA GÜVENCESİ.** Yerel disk de
tek nokta arızası taşır (bilgisayar bozulursa). Blob düzelince bu görev
**kaldırılmaz** — iki hedef birden (yerel + uzak) tutmak daha güvenli.

📋 **AÇILIŞ ŞARTI (asıl sebep hâlâ açık):** Vercel Blob panelinden askı
sebebi görülüp (kota mı, elle mi, ödeme mi) karar verilecek.

---

## 🔶 K201 — N11 KARGO MALİYETİ: TAHMİN AYRI SÜTUNDA · 09.09.2026 · [KOD KOŞTU]

> **Mimar kararı 09.09 — YOL 3, Yol 1 DEĞİL:** `cargoAmount` "kanalın
> GERÇEKLEŞEN kesintisi"dir; N11 tahminini oraya yazmak alanın anlamını
> KİRLETİR ve bekçiyi deler. `kanalKargoDesi` kararının birebir kardeşi.

**MIGRATION CANLIDA:** `Sale.tahminiKargo Decimal?(18,4)`
(ön şart: yedek 87.552 satır yazıldı+geri okundu · şema `.bak`)

### KAYNAK SIRALARI — İKİSİ DE TEK GÖVDEDE

    TUTAR  cargoAmount (GERÇEKLEŞEN) → tahminiKargo (TAHMİNİ) → YOK
    DESİ   kanalKargoDesi (tartım) → cargoDesi (ürüne-özel) → küresel

⛔ **ÜZERİNE YAZMA YOK:** hakediş gelince gerçekleşen DEVRALIR, tahmin
YERİNDE kalır. Silinseydi _"ne kadar yanılmışız"_ bir daha sorulamazdı — ve
o soru, tahmini iyileştirmenin tek yolu.

### ⭐ ARA BASAMAĞI ÖLÇÜM YAKALADI

İlk sıra "tartım → küresel ortalama" idi. Ölçüm:

    N11 ürünlerinin TY/HB'de tartılmış olanı   0/10   ← öğrenme HİÇ çalışmıyor
    N11 satışlarında ürüne-özel tahmin DOLU   10/10   ← elimizde ve kullanılmıyordu

Küresel sayı **EN SONA** kondu: "ürün hakkında hiçbir şey bilinmiyor" bir
SON ÇAREDİR, ilk tercih değil.

### 📏 KÜRESEL SAYI: ORTANCA (3), ORTALAMA (4,04) DEĞİL

    n=57 · min 1 · ortanca 3 · ORTALAMA 4,04 · max 19 · oran 1,345

Dağılım kuyruklu ve **seçim sonucu değiştiriyor** — bu yüzden sessiz
seçilmedi, kullanıcıya soruldu. Tek 19 desilik gönderi tipik tahmini
şişirmesin. _(Anayasa: "eşiği soruyu soran koyamaz".)_

### ⛔ İKİ BEKÇİ KÖRLÜĞÜ — MUTASYON YAKALADI, İKİSİ DE AYNI KÖKTEN

Kök: **okuma ile yazmayı ayırt edememek.**

**①** _"N11 defterdeki kargo tutarına dokunuyor"_ KAÇTI. Ölçüt yalnız nesne
alanını arıyordu; nokta-eşittir biçimindeki atamayı görmüyordu. Yani
Halil'in şartı **bir sözdizimi biçimi kadar** korunuyordu.
⚠ Ve ilk düzeltme de yetmedi: muafiyet SATIR düzeyindeydi, mutasyon satırı
hem tip anotasyonu hem atama içeriyordu ve **muafiyet gerçek bulguyu iptal
ediyordu.**

**②** _"TY kanal desisini hiç yazmıyor"_ KAÇTI. Çok satırlı bir OKUMA (alan
adı satırda tek başına, değeri sonraki satırda) N11'i "yazan" saydı ve taban
düşmedi.

⭐ **İKİSİNİN DE ÇARESİ AYNI:** ölçüt **yazma çağrısına** bağlandı —
Prisma'nın `create`/`update`/`updateMany` bloklarının İÇİ taranıyor. Okuma,
saf gövdeye geçirme ve `select` artık sayılmıyor.
⚠ Taban KÜME düzeyinde: alım içe aktarması satış yazmaz ve bu "bakamadım"
değil **"bakılacak şey yok"**tur.

### BEKÇİ 17/17 + 57/57 · MUTASYON 7/7 + 15/15 KIRMIZI

### 📋 KALAN

· NET'te tahmini kargonun EKRANDA "tahmini" diye görünmesi (gövde hazır:
  `kargoTahminiMi`) — ekran tarafı yazılmadı
· Şartlı kargo (300 TL altı sabit ücret) · Yurtiçi SMS · başarısız teslimat
  kalemleri tabloya girmedi; beyan edildi

---

## 🟢 STOĞU BAĞLI KANALLARA TEK DÜĞME — Faz 4'ün son maddesi · 01.10.2026 · [HALİL TESTİ GEÇTİ 02.10.2026 — FAZ 4 KAPANDI; MİMAR ONAYI BEKLİYOR]
Halil kararı 09.09: «stok TEK düğmeyle üç kanala, fiyat kanal başına AYRI düğmeyle». Ürün sayfasında «Stoğu 3 kanala gönder» (`uc-kanal-stok.tsx`). **Yeni yazma yolu YOK** — TY/N11/HB'nin kendi önizleme + gönderim eylemleri çağrılıyor (izin · stoğun sunucuda yeniden çözülmesi · iz · kanal kuralları oradan). YALNIZ stok gider, fiyat her kanalda boş. Gönderilemeyen kanal (ilan yok · HB canlı kilidi · anahtar yok) atlanır ve sebebi kendi satırında yazar. Sonuç kanal başına ayrı satır; TY 12 sn'de bitmezse aynı sorma döngüsü (2 dk). ⚠ **N11 SINIRI:** N11'in sonucu henüz geri okunamıyor (TaskDetails ucu yok) — satır «N11 isteği aldı, panelden kontrol edin» der, «tamam» DEMEZ. `kanal-yazma:dogrula` 114/114 · mutasyon 25/25 (fiyat sızması · HB kilidi · önizlemesiz gönder · N11 düşmesi · bir yüzeyde düğme yok — hepsi kırmızı). **Halil testi:** ① uygulamayı kapat-aç → üç kanalda da ilanı olan bir ürün → «Stoğu 3 kanala gönder» → üç satırda «Selliora stoğu N → kanalda şu an M» görülmeli · ilanı olmayan kanal «GÖNDERİLMEYECEK — …» der · ② «Stoğu gönder (3 kanal)» → Trendyol «işlendi ✓», Hepsiburada «görüldü, tamam», N11 «isteği aldı» · ③ üç panelde stok N · ④ hiçbir kanalda fiyat DEĞİŞMEMİŞ olmalı · ⑤ telefonda da. Geçince Faz 4 ✓.
─── ② ✅ **02.10.2026 BİLGİSAYARDA GEÇTİ:** De'Longhi ECAM220.31.SB (KUC-DLN-0004) · ekran: «Trendyol: stok 2 — işlendi ✓» · «N11: gönderilmedi» · «Hepsiburada · Stok 2 — görüldü, tamam» · iz `KANAL_GONDERIMI` ×2: TY `istek {barcode, quantity:2}` (FİYAT YOK) · `BASARILI`; HB `tur STOK` · `Done` · kanaldaki 2 · DOGRULANDI. N11 atlandı çünkü ürünün N11 ilanı YOK — N11 kataloğu baştan sona okundu (113 ilan, barkod/ad eşleşmesi 0). ⚠ **Telefonda düğme GÖRÜNMÜYORDU** (kullanıcı: «3 pazaryerine birden gönder sekmesi yok»): düğme satırı sarılmıyordu, dördüncü düğme ekran dışında kalıyordu (önceki «HB'ye…» kesik ekran görüntüsü de buydu) → `flex-wrap`. ⚠ **İSİM DÜZELTMESİ (kullanıcı):** «3 kanala» yazmak kanal sayısını yapıya gömüyordu (firmaya göre 2 de 4 de olur) → «Stoğu bağlı kanallara gönder»; başarılı satır ✓, red ✗. ⏭ **ÖNERİ (onay bekliyor):** N11 «Kanal SKU tanımla» metni yanıltıcı — ilan hiç yoksa operatörü kod tanımlamaya yollar; «bu kanalda bağlı değil (ilan yok ya da eşlenmemiş)» denmeli. **Kalan Halil testi:** telefonda ürün sayfası → düğme satırı ikinci satıra sarılmış, «Stoğu bağlı kanallara gönder» görünür → gönder → aynı sonuç. Geçince Faz 4 ✓. ─── ③ ✅ **02.10.2026 TELEFON: düğme satırı sarılmış, «Stoğu bağlı kanallara gönder» görünür** (kullanıcı «bu tamam»). ⚠ **SINIR BEYANI:** deploy sonrası TELEFONDAN gönderim izi YOK (son `KANAL_GONDERIMI` 07:05Z, bilgisayardan) — telefonda görünürlük doğrulandı, gönderim yolu canlıda bilgisayarda doğrulandı. ─── ✅ **SINIR KAPANDI — 02.10.2026 10:54 TELEFONDAN GÖNDERİM:** ekran «✓ Trendyol: stok 7 — işlendi» · «N11: gönderilmedi» · «✓ Hepsiburada · Stok 7 — görüldü, tamam» · iz: TY barkod 8697975601497 `istek {quantity:7}` (fiyat yok) · `BASARILI`; HB `HBCV00001X0V6I` STOK 7 · Done · kanaldaki 7 · DOGRULANDI. **Faz 4 kapandı** (CLAUDE.md faz satırı aynı teslimde güncellendi). N11 «Kanal SKU tanımla» metni üç kanalda «bu ürün X'e bağlı değil — ilanı yok ya da eşlenmemiş» oldu (kullanıcı «olur»).

⛔ **N11 (K194) VE TY (K169) YAZMA TARAFI KAPANDI (Halil testi geçti,
bkz. ARSIV.md) — ✅ HB DE KAPANDI (01.10.2026, aşağıda).**

✅ **19.09.2026 — BİRİNCİL KAYNAKTAN OKUNDU (kullanıcı resmî portaldan
"Listeleme Entegrasyonu Önemli Bilgiler" sayfasını birebir yapıştırdı —
WebFetch bu siteye 403/401 ile kapalı, bu yüzden ilk turda yalnız arama
motoru ÖZETLERİNE dayanıyordum; o özetler artık bu birincil kaynakla
DOĞRULANDI/DÜZELTİLDİ).**

⚠ **DÜZELTME — ESKİ İYİMSER SONUÇ TAM DOĞRU DEĞİLDİ.** İlk turda "stok tek
başına, bayat fiyatı ezme riski yok" dedim; bu ikinci elden (arama motoru
özeti) bir gözlemdi. Birincil kaynak şunu söylüyor: _"Bilgilerden;
ProductName, ShippingProfileName ve MaximumPurchasableQuantity haricindeki
TÜM bilgilerin gönderilmesi ZORUNLUDUR."_ — yani `Price`, `AvailableStock`,
`DispatchTime`, `CargoCompany1` gibi alanlar birlikte gönderiliyor gibi
görünüyor; eski "hepsi zorunlu" engel notu tümüyle yanlış olmayabilir.
**Kaynak kendi içinde de belirsiz**: aynı sayfa "price-uploads / stock-uploads
body'de HepsiburadaSku ve MerchantSku tek başına ya da birlikte olabilir"
diyerek bunları AYRI iki uç gibi adlandırıyor, ama örnek gövde ve "tümü
zorunlu" cümlesi TEK BİRLEŞİK bir gövdeyi anlatıyor. **Bu çelişki düz metin
okuyarak çözülmez — SIT'te gerçek bir `stock-uploads` çağrısı `Price`
GÖNDERMEDEN denenip cevap ölçülecek** (aşağıdaki SONRAKİ ADIM).
_(Anayasa: "iki okumayla da uyumlu bir gözlem hiçbirini kanıtlamaz".)_

📋 **UÇLAR (adları doğrulandı, tam gövde SIT'te ölçülecek):**

    POST  https://listing-external{-sit}.hepsiburada.com/listings/merchantid/{merchantId}/price-uploads
    POST  https://listing-external{-sit}.hepsiburada.com/listings/merchantid/{merchantId}/stock-uploads
    GET   .../{price|stock}-uploads/id/{id}   ← "Listing Güncelleme İşlem Kontrolü"

    Kimlik: HTTP Basic Auth (aynı Authorization başlığı, hâlâ scripts/hb/istemci.ts'teki gibi)
    Content-Type: application/xml (XML) veya Accept: application/json (JSON) — ikisi de var
    Tek istekte azami 4000 SKU · aynı anda azami 5 BEKLEYEN işlem (aşılırsa reddedilir, hata yok — önce eskisinin bitmesi beklenir)
    x-correlation-id cevap başlığı — 7 gün boyunca destek panelinden sorgulanabilir

**ÖRNEK GÖVDE (XML, dokümandan birebir):**

    <listings>
      <listing>
        <HepsiburadaSku>HBV00000TWKQJ</HepsiburadaSku>
        <MerchantSku>HBV00000TWKQJ_TEST</MerchantSku>
        <ProductName>Brita Intenza + Su Filtresi Kahve Makineleri Için</ProductName>
        <Price>118,97</Price>
        <AvailableStock>9</AvailableStock>
        <DispatchTime>3</DispatchTime>
        <MaximumPurchasableQuantity>0</MaximumPurchasableQuantity>
        <ShippingProfileName>MigratedProfile_…</ShippingProfileName>
      </listing>
    </listings>

⚠ **FİYAT VİRGÜLLE YAZILIR, NOKTAYLA DEĞİL** (`118,97`) — nokta gönderilirse
`InvalidPrice` hatası. `MaximumPurchasableQuantity: 0` = sınırsız.

**CEVAP (yükleme kabul edildiğinde):** `{ id, status: "Done"|"Failed",
createdAt, total, errors, priceValidations[] }`.

✅ **MinLock/MaxLock DOĞRULANDI — GERÇEK ÖRNEK CEVAPLA:**
`priceValidations[]` → `elementNo · hepsiburadaSku · merchantSku ·
type ("MinLock"|"MaxLock") · minPrice · maxPrice · description`.
Kilit açma **ayrı bir uç**: **"Toplu Kilit Kaldırma"**
([doküman](https://developers.hepsiburada.com/hepsiburada/reference/toplu-kilit-kaldırma))
— önerilen aralıkta yeni fiyatla toplu kilit kaldırıp satışa açıyor. Bu alan
ekranda gösterilmek ZORUNDA (kilitlenmiş bir ürünün sessizce satışta
kalmaması = İlke #5).

🆕 **YENİ BULGU — `OutOfPriceRange` — FİYAT SAĞLAMLIK MEKANİZMASI (bilinmiyordu):**
HB, yayındaki fiyatların (en düşük+en yüksek hariç) ortalamasına göre azami
sapma yüzdesi uyguluyor — aşan istek `OutOfPriceRange` hatasıyla reddediliyor:

    0–50 TL     → azami %250     500–2000 TL  → azami %90
    50–100 TL   → azami %150     2000 TL üzeri → azami %80
    100–200 TL  → azami %120
    200–500 TL  → azami %100

Bu **MinLock/MaxLock'tan AYRI** bir kapı — kilit değil doğrudan RED.
Fiyat gönderme ekranı bu bandı önceden hesaplayıp uyarmalı, göndermeden
sonra hata almak yerine.

🆕 **YENİ BULGU — KARGO FİRMASI EŞLEŞTİRME KURALI:** `HepsiJet` ·
`Horoz Lojistik` · `Borusan Lojistik` **TEK BAŞINA CargoCompany1 OLAMAZ** —
yanına `CargoCompany2`'ye "standart" bir firma (Yurtiçi Kargo · Aras Kargo ·
PTT Kargo · MNG Kargo · Sürat Kargo · Ceva Lojistik · UPS · Mağaza Hesabı)
eklenmezse `MissingStandardCargoCompany` hatası döner. **Alternatif:**
`ShippingProfileName` (merchant panelde tanımlı teslimat profili adı) —
CargoCompany alanları yerine TEK bu alan gönderilip gönderilemeyeceği
SIT'te ayrıca ölçülmeli; doğruysa kargo eşleştirme kuralının tamamından
kaçınıp işi ÇOK basitleştirir.

🆕 **YENİ BULGULAR — komşu uçlar (bugün kapsam dışı, ileride lazım olabilir):**
- **Listing Satışa Açma/Kapatma** — fiyat/stok=0 tetiğinden AYRI, doğrudan
  aç/kapa ucu var; açmak için fiyat+stok önceden dolu olmalı.
- **Listing Silme** — satışta olan listing silinemez.
- **ShippingProfileName Listeleme** — merchant paneldeki teslimat
  profillerini okur.
- **Buybox Bilgilerini Listeleme** — rakip fiyat+sıra+kargo süresi döndürüyor
  (azami 10 SKU). Eski ölçüm (21.08.2026, ARSIV.md) "HB fiyat vermiyor
  yalnız sıra veriyor" diyordu — o TOPLU LİSTİNG DIŞA AKTARIMI için doğruydu,
  bu AYRI, dedike bir API. _Buybox otomasyonu kullanıcı kararıyla kapalı
  kalmaya devam ediyor (bkz. ARSIV.md), bu yalnız bir gözlem — K194-HB'nin
  kapsamı değil._

⛔ **HATA KODLARI (dokümandan, ekranda Türkçeye çevrilecek):** `ProductNotFound` ·
`MismatchingSkusSpecified` · `DuplicateHepsiburadaSkuSpecified` ·
`DuplicateMerchantSkuSpecified` · `MissingHeaders` · `InvalidPrice` ·
`InvalidAvailableStock` · `InvalidDispatchTime` ·
`DiscountedListingPriceIncrease` · `MerchantAlreadyListedAgainstProduct` ·
`ListingDeletedRecently` · `ListingFrozen` · `MissingStandardCargoCompany` ·
`OutOfPriceRange` · `restrictedProductBrand` · `InvalidMaximumPurchasableQuantity`.

⛔ **HENÜZ DOĞRULANMADI — YAZMA KODU YAZILMADAN ÖNCE ŞART:**
1. **`stock-uploads`e `Price` GÖNDERMEDEN istek atılırsa ne olur** — kabul mü,
   `MissingHeaders` mi? Bu, K194-HB'nin ÇEKİRDEK sorusu (bayat fiyatı ezme
   riski var mı yok mu) ve yalnız SIT'te ölçülür.
2. `ShippingProfileName` tek başına CargoCompany alanlarının yerini
   tutuyor mu — tutuyorsa kargo eşleştirme kuralının hepsinden kaçınılır.
3. Kimlik zaten `scripts/hb/istemci.ts`te var (`kimlikOku`/`baslikKur`) ama
   o gövde YALNIZ `apiGet` taşıyor (bilerek — "YAZMA UCU TANIMLI DEĞİL").
   Yazma eklenecekse `api:dogrula`nın `hb/istemci` izini bildiği için o
   bekçi GÜNCELLENECEK, susturulmayacak.

**SONRAKİ ADIM:** SIT ortamında (gerçek kimlik zaten `.env.canli`de var)
TEK bir test SKU'suyla küçük, geri alınabilir bir `stock-uploads` denemesi
— gövde biçimi ve zorunlu alanlar SIT cevabından ÖLÇÜLÜR, dokümandan
TAHMİN edilmez. Bu adım + gerçek yazma kodu için kullanıcıdan AYRICA onay
istenecek (K194/K213'teki "önizle→onayla, asla körlemesine toplu"
disipliniyle aynı — bu SIT denemesi bile "önizle" tarafında kalır, CANLIYA
hiçbir şey yazmaz).

_Kaynaklar (19.09.2026, kullanıcı tarafından resmî portaldan yapıştırıldı):_
"Listeleme Entegrasyonu Önemli Bilgiler" (developers.hepsiburada.com) ·
[Toplu Kilit Kaldırma](https://developers.hepsiburada.com/hepsiburada/reference/toplu-kilit-kaldırma) ·
[Listing Tekil Fiyat/Stok Güncelleme (BETA — kullanılmayacak)](https://developers.hepsiburada.com/hepsiburada/reference/listing-tekil-fiyatstok-g%C3%BCncelleme)
— ⚠ **ayrıca elenen iki komşu uç, karıştırılmasın:** "Ürün Bilgisi Gönderme"
(`mpop-sit.hepsiburada.com/product/api/products/import`, katalog/YENİ ürün
girişi) ve "Ürün Güncelleme" (`hbSku`/ad/görsel/desi/barkod METADATA'sı,
fiyat-stok YOK) — ikisi de kullanıcı tarafından denendi, ikisi de bu iş
DEĞİL.

---

## 🔶 K-HB-PAZARLAMA — SATICI İNDİRİMİ · 07.09.2026 · [ÖLÇÜLDÜ · YAZIM BEKLİYOR]

> **Halil:** _"Axcali'nin sayfasını takip et butonuna tıklayan kişiye yapılan
> indirim kuponu… 15 TL'lik takip kuponu, her müşteri 1 sefer kullanabilir,
> liste fiyatından düşer. Bunun gibi başka marketing operasyonları da var."_

### ① YAPI KARARI (onaylı) — ŞEMA DEĞİŞİKLİĞİ YOK

    ciro           = unitPrice + hbDiscount        (liste = komisyon tabanı)
    kesinti satırı = SaleFee { code PAZARLAMA_INDIRIMI · name kanaldan · amount }

⛔ **KUPON CİROYA YAZILMAZ.** HB komisyonu **liste** üstünden kesiyor; ciroyu
düşürmek motorun `oran × ciro` komisyonunu da düşürür ve NET'i İKİ yerden
bozar. `SaleFee` serbest kodlu (`code`·`name`·`amount`) → merdivenin ilk
basamağı tutuyor, migration'a inilmedi.

⛔ **KAMPANYA BAŞINA KOD AÇILMAZ** — tek kod + **etiket**. Kampanya başına enum
değeri, her yeni pazarlama operasyonunda elle büyüyen bir liste doğurur ve o
liste eskir. _(KARGO_BEKLEYEN dersi: çare dosya/liste değil DESEN.)_ Ad kanalın
kendi alanından gelir; kanal ad vermezse deterministik dolgu — **elle ad YOK.**

⚠ **İKİ ARİTMETİK DÜZELTİLDİ (koda yorum olarak girecekti):**
· `406,20 = 3.385 × %12` **iki okumaya birden uyuyor**; API `commissionRate 10`
  ve `commission 338,50` diyor, `338,50 × 1,20 = 406,20`. Mekanizma **%10 + %20
  KDV**; `%12` bugün aynı sayıyı verir ama oran ya da KDV değişince sessizce
  bozulur. _(Anayasa: "iki okumayla da uyumlu gözlem hiçbirini kanıtlamaz".)_
· `3.147 = 3.385 − 238 − 15` **toplamıyor**: `3.385 − 238 = 3.147`, kupon
  fiyata GİRMEMİŞ. Ölçüm de öyle diyor (`unitPrice 3.147`).

### ② MEKANİZMA KAPISI — HAKEDİŞTEN ÖLÇÜLDÜ, CEVAP **(b)**

`4777369510` henüz `Packaged`, hakedişi DÜŞMEMİŞ. Bu yüzden kapı o siparişte
değil, **kuponu olan VE hakedişi düşmüş 18 sipariş** üstünde ölçüldü:

    SIPARIS_TUTARI + KAMPANYA = liste   → tutan 11 · tutmayan 7 (7'si iade/0)
    kupon tutarına EŞİT hakediş satırı  → 0   (on sekizinin HİÇBİRİNDE)

⛔ **(a) ÇIKMADI — KUPON HAKEDİŞTEN KESİLMİYOR.** HB bize **liste** üstünden
ödüyor ve kuponun karşılığı hiçbir satırda yok. Kural gereği **(b)**: yazım
BEKLER, kupon "sayılıyor, yeri çözülmedi" olarak görünür kalır.

⭐ **TÜRETME BİR HİPOTEZ VERDİ (kanıt DEĞİL):** `1.528,00 + 871,01 = 2.399,01`
· `3.385,00 + 15,00 = 3.400,00` — ikisi de **üstü çizili eski fiyat** gibi.
Yani `merchantDiscount` bir GİDER değil, **vitrin indirimi gösterimi** olabilir;
cebimizden çıkmadığı için hakedişte görünmüyor. Aynı 871,01 beş ayrı siparişte
tekrarlıyor ve o siparişlerde müşteri **listenin tamamını** ödemiş — bir kupon
böyle davranmaz.
⏭ **KESİNLEŞME ŞARTI:** takip kuponu FİİLEN kullanılmış bir sipariş hakedişe
düştüğünde `SIPARIS_TUTARI + KAMPANYA` listenin 15 TL altına iner mi.

### ③ ÖLÇÜM

    kupon taşıyan sipariş    30 / 164   (canlı 16 + hakedişli 148)
    toplam kupon             ₺9.041,07
    tarih aralığı            2026-06-05 … 2026-09-07
    CSV                      veri/ozel/k-hb-pazarlama-2026-09-07.csv (164 satır)

⚠ CSV `.gitignore`da — depoya girmez.

### ④ YAZIM — AÇILMADI

⛔ **②(b) çıktığı için `SaleFee` yazımı AÇILMADI.** İçe aktarma kuponu ciroya
karıştırmıyor, sayıyor ve ekranda beyan ediyor (`SATICI İNDİRİMİ OLAN KALEM`).
Bekçide iki yönlü mutasyonla korunuyor (gelire karıştıran senaryo KIRMIZI).

---

## 💤 K174 — PROMOSYON ALIMLARININ KAYNAĞI BİLİNMİYOR · 06.09.2026 · [UYUR — açılış şartlı]

**KARAR (Halil, 06.09.2026): kaynak BOŞ bırakılır, uydurulmaz.** Boş alan
bir eksiklik değil **BEYANDIR**: _"sistem bunu bilmiyor."_ Uydurma bir
tedarikçi o beyanı susturur ve üstüne rapor kurulur.

### ÖLÇÜLDÜ — ŞEMA İŞİ GEREKMİYOR (asıl soru buydu)

    Purchase.supplierId       String?  -> Supplier        (onDelete: SetNull)
    Purchase.channelAccountId String?  -> ChannelAccount

İkisi de VAR ve nullable; kaynak yazmak düz bir `UPDATE`. **Migration
açılmadı çünkü GEREK YOK** — kalem "orantısız şema işi" diye değil,
**cevap olmadığı için** uyuyor. İki gerekçe farklıdır ve doğrusu budur.

### DÖRT KAYIT (üç değil) — ölçüt `PurchaseItem.promosyon`, dize DEĞİL alan

| kod | ürün | satıldığı kanal |
|---|---|---|
| `PROMO-K171B-…-1` | Arzum Ar2001 Tostçu | Trendyol / AXCALI |
| `PROMO-K171B-…-2` | Arzum Ar2001 Tostçu | Trendyol / AXCALI |
| `PROMO-K171B-…-3` | Huawei Freebuds SE 3 | Hepsiburada / AXCALI |
| `PROMO-KARCHER-…` | Karcher RM 503 | Hepsiburada / AXCALI |

Dördünde de `supplierId` NULL · `channelAccountId` NULL. `supplierName`
yer tutucu bir metin taşıyor: **"Promosyon"**.

### ⛔ NOTLARDAKİ NUMARALAR KAYNAĞI SÖYLEMİYOR — SATIŞ KODLARI

Deftere soruldu: `10470598902` · `10471782870` · `4199793212` ·
`4702076555` — dördü de **`Sale.code`**, dördünde de karşılık gelen
**ALIM YOK**.

⚠ **BİÇİMDEN HÜKÜM ÇIKARILMADI, SEBEBİ ŞU:** numaralar 11 hane "1…" (TY) ve
10 hane "4…" (HB) kalıbına uyuyor ve satış kanallarıyla da örtüşüyor — yani
_"demek ki TY/HB kampanyası"_ demek çok kolaydı. Ama bu gözlem **rakip
okumayı ELEMİYOR:** TY'de satılan bir mal distribütörden gelmiş olabilir.
**Satıldığı yer, geldiği yer değildir.**
_(Anayasa: "iki okumayla da uyumlu bir gözlem, hiçbirini kanıtlamaz".)_

### ⏭ AÇILIŞ ŞARTI — ikisinden biri

**①** Halil kaynağı **hatırlar** ya da belge çıkar (kampanya e-postası,
fatura, distribütör irsaliyesi) → dört kayda `supplierId` (+ varsa
`channelAccountId`) **izli** yazılır.
⭐ **VE AYNI GÜN `supplierName` YER TUTUCUSU DA DEĞİŞİR** (Halil şartı
06.09): `"Promosyon"` gerçek tedarikçiyle değiştirilir, yoksa aynı alım iki
ayrı "tedarikçi" adıyla anılır. **Ölçüldü:** bugün tedarikçi bazlı bir
gruplama raporu YOK (`groupBy supplier` hiçbir yerde geçmiyor), ama yer
tutucu görünmez değil — `lib/tedarikci-adi.ts`
(`supplier?.name ?? supplierName`) onu **dışa aktarmada ve ürün kartında**
tedarikçi adı olarak basıyor. Yani ihtiyaç bugün rapor değil **tutarlılık**;
gruplama doğduğu gün de hazır olur.

**②** **BEŞİNCİ promosyon alımı girilir** → o an form kaynağı SORAR ve soru
bir daha geçmişe kalmaz.
⚠ **FORMUN KAYNAK SORMASI K174'ÜN AÇILIŞ GÜNÜNÜN İŞİDİR, BUGÜNÜN DEĞİL**
(Halil, 06.09). Bugün form promosyon kutusunu soruyor, kaynağı sormuyor ve
**bu bilinçli**: cevabı olmayan bir soruyu forma eklemek, dört kaydı
düzeltmeden yeni kayıtlara zorunlu alan açardı.

⚠ **BU KALEM İŞ ÜRETMİYOR.** Uyarı kutusuna KONMAZ, panel rozeti almaz:
bugün kapatılabilir bir madde değil, bir KAYITTIR. Görev sanılırsa
kapatılamayan bir satır olarak kutunun tamamına olan güveni eritir.
_(Anayasa: "kapanamayacak kayıp, görev değil kayıttır".)_

---

## 📊 K173-② — TY ÇAPRAZI: SİPARİŞ 11538106902 · 06.09.2026 · [ÖLÇÜLDÜ · yazım yok]

> **TY finans SON HÂL (Halil, 3 ekran):** komisyon NET 0 (kesilip iade
> edilmiş) · iade −5.949 · kargo −141,42 (%2,4) · platform hizmet −13,19 ·
> iade kargo 0 · **Net Sipariş −154,61**.

### ②a — −₺907,22 SATIR SATIR TÜRETİLDİ · **TUTUYOR**

    − satış KDV iadesi    (5.949,00 @%20)   −991,50
    + komisyon KDV iptali (  505,67 @%20)   + 84,28
    + ödeme gideri KDV    (    0,00     )      0,00   ← TY'de ödeme gideri yok
    − kargo KDV indirimi  (    0,00     )      0,00   ← iade kargosu yok
    ─────────────────────────────────────────────────
    TÜRETİLEN −907,22   ·   KAYITLI −907,22   ·   FARK 0,00

Girdilerin ikisi de **TY'nin kendi rakamı** (5.949 ciro · 505,67 komisyon =
%8,5). Motorun sözleşmesi tutarlı: `kar.ts` _"tutarlar KDV DAHİLDİR"_ diyor;
HB'de komisyona KDV **eklenir**, TY'de eklenmez çünkü **zaten içindedir** —
bu yüzden 505,67'nin içinden 84,28 çıkarılıyor.
⚠ Motorun kendi yorumu bu bloğu **`S6 VARSAYIMI — muhasebeci teyidi
bekliyor`** diye işaretliyor; tek açık nokta bu ve TY'nin kendi belgesi onu
söylemiyor.

**222 İADE TARAMASI: 222/222 TUTUYOR · SAPAN 0.**
⛔ **İLK TURDA "13 SAPAN" ÇIKTI VE HATA BENDEYDİ.** Türetmeme motorun
formülündeki `+ tazminatKdv` terimini yazmamıştım; 13 kaydın 13'ünde de
`TAZMINAT_TAHSILATI` satırı vardı, 209 tutanın hiçbirinde yoktu. Terim
eklenince sapma **0**'a düştü. _(Anayasa: "boş sonuç ile temiz sonucu ayırt
edemeyen denetim" — burada denetimi eksik yazan bendim; deseni SAYMAK
teşhisi tek adımda verdi.)_

### ②b — ₺12,65 BULUNDU: **KARGO TAHMİNİ**, stopaj değil

    bizim iade sonrası NET-1   −167,26
    TY Net Sipariş             −154,61   (= −141,42 kargo − 13,19 hizmet)
    FARK                        −12,65

    kapanış kalemleri (giden ↔ dönen):
      maliyet   4.844,16 ↔ 4.844,16   AÇIK 0,00
      komisyon    505,67 ↔   505,67   AÇIK 0,00
      stopaj       49,58 ↔    49,58   AÇIK 0,00   ← TAM DÖNÜYOR
      kargo       154,07  (bizim)  ↔  141,42  (TY)   → **FARK 12,65**

**Stopaj tam dönüyor** (sorulmuştu). Fark tamamen kargoda: bizim `KARGO`
kesintimiz **tarife tahmini** (desi × tarife + %20), TY'nin fiilen kestiği
**141,42**. KDV hariç tabanda 128,39 ↔ 117,85 — aradaki 10,54'ün %20'lisi
tam 12,65.
⛔ **KAYNAK ÖNCELİĞİ GEREĞİ TY KAZANIR** (kanalın kendi belgesi > bizim
çıkarımımız). Yani bu siparişte NET-1'imiz **12,65 fazla karamsar**.
⏭ Bu tek sipariş bir DÜZELTME emri değil: aynı sapma kaç siparişte var,
yönü sabit mi — **ekstre mutabakatında ölçülecek** (K-5 kargo cephesi).

### ②c — TÜR ÇELİŞKİSİ: KANAL İÇİ ÇELİŞKİ **YOK**, ETİKET ELLE YAZILMIŞ

| soru | ölçülen |
|---|---|
| kayıtta claims kodu var mı | **YOK** — `note` tamamen boş |
| kayıt nereden geldi | **ELLE** — satışın `importKaynak` = null |
| ne zaman yazıldı | 05.09.2026 10:21:48 · `createdAt = updatedAt` (hiç düzenlenmemiş) |
| TY claims ucu bağlı mı | **HAYIR** — `scripts/ty/istemci.ts`'te uç VAR, iade kaydına HİÇ bağlanmamış |

⭐ **SONUÇ: "kanal içi çelişki" sorusu bugün DOĞMUYOR.** TY'nin iki ucu
çelişmiyor; **claims ucuna hiç sorulmadı.** Etiketi bir insan yazdı, kaynak
izi bırakmadan. Dolayısıyla "hangisi kazanır" kuralı bugün karara
bağlanamaz — bağlanacak bir çelişki yok.
⛔ **AMA 114'LÜK YAZIMDAN ÖNCE KARARA BAĞLANMALI VE ŞARTI BUDUR:** claims
içe aktarması `returnType`ı yazan İLK kod olduğunda, elle yazılmış etiketle
çakışma **o gün doğar**. Kural o gün yazılır; bugün yazılırsa olmayan bir
çelişki için uydurulmuş olur.

**TÜR–PARA BAĞI (kaynaktan):** `UNDELIVERED` = _"gelir ve kesintiler geri
gelir, mal stoğa döner, **gidiş kargosu yanar, ek kargo yok**"_ ·
`NORMAL` = _"aynısı **+ dönüş kargosu satıcı gideri**"_. Motor `iadeKargosu`nu
**türden TÜRETMİYOR** — elle girilen alan. Yani etiket parayı kendiliğinden
değiştirmiyor; operatöre _"dönüş kargosu gir"_ demek için var.
**Bu kayıtta finansal etki SIFIR** (iade kargosu boş, TY de "iade kargo 0"
diyor). Tür düzeltmesi bu yüzden **saf metadata**: para 0, yalnız etiket.
⏭ Düzeltme **onay bekliyor** (metadata istisnası: miktar/para değil · iz
bırakan betik · kaydın kimliğine kilitli). Canlıda tür dağılımı:
**NORMAL 219 · UNDELIVERED 2 · DISPUTED 1** — yani UNDELIVERED zaten
istisna, ikisinden biri bu.

### ②c-3 — "TY SONRADAN KESERSE" BEKLEYEN SINIF

    TRENDYOL    · NORMAL   kargo 0:  7  · kargo>0: 125
    HEPSIBURADA · NORMAL   kargo 0:  3  · kargo>0:  80
    AMAZON      · NORMAL   kargo 0:  0  · kargo>0:   4
    TRENDYOL    · DISPUTED kargo 0:  0  · kargo>0:   1

**10 kayıt** (TY 7 + HB 3) NORMAL olduğu hâlde dönüş kargosu taşımıyor.
Kural gereği NORMAL'de dönüş kargosu satıcıdadır → bunlar ya gerçekten
kesilmedi ya **henüz** kesilmedi. **Ekstre mutabakatına not düşüldü**;
kendi başına bir hata değil, izlenecek bir sınıf.

---

## 🔶 K167 — N11 BAŞLADI · 04.09.2026 · [② KOŞTU — canlı]

> **Halil:** _"Ayrıca N11 API'sini aldım."_ Üçüncü kanal.

Uç mimarisi doğrulandı (resmî developer.n11.com): TY'nin yakın kopyası —
`GET api.n11.com/rest/delivery/v1/shipmentPackages` · header appkey/appsecret
· GMT+3 ms pencereler · lines[]. İstemci (`scripts/n11/istemci.ts`, GET-only
imza, env→dosya kimlik sırası) + sağlık betiği (`canli:n11-saglik`, beş-sonuç
ayrımı) yazıldı; `api:dogrula` izlerine `api.n11.com` + `n11/istemci` girdi.
⏭ Halil `.env.canli`ye `N11_APP_KEY` / `N11_APP_SECRET` girecek → sağlık →
zarf/alan ölçümü → çekim (TY disiplini; muhtemelen hızlı — yapı klon).

─── ② İÇE AKTARMA KURULDU VE KOŞTU · 05.09.2026 · [KOŞTU — canlı]

> **Halil:** anahtarları girdi → _"Onay veriyorum"_ (içe aktarma paketi).

**ÖLÇÜLMÜŞ EŞLEME (4 canlı paket):**
- Ciro tabanı **`sellerInvoiceAmount`** (satıcının faturaladığı): 4/4
  kayıtta indirim N11 FONLU (sellerDiscount=0, mallDiscount>0), satıcı tam
  fiyat faturalıyor — alıcının ödediği `dueAmount` ciro DEĞİL.
  ⭐ ÇAPRAZ TEYİT: Halil'in elle girdiği 3 sipariş kuruşuna aynı rakamları
  taşıyor (3499/1989/4999 · komisyon 18/16/13) — taban defterle doğrulandı.
- ⛔ **4/4 kayıt TEK ADET — birim/toplam AYIRT EDİLEMEDİ.** `n11BirimFiyat`
  adet>1'de null döner, sipariş "ÇOK ADET ÖLÇÜLEMEDİ" kovasında kırmızı
  durur, YAZILMAZ. Açılış şartı: ilk çok adetli kayıt + ayırt edici kanıt
  (hakediş satırı — TY'de 29.08 böyle çözüldü). Bölme/çarpma yazılmadı.
- Sipariş anı `packageHistories` "Created" damgasından (epoch ms — MUTLAK
  an, saat dilimi tuzağı doğamaz); çok paketli siparişte en erken Created.
  soldAt GERÇEK AN (K163) → onay kuyruğu süzgecinden kendiliğinden geçer.
- `commissionRate` satır düzeyi ORAN; dolu (0 dahil) aynen, null →
  ChannelSku (RULE_MISSING dersi). `taxDeductionRate=1` iş sabitiyle
  tutarlı, yazılmıyor (motor kendi kuralından). `sellerCampaignCommissionRate`
  4/4'te 0 — anlamı ölçülemedi, YAZILMIYOR; açılış şartı: ilk >0 kayıt.
- İptal: paket VE satır düzeyinde `Cancelled` yazılmaz (ölçüldü: iptal
  pakette totalAmount=0). `cargoTrackingNumber` var ama `shipmentCode`
  YAZILMIYOR (K165 kararının kopyası — K60-② doluluk ≠ olay izi).

**DİSİPLİN:** TY/HB kopyası — --yaz kilidi · çakışmada atla · StockMovement
ÜRETMEZ (K164 kuyruğu düşürür) · importKaynak "n11-enumerasyon" (doğum
beyanı burada) · AuditLog `N11_SIPARIS_ICE_AKTARMA` · bekçi-kilidi kapısı ·
`api:dogrula` YAZICI beyannamesi · sayfalama zarf beyanından (`totalPages`,
404'e bel bağlanmaz) · sellerId tekil değilse hüküm yok.

**HESAP BAĞI (izli):** çekim kırmızı durdu, sellerId **4534966** basıldı →
AXCALI (N11 satış hesabı) `externalId`ine bağlandı — AuditLog
`KANAL_HESAP_KIMLIK_BAGI` (Halil onayı 05.09.2026). Dolu externalId ezilmez.

**KOŞUM (05.09.2026):** 4 paket → 1 iptal atıldı, 3 sipariş → **3'ü de
ÇAKIŞTI** (Halil elle girmişti) → yazılan 0, kopya 0, sayım tuttu. İkinci
koşum zararsız (ölçüldü). Bekçi: `ice-aktarma:dogrula` **315/315**
(K167-② bloğu özet satırının ÖNÜNDE) · **4 mutasyon 4 kırmızı**
(bölme geri gelir · çok-adet kovası kalkar · iptal koşulu `{false&&}` ·
bozuk tarihte an uydurulur) — iptal ölçütleri koşul+sonuç birlikte arar
(`{false&&}` körlüğü kapatıldı).

─── ③ MAKİNEDEN BAĞIMSIZ RUTİN · 05.09.2026 · [KOŞTU — uçtan uca canlı]

> **Halil:** _"Yapalım."_ K166 deseninin birebir kopyası.

Çekirdek ayrıştı (`n11CekimKos` — tek gövde: betik argv, rota env; tipli
özet + atlandi: BEKCI_TURU/KIMLIK/VERITABANI/CEKIM/HESAP). Rota
`/api/cron/n11-cekim` (GET · Bearer CRON_SECRET · yanlış/boş sır **404** ·
maxDuration 60 · build kanıtı `ƒ /api/cron/n11-cekim`). Tetik: GitHub
Actions AYNI workflow'a ikinci adım (`if: always()` — TY kırmızı olsa da
koşar) + Vercel cron günlük yedek (04:10) + proxy ACIK_YOLLAR + yetki
istisnası. Bekçi: K167-③ bloğu (rota çekirdeği çağırıyor · sır kapısı 404 ·
betik aynı gövde) — **3 mutasyon 3 kırmızı** (kapı kaldıran · 404→401 ·
çekirdek bağını koparan).
✅ UÇTAN UCA KANITLI (05.09.2026): yanlış sır **404** · doğru sır ama
env'siz `{"atlandi":"KIMLIK"}` (görünür kaçış) · Halil Vercel'e
N11_APP_KEY/N11_APP_SECRET ekleyip redeploy etti → uç GERÇEK çekim koştu:
`{"kip":"YAZIM","apiPaket":4,"iptalPaket":1,"cakisanAtlandi":3,
"yazilan":0,"saleOnce":7871,"saleSonra":7871}`. N11 artık bilgisayardan
bağımsız 10 dakikada bir çekiliyor (TY ile aynı workflow).
⏭ AÇIK: ② çok-adet kanıtı gelince kova açılır; ③ N11 hakediş/kesinti
uçları (komisyon faturası) ileride.

---

## 🔶 K165 — HB SİPARİŞ İÇE AKTARMA YAZILDI · 04.09.2026 · [KOŞTU — SIT]

> **Halil:** _"başla"_ (HB çekimi, TY disiplininin kopyası).

**ÖLÇÜLMÜŞ EŞLEME (2 test siparişi — 1 ve 2 adetli):**
- `unitPrice` KESİN BİRİM (2 adetlide totalPrice 200 / unitPrice 100 —
  ayırt edici kanıt; TY'nin "price bölme" faciası burada DOĞMADAN kapandı).
- Damgalar zone'suz İSTANBUL yereli (kanıt: 13:12Z'de oluşturulan sipariş
  "16:12" damgalı) → `hbAni` +03:00 ile UTC'ye çevirir; soldAt GERÇEK AN
  (K163) → onay kuyruğu saat süzgecinden kendiliğinden geçer.
- `commissionRate` ayrı ORAN alanı; 0 = kanal belgesi AYNEN, null =
  ChannelSku'dan doldur (bugünkü 11569147554 RULE_MISSING dersi yapısal).
- Kalem düzeyi dönüş → orderNumber gruplaması; Cancelled kalem YAZILMAZ
  (iptal anı uydurulmaz); packageNumber Open'da boş → shipmentCode BOŞ.
- Test siparişi oluşturma: `oms-stub-external-sit` POST (doküman arşiv+ayna
  kopyasından söküldü; salt-rakam OrderNumber şart). Scratchpad aracı —
  repoya GİRMEDİ (istemci GET-only kalır).

**DİSİPLİN:** --yaz kilidi · çakışmada atla · StockMovement ÜRETMEZ (K164
kuyruğu düşürür) · importKaynak "hb-enumerasyon" (YENİ değer, doğum beyanı
burada) · AuditLog `HB_SIPARIS_ICE_AKTARMA` · bekçi-kilidi kapısı (K162-②)
· `api:dogrula` YAZICI beyannamesi (bekçisi: ice-aktarma:dogrula).
**Hesap ayrımı:** SIT merchantId → "Hepsiburada — Test (SIT)" hesabı
(yalnız TEST ortamında otomatik; CANLIDA OLUŞTURMAZ, kırmızı durur — canlı
kimlik elle bağlanır. AXCALI externalId 7000222505 karışamaz).

**Bekçi:** +11 ölçüt (değer testleri: hbAni/hbKomisyonOrani; desenler
kullanım-bloklu). 3 mutasyon 3 doğru ölçütte kırmızı: adete bölen ·
UTC sayan · stok yazan. Önizleme SIT'te koştu: 2 sipariş dürüstçe
"kod kataloğumuzda yok" kovasında (HB'nin test ürünleri defterde yok).

⛔ **KARAR (Halil, 07.09.2026): (b) — DEFTERE TEST KAYDI GİRİLMEYECEK.**
Prova canlıya geçiş gününde **gerçek katalogla** kendiliğinden olacak.
Gerekçe: K155 hassasiyeti — "liste satışların fiziki sayımıdır"; deftere test
ürünü + test alımı sokup sonra temizlemek, temizlenmiş sayılsa bile iz bırakır
ve sayımın dayanağını bulandırır. **Bu kalem yeniden açılmaz.**

~~⏭ AÇIK — HALİL KARARI BEKLİYOR: SIT uçtan-uca provası (çekim→kuyruk→onay)~~
için deftere TEST ÜRÜNÜ + küçük test alımı girmek gerekir (sonra
iptal/pasifle temizlenir) — YA DA prova canlıya geçişte gerçek katalogla
kendiliğinden olur. Defter temizliği kararı Halil'in (K155 hassasiyeti).
⏭ CANLI GEÇİŞ GÜNÜ: HEPSIBURADA_ORTAM=CANLI + canlı anahtarlar + AXCALI
HB hesabının externalId kontrolü + 5-dk rutine HB koşumu eklenmesi.

─── ② SIT ZORUNLU TEST ZİNCİRLERİ KOŞULDU · 05.09.2026 · [KOŞTU — kanıtlı]

**LİSTELEME ✓ (04.09):** envanter XML yükleme `a4b48bc3-8291-4ed3-921c-8166e332fd78`
"Done" · fiyat/stok değişimi doğrulandı (110/9) · deactivate→salable=false ·
activate→true.

**SİPARİŞ ✓ (05.09):** oluştur (0527495047 · 0527557173) → listele →
paketle 201 (`5000125574`) → paket listele → **boz** 200 → **böl** (2 adetli
kalemden 1 adetlik `5000125575`; defter teyidi: siparişte kalan adet 1) →
**fatura linki** `PUT /packages/…/packagenumber/{no}/invoice` 204 (uç,
linkin ContentType'ını KENDİSİ doğruluyor — pdf/html şart) → **iptal**
`POST /lineitems/…/id/{lineItemId}/cancelbymerchant?reason=` 200 (sipariş
listeden düştü) · kargo takip alanları paket kaydında (trackingInfoCode/Url).
⭐ **Oto-paketleme ayarı GEREKMEDİ** — paketleme metodunu biz çağırıyoruz;
Halil'den bekleyen "açtım" kalemi KAPANDI (daha güçlü kanıt: metod bizim).

**KATALOG ✓ (05.09):** kategori listesi · kategori attribute · import →
**trackingId `c22d1260-1543-42cd-af1c-84980ac340b6`** (verilen 3 test
barkodu, tüm zorunlu alanlar; ilk koşum `3b09e4ce-a2eb-470c-86fc-a83ae24cfa3d`)
· status sorgulama ✓. Fastlisting DTO da söküldü (merchant/merchantSku/
barcode|hbSku/productName → trackingId `bd694116…`).

⚠ **ÖLÇÜLEN İKİ SIT KUSURU (bizim entegrasyonun değil, ortamın):**
① Görsel indirici hiçbir hosta erişemiyor — HB'nin KENDİ CDN'inden ölçülmüş
552×552 görsel dahil 5 ayrı host "boyut(250x250) ya da erişim problemi"
aldı; ürünler "Ürün Bilgileri Eksik"te kalıyor (SSS zaten "SIT'te ürün
ilerlemez, normaldir" diyor). ② Dokümanın verdiği 3 test barkodu SIT'in
HB-ürün deposunda YOK — fastlisting ölçtü: "HB product not found by
barcode". "Eşleşen" bu yüzden üretilemiyor; `approve-prematch` /
`reject-prematch` uçları bulundu (var: 500, 404 değil) ama PRE_MATCHED
ürün olmadan koşamaz. Bu ikisi ticket'ta HB'ye not edilir.

✅ **TICKET AÇILDI (Halil, 05.09.2026)** — HB canlı onayı bekleniyor
(doküman: entegratör yetkilendirme ~2 saat sürebilir; onay gelince
`HEPSIBURADA_ORTAM=CANLI` tek satır).
⏭ ~~HALİL — TICKET (canlıya geçişin kapısı):~~ Canlı Merchant Panel →
Yardım Merkezi → Talepler → "API Entegrasyon Teknik Destek" → tür
**"API Entegratör yetkilendirme işlemleri"** → mesaja: trackingid
`c22d1260-1543-42cd-af1c-84980ac340b6`, entegrasyon modeli **API**
(webhook kullanılmıyor), listeleme+sipariş zincirlerinin koşulduğu.
Kanıt logları scratchpad: hb-katalog-kanit.log · hb-siparis-kanit.log ·
hb-listeleme-kanit.log.

### ─── ② CANLIDA HİÇ KOŞMAMIŞ — İKİ TIKANMA · 07.09.2026

> **Halil:** _"Hepsiburada'daki siparişleri elimle girdim, 4132853379 ve
> 4423830471 bunlar API'den gelmedi."_

⛔ **VE HAKLIYDI.** Ben `/orders` ucunun `totalCount 0`'ını _"işlem bekleyen
sipariş yok"_ diye okumuştum; o cümle ölçüm değil YORUMDU. Panelde 4
gönderime hazır + 12 kargoda duruyordu.

**① HESAP ÇÖZÜMÜ — İKİ GÖVDE, İKİ FARKLI ALAN (kapatıldı)**

    listeleme yazıcısı  → apiHesapKimligi   ✓ çalışıyordu
    sipariş içe aktarma → externalId        ⛔ HİÇ eşleşmedi

CANLI'da `externalId` = `7000222505` (rapor numarası), API'nin Mağaza ID'si
36 karakterlik AYRI kimlik. Betik "HESAP YOK" deyip **ilk adımda duruyordu** —
yani içe aktarma canlıda **bir kez bile koşmamış.** Aynı soruya iki cevap
veren iki gövde, birinin bozukluğunu ötekinin sağlığıyla gizledi.
⭐ Çözüm ORTAK GÖVDEDE: `src/lib/kanal-hesabi-hb.ts`, iki çağıran da oradan.
Önizleme artık `kanal hesabı : AXCALI` diyor ve uçtan uca koşuyor.

**② UÇ ÖLÇÜMÜ — 16 SİPARİŞ NEREDE (salt okuma)**

    /packages?offset&limit          4 kayıt · status Open    = "Gönderime hazır 4" ✓
    /packages/{id}/shipped         12 kayıt · totalCount 12  = "Kargoda 12"        ✓
    /packages/{id}/delivered                 totalCount 69   = geçmiş teslimler
    /orders  (12 durum denendi)     0                        ← betiğin baktığı yer

⛔ **`?status=` PARAMETRESİ YOK SAYILIYOR** — 12 farklı değer için `/packages`
hep AYNI 4 kaydı döndürdü. Durum filtresi query değil **YOL**. Buna güvenen
bir kod sessizce hep aynı kümeyi çeker ve "durum süzdüm" sanırdı.

⛔ **VE İKİ UÇ AYNI ŞEKLİ DÖNMÜYOR:** `Open` paketi TAM kayıt (kalemler,
tutarlar, komisyon); `shipped`/`delivered` **ince ve PascalCase**
(`Id · Barcode · PackageNumber · OrderNumber · DeliveredDate`) — **tutar
YOK.** Yani sipariş `Open`dan çıktıktan sonra tutarları o uçtan alınamaz.
⏭ Çekim tasarımının ilk kısıtı budur (③'te çözülecek).

**③ GELİR ALANI — KANALIN KENDİ ÖDEME KAYDIYLA SEÇİLDİ**

API tek kalemde İKİ taban veriyor ve ikisi de "makul" görünüyor:

    merchantTotalPrice  6.399,00   liste (defterimizde duran)
    unitHBDiscount      1.400,63
    totalPrice          4.998,37   müşterinin ödediği (6399 − 1400,63)
    commission            831,87   = 6399 × %13   (4998,37 × %13 = 649,79)

⭐ **AYIRT EDİCİ KANIT HAKEDİŞTEN GELDİ (129 sipariş):**

    hakediş SIPARIS_TUTARI ↔ defterdeki ciro:  eşit 40 · KÜÇÜK 88 · BÜYÜK 0
    komisyon ↔ SIPARIS_TUTARI × oran:          tutan 0 · komisyon DAHA BÜYÜK 127

⛔ **BURADA VERDİĞİM HÜKÜM YANLIŞTI — VE ESKİ GEREKÇE SİLİNMİYOR.**

> _(çürütülen hüküm, 07.09.2026)_ "HB ödemeyi müşterinin ödediği taban
> üstünden yapar; defterdeki ciro YÜKSEK. Gelir alanı `totalPrice`,
> komisyon `commission`dan aynen. Yan bulgu: indirimli 88 satışta ciro
> liste fiyatıyla duruyor — ayrı düzeltme kalemi."

**NİYE ÇÜRÜDÜ:** kıyası `SIPARIS_TUTARI` **TEK BAŞINA** üstüne kurdum. Oysa
AYNI ölçümün kod dağılımında `KAMPANYA` **POZİTİF ₺49.695,18** ile duruyordu
ve onu hesaba katmadım. Eksik olan gözlem değil, **gözlemin bir parçasıydı.**

⭐ **HALİL BEYANI + HB PANELİ MEKANİZMAYI VERDİ (07.09.2026):**

    Listeleme fiyatı    6.399,00   ← bizim satışa çıkardığımız tutar
    Hepsiburada indirimi 1.400,63  ← HB'nin müşteriye yaptığı indirim
    Satış fiyatı        4.998,37   = 6.399,00 − 1.400,63
    Hepsiburada komisyonu 998,24   = 831,87 × 1,20 (API KDV HARİÇ, panel DAHİL)

HB indirimi (1.400,63) kendi komisyonundan (998,24) **BÜYÜK** → aradaki
**402,39**'u BİZE ödüyor. Kasa: `4.998,37 + 402,39 = 5.400,76 = 6.399,00 −
998,24` — kuruşuna. Hakedişte bu, `KAMPANYA` satırı olarak görünüyor.

⭐ **ÖLÇÜM (135 sipariş, salt okuma):**

    ciro = SIPARIS_TUTARI               43   (indirimsiz)
    ciro = SIPARIS_TUTARI + KAMPANYA    86   ← mekanizma birebir tuttu
    hiçbiri tutmadı                      6   Σ kalan ₺1.028,83

**GEÇERLİ HÜKÜM:** gelir tabanı **listeleme fiyatıdır** ve **defterdeki ciro
DOĞRUDUR.** Komisyon da doğru: motor `oran × ciro` hesaplıyor
(`%13 × 6.399 = 831,87`) ve HB kuralı gereği üstüne %20 KDV ekliyor
(`998,24`) — panelle birebir.
⛔ İçe aktarmanın gelir alanı **`totalPrice + totalHBDiscount`**
(= `merchantTotalPrice − totalMerchantDiscount`). Yalın `totalPrice`
kullanılsaydı HB'nin karşıladığı indirim ciromuzdan **düşerdi**;
yalın `merchantTotalPrice` ise BİZİM yaptığımız indirimi de gelir sayardı.
⏭ `totalMerchantDiscount > 0` vakası henüz görülmedi — ③'te ölçülür.

⚠ **AÇIK KALAN KÜÇÜK SORU (iş açılmadı):** 6 siparişte formül tutmadı,
Σ **₺1.028,83**. Dördünde `KAMPANYA` satırı HİÇ yok (`4282663277` ·
`4702310503` · `4006304001` · `4636037047`), ikisinde kuruş artığı
(−0,02 · −0,99). Kampanya satırı başka bir hakediş dönemine düşmüş olabilir
— **hüküm verilmedi**, ölçüldü ve yazıldı.

⭐ **K-HB-İNDİRİM KAPANDI — DÜZELTİLECEK BİR ŞEY YOK.** Kalem bir düzeltme
işi olarak açılmıştı; ölçüm onu ELEDİ. _(Anayasa: "imkânsız görünen değer
önce doğrulanır — düzeltilmez"; burada doğrulama HATA demedi, kaydın DOĞRU
olduğunu söyledi.)_

### ─── ③ ÇEKİM YOLU KURULDU — 16/16 SİPARİŞ GÖRÜNÜYOR · 07.09.2026

    PAKET UÇLARI → açık 4 · kargoda +12 · toplam 16 sipariş   ← panelle BİREBİR
    ÇAKIŞTI → ATLANDI (ezme YOK)   15
      ├─ aynı kanal (beklenen)     15   ← Halil'in elle girdikleri
      └─ ÇAPRAZ KANAL               0
    YAZILABİLİR                     1   → 4777369510 · Packaged · birim gelir 3.385,00

⭐ **ÇAKIŞMA SINAVI GEÇTİ:** `4132853379` · `4423830471` · `4318708967` üçü de
kanalda VAR, defterde VAR → ATLANDI. Ezme yok.
⚠ **`4318938967` diye bir kayıt YOK — YANLIŞ OKUYAN BENDİM** (ekran
görüntüsünden). Defterdeki doğru numara `4318708967` ve Halil'in verdiği
numaraydı. _(Anayasa: "kimlik varken dizeyle aranmaz" — ben ekrandan okudum.)_

**ATLA KÜRESEL KALDI, SINIF EKLENDİ.** Anahtarı "kanal + sipariş no"ya
daraltmak istenmişti; şema onu kaldırmıyor — `Sale.code` **global `@unique`**
ve daraltılsaydı aday elemede geçer, `INSERT` kısıta çarpardı (TY'nin
26.08.2026 tuzağı). Bunun yerine çakışma İKİ CİNSE ayrıldı: *aynı kanal*
beklenen, *çapraz kanal* ise o HB siparişinin deftere **hiç yazılamayacağı**
anlamına gelir — ekranda yüksek sesle yazar ve **parti kimliğiyle ize** geçer.

    ice-aktarma:dogrula   354/354
    MUTASYON               13/13   iki yönlü (⑤ "yanlış yanma" dahil)

⛔ **`?status=` PARAMETRESİ BEKÇİYE BAĞLANDI** — uç onu yok sayıyor; kullanan
kod "durum süzdüm" sanır ve hep aynı kümeyi çeker. Ayrım yalnız YOLDA.

### ─── ④ İLK CANLI OTOMATİK İÇE AKTARMA · 07.09.2026 · [KOŞTU]

> **Halil onayı:** _"yazılsın"_ — tek sipariş `4777369510`.

    ANLIK GÖRÜNTÜ → KURU KOŞUM → YAZIM → BİT BİT KIYAS

    saleToplam        7905 → 7906   ✓ kurunun öngördüğü +1
    hbSaleToplam      3312 → 3313   ✓
    stockMovement    14850 → 14850  ✓ oynamadı (K164 — tasarım)
    saleFee          34872 → 34872  ✓ oynamadı
    NET-1 / NET-2 toplamı           ✓ İKİSİ DE kuruşuna aynı
    durum  CALCULATED 7875→7875 · RULE_MISSING 2→2 · null 28→29 (yalnız yeni kayıt)

    KALEM  axcali1714 · adet 1 · birim 3.385,00 · KDV 20 · komisyon oranı 10
           kupon sınavı ✓ 3.385,00 (liste) — 3.370 DEĞİL, 3.400 DEĞİL
           komisyon: 3.385,00 × %10 = 338,50 → ×1,20 = 406,20  (panelle birebir)
    iz     hb-20260907164510 · yazılan 1 · hata 0 · çapraz çakışma 0
    geri alma ölçütü: `importBatch` — liste değil, YENİDEN HESAPLANABİLİR

⭐ **CANLI EKRAN BAĞIMSIZ TEYİT ETTİ (Halil, 16:39):** toplam satış
`8.016 → 8.017` · ciro `22.369.227,13 → 22.372.612,13` = **tam +3.385,00** ·
NET-2 toplamı **hiç oynamadı** ve kutu _"1 satışın kârı hesaplanamadı — toplama
girmedi"_ diyor. Satır onay kuyruğunda `Onayla` düğmesiyle duruyor.

⛔ **SINIR — STOK/NET BAĞI BU TURDA SINANMADI.** İçe aktarma `StockMovement`
YAZMAZ; bağı K164 onay kuyruğu kurar. `profitStatus null` · `SaleFee 0` beklenen
hâldir, kusur değil. **Sınav, Halil `4777369510`'u onayladığında koşar** —
FIFO'dan doğru parti + NET `CALCULATED` orada sınanır.
_(Anayasa: "tetiklenemeyen yol geçmiş sayılmaz" — bu iki madde AÇIK yazılıyor.)_

⭐ **TETİKLENEMEZ YOL KAPANDI:** HB sipariş içe aktarması 04.09'dan beri
"canlıda hiç koşmadı" hâlindeydi ve Halil siparişleri elle giriyordu. Artık
uçtan uca koştu, gerçek bir siparişi gerçek rakamlarla yazdı.

⏭ **KUPON KAPISI — TARİHLİ BEKLEYİŞ: ~11.10.2026.** `4777369510` hakedişe
düştüğünde `SIPARIS_TUTARI + KAMPANYA` listenin (3.385,00) **15 TL altına
iniyor mu** bakılacak. İnerse takip kuponu gerçek bir gider ve `SaleFee`
yazımı açılır; inmezse kupon vitrin gösterimidir ve kalem kapanır.
_(HB ödeme vadesi ölçüldü: teslimden ~34 gün.)_

⚠ **SATICI İNDİRİMİ — GELİRE GİRMEDİ, SAYILDI (16 kalemin 12'sinde var).**
Ölçüm (`4777369510`): komisyon `338,50 ÷ (3.147,00 + 237,996) = %10,0000`
kayıtlı oranla TAM; satıcı indirimi (15,00) eklenirse %9,9559 ✗. Yani indirim
ne `unitPrice`ta ne komisyon tabanında, hakediş kodlarında da karşılığı yok.
⏭ **K-HB-PAZARLAMA olarak ayrı açılıyor** (aşağıda).

---

## 🔶 K162 — CANLI SİPARİŞ AKIŞI: ÇEKİM 30 DK'YA İNDİ + ONAY KUYRUĞU ÖNERİSİ · 04.09.2026 · [KISMEN KOŞTU]

> **Halil (04.09 sabahı, canlı LEGO siparişi üstünden):** çekilen sipariş
> kargolanacaklarda yok, stok düşmemiş, paketleme "KARGOYA VERİLMİŞ" diyor.
> Önerisi: _"düzenlenecek sipariş sekmesine düşer, maliyet seçilince
> onaylanır ve kargolanacak sekmesine dahil olur — pazaryerlerindeki gibi."_

**ÖLÇÜLEN KÖKLER:**
- `KARGO_BEKLEYEN` = `shippedAt: null` **ve `importKaynak: null`** — K49
  gerekçesi TARİHSEL içe aktarma içindi; canlı API siparişi de aynı dışlamaya
  takılıyor _(ilke, kapsamı dışına uygulanınca hatayı korur)_.
- Paketleme mesajı YANLIŞ TEŞHİS: satışta `shippedAt=NULL` ölçüldü; sipariş
  "kargoya verilmiş" değil "kapsam dışı". _(Metin, sahip olmadığı anlamı
  iddia etmez.)_
- Panel "ALIM KAYDI YOK" satırı LEGO'ya ait DEĞİL (LEGO varyantı
  `OYU-LG-598P-01`: 23 alım kaydı, ledger stok 6) — başka satışın.
- enumerasyon kaynaklı 440 satışın **425'i shippedAt boş** → kuyruk ölçütü
  bunları ayırmadan kurulamaz (K49: kapatılamayan madde üretir).
- Sabah koşumu yeni siparişi getirmedi çünkü sipariş sonradan düştü; rutin
  GÜNLÜKTÜ.

**KOŞAN KISIM (bugün):**
- Yeni sipariş elle dar pencereli yazımla alındı (7853→7854 ✓ sayım tuttu).
- **`Selliora TY Sik Cekim`** görevi kuruldu: 30 dk'da bir, dar pencere
  (`scripts/ty-sik-cekim.cmd`, ASCII+CRLF). ⚠ Kaçış bozulması bu turda ÜÇ
  araçta yaşandı — python unicode kaçışı, printf'in BEL'e çevirdiği dizi,
  ve JSON katmanının çift ters bölüyü teke indirmesi; dosya chr(92) ile
  kuruldu ve baytları `cat -A` ile doğrulandı. Duman testi: cikis=0,
  "yazılan 0" (çakışmada atla — idempotentlik canlıda bir kez daha görüldü).
  Günlük 08:00 geniş tarama (60 gün) yedek olarak KALDI.
- Kurulum/kaldırma: PowerShell Register-ScheduledTask / Unregister-ScheduledTask,
  görev adı "Selliora TY Sik Cekim" (komut yoruma değil buraya yazılır).

─── ② ÇEKİM 5 DAKİKAYA İNDİ + CANLI-YAZIM KAPISI (04.09.2026, Halil:
"zamanı kısaltmamız lazım" + "kontrolü yap"). Webhook yeteneği bugün YOK
(TY/HB webhook'u internete açık imzalı alıcı uç ister — Faz 4 kalemi);
aralık 30 dk → **5 dk** yapıldı (koşum 7 sn, idempotent).
⚠ SIKLIK BİR RİSKİ ÖNE ÇIKARDI VE KAPANDI: harness hedef listesi ile
çekimin import zinciri KESİŞİYOR (`varyant-arama-kurali.ts`) — tur
sırasında koşan çekim mutant kuralla siparişi yanlış varyanta
bağlayabilirdi. Kapı: kilit CANLIYKEN çekim ATLANIR (çıkış 0, sebep
yazılır). Ölçüt ORTAK gövdede `scripts/bekci-kilit.ts` (bekçi + çekim
aynı bayatlık kuralını okur — iki yerde iki ölçüt olmaz).
Kanıtlar: iki yönlü mutasyon (kapıyı öldüren 257/259 · körelten 258/259,
ikisi de KENDİ ölçütünde kırmızı) · uçtan uca canlı-kilit koşumu ATLANDI/
kilitsiz normal · bit-bit geri alma. Görevler yeniden AÇIK.
⚠ Rozet eşiği (26 saat) BEKLİYOR: 5 dk periyoda göre eşik, makinenin
açık kalma düzenine bağlı — gece kapalıysa 1 saatlik eşik her sabah
yalancı kırmızı yakar. Halil'in düzeni öğrenilince türetilecek.

─── ③ OPERASYON KLONU (04.09.2026, Halil: "daha efektif bir yolu yok mu").
② kapısının bedeli ölçüldü: 11568452783 siparişi tur penceresine denk
geldi ve 12+ dk bekledi. Yapısal çözüm: çekim görevleri artık
`Desktop/axcali-operasyon` KLONUNDAN koşuyor — GitHub'a push'lanmış
(bekçiden geçmiş) kod; geliştirme ağacındaki tur/mutasyon pencereleri
çekimi ETKİLEMEZ, bekleme penceresi KALKTI. Her koşum: git pull --ff-only
(düşerse bayat-ama-doğrulanmış kodla devam) + .env.canli ana kopyadan
tazelenir (tek kaynak). Ana ağaçtaki ② kapısı elle koşumlar için savunma
derinliği olarak DURUYOR.
⚠ KLON BAKIMI: package-lock/şema değiştiren push'tan sonra klonda
`npm ci` gerekir (postinstall prisma generate'i koşuyor) — unutulursa
çekim logu kırmızı yazar (sessiz düşmez). Duman: görev klondan koştu,
cikis=0; bekleyen sipariş klondan yazıldı (7854→7855 ✓).

✔ ONAY KUYRUĞU PAKETİ — Halil onayladı (_"onay kuyruğunu yap"_) → **K164'te KURULDU.** Plan şuydu:
① "Onay bekleyen sipariş" kutusu (ölçüt: importKaynak dolu + stok bağı yok
   + iptal yok + CANLI AKIŞ — tarihsel 425 ayrımı için TY paket geçmişinden
   gerçek Shipped anı okunabilir mi ÖLÇÜLECEK; okunuyorsa geriye dönük
   `shippedAt` doldurma ayrı onaylı yazım olur);
② Onay ekranı: FIFO maliyet önerisi → onayla → StockMovement yazılır →
   NET hesaplanır;
③ `KARGO_BEKLEYEN` evrimi: bağ kurulmuş içe aktarılan satış kümeye GİRER
   (ölçüt alan doluluğu değil OLAYIN İZİ: çıkış hareketi);
④ Paketleme yanlış teşhisi düzelir ("içe aktarıldı, onay bekliyor" ayrı
   mesaj); ⑤ rozet eşiği 26 saat → yeni periyottan türetilir.

---

## 🔶 K160 — HB SİPARİŞ ÇEKİM İSKELETİ (ÖNİZLEME-YALNIZ) · 04.09.2026 · [KOŞTU]

> **Halil:** _"onay veriyorum"_ (HB sipariş çekim iskeleti, TY kopyası).

**KURULAN — üç dosya:**
- `scripts/hb/istemci.ts` — ORTAK gövde (kimlik · Basic auth · User-Agent=
  developer · `-sit` ortam anahtarı · `apiGet` fiilsiz imza · offset
  sayfalaması). _TY dersi "tek gövde, iki okuyucu" doğuştan uygulandı._
- `scripts/canli-hb-saglik.ts` istemciye bağlandı (kendi `fetch`i kalktı —
  içinde artık hiçbir HTTP fiili geçmiyor, `api:dogrula` ölçütü).
- `scripts/canli-hb-ice-aktar.ts` — **YAZIM YOLU TANIMSIZ, BİLEREK.**
  TY'de alan adları ölçülerek bağlanmıştı (`commission` 564/564, tahmin
  `commissionRate` 0/564); HB SIT'inde sipariş verisi YOK → eşleme
  ölçülemez → yazım açılmaz. Betiğin işi: çekim + İLK kaydın alan ADLARINI
  raporlamak (değer basılmaz) + sayfalama kanıtı.

**ÖLÇÜLENLER (SIT, 04.09.2026):**

    sipariş zarfı   totalCount VAR (0 ✓) · paket zarfı: beyan YOK
    listing         30 kayıt · 3 tur (limit 10) · beyan totalCount=30 ✓
    ⚠ menzil dışı offset **404 dönüyor** (boş dizi DEĞİL) — 404 bu uçta
      iki anlamlı; sonlanma bu yüzden totalCount'a bağlandı, 404'e değil
      _(iki okumayla uyumlu işarete hüküm bağlanmaz)_

**BEKÇİ KAPSAMI GENİŞLEDİ:** `api:dogrula` yalnız TY izlerini tanıyordu —
sağlık betiğinin _"bu bekçi beni tarıyor"_ iddiası BOŞTU. İzler listeye
döndü (`apigw.trendyol.com` + `hepsiburada.com` · `ty/istemci` +
`hb/istemci`); üç HB dosyası üç ölçütte taranıyor. Mutasyonla kanıtlandı:
`hb/istemci.ts`e `method: "POST"` → **çıkış 1** (2 kontrol kırmızı);
bit-bit geri alındı, temiz koşum 0.

⏭ AÇILIŞ ŞARTI (yazım yolu): SIT'te test siparişi doğduğunda (HB "Sipariş
Entegrasyonu" test adımları) alan adları ①/② çıktısıyla ölçülür; yazım
TY disipliniyle (önce sayım · çakışmada atla · importBatch · AuditLog ·
ikinci koşum 0) AYRI pakette açılır.

---

## 🔶 K154 — V2 BAZ DOSYALARI: SATIŞ HATTI KAPANDI · İADE/TAZMİN SIRADA · 03.09.2026 · [KISMEN KOŞTU]

> **Halil:** _"Bu verdiklerim son veriler ve AXcali için BAZ sayılmalı;
> stok hariç bütün düzeltmeleri bu verilere göre yap."_ Üç dosya, md5'li:
> `Satislar_V2` `3872cefd…` · `iade_v2` `62eab900…` · `tanzim_v2` `0c325a5a…`
> J/L/M/N/O kolonları da baz: alış · komisyon oranı/tutarı · diğer · KARGO.

### ⭐ SATIŞ HATTI — V2 ↔ DEFTER MUTABIK

    dosya 5.892 sipariş → zaten defterde 5.998 satır · YENI GIREN 13 · ₺36.241
    ters yön: defterde olup V2'de olmayan resmî dönem satışı = yalnız
    BUGÜNÜN 5 API satışı (dosya onlardan önce kaydedilmiş) → çelişki YOK
    maliyet: 13/13 yazıldı (parti dosya-maliyet-v2-20260903) · kâr tazelendi

### ⭐ İKİ MOTOR DÜZELTMESİ (bekçili + mutasyon kanıtlı)

1. **TR metin tarihi:** `"13.08.2025"` yazılmış 8 hücre `OKUNAMADI`
   düşüyordu → tarih kapısına GG.AA.YYYY dalı (taşma korumalı: 31.02
   KAYMAZ, yıl kapıları aynen işler). +4 ölçüt · 2 mutasyon kırmızı ✓
2. **copSku sırası:** "rakamsız SKU = çöp" kontrolü eşleştirmeden ÖNCE
   koşuyordu ve TANIMLI harf-SKU'ları atıyordu (`MTTEFOPTIGRILL` kayıtlıydı,
   satışı 4 kez çöp sayıldı). Sıra düzeltildi: önce eşleştir.

⭐ Halil'in tarih beyanları uygulandı: `11094348152` → 30.03.2026 ·
`11560868627` → 02.09.2026 (API'den zaten girmiş çıktı) — mini dosya +
TEK MOTOR ile. `9548963835` → 11.10.2024: **Halil kararıyla DIŞARIDA**
(resmî sınır öncesi).

### ⏭ HALİL'E MİKRO LİSTE (satış hattının kalanı)

    ① KANAL ÇELİŞKİSİ 8 satır (₺28.510): satır 81 · 1622 · 1715 · 2525 ·
      2781 · 4522 · 4805 · 4885 — etiket TY/HB derken numara öteki kanalın
      biçiminde. PAZAR YERI hücresi mi yanlış, numara mı?
    ② DEPO (elden satış) 9 satır (₺31.349): sipariş no yerine BARKOD
      taşıyorlar (elden satışın numarası yok) ve KDV/stopaj sorusu açık:
      elden satışta stopaj yok — KDV işliyor mu? Cevaba göre kapı açılır.
    ③ Karaca satır 5271: kod hücresi hâlâ boş.

### ⭐ ② İADELER YAZILDI — TARİHSEL KİPLE · 03.09.2026

Motora `stokYazilmaz` kipi eklendi (**5 mutasyon kırmızı kanıtlı**, iade
bekçisi 94→102): para tarafı TAM işler (ciro geri · komisyon geri ·
maliyet geri · stopaj/ödeme gideri iadesi · KDV düzeltmesi), stok HİÇ
oynamaz — 27.08 sayımı son söz. Değişim/yanlış-ürün bu kipte YASAK;
gerekçe zorunlu ve Return.note'a damgalı. İkinci motor AÇILMADI.

    yazılan 199/199 · hata 0 · Return 18 → 217 ✓
    STOK HAREKETİ: 0 ✓  (betik kendisi ölçüyor, 0 değilse kırmızı)
    ⭐ MOTORUN YAZDIĞI NET-2 ETKİSİ: −₺62.052,42
    tarih: 195 V1 "Geldiği Tarih" · 4 satış tarihine geri düşüş (beyanlı)
    kargo: 195 siparişte V1'den (KDV dahil kabul, beyanlı)
    dönem kapısı: GEC_GIRILEN_KAYIT ısrarıyla, iz bırakarak

⚠ **ÖNİZLEME −₺113.378 DEMİŞTİ, MOTOR −₺62.052 YAZDI** — fark sessiz
geçilmedi: önizleme kaba üç terimdi (−ciro+komisyon+maliyet); motor
stopaj/ödeme gideri iadelerini, KDV düzeltmesini ve kargo giderini de
taşıyor. Bağlayıcı rakam MOTORUN; önizleme "yaklaşık" beyanlıydı.

Dışarıda (gerekçeli): `4634137503` sayım SONRASI geliş → stoklu ayrı tur ·
`4775170966` çok kalemli satışta kalem eşleşmedi (Halil'e) · 13 zaten
kayıtlı ✓ · 1 iptalli ✓.

### ⭐ ③ KESİNTİ DOĞRULAMASI + KARGO DOLDURMA · 03.09.2026

**KOMİSYON — V2 İLE MUTABIK.** İlk ölçümde ×2,000 çıktı ve **benim
hatamdı**: `sale.fees` ile `items.fees` AYNI kayıtları veriyor (7.942
kalemin 7.942'si `saleItemId` dolu), iki yoldan toplayınca ikiye
katlanmış. _(Anayasa: "iki okumayla da uyumlu gözlem hiçbirini kanıtlamaz"
— ×2'nin bu kadar düzgün olması işaretti.)_ Tek yoldan: p25–p95 **tam
1,000** · 4.911 kuruşuna tutan · 958'de küçük fark (×0,995–1,020, net
−₺56.165) → haftalık oran değişimi izi, AYRI KALEM.

**KARGO TABANI ÖLÇÜLDÜ:** defter ÷ dosya = **tam 0,833 = 1/1,20** —
defter KDV hariç (bilinen), dosya KDV dahil. Uyuşmazlık DEĞİL.

**KARGO DOLDURMA (canli-kargo-v2-yaz, V2 md5 kilidi):**

    yazılan 602/602 · hata 0 · resmî dönem kargolu satış → 5.880
    dosya ₺69.967,37 (dahil) → deftere ₺58.305,63 (hariç, ÷1,20 ölçülü)
    TY 425 · HB 125 · AMZN 52 · firma kolonu yok → cargoCarrierId null (beyanlı)
    kâr tazeleme motorla · geri alma ölçütü: dosya değeri ÷1,20 kuruş eşleşmesi

### ⭐ ④ HALİL'İN ÜÇ CEVABI UYGULANDI + KOMİSYON DÜZELTMESİ · 03.09.2026

**KOMİSYON:** 655/655 yazıldı, hata 0 — HB Ağu–Ara 2025'in KDV'siz
kalmış komisyonları V2 DAHİL değerine çekildi (+₺53.845 komisyon).
304 desen-dışı satır `raporlar/komisyon-v2-halile.csv`te bekliyor.

**HALİL CEVAP ① "Numara geçerli":** 8 kanal-çelişkili satırın PAZAR YERİ
etiketi numaradan türetildi (mini dosya + TEK motor): 8 satış girdi,
maliyet 7/7 (₺15.009) · kargo 8/8. Karaca (cevap ③ `8683650186700` —
varyant ZATEN tanımlıydı: `axcali2182`) aynı turda girdi.

**HALİL CEVAP ② "Elden satışta KDV işlemez":** DEPO 9 satış
`canli-elden-satis-yaz` ile yazıldı (₺31.349 ciro): `code=null` (elden
satışın sipariş numarası yoktur — kapı notu), `vatRate=0` snapshot,
komisyon 0, stopaj yok (kanal kural kümesi boş, ölçüldü), maliyet J
kolonundan çiftle (net stok 0 ✓). Aktarmanın DEPO kapısı YERİNDE duruyor
— kapının iki gerekçesi bu betikte çözüldü, genel yol hâlâ kapalı.

**İADE ARTIKLARI:** `4634137503` yazıldı (NET-2 −₺171,13 · stok 0) —
meğer sayım SONRASI değilmiş: V1 hücresi `31.12.20.25` YAZIM HATALI ve
metin kıyası onu yanlış kovaya atmıştı; gerçek geliş 31.12.2025, beyanla
düzeltildi. ⭐ Ardından 199 iadenin occurredAt aralığı ölçüldü:
2025-08-15 → 2026-07-28, aralık dışı 0 — bozuk tarih sızmamış.

    resmî dönem artık: kargolu satış 5.888 · iade kaydı 218

### ⏭ SIRADA (V2 baz mandası — kalanlar)

- **TAZMİN 13 — HALİL'İN İKİ CEVABINI BEKLİYOR:** ① tahsil edilen tutar
  hangi kolon ([10] liste mi, KALAN mı)? ② tahsilat KDV'li mi?
  Ölçüldü: `Compensation` modülü yalnız ALACAK takibi — tahsilat NET'e
  HİÇBİR yerden girmiyor; doğru yol iade motoruna tahsilat satırı +
  13 iadenin kalemlerini HASARLI'ya çevirmek (maliyet geri gelmez).
- **KOMİSYON 958 FARKI** (net −₺56.165): kanal/oran kırılımı ölçülecek;
  dosya baz ama fark sistematik mi tekil mi anlaşılmadan yazılmaz.
- **İADE ARTIĞI:** `4634137503` (sayım sonrası, stoklu tur) ·
  `4775170966` (çok kalemli, kalem sorusu Halil'e).

---

## 📌 K153 — RESMİ ÖLÇÜM SINIRI: 01.08.2025 · KULLANICI KARARI 03.09.2026 · [KARAR]

> **Halil:** _"tamam, tüm official ölçümüzü 2025 Ağustos ayının başından
> itibaren alalım."_

### ⭐ SINIR VERİDEN ÇIKTI, UYDURULMADI

Kodsuz satış satırlarının (B sütunu `trendyol`/`hepsiburada`, kod yok) ay
dağılımı ölçüldü:

    2024-06 → 2025-07   1.604 satir · ~₺3,4M   ← karisik donem
    2025-08                 2 satir             ← VERI BURADA DUZELIYOR
    2026                    3 tek satir         ← elle duzeltilecek

⚠ Haziran–Temmuz 2024'ün 111 satırında sipariş numarası da yok — hiçbir
yöntemle giremezler.

### KARARIN ANLAMI

- **Ağustos 2025'ten bugüne rakamlar RESMİDİR** — satışlar defterle
  %99,7 kuruşuna mutabık (K152 sonrası).
- **Öncesi KISMİDİR ve öyle beyan edilir:** kodlu olan her eski satış
  girdi ve DOĞRU (silinmez, dursun); kodsuz ₺3,4M dosyada var, deftere
  bağlanamaz. _Rakam kaybolmadı, kayda geçti._
- **Ad eşleştirmesiyle zorla bağlama YAPILMADI** — gerekçe: benzer ad
  aynı kimlik değildir; yanlış bağ doğru ürünün kâr geçmişini kirletir.
  **Yanlış veri, eksik veriden tehlikelidir.**

### ⭐ STOK TARAFI ÖLÇÜLDÜ — HALİL'İN BEYANI %99,94 DOĞRU

> **Halil:** _"Stok kısmı sorunsuz çünkü 2025 Ağustos'tan önce giren
> hiçbir aktif stok yok."_

Ölçüldü (03.09.2026): 01.08.2025 öncesine damgalı **1.700 partinin
1.699'u tamamen tükenmiş.** Tek istisna, beyanlı:

    axcali2523 · Imaginext DC Batglider · parti 15.03.2025 · kalan 1 · ₺689

Yani aktif stoğun tamamı (bir adet hariç) resmî dönemin malı — sınır
stok tarafında da temiz.

### ⏭ AÇIK UÇLAR

1. **3 tek satır** Halil'de: Karaca (satır 9525, sip 11359141121) +
   2026-02 (₺9.100) + 2026-03 (₺9.984) — kod yazılınca resmî dönem %100.
2. Halil bugünkü satışlarla güncel satış dosyası + **temiz alış listesi**
   verecek (alış listesinde İADE KOLONU kalmalı).
3. Pazaryeri iade listeleri bekleniyor (K: iade şişkinliği ~₺118K).

⚠ **AÇILIŞ ŞARTI:** Halil eski kütleyi (2024-06→2025-07 kodsuz) elle
eşleştirmek isterse bu kalem yeniden açılır; öneri listesi çıkarılmıştı.

---

## 🚨 K147 — DÖRT ŞÜPHELİ ALIM FATURAYLA SINANDI · 03.09.2026 · [ÜÇÜ KAPANDI · KARIŞMA ÖLÇÜLDÜ]

K145'in bulduğu dört "kardeş parti sapması" Halil'in faturalarıyla teker
teker sınandı. **Dördünden yalnız biri gerçek fiyat hatasıydı** — ve
beşincisi, hiç beklenmeyen bir kusur çıktı.

| # | alım | ölçüm | FATURA NE DEDİ | sonuç |
|---|---|---|---|---|
| ① | `ALM-HB-260216-03` | 14,21× | x2 · ₺1.598 → birim **₺799** | ✅ **DÜZELTİLDİ** (K146) |
| ② | `ALM-HB-260427-07` | 2,00× | **₺1.500 DOĞRU** — Halil alış hesabını düzeltmiş | ✅ **KAPANDI, hata yok** |
| ③ | `ALM-BI-260814-01/02` | 1,84× | ⛔ **SAHTE POZİTİF** — `-01` İPTALLİ | ✅ **KAPANDI, ölçüt düzeltildi** |
| ④ | `ALM-AMZ-260101-07` | 3,11× | ⛔ fiyat değil **ÜRÜN KARIŞMASI** | 📏 **ÖLÇÜLDÜ — 2 hasar** |

### ⛔ ③ SAHTE POZİTİF — TARAMAM İPTALLİ ALIMI ELEMİYORDU

    ALM-BI-260814-01   ₺1.111,00   ⛔ İPTAL
    ALM-BI-260814-02   ₺2.048,00   ✓ teslim alındı

Ortada fiyat farkı YOK; iptal edilmiş bir kayıt var. Halil ekranda gördü:
_"böyle bir alım bulamadım, test olabilir mi."_
_(Anayasa: "kayıp abartısı, kayıp küçültmesi kadar yanlıştır — bir kayıp
rakamı yazarken sorulur: bu sayının içinde KAYBETMEYEN kayıt var mı?")_

⭐ **ÇARE GEÇİCİ BETİK DEĞİL, KALICI ÖLÇÜT:** ilk tarama tek seferlik bir
betikteydi ve kusuru onunla birlikte kayboldu.
`npm run canli:kardes-parti-sapmasi` yazıldı —
`status notIn [CANCELLED, DRAFT]`, gruplama tedarikçiyi de içeriyor,
dağılım HER KOŞUMDA basılıyor ve **eşiğin hâlâ gedikte olduğu ölçülüyor**.

### 🚨 ④ `ALM-AMZ-260101-07` — FİYAT HATASI DEĞİL, ÜRÜN KARIŞMASI

Halil Amazon faturasını gönderdi: sipariş `406-5483511-3513154` ·
LEGO Çiçekli Pikap 31172 · **5 adet × ₺1.399 = ₺6.995** (Genel Toplamla
birebir). Ve haklı olarak sordu: _"benim listemde doğru, sen nasıl yanlış
çektin kaynaktan?"_

⭐ **ÇEKMEDİM — KAYNAKTA GERÇEKTEN ₺450,35 VAR.** `Alımlar.xlsx` üç satırda
o fiyatı taşıyor (539 · 542 · 546) ve o satırlar **BAŞKA BİR ÜRÜN**:

    Ürün Adı : LEGO Marvel Iron Man Hulkbuster Thanos'a Karşı 76263
    Fiyatı   : 450,35    Adet: 5    Toplam: 2.251,75
    Barkod   : 5702017419794 / 5702017835990

Çiçekli Pikap dosyada **11 satırda geçiyor ve hepsi 1399**.
01.01.2026'da Amazon'dan **dört ayrı ürün** alınmış:

    Hulkbuster 76263        450,35   3 satır
    Çiçekli Pikap 31172   1.399,00   2 satır
    Porsche 911 GT3 RS    1.160,95   2 satır
    Cookplus Pamuk Şeker  2.073,99   1 satır

⛔ **AMA SİSTEMDE `-03` · `-05` · `-07` ÜÇÜ DE `axcali2110` (Çiçekli
Pikap).** Yani içe aktarma **Hulkbuster satırını Çiçekli Pikap varyantına
bağlamış.**

⛔ **VE BU YÜZDEN FİYAT DÜZELTİLMEDİ.** ₺1.399 yazsaydım ortaya
_"1.399'a alınmış bir Çiçekli Pikap"_ çıkardı; oysa o siparişte Hulkbuster
alınmış. Yanlış kaydı **doğru görünen** bir kayda çevirmek olurdu.
_(Anayasa: "imkânsız görünen değer önce doğrulanır — düzeltilmez"; burada
doğrulama fiyatı değil ÜRÜNÜ çürüttü.)_

### ✅ ÖLÇÜLDÜ · 03.09.2026 — İÇE AKTARMA DOĞRU, KAYNAK DOSYA YANLIŞ

⭐ **KORKULAN ŞEY ÇIKMADI.** 01.01.2026'nın **yedi alımından altısı doğru**
eşleşmiş. İçe aktarma **BARKODLA** eşleştiriyor ve doğrusu da o.

    -01  402-7378419-2515516  axcali2280  brk 5702017419794  Hulkbuster    ✓
    -03  402-2789363-4803560  axcali2110  brk 5702017835990  Çiçekli Pikap ✓
    -04  406-1628311-8913918  axcali2280  brk 5702017419794  Hulkbuster    ✓
    -05  406-5483511-3513154  axcali2110  brk 5702017835990  Çiçekli Pikap ✓
    -07  sipariş no BOŞ       axcali2110  brk 5702017835990  ⛔ KARIŞIK

⛔ **HATA TEK HÜCREDE:** `Alımlar.xlsx` satır **546**'nın ürün adı
_"LEGO Marvel Iron Man Hulkbuster 76263"_ ama **barkodu Çiçekli
Pikap'ınki** (`5702017835990`). Aynı ürünün öteki beş satırı
(330 · 331 · 338 · 539 · 542) doğru barkodu taşıyor (`5702017419794`).
İçe aktarma barkoda güvendi ve **doğru davrandı.**

### 📏 KAPSAM ÖLÇÜLDÜ — 7 ÇELİŞKİ, AMA YALNIZ 2 GERÇEK HASAR

Ölçüt: **aynı ürün adı, birden çok barkod** (880 farklı ürün adı tarandı).
Liste: `raporlar/barkod-celiskisi.csv`

| ürün | çoğunluk | azınlık | sistemde ne oldu |
|---|---|---|---|
| LEGO Hulkbuster 76263 | 5 satır | **1** | ⛔ `axcali2110`'a (Çiçekli Pikap) bağlandı |
| Karaca Maestrochef Stella | 1 | **1** | ⛔ `axcali2093`'e (**Dreame ROBOT SÜPÜRGE**) bağlandı |
| Stanley IceFlow | 2 | 1 | ✓ `axcali3015` (Lilac) — ayrı renk, MEŞRU görünüyor |
| Korbell Çöp Kovası | 11 | 4 | ⚠ İKİ barkodun da varyantı YOK |
| Grundig HD 6481 | 8 | 1 | ⚠ azınlık barkodun varyantı yok |
| JBL Charge6 | 2 | 1 | ⚠ azınlık barkodun varyantı yok |
| Anker Soundcore C40i | 1 | 1 | ⚠ birinin varyantı yok |

⛔ **İKİNCİ HASAR YENİ BULUNDU — `ALM-HB-260107-05`:**

    axcali2093 · Dreame Robot Süpürge D9 Max · 3 alım
       07.01.2026  ALM-HB-260107-05  x2 · ₺4.299,00   ⛔ bu Karaca MİKSER satırı
       09.01.2026  ALM-HB-260109-03  x1 · ₺7.499,00   ✓
       09.01.2026  ALM-HB-260109-04  x1 · ₺7.499,00   ✓

Robot süpürgenin öteki iki alımı ₺7.499; ₺4.299 mikserin fiyatı. Gerçek
Maestrochef varyantı (`axcali3104`) sistemde AYRI duruyor.

⚠ **VE 109 BARKOD BİRDEN ÇOK AD TAŞIYOR — AMA ÇOĞU MASUM:** aynı ürünün
farklı yazılışı (_"Philips OneBlade 2'li Yedek Bıçak"_ ↔ _"QP220/51"_).
Bu yön hasar üretmiyor; barkod aynıysa varyant da aynı.

### ⏭ HALİL'E — HANGİ BARKOD DOĞRU

⛔ **HİÇBİR ŞEY YAZILMADI.** İki hasarın düzeltilmesi için önce hangi
barkodun doğru olduğu söylenmeli; sonra o alımlar doğru varyanta taşınır.
⚠ Taşıma basit bir fiyat düzeltmesi DEĞİL: alım kalemi + parti hareketi +
o partiden yemiş çıkışlar birlikte gider (K146'daki üç yer kuralı).

⏭ **AYRI KALEM:** barkodu hiç eşleşmeyen satırlar (Korbell 15 satır dahil)
sisteme girmiş mi, girdiyse nasıl eşleşmiş — bugün açılmadı.
⛔ "Ölçülemedi" ile "temiz" AYNI ŞEY DEĞİLDİR ve öyle yazıyor.

---

## 🔵 K141 — `CALCULATED` EKSİK MALİYETİ SÖYLEMİYOR · 03.09.2026 · [ÜST ÖLÇÜT KOŞTU · kargo rozeti açık]

Kullanıcı CSV'de gördü: kargosuz satışların `durum` sütunu **CALCULATED**.

⛔ `CALCULATED` = **"motor çalıştı"**, "her maliyet hesaba girdi" DEĞİL.
Kargo `null` iken de motor sonuç üretir. Şemada `NO_COST` · `RULE_MISSING`
· `CURRENCY_MISMATCH` var; **eksik KARGO için durum YOK** — kargosuz satış
kargolu satıştan ekranda ayırt edilemiyor.

⚠ Uyarı merkezinde de kural yok: 13 kuraldan hiçbiri ciro 0'ı ya da
"zarar cirodan büyük"ü yakalamıyor. `11265267349` üç ağdan da geçti.

### ✅ ÖLÇÜLDÜ VE YAZILDI · 03.09.2026 [KOD KOŞTU]

⛔ **ÖNCE KÜME ÖLÇÜLDÜ — VE İKİ ÖNERİDEN BİRİ DÜŞTÜ.**

    ① ciro 0 olan satış        : **0**    ← küme BOŞ, kural yazılmadı
    ② |zarar| > ciro olan satış : **2**    ← GERÇEK, ve sebebi bulundu
    ③ kargosuz ama CALCULATED   : 19       ← K75'in kalıntısıyla aynı 19

`ciroSifir` için kural AÇILMADI: tek vakası `11265267349`'du ve onarıldı.
Bugün tetiklenmeyen bir desen için kutu açmak, kutunun tamamına olan
güveni harcar. _(Anayasa: "kaydetme kararı tüketicisi doğduğunda verilir".)_

### ⭐ ② KULLANICI HAKLIYDI — VE SEBEP YAPISALDI

Kullanıcı zararına satış listesine bakıp demişti: _"iadenin olmadığı
ürünlerde bu kadar zarar yapmak anlamsız. Bir hesap hatası var."_

    11015495705 · axcali1805 · ciro ₺1.789 · maliyet ₺7.641,50  (%427)
    11015821765 · axcali1805 · ciro ₺1.789 · maliyet ₺7.641,50  (%427)
    "Fresh Kitchen Paslanmaz Çelik 12/15 Cm 2'li Şef Bıçağı"

⭐ **VE AYKIRILIK ZAMANDA DEĞİL, KARDEŞLERİNDE** — aynı varyantın AYNI GÜN
aynı tedarikçiden girilmiş dört partisi var:

    16.02.2026  ALM-HB-260216-01     ₺537,62
    16.02.2026  ALM-HB-260216-03   ₺7.641,50   ← 13 KAT
    16.02.2026  ALM-HB-260216-04     ₺562,47
    16.02.2026  ALM-HB-260216-05     ₺612,47

Yani anayasadaki _"zaman içindeki fiyat farkı şüphe üretmez"_ kuralının
KAPSAMI DIŞINDA: kıyas aynı gün, aynı tedarikçi, aynı varyant.

### ⛔ VE UYARI MERKEZİ TEK YÖNLÜ KURULMUŞTU

`veri-supheli.ts`in iki ölçütü de maliyetin **ÇOK DÜŞÜK** olmasını
arıyordu — çünkü doğdukları vaka (OneBlade `₺27,16`) öyleydi. Maliyetin
**ÇOK YÜKSEK** olması için ölçüt **YOKTU** ve o yön serbest kaldı.
_(Anayasa: "iki yön ayrı sınanır" — orada mutasyon, burada UYARININ
kendisi.)_

### ⭐ EŞİK UYDURULMADI — DAĞILIM ÖLÇÜLDÜ, GEDİĞİNE KONDU

MALİYET / CİRO · **n=5982** iptalsiz kalem · 03.09.2026

    p50 %67,9 · p90 %80,8 · p95 %84,1 · p99 %89,2   ← GÖVDE
    102 · 107 · 107 · 107 · 109 · 114 · 116          ← MEŞRU zararına satış
    148                                              ← tek vaka
    ────────────── GEDİK ──────────────
    427 · 427                                        ← axcali1805

⚠ **`%100` EŞİK OLAMAZDI:** zararına satmak meşrudur ve 8 kalem tam orada;
eşik oraya konsaydı dokuzu da ilk gün yanlış alarm verirdi. Eşik gövdenin
bittiği yere değil **gediğe** kondu: **%200**.
⭐ `SUPHELI_VERIM = 2.0` ile aynı çarpan — _"sattığının iki katını
ödemişsin"_ iş kararı değil, veri hatasıdır.

    veri-supheli.ts  2 → 3 ölçüt   ·   uyari:dogrula  245 → 252

⭐ **TEK GÖVDE, İKİ TÜKETİCİ:** `supheSebepleri` hem çan sayısını hem
`/satislar?veri=supheli` listesini besliyor — üçüncü sebep ikisine birden
aktı, ayrışma imkânsız.

✓ **6/6 mutasyon kırmızı** — iki yön ayrı: yanlış susma (ölçütü kaldır ·
eşiği %500'e çek · karşılaştırmayı ters çevir) ve yanlış yanma (eşiği
%120'ye çek · `ciro > 0` kapısını kaldır · ölçüm kaydını bozarak eşik
kapısını körleştir).

### ⏭ AÇIK KALAN — BEYAN

· ⚠ **BU İKİ VAKA UYARIYA DÜŞMEZ:** `SUPHE_PENCERESI_GUN = 90` ve satışlar
  04.03.2026. Ölçüt GELECEĞİ korur; geçmişteki 10 kalem (pay >%100) tek
  seferlik araç işi.
· ⛔ **VE ₺7.641,50 DÜZELTİLMEDİ.** Uyarı bir hüküm değil DAVETTİR; rakam
  gerçek de olabilir. Bağımsız kaynak: `ALM-HB-260216-03` alımının HB
  sipariş geçmişi. _(OneBlade `₺27,16` de imkânsız görünmüştü ve hediye
  kuponuyla alındığı için GERÇEKTİ.)_
· ⏭ **EKSİK KARGO ROZETİ HÂLÂ AÇIK:** `CALCULATED` "motor çalıştı" demek,
  "her maliyet girdi" değil. 19 satış kargosuz ve ekranda kargolu olandan
  ayırt edilemiyor. Bu ayrı bir iş; bugün açılmadı.

─── ② **30.09.2026 — KARGO ROZETİ YAZILDI (kullanıcı onayı «Hadi yap») · [KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR]**
📏 Ölçüldü (canlı, salt okuma): kârı `CALCULATED`, sipariş düzeyinde KARGO kesintisi YOK → **1.319 satış**; 1.307'si 2024–2025 içe aktarımı (kargo bilgisi yok, düzeltilemez, geçmişe kargo uydurulmaz), 12'si güncel (taşıyıcı seçilmemiş; seçilince tahmin dolar). **Çana KONMADI** (kapatılamayan madde).
· Tek ölçüt `KARGO_DUSULMEMIS` (`kargo-kaynagi.ts`) — detay ekranındaki `kargoKesintiDurumu` ile aynı kural.
· `/satislar?kar=kargosuz` süzgeci + kâr rakamının yanında «kargo düşülmedi» rozeti (masaüstü + telefon).
· Panel ve Rapor: «N satışın kârı kargo düşülmeden hesaplandı» — sayı listenin süzgeç gövdesiyle (`satisKosulu`) AYNI parametrelerle sayılıyor, bağlantı dönemi taşıyor (panel varsayılan «Bugün», liste «tüm zamanlar» — pencere açıkça taşınmasa ayrışırdı). Yalnız `satis.kar.gor`.
· Bekçi `suzgec:dogrula` +16 (152) · mutasyon `kargosuz-mutasyon:kontrol` 9/9.
**Halil testi (01.10 ölçümüyle):** ① Panel «Bugün» → NET kutularının üstünde «1 satışın kârı kargo düşülmeden…» → tıkla → satış listesi 1 kayıt, kâr rakamının yanında «kargo düşülmedi». ② Panelde «Son 30 gün» → **10** · «Son 3 ay» → **12**; tıklayınca liste aynı sayıyı gösterir. ③ Satışlar → Kâr süzgeci «Kargo düşülmeden hesaplananlar», dönem yok → **1.319**. ④ Rapor «Bu ay» → aynı not, sayı **1**. ⑤ Sayılar gün geçtikçe değişir (taşıyıcı seçildikçe düşer) — önemli olan not ile listenin aynı sayı olması. ✅ **HALİL TESTİ GEÇTİ 01.10.2026** — kullanıcı altı adımın hepsini «ok» dedi (panel Bugün/30 gün/3 ay, süzgeç 1.319, rapor, telefon rozeti).

---

## ✅ K136c — SAĞLAM ADET ÖLÇÜM YOLU · 02.09.2026 · [ÖLÇÜLDÜ · YAZIM YOK]

Araç: `npm run canli:iade-adet-olcum` — salt okuma, yazma bayrağı YOK.

### ⚠ ÖNCE BİR AYRIM: ŞARTNAME İKİ SORUYU TEK ADLA ANIYOR

    (A) İADE ADEDİ   — kaç birim geri geldi?   → quantity
    (B) SAĞLAM ADET  — kaçı rafa girdi?        → soundQuantity

Adım ①③ (A)'yı, adım ④ (B)'yi ölçer. K136a'daki ₺21.948'lik yayılım
**(B)'den** geliyordu; ikisi karıştırılırsa "adet çözüldü" denip asıl
soru açık kalır.

### ⭐ ① ADET EKSENİ NEREDEYSE BOŞ ÇIKTI

    adet=1 kalem (belirsizlik YOK) : 119
    ⛔ adet>1 kalem (BELİRSİZ)      :   1   → 11399165160 (axcali1649×2)
    ⛔ ₺ yayılımı                   : 1.721,50

**120 kalemin 119'u tek adet.** Bu eksen pratikte sorun değil.

### ⭐ ② CLAIMS YAPISI — HİPOTEZ AYIRT EDİCİ KANITLA DESTEKLENDİ

`claimItems` içinde adet/quantity alanı **YOK** — ama her `claimItem`
kendi `orderLineItemId`sini taşıyor. Hipotez: _adet = kabul edilmiş
claimItem sayısı._

    kabul kalem = satış adedi   : 112
    ⭐ kabul kalem < satış adedi :   2   10863545466(1/2) · 11265267349(1/2)
    ⛔ kabul kalem > satış adedi :   0

⭐ **KISMİ İADE GÖRÜLÜYOR** → hipotez desteklendi. Hepsi eşit çıksaydı
sınanamazdı ("her satıra bir kalem" de aynı sonucu verirdi). Ve "fazla"
sıfır — satılandan çok iade yok, yani imkânsız durum üretmiyor.

### ⛔ ③ EKSTRE ÇAPRAZI BOŞ — VE BU "TEMİZ" DEĞİL

    ekstrede IADE_TUTARI olan sipariş: 0/114

Bu yol **veri olmadığı için** cevap vermiyor; "fark yok" DEĞİL, "bakacak
şey yok". Eski siparişlerin ekstresi sisteme hiç girmemiş.

### ⭐ ④b BEDAVA KANIT — SAYIM 7 VARYANTI ZATEN ÇÖZDÜ

    ⭐ sayım fazlası iade adedini TAM açıklıyor :  7
    ⚠ sayılmış ama açıklamıyor                 : 12
    ⚠ hiç sayılmamış (ÖLÇÜLEMEZ, 'yok' DEĞİL)  : 78
    → Halil'in ELLE sayması gereken varyant    : 90   (97 değil)

K136a'daki 4/4 deseninin aynısı. Elle sayım listesi buradan **7 kısaldı**.

### 📋 ④ HEDEFLİ SAYIM LİSTESİ

    97 FARKLI varyant  ·  raf: 86 DEPO · 6 OFİS · 5 (raf yok)
    kabul edilen kalemlerin sebep sınıfı:
      17  TESLİM EDİLMEDİ  → mal hiç açılmadı, SAĞLAM dönmesi beklenir
      91  müşteri vazgeçmesi → hasar iddiası YOK
      11  ⛔ HASAR İMALI (kusurlu/analiz/eksik parça) → BAKILMALI

⚠ Sebep kodu hasarı **söylemiyor**, ihtimalini gösteriyor. Hüküm değil,
baktırma sebebi.

### ⛔ ⑤ KARARIN BEDELİ ÖLÇÜLDÜ — VE SAYMAYA DEĞER

    KARARIN BEDELİ: ₺226.250,98   (sağlam=0 ↔ sağlam=tamamı)
    ✓ tüm siparişlerin maliyeti biliniyor

90 varyant elle saymak ciddi bir iş; **ne kazandıracağı yazılmadan
"sayılsın" demek bedeli bilinmeyen bir işi emretmek olurdu.** Rakam
konunca karar kolay: ₺226K'lık bir ayrım için 90 varyant sayılır.

### ✅ ⑧ MUTABAKAT — SORU KAPANDI · [HALİL BEYANI 03.09.2026]

> **Halil:** _"Bu konuda mutabakata vardığımızı, sayım yapılan tarih
> itibarıyla bir problemin olmadığını yaz sisteme."_

⭐ **KAYIT:** **27.08.2026 sayımı ve 29.08'de yazılan 181 `COUNT_CORRECTION`
ile stok mutabakatı SAĞLANMIŞTIR.** O tarih itibarıyla defter ile fiziki
raf arasında **problem YOKTUR.**

**KANIT — ÖLÇÜLDÜ 03.09.2026, tek satırda:**

    sayım listesindeki rafta malı olan 11 varyantın
    ⭐ 11'inde BUGÜNKÜ raf adedi = SAYILAN adet     (ayrışan 0)

Defter rafa uyuyor. Dolayısıyla **sağlam adet tavanı 89/89'unda SIFIR** ve
açık kalan karar **₺0**. 114 TY iadesi yazılacaksa `soundQuantity = 0` ile
yazılır; stok defterine hiçbir şey eklenmez ve **mutabakat olduğu gibi
ayakta kalır.**

### ⛔ VE ÜÇÜNCÜ HATAM BURADAYDI — EN İNCESİ

_"Sayım fazlası"_ diye gösterdiğim rakamı şöyle hesaplamıştım:

    fazla = sayılanAdet − defter(27.08 gün sonuna kadar)

Ama düzeltmeler **29.08 tarihli** — yani bu toplamın **DIŞINDA** kalıyorlar.
Gösterdiğim "fazla" boş kapasite değil, **K83'te 181 hareketle deftere
ÇOKTAN YAZILMIŞ düzeltmenin kendisiydi.** Aynı rakamı iki kez saydım.

⚠ **VE ÜÇÜNÜN DE KÖKÜ AYNI:** elimdeki mutabakatı OKUMADAN üstüne yeni bir
soru kurdum. K83 panoda duruyordu ve _"fiziki varlık esastır · sayım SON
SÖZ"_ diye yazıyordu.
_(Anayasa: "fiziksel sayım son sözdür" · "kaydetme kararı tüketicisi
doğduğunda verilir" — burada tüketici zaten doğmuş ve KARAR VERİLMİŞTİ.)_

⛔ **BU KALEM YENİDEN AÇILMAZ.** Sağlam adet sorusu için yeni bir sayım,
yeni bir liste ya da yeni bir karar İSTENMEZ. Açılış şartı: 27.08 sonrası
yapılacak YENİ bir fiziksel sayım.

### ⛔ ⑦ SAYIM FÖYÜ GERİ ÇEKİLDİ · 03.09.2026 — KULLANICI DURDURDU

_Halil: "bu nedir. sana sayım sırasında zaten kesin sayım sonuçlarını
verdim."_ **HAKLIYDI.**

⛔ **89 VARYANTLIK ELLE SAYIM LİSTESİ VAR OLMAYAN BİR İŞ İSTİYORDU.**

    89 varyantın →  rafta MALI OLAN   : **11**   ₺28.556,81
                    rafta MALI OLMAYAN: **78**   ₺171.577,59

**78'inin rafında bugün hiçbir şey yok** — sayılacak bir şey de yok. Ve
rafta malı olan **11'in HEPSİ 27.08 sayımında zaten sayılmış** (11/11).
Yani sayım, bu işin sayılabilir kısmını **eksiksiz** kapsamış.

⭐ **HATA ÖLÇÜT SEÇİMİNDEYDİ.** Liste kurulurken şu soruldu:
_"sayım fazlası iade adedini TAM açıklıyor mu"_ (`fazla === iade`). Ama
**"rafta sayılacak bir şey var mı"** HİÇ SORULMADI. Ölçüt doğruydu,
kapsamı yanlıştı — ve sonuç, operatöre boş rafa baktıran bir liste oldu.
_(Anayasa: "kural doğru mu değil, KURAL TESLİM EDİLEBİLİR Mİ".)_

### 📏 SAYIMIN GERÇEK KAPSAMI — ÖLÇÜLDÜ

    27.08.2026 · iki sayım, ikisi de TUM_STOK
      467 satır · adedi GİRİLMİŞ 231 varyant · BOŞ 236 satır
      bugün stoğu > 0 olan 233 varyantın **212'si sayılmış (%91)**
      ⭐ `sayılanAdet = 0` girilmiş satır: **0**

Yani boş satır _"sayılmadı"_ değil, büyük olasılıkla **"rafta yok"** demek —
sayım özensiz değildi, kapsamı stoklu mala odaklıydı.
⚠ Ama sistem ikisini AYIRT EDEMİYOR (`null` ile `0` aynı görünüyor);
bu ayrı bir kalem ve bugün açılmadı.

### ⛔ VE YENİ BİR SAYIM DA ÇÖZMEZ — ÖLÇÜLDÜ

    89 varyantta "satılan > alınan" olan: **0**
       satılan = alınan : 83   ·   satılan < alınan : 6

Defterde iade malının geri geldiğine dair **hiçbir aritmetik iz yok.**
Rafta olmayan malı saymak da, defteri yeniden toplamak da aynı cevabı
verir: **bilinmiyor.**

⏭ **GERİYE İKİ YOL KALDI, İKİSİ DE KARAR — ÖLÇÜM DEĞİL:**
① pazaryerinin kendi kaydından sağlam adedi çekmek (TY claims / HB) ·
② sebep sınıfına göre politika (teslim edilmedi → sağlam · hasar imalı →
  değil · gerisi → ?).

⚠ **VE 11 VARYANTIN SAYIM SONUCU YORUMLANIRKEN DİKKAT:** `fazla > iade`
iade malının geri geldiğini **KANITLAMAZ** — fazla başka sebeplerden de
gelebilir. Föy bunu _"uyumlu"_ diye yazıyor, _"kanıtlandı"_ diye değil.
_(Anayasa: "iki okumayla da uyumlu bir gözlem, hiçbirini kanıtlamaz".)_

### ⛔ ⑥ SAYIM FÖYÜ — GEÇERSİZ, ⑦'DE GERİ ÇEKİLDİ (kayıt için duruyor)

_Halil şartnamesi: "90 varyant ₺ etkisine göre sıralı, %80 eşiği
işaretli, raf sırasına dizili — PDF/ekran."_

⚠ **ŞARTNAME İKİ SIRALAMA İSTİYOR VE İKİSİ ÇELİŞİYOR.** Çözüm birini
seçmek değil, ikisini **farklı işe koşmak**: ₺ etkisi hangi satırların
sayılmaya değdiğini belirler (%80 kesimi, işaretlenir) · raf sırası listenin
DİZİLİŞİdir. ₺'ye göre dizilseydi Halil aynı rafa beş kez giderdi.

⚠ **VE RAKAM PANODAKİNDEN FARKLI ÇIKTI — SESSİZCE DEĞİŞMEDİ:**

    02.09  97 varyant → 7 bedava çözüldü → **90** sayılacak
    03.09  96 varyant → 7 bedava çözüldü → **89** sayılacak   ← GEÇERLİ

Sebep: 02.09'da K136a'nın 8 iadesi yazıldı; iadesi yazılan sipariş hedef
kümeden çıkıyor. _(Anayasa: "donmuş kaynak, akan kaynakla karşılaştırılırken
iki damga yazılır".)_

⛔ **VE BİR ETİKET HATASI YAPTIM — DÜZELTMESİ BURADA DURUYOR.** Commit
mesajına _"89 varyant · ₺222.317,98"_ yazdım. **Yanlış.** İki ayrı rakamı
tek etiketle taşıdım:

    ₺222.317,98   SİPARİŞ bazlı — kararin TAMAMININ bedeli
                  (sayimin BEDAVA çözdüğü 7 varyant DAHİL)
    ₺200.134,41   VARYANT bazlı — **listenin toplamı**, sayılacak 89 kalem
    ₺ 22.183,57   fark = sayımın bedavaya çözdüğü kısım

Betik ikisini zaten AYRI basıyor ve **kapsam karşılaştırması yapıyor**
(ayrışırsa liste yayımlanmaz); hatayı yapan ölçüm değil, rakamı taşıyan
cümleydi. _(Anayasa: "bir sayı etiketiyle taşınır".)_

    ⭐ %80'i ilk **46** varyantta: ₺160.476,34
      kalan 43 varyant                ₺ 39.658,07
    raf: 80 DEPO · 4 OFİS · 5 (raf yok)
    ✓ her varyantın maliyeti biliniyor

**ÇIKTI:** `raporlar/k136c-sayim-listesi.csv` (89 satır, raf sırasında) +
telefonda işaretlenebilir föy (toplam süzgeçle birlikte değişir — İlke #15;
SKU tık-kopyala — İlke #4; dokunma alanı 44px — İlke #8).

⏭ **KARAR HALİL'DE:** ① 89 varyant sayılsın mı, ② yoksa sebep sınıfına
göre politika mı (teslim edilmeyen → sağlam, hasar imalı → sayılsın,
gerisi → ?). ⛔ Yazım bu karardan sonra, AYRI onayla.

---

## ✅ K136b — TY GEÇMİŞ FİZİBİLİTESİ · 02.09.2026 · [ÖLÇÜLDÜ · YAZIM YOK]

_Halil şartnamesi: "TY hakediş GEÇMİŞ çekimi + claims geçmiş ufku, tek
fizibilite raporu (salt okuma, Halil makinesi, A3 içinde)."_
Araç: `npm run canli:ty-gecmis-fizibilite` — salt okuma, yalnız `GET`.

### ⭐ ASIL SAYI: KAPSAMA %99,1

    açık TY siparişi          115
    ⭐ claims'te GÖRÜNEN      114   ciro 317.591,00
    ⛔ claims'te GÖRÜNMEYEN     1   ciro     840,00

**TY yarısı bu boruyla neredeyse TAMAMEN adreslenebilir.** Açığın TY
tarafı ₺319.503,50 idi; claims'in gördüğü ₺317.591 — yani **%99,4'ü.**

⚠ **"GÖRÜNEN" ≠ "YAZILABİLİR".** K136a'da her sipariş için ÜÇ şey
gerekiyordu: sebep · tarih · tür. Claims ilk ikisini veriyor
(`customerClaimItemReason` · `lastModifiedDate`, K136a'da 3/3 beyanla
tuttu). **TÜR henüz ölçülmedi** — açık soru.

### ① CLAIMS UCU

    çekilen 351 · ucun kendi beyanı 351   ✓ TAM
    ufuk (claimDate) 2023-10-04 → 2026-08-28
    farklı sipariş numarası 308

### ② HAKEDİŞ UCU — VE BİR PARAMETRE HATASI

İlk denemede `400` döndü ve ben mesajı **80 karaktere kırptığım için**
sebebi göremedim (`CheApiBusinessException` ile kesiliyordu). Tam cevap:

    "Size değeri 500 ya da 1000 olmalıdır"

⛔ `size=50` geçmiştim. Kırpma olmasaydı ilk turda çözülürdü.
_(Anayasa: "hata mesajını kısaltan her işlem teşhisi kısaltır" — bu ders
bugün ÜÇÜNCÜ kez tetiklendi.)_

Düzeltilince veri aktı — 15 günlük pencerelerle geriye:

    2026-08-18 → 2026-09-02   113 kayıt
    2025-12-21 → 2026-01-05   201 kayıt
    2024-08-28 → 2024-09-12    15 kayıt
    2024-04-30 → 2024-05-15     5 kayıt

⚠ **GİDİLEBİLEN en eski pencere 2024-03-16 — ve bu UCUN sınırı DEĞİL,
döngü tavanım (60 pencere ≈ 2,5 yıl).** Uç daha geriye de veriyor olabilir.
Rapor bunu kendisi yazıyor.
_(Aynı gün ÜÇ kez aynı tuzak: zaman aşımı · alan haritası derinliği · şimdi
döngü tavanı. Üçünde de aracımın sınırı kaynağın yokluğu gibi göründü.)_

📌 **Bizim için yeterli:** Excel listesindeki en eski iade **2024-08**.

### ⚠ YAN BULGU — 58 SİPARİŞ DEFTERDE HİÇ YOK

    (a) claims'te VAR + listede VAR + defterde SATIŞ YOK : 58

Bunlar iade açığı değil, **K56 kovası** (sisteme hiç girilmemiş satışlar).
Ayrı iş; bu boruyla çözülmez çünkü bağlanacak satış kaydı yok.

### ⭐ TÜR SORUSU KAPANDI — HİPOTEZ ÇÜRÜDÜ, CEVAP DAHA İYİ ÇIKTI

Hipotez şuydu: _"claims bir MÜŞTERİ talebidir, talep açan malı almıştır →
hepsi NORMAL."_ **Yanlış.** Sebep kodu dağılımı çürüttü:

    66  DISLIKE · Beğenmedim
    59  WRONGORDER · Yanlış sipariş verdim
    51  DAMAGEDITEM · Kusurlu ürün gönderildi
    44  SMALLSIZE · Bedeni/Ebatı Küçük Geldi
    38  ABANDON · Vazgeçtim
    ⭐ 25  UNDELIVERED · Teslim edilemeyen gönderi
    ⭐  3  CLAIMEDINSHIP · Taşıma Sürecinde İade Edildi
       … 20 farklı kod

⭐ **YANİ TÜR VARSAYILMIYOR, KANALIN KENDİ KODUNDAN OKUNUYOR.** Bu
varsaymaktan kat kat sağlam: K136a'da tür ekstrenin `KARGO_IADE` satırından
türetiliyordu ve TY ekstresinde o satır **hiç yoktu**.

⚠ **VE DEFTER TARAFI HİPOTEZİ SINAYAMADI:** sistemde `UNDELIVERED` iade
**0** — ayrımın öteki yakası yok. "Sınanamadı" ile "doğrulandı" aynı şey
değildir; hipotezi çürüten şey defter değil, kodun kendisi oldu.

### ⭐ 114 SİPARİŞ YAZIMA HAZIR — ÜÇ ALANIN ÜÇÜ DE ÇÖZÜLÜYOR

    'Accepted' talebi OLAN sipariş : 114/114
    hiç 'Accepted' talebi YOK      :   0
    TÜR (sipariş bazında):
        97  NORMAL
        17  UNDELIVERED
         0  ⛔ KARIŞIK

⚠ **DURUM SÜZGECİ ŞART:** 351 talebin 235'i `Accepted`, 70'i `Cancelled`,
53'ü `Rejected`, 1'i `Created`. Reddedilen bir talep **iade değildir** (mal
müşteride kaldı). K136a'da `11409234590`'ın iki talebi vardı ve doğru olan
`Accepted` olandı — o süzgeç orada elle uygulanmıştı, burada ölçüldü.

    sebep  → customerClaimItemReason.code + .name   ✓
    tarih  → lastModifiedDate (K136a'da 3/3 tuttu)  ✓
    tür    → sebep kodundan                          ✓

### ⛔ GERİYE TEK BİLİNMEYEN: SAĞLAM ADET

K136a'da en pahalı karar buydu (8 siparişte ₺21.948 yayılım) ve orada
**fiziksel sayım** çözdü — 4/4 varyantta fazla = iade adedi. **O çapraz
114 siparişte ölçeklenmez:** varyantların çoğu 27.08 sayımına hiç girmedi.

⚠ Ve claims de söylemiyor: `DAMAGEDITEM` (kusurlu gönderdik) ya da
`ANALYSISREQUEST` gibi kodlar malın satılabilir dönüp dönmediğini
belirtmiyor.
⏭ **Toplu yazım açılmadan önce bu ölçülmeli.**

⛔ **YAZIM YOK.** Toplu yazım AYRI onayla.
⛔ **HB yarısı (₺332.252,97) bu boruyla KAPANMIYOR** — A3 kapı kararı **B**.

---

## 🔵 K136 — İADE AÇIĞI KANAL AYRIMI · 02.09.2026 · [ÖLÇÜLDÜ]

> Kullanıcı sordu: _"Bu ciro farkı diğer pazaryerlerinden kaynaklanmış
> olabilir mi? Biliyorsun HB'de ve N11'de de satıyorum, Amazon'da da
> sattım."_ — **Soru meşruydu ve cevabı ölçülmemişti.**

### ⛔ AÇIK 28.08'DEN BERİ KANAL AYRIMI OLMADAN RAPORLANIYORDU

`canli-iade-acigi.ts` içinde `channel` kelimesi **HİÇ geçmiyordu.**
₺694.431 tek bir yığın gibi duruyordu ve hangi pazaryerinden geldiği
sorulmamıştı. _(Anayasa: "kontrol tasarımı, veri kapsamı doğrulanmadan
FARK üretmez".)_

### 📏 ÖLÇÜM — kanal ayrımı eklendi (`npm run canli:iade-acigi`)

    Hepsiburada   115 satır   ₺356.259,97   %52,2
    Trendyol      123 satır   ₺326.197,95   %47,8
    N11 · Amazon        —             —      (açık YOK)

⭐ **BULGU: HB ORANTISIZ.** HB cironun **%35,9**'u ama iade açığının
**%52,2**'si. TY %63,7 ciro ↔ %47,8 açık. Bu, rakam tek yığındayken
görülemezdi.

⚠ N11 (7 satış) ve Amazon (11 satış) küçük ve açık çıkmadı — makul.

### 📏 RAKAM TAZELENDİ (28.08 → 02.09)

    satır   243 → 238      sipariş 238 → 233
    tutar   ₺694.431,92 → ₺682.457,92

⚠ **BU, İADE EDİLEN KALEMLERİN TUTARI** — o satışların tam cirosu
(₺710.189) DEĞİL. İki rakam karıştırılmaz (betiğin kendi uyarısı).
📏 Toplam ciroya oranı: **₺682.458 / ₺17.203.860 = %4,0**

⚠ **SON 30 GÜNDE 0 KAYIT** — açık birikmiş bir geçmiş, BÜYÜMÜYOR.
En yoğun: 2025-10 (23) · 2025-11 (29) · 2025-12 (25) · 2026-01 (23).

### ⭐ KARARA ETKİSİ: K73'ÜN "EKSTRE YOLU" SEÇİMİ GÜÇLENDİ

Açığın **yarısından fazlası HB'de** ve HB'de API yok (kullanıcı kararı
02.09: _"Hepsiburada'nın API'si var ama henüz başlamak istemiyorum"_).
Dolayısıyla **TY `claims` ucu bu açığın ancak %48'ini çözer.**
Ekstre yolu her iki kanalı da kapsıyor — tek yol o.

### ⏭ ÖLÇÜLMEYEN — VE ÖLÇÜLMEDİĞİ YAZILIYOR

**NET-2 etkisi ölçülmedi.** Ciro etkisi ₺682.458 ama kâr etkisi daha
küçük olacak (iade edilen malın maliyeti de geri döndü). Karar için asıl
rakam odur ve **bugün elimizde yok.**

---

## 🔵 K135 — "EKSİK ÖDEME" TEŞHİSİ ÇÜRÜDÜ · 02.09.2026 · [ÖLÇÜLDÜ]

_K134'ten sonra hakediş teyidi ilk kez rakam üretti ve `EKSIK_ODEME 31`
göründü. Ölçüldü — **eksik ödeme DEĞİL.**_

### ⛔ İKİ HİPOTEZ KURULDU, İKİSİ DE ÇÜRÜDÜ

**Hipotez 1 — "pazaryeri eksik ödüyor."** Çürüdü: ölçüm `EKSİK görünen
503 / ölçülebilen 503` verdi, yani **%100**. Hiçbir pazaryeri HER siparişte
eksik ödemez. Bu oran eksik ödemenin değil **TANIM UYUŞMAZLIĞININ**
imzasıdır.

**Hipotez 2 — "komisyon düşülmemiş (K66 deseni)."** Fark/beklenen oranları
komisyon oranlarına benziyordu (%7,3 · %13,5 · %14 · %16) ve K66 tam bu
deseni kaydetmişti. **Ölçüm çürüttü:**

    'soru açık' kümesinin kalemleri : 202
    commissionRate BOŞ olan         : 0   (%0,0)
    profitStatus RULE_MISSING       : 0

⭐ **ORAN BENZERLİĞİ KANIT DEĞİLDİ.** Komisyona benzeyen bir oran başka bir
kesintiden de gelebilir; ayırt edici kanıt `commissionRate` alanıydı ve o
**dolu** çıktı. _(Anayasa: "iki okumayla da uyumlu bir gözlem hiçbirini
kanıtlamaz".)_

### 📏 ÖLÇÜLENLER — `npm run canli:eksik-odeme` (salt okuma)

    eksik görünen 503 · ölçülebilen 503  →  %100

    negatif kalem TAŞIYAN (netleme)   301   toplam −238.263,65
    yalnız POZİTİF kalem (soru açık)  202   toplam − 72.496,52

    fark/beklenen: min %2,7 · p25 %5,6 · ortanca %8,9 · p75 %14,8 · max %84,4

**HAKEDİŞ VERİSİ DEMONSTRE OLARAK KISMİ:**

    SIPARIS_TUTARI    499 kalem      KOMISYON          138 kalem
    KUPON             153            TAHSILAT_BEDELI   138
    KARGO             140            STOPAJ            135

⚠ 499 sipariş satırına karşılık yalnız 138 komisyon satırı. Kesinti
satırları çoğu siparişte **yüklü değil.**

### ⛔ VE AÇIKLAMA UYDURULMADI

Kısmi veri "eksik görünmeyi" açıklıyor **gibi duruyor** ama yön tutmuyor:
eksik olan `KOMISYON` satırları **negatif** ve yüklenselerdi `gerçekleşen`
DAHA DA düşerdi — fark kapanmaz, büyürdü.

> **Yani bugün elimizde: hipotez 1 çürük, hipotez 2 çürük, kısmi veri
> gözlemi yönü tutmuyor. AÇIKLAMA YOK ve olmadığı yazılıyor.**
> _(Anayasa: "bir soruyu kapatmak, yanındakini de kapattığı anlamına
> gelmez" — açıklanmayan yazılır, uydurulmaz.)_

⏭ **SIRADAKİ ÖLÇÜM:** `SIPARIS_TUTARI`nın tabanı. Anayasada bir ölçüm var —
_"11373352181 · price 2074 · komisyon %8,5 → SIPARIS_TUTARI 1897,71 =
2074 − 176,29"_ — yani satır komisyon DÜŞÜLMÜŞ geliyor. Eğer öyleyse
`beklenen`in tabanı ile satırın tabanı farklı ve mesele bir **taban
uyuşmazlığıdır.** Tek satırda göz göze doğrulanabilir.

⛔ **BU ARADA HİÇBİR EKRANDA "EKSİK ÖDEME" RAKAMI GÖSTERİLMEMELİ.**
Doğrulanmamış bir alacak rakamı, 19.08'deki ₺138K sahte paniğinin aynısını
üretir ve rozetin tamamına olan güveni götürür.

---

## 🟠 K119 — YEDEK BORU HATTI · **DARALDI** (çekirdek bağlandı, askı sürüyor)

_K119a 31.08.2026 · K119b 08.09.2026 teslim edildi. Kalan: Blob askısı —
bizim tarafımızdan çözülemez, gece otomasyonu üretimde yedek üretmiyor._

> ⛔ **KALAN KURAL:** gece otomasyonu ÇALIŞMIYOR. Migration ve toplu yazım
> öncesi **`npm run canli:yedek-cekirdek`** koşulur ve YEŞİL olmalıdır.
> ⚠ Komut 08.09'da değişti: eski `canli:yedek-dosya` yalnız HEDEFİ sınıyordu,
> yenisi kullanıcının bastığı düğmeyle aynı ÇEKİRDEĞİ koşuyor ve yazdığını
> GERİ OKUYOR. Salt okuma ölçümler serbest.

### ✅ K119a — YAPILANLAR

**① HEDEF ARAYÜZÜ** (`src/lib/yedek-hedefi.ts`): `yaz · listele · oku · sil`.
İki uygulama — `blobHedefi` (mevcut) ve `dosyaHedefi` (yerel, tarih damgalı).
⚠ **OKU arayüzde ZORUNLU ve bu ölçülmüş bir karar:** 31.08'de yazma da
listeleme de "çalışıyor" görünüyordu; kırılan şey OKUMAYDI.
⛔ **Üretim gövdesine DOKUNULMADI** — `yedekUret`/`yedegiMetneCevir` aynen;
elle alınan yedekle gece yedeği aynı şeyi içermeye devam ediyor.

**② TAM YEDEK ALINDI VE GERİ OKUNDU** — `npm run canli:yedek-dosya`

    boyut          30.864.379 B   (Blob'un son başarılısı 30.770.681 B)
    JSON.parse     BAŞARILI
    StockMovement  yedek 10780 · canlı 10780
    Sale           yedek  5882 · canlı  5882
    Purchase       yedek  1986 · canlı  1986
    ProductVariant yedek  1108 · canlı  1108
    alan alan      5 tuttu · 0 tutmadı

⚠ **DOĞRULAYICI İLK TURDA YANLIŞ YERE BAKTI** ve dördü de `-1` döndü —
**yedek doğruydu**, ben `cozulen.stockMovement` arıyordum; gerçek şekil
`tablolar.StockMovement` ve tablo adları PascalCase. Düzeltildi ve dosyanın
**kendi içindeki** `satirSayilari` beyanı ile dizi uzunluğu da ayrıca
karşılaştırılıyor.
⚠ **İKİNCİ KOPYA (KAS) KURULMADI** — mevcut erişim ölçülmedi, fizibilite
notu: hedef arayüzü hazır olduğu için üçüncü bir uygulama (`sftpHedefi`)
yazmak yalnız `yaz/oku/sil` gövdesi demek; üretim tarafına dokunulmaz.

**④ `deploy:bekci`'YE SONDA EKLENDİ** — "D) YEDEK HEDEFİ — yaz · oku · sil".
Hedef ölüyse tur KIRMIZI ve deploy durur. Mutasyon **3/3 kırmızı**
(okuma bozuk · yazma yok · silme yok).
⚠ **SİLME MUTASYONU İLK TURDA KAÇTI:** sonda `sil()`in döndürdüğü SAYIYA
bakıyordu; silmeyi hiç yapmayıp `1` döndüren kurgu yeşil geçti. Ölçüt
davranışa bağlandı — silmeden sonra **yeniden okunuyor**.

### ✅ K119b — ÇEKİRDEK SOYUTLAMAYA BAĞLANDI + YALANCI YEŞİL KAPATILDI · 08.09.2026 · [KOD KOŞTU]

⛔ **K119a SOYUTLAMAYI KURDU, ÇEKİRDEĞİ ONA BAĞLAMADI — VE HİÇBİR ŞEY
SÖYLEMEDİ.** `yedek-hedefi.ts` yazıldı, iki uygulaması sınandı, `deploy:bekci`
sondası eklendi. Ama **kullanıcının bastığı düğme ile gece cron'unun koştuğu
gövde** (`lib/yedek-yaz.ts`) `put()`u DOĞRUDAN çağırmaya devam ediyordu.
Soyutlamayı yalnız betikler kullanıyordu; depo askıya alınınca üretim yolunun
başka hiçbir çıkışı yoktu.
_(Anayasa: "düzeltme yolu, TÜM okuyuculara ulaştığı ölçülmeden 'var' sayılmaz"
— K119a'da bu ölçüm hiç yapılmamıştı.)_

**① ASKI ÖLÇÜLDÜ — ÇÖZÜLMEMİŞ (08.09.2026, `scripts/k119-blob-olcum.ts`)**

    ① LISTELE       ✓  21 dosya   (ustveri okunuyor — 31.08'deki gibi)
    en yeni         yedek/selliora-2026-08-31.json · 29,35 MB · 8 GUNLUK
    ② duz fetch     403 ⛔   (yedek-hedefi.oku bunu yapiyordu)
    ③ get(private)  403 ⛔   (api/yedek/indir'in kullandigi DOGRU yol)

⚠ **BLOB'DA BUGÜN SIFIR KULLANILABİLİR YEDEK VAR** — dosyalar duruyor, hiçbiri
okunamıyor. Listeleme çalıştığı için pano "yedek var" diyebilirdi.

**② `oku()` ZATEN BOZUKTU — VE BU AYRI BİR ARIZA.** Gövde düz `fetch(url)`
yapıyordu; dosyalar `access:"private"` yazılıyor ve özel bir blob'un URL'sine
jetonsuz `fetch` atmak **tasarım gereği** `403` verir. Yani depo tertemiz
olsaydı BİLE `blobHedefi.oku` okuyamazdı ve hatası "askı" gibi görünürdü.
`get(access:"private")`e çevrildi.
⚠ **ETKİSİ KANITLANMADI:** iki yol da bugün `403` veriyor (depo askıda), ikisi
ayırt edilemiyor. Düzeltme kendi başına doğru; askı kalkmadan "çözüldü"
denemez. _(Anayasa: "tetiklenemeyen yol 'geçti' sayılmaz".)_

**③ ÇEKİRDEK BAĞLANDI** — `yedek-yaz.ts`te `@vercel/blob` importu ve `put()`
YOK; hedef `YedekHedefi` üstünden geliyor ve sınama için enjekte edilebiliyor.

**④ ⭐ YAZMAK YETMEZ: BAŞARI ANCAK GERİ OKUMADAN SONRA İLAN EDİLİYOR.**
`yedegiHedefeYaz()` = **yaz → geri oku → sha256 karşılaştır**. Uzunluk değil
ÖZET: aynı boyutta bozuk bir dosya uzunluk testini geçerdi.
⛔ **`OKUNAMADI` AYRI BİR KOD** — "yazılamadı" ile aynı kefeye konmuyor;
31.08'de yazma çalışıyordu, kırılan okumaydı. Rota `500`, ekran kendi cümlesini
yazıyor (`yedekOkunamadi`): "tekrar deneyin" demek, her denemede yazılıp hiç
okunamayan bir dosya üretirdi.
⛔ **VE ATLAMAK YAPISAL OLARAK İMKÂNSIZ:** `adres` ile `dogrulamaMs` yalnız o
gövdeden çıkıyor — çağrıyı silen mutasyon DERLEMEYİ düşürür. Koruma disipline
değil mekanizmaya bağlı.

**⑤ ⛔ SESSİZ YEREL YEDEK YOK — VE BU MİMAR TALİMATININ DÜZELTİLMİŞ HÂLİ.**
Talimat "çözülmediyse hedef yerel/başka" diyordu. Üretimde bunun karşılığı
YOK: düğme ve cron **Vercel'de** koşuyor (`vercel.json` → `crons`, `fra1`) ve
orada kalıcı disk yok. Sessizce yerele düşen bir seçici "yedek alındı" yazıp
bir saat sonra var olmayan bir dosya üretirdi — **tam da kapatmaya çalıştığımız
yalancı yeşil.** Bu yüzden hedef **BEYANLA** seçiliyor
(`YEDEK_HEDEFI=DOSYA` + `YEDEK_KOK`); beyan yoksa hiçbir koşulda DOSYA
seçilmiyor, `DEPO_YOK` görünür hata olarak dönüyor.
_(Anayasa: "mimar talimatları da bu süzgeçten geçer — karşılığı yoksa eksiği
bildirip niyeti karşılayan yolu öner".)_

**⑥ UÇTAN UCA KANIT — `npm run canli:yedek-cekirdek` (canlı veriyle)**

    secilen hedef  DOSYA · Yerel klasor (veri/yedek-yerel)
    ✓ yazildi ve GERI OKUNDU — ozetler birebir
      gun 2026-09-08 · satir 86.000 · boyut 41,26 MB
      geri okuma 184 ms · toplam 6.823 ms

⭐ **31.08'den beri ilk DOĞRULANMIŞ yedek.** Ve bu betik bilerek ayrı:
`canli-yedek-dosya.ts` HEDEFİN çalıştığını kanıtlıyordu, **çekirdeğin**
değil — kendi `yedekUret` çağrısını yapıyor, `gunlukYedekYaz`a hiç uğramıyor.
K119a'nın boşluğu tam oradaydı.

**⑦ BEKÇİ — `yedek:dogrula` 33 → 51 ölçüt · MUTASYON 10/10 KIRMIZI**

Ölçütler kaynak taramıyor, **gövdeyi çağırıyor**: `yedegiHedefeYaz` bilerek
veritabanından bağımsız yazıldı ki sahte hedeflerle sınanabilsin.
_(Anayasa: "saf hesap katmanı, desen tarayan bekçiye muhtaç olmaz".)_

    ① geri okuma kaldirildi              KIRMIZI
    ② bos okuma BASARI sayilir           KIRMIZI   (yanlis susma)
    ③ ozet karsilastirmasi hep dogru     KIRMIZI
    ④ saglam hedef de OKUNAMADI doner    KIRMIZI   (yanlis yanma)
    ⑤ jeton yoksa SESSIZCE yerele dus    KIRMIZI
    ⑥ DOSYA beyani yok sayilir           KIRMIZI
    ⑦ cekirdek yine @vercel/blob'a bagli KIRMIZI
    ⑧ rota basarisizlikta BASARI doner   KIRMIZI
    ⑨ BASKA bir yedek govdesi baglanir   KIRMIZI   (desen yasagi, liste degil)
    ⑩ taranan taban bosaltilir           KIRMIZI   (bos-taban tuzagi)

⚠ **② İLK TURDA "KIRMIZI" GÖRÜNDÜ AMA ISIRMAMIŞTI:** kuralı `if(false)` yapan
kurgu bekçiyi ÇÖKERTİYORDU (`null` özete gidiyor) — çıkış kodu `1`, ama hüküm
ölçütten değil çökmeden geliyordu. Mutasyon çökmeyen hâle çevrildi (boş okuma
→ başarı döner) ve ölçütün ısırdığı GÖRÜLDÜ.
_(Anayasa: "aracın çıktısı okunur — rengi ya da kodu değil".)_

⚠ **VE DESEN YASAĞI İLK YAZILDIĞINDA TEK DOSYALIK LİSTEYDİ** (`yedek-yaz.ts`).
Yarın açılacak bir `yedek-arsiv.ts` yakalanmazdı — K119a'nın hatasının aynısı.
`src/lib/yedek*.ts`in tamamına genişletildi, tek muafiyet ADIYLA beyanlı
(`yedek-hedefi.ts` soyutlamanın kendisi) ve **taban doluluğu ayrıca ölçülüyor.**

**⑧ İKİ YANLIŞ İDDİA KENDİ BELGEMİZDE BULUNDU VE DÜZELTİLDİ:**
· `yedek.ts` _"hariç tutulan yedek birkaç yüz kilobayt kalır"_ diyordu —
  ölçüldü: **41,26 MB** (31.08'de 29,49 MB; sekiz günde %40 büyüme, sebebi
  K187'nin 5 dakikalık üç kanal çekimi).
· `canli-yedek-dosya.ts` başlığı _"TAM YEDEK"_ diyordu ama `yedekUret(an,
  true)` yani **tarifesiz** yedek alıyor. Geri yükleme kararı bu başlığa
  bakarak verilirdi. _(Anayasa: "kolon başlığı bir iddiadır".)_

⛔ **KALAN — DEĞİŞMEDİ:** Blob askısı bizim tarafımızdan çözülemez. Gece
otomasyonu üretimde HÂLÂ yedek üretmiyor; migration ve toplu yazım öncesi
**`npm run canli:yedek-cekirdek`** koşulur ve yeşil olmalıdır.

### ⏳ ASKI KALKINCA (sırası belli)

1. 21 eski Blob yedeğinin **geri okunurluğu** doğrulanacak (bugün `403`).
2. **CRON SUNUCUYA TAŞINMASI — AÇILIŞ ŞARTI: İKİNCİ FİRMA KAYDI.** Bugün
   ~~TY istemcisi bilerek `scripts/`te ve anahtar Vercel’e ÇIKMIYOR (A3 sınırı).~~
   ⛔ **SÜPERSEDE — K166 (04.09.2026), ölçüldü 08.09.2026.** Satır silinmiyor,
   tarihçe kalıyor: K166 çekimi makineden bağımsız yaptı ve `scripts/ty/istemci.ts`
   artık **süreç ortamını ÖNCE** okuyor (_"Vercel'de `.env.canli` DOSYASI YOK"_);
   N11 istemcisi de aynı desende. **Ölçülmüş kanıt** — son 24 saatte **7 adet
   `N11_SIPARIS_ICE_AKTARMA` izi** var ve N11'in yerel görevi YOK; o izler
   Vercel ucundan geliyor, yani **N11 anahtarı bulutta ve çalışıyor.**
   ⚠ **VE KENDİ ÇIKARIMIMI GERİ ALIYORUM:** daha önce _"anahtarlar Vercel
   env'inde MEVCUT"_ demiştim ve dayanağım koşum çıktısındaki `pencere.gun: 3`
   idi — oysa o, `.cmd` dosyasının `--gun=3` argümanıydı. O bir ÖLÇÜM değil
   çıkarımdı; yukarıdaki N11 izi ölçümün kendisidir.
   ⚠ **HB HÂLÂ AYRIK DEĞİL AMA YENİ:** `scripts/hb/istemci.ts` 08.09'a kadar
   YALNIZ dosyadan okuyordu ve uç bu yüzden `{atlandi:"KIMLIK"}` + HTTP **200**
   veriyordu (K187-⑥). Desen TY'ye çevrildi; **anahtarların Vercel env'inde
   olup olmadığı AYRI bir sorudur ve ölçülmedi** — uç artık kimliksizken
   **503** dönüp eksik değişkenin ADINI söylüyor, yani bir sonraki Actions
   koşumu cevabı kendisi verecek.
   Şart: anahtarlar **firma bazında sunucuya taşınırken**, gizli-anahtar
   yönetimiyle **birlikte**. Tek firmada bu iş sıfır değer taşır ve karşılığında
   uygulamayı pazaryerine ulaşabilir hâle getirir.
3. Otomasyon hedefi karara bağlanacak: **yalnız Blob mu, ÇİFT HEDEF mi.**
   _(Ölçülmüş görüş: çift hedef — tek hedefe bağlı kalmak 31.08'de sıfır
   yedeğe düşürdü.)_

---

## 🆕 K76 — TEST NOTLU STOK DÜZELTMELERİ · 28.08.2026 · [ÖLÇÜLDÜ]

Ölçüm: `npm run canli:test-duzeltmeleri` (salt okuma).
⚠ Ölçüt **dosya listesi değil DESEN**: bir kayda bağlı OLMAYAN (elle
girilmiş) her `ADJUSTMENT` taranıyor — yarın yazılan da yakalanır.

    elle girilmiş düzeltme 19 · notu test/deneme geçen 5 · NOTSUZ 2

| yazıldı | SKU | adet | birim | not |
|---|---|---|---|---|
| 28.08 14:02 | `axcali1869` | **−1** | ₺1.200,00 | _"test amaçlı"_ ← Barbie |
| 26.08 11:09 | `axcali1752` | **+1** | ₺1.438,99 | _"Test amaçlı **düşüldü**"_ ⚠ not ile yön ters |
| 25.08 21:14 | `axcali1685` | **−1** | ₺5.749,00 | _"Test amaçlı stok **girildi**"_ ⚠ not ile yön ters |
| 25.08 21:14 | `axcali1685` | **−1** | ₺5.749,00 | ⚠ **AYNI DAKİKA, İKİNCİ KEZ** |
| 12.08 23:39 | `axcali2595` | −1 | ₺279,00 | _"test - kutu ezildi"_ ← gerçek olabilir |

⚠ **İKİ AYRI KUSUR GÖRÜNÜYOR VE İKİSİ DE HÜKÜM DEĞİL:** üç kayıtta **notun
söylediği yön ile hareketin yönü ters**, ve `axcali1685` aynı dakikada iki
kez yazılmış (**−2 adet · ₺11.498**). Hangisinin kasıt hangisinin kaza
olduğu **ölçülemez** — kararı Halil verir.
NOTSUZ ikisi: `OYU-HT-260812-01` (+1 maliyetsiz · −2 ₺325,00).

### BARBIE GERİ ALMA — KURU KOŞUM

    ŞU AN                    : ledger 0 · FIFO açık parti 0
    ters kayıt (+1) sonrası  : ledger 1 · FIFO açık parti 1

⚠ **TEK BAŞINA YETMEZ:** `11540657420`in `SALE_OUT`u yok; serbest kalan
parti o satışa **kendiliğinden bağlanmaz**. İkinci adım
`canli:ice-aktarma-stok-bagi` (K55).
⚠ **VE ÇARE SİLMEK DEĞİL:** `lib/stok-duzeltme.ts` kuralı —
_"hareket silinmez; yanlış düzeltme ters işaretli ikinci düzeltmeyle
kapatılır."_ Ters kayıt **ekrandan** yapılır, ikinci bir düzeltme mantığı
yazılmaz.

---

## 🆕 K84 — SAYIM KORUMASI · 29.08.2026 · [ÖLÇÜLDÜ, KOD YAZILMADI]

Ölçüm: `npm run canli:sayim-korumasi` (salt okuma).

**① STOK YAZAN 10 YOL — DOKUZU GERİYE DÖNÜK YAZABİLİYOR.** Yalnız
`iadeler/bildirim-actions` `new Date()` kullanıyor; kalan dokuzun tarihi
dışarıdan geliyor (dosya · form · satış tarihi).

**② ⭐ MEŞRU GERİYE DÖNÜK VAKA VAR — TAM YASAK YANLIŞ OLURDU:**

    sayımdan SONRA yazılan hareket
      iş tarihi sayımdan SONRA (normal) : 16
      ⛔ iş tarihi sayımdan ÖNCE         : 15   ← HEPSİ `PURCHASE_IN`

Onbeşi de **geç girilen alım** (`OYU-LG-598P-01`, iş tarihi ocak/mart,
yazılış 26.08). Yasaklasaydık gerçekten olmuş bir mal kabulünü kaydetmek
imkânsızlaşırdı. _(29.08 `sinir` dersinin aynısı: makul görünen kısıt
çalışan akışı kilitler.)_

**③ YÖN AYRIMI — ASIL TEHLİKE AŞAĞI YÖNDE:**
· stoğu **ARTIRAN** geç kayıt (alım) sayılmış rafı düşürmez; sayımın
  "fazla" dediğini haklı çıkarabilir — çelişki değil, bilgi.
· stoğu **DÜŞÜREN** geç kayıt (satış · içe aktarma · düzeltme) sayılmış
  malı yok eder. **29.08 arızasının kaynağı bu.**

**④ ÖNERİ — YASAK DEĞİL DURAKSAMA (⛔ kod yazılmadı):**
(a) sayım damgasından öncesine yazılacaksa işlem **DURUR ve sebebi
yazar**; kullanıcı ısrar ederse istisna **iz bırakarak** geçer.
(b) geçen her istisnada varyant **"sayım geçersizleşti"** diye işaretlenir
ve yeniden sayılması istenir.

**⑤ BEKÇİ ÖNERİSİ — desen yasağı, liste değil:**
> `stockMovement.create` çağıran ve `occurredAt`i sabit OLMAYAN her yol,
> yazmadan önce `sayimKorumasi(variantId, occurredAt)` kapısından geçmek
> ZORUNDA. Geçmeyen çağrı, yanında `SAYIM KORUMASI YOK: <gerekçe>` beyanı
> taşımıyorsa KIRMIZI. İki yönde mutasyonla sınanır.

### ✅ GERİ ALMA KAPISI KOŞULDU [29.08.2026] — ÇALIŞIYOR

_"Ölçüt sınandı, kapı sınanmadı"_ demiştim; kapı da koşuldu.
⚠ **Önce risk ölçüldü:** artı partilerden tüketim **0**, son 1 saatte başka
hareket **0** → en kötü ihtimal bir saat önceki hâle dönmekti, o da dosyadan
yeniden yazılabilirdi.

    yazım        1617 → 1515 · 181 hareket
    GERİ ALMA    1515 → 1617 · 0 hareket        ✓ tam eski değere döndü
    yeniden yaz  1617 → 1515 · 181 hareket      ✓ rakamlar BİREBİR aynı
                 (ARTI +133.823,64 · EKSİ −499.009,17 · net −365.185,53)

⭐ Yeniden yazımın **aynı rakamları** üretmesi ayrıca bir belirlenimlilik
kanıtı: küme listeden değil ölçütten kuruluyor.

---

### 🔒 K84 — SAYIM KORUMASI · 29.08.2026 · [KURAL VE BEKÇİ HAZIR · KAPI BAĞLI DEĞİL]

**⭐ (c) SORUSUNUN CEVABI — ARTIRAN HAFİF DEĞİL, ve gerekçe FİZİKSEL:**

| yön | ne olur |
|---|---|
| **DÜŞÜREN** (satış · aktarma · eksi düzeltme) | sayılmış malı **yok eder** — rafta vardı, defterden siliniyor |
| **ARTIRAN** (geç girilen alım) | mal sayım sırasında raftaysa **sayan kişi onu ZATEN saydı**; geriye dönük alım aynı malı **ikinci kez** ekler, stok **şişer** |

⭐ **İkisi de sayımı geçersiz kılar → ikisi de AYNI sertlikte duraksatır.**
Değişen tek şey **kullanıcıya söylenen cümle**, çünkü yapılacak kontrol farklı.

⚠ **VE KENDİ ÖLÇÜMÜMDE KUSUR BULDUM:** ilk turda sayımın **iş tarihi** ile
**yazılış anını** tek değişkende tutmuşum; meşru hareketleri tehlikeli
gösteriyordu. İki çıpa ayrıldı, ölçüm tekrarlandı:

    iş tarihi sayımdan SONRA (normal) : 16 → 11
    ⛔ iş tarihi sayımdan ÖNCE         : 15   (değişmedi, hepsi `PURCHASE_IN`)

⚠ **VE ÖRNEKLEM DAR OLDUĞU YAZILI:** bugünden önce sistemde yalnız birkaç
sayım vardı; _"yalnız alım geriye dönüyor"_ gözlemi **zayıf tabanlı.** Kural
bu gözleme değil, yukarıdaki **fiziksel gerekçeye** dayanıyor.

**TESLİM EDİLEN:**
· `src/lib/sayim-korumasi.ts` — saf gövde. Sayım damgası yoksa/hareket
  sonraysa/adet 0 ise SERBEST; öncesine yazılıyorsa **DURAKSA** + yön + sebep.
· ⭐ **AYNI GÜN SERBEST — bilerek:** sayım günü yapılan satış sayımdan önce
  de sonra da olabilir; kilitlersek sayım gününün TAMAMI kapanırdı.
  _(FIFO `sinir` kararının TERS yöndeki kardeşi.)_
· `sayim-korumasi:dogrula` — ① saf gövde **çağrılır**, değeri sınanır
  ② geriye dönük yazabilen her yol kapıdan geçmeli, geçmiyorsa beyan taşımalı.
  **Desen yasağı, liste değil.**
· **DÖRT MUTASYON, DÖRDÜ DE KIRMIZI:** artıranı serbest yapan · aynı günü
  kilitleyen · korumayı kaldıran · beyansız yol ekleyen.

### ⛔ KAPI HİÇBİR YOLA BAĞLANMADI — VE BU KODA YAZILI

Dokuz yolun dokuzunda `SAYIM KORUMASI YOK:` **borç kaydı** duruyor. Gerekçe
uydurulmadı; beyan aynen şunu diyor: _"kapı henüz bağlanmadı, eksik olan
KULLANICI TARAFI — duraksama bir soru sorar ve ısrar yolu gerektirir, o ekran
yok. Ekransız bağlamak meşru bir işi SESSİZCE kilitlerdi."_

⚠ **VE BİR KAPSAM BULGUSU:** arızayı yapan aktarım **`src/` içinde değil,
`scripts/` altında.** Bekçi bugün yalnız `src`i tarıyor — betikler kapsam
dışı. Bu, bekçinin bilinen sınırı olarak burada yazılı.

### İSTİSNA EKRANDA NEREYE — ÖNERİ

Halil: _"AuditLog yeterli değil, kullanıcı yeniden sayması gerektiğini
bilmeli."_ Katılıyorum. Önerim:
· **Uyarı merkezine YENİ ANAHTAR:** `sayimGecersizlesti` — _"N varyantın
  sayımı geçersizleşti, yeniden sayılmalı."_ Bu kalem **kapatılabilir**
  (yeniden say → kapanır), yani K49 ölçütünü geçiyor: uyarı kutusuna girer.
· Rakama tıklayınca **süzülmüş liste** açılır (İlke #16).
⛔ Yazılmadı — kapı bağlanmadan uyarının besleyeceği veri doğmaz.

---

## 🆕 K85 — `scripts/` KAPSAMI · 29.08.2026 · [ÖLÇÜLDÜ]

> Halil'in tespiti: _"koruma bugün ARIZANIN GELDİĞİ YERİ kapsamıyor."_
> **Doğru** — ve ölçüm bunu daha da kötü gösterdi.

Ölçüm: `npm run scripts-kapsami:olc` (salt okuma).

    `scripts/` altında .ts dosyası      : 213
    ⭐ `stockMovement.create` ÇAĞIRAN   : 14
       occurredAt SABİT (zaten temiz)  :  4
       kapıdan geçen                   :  0
       beyanı olan                     :  0
    ⛔ KAPSAM UZATILIRSA YENİ İHLAL     : 10

### ⛔ VE SINIFLANDIRMA DENEMEM ÇÖKTÜ — ASIL BULGU BU

_"Tek seferlik onarım"_ ile _"sürekli koşan aktarım"_ı desenle ayırmayı
denedim (`PARTI =` · `KODLAR =` · `--geri` işaretleri). **Ölçüt çöktü:**

    canli-alis-ice-aktar.ts   → "tek seferlik" sayıldı
    canli-satis-ice-aktar.ts  → "tek seferlik" sayıldı
    ⛔ OYSA ARIZAYI YAPAN AKTARIMLAR TAM BUNLAR.

İşaretler **iki sınıfta da** geçiyor; desen NİYETİ ayırt edemiyor.
_(Anayasa: "iki okumayla da uyumlu bir gözlem hiçbirini kanıtlamaz" —
bugün ikinci kez aynı tuzak, bu sefer kendi bekçimde.)_

⚠ **VE YANLIŞ SINIFLANDIRMA SESSİZ OLURDU:** bekçi "sürekli koşan 3 araç"
diye rapor vermişti ve o üçü (`fifo-dogrula` · `rma-prova` ·
`canli-deneme-sifirla`) **risksiz olanlardı.** Gerçek risk taşıyan iki
aktarım muaf sayılıp geçecekti.

### ⭐ ÖNERİ — SINIF TAHMİN EDİLMEZ, BEYAN EDİLİR

    /** BETİK SINIFI: SUREKLI */                    → kapıdan geçmeli
    /** BETİK SINIFI: TEK_SEFERLIK — <gerekçe> */    → muaf

Beyanı **olmayan** betik KIRMIZI. Böylece yarın eklenen bir aktarım
_"tek seferlik sanılıp"_ sessizce geçemez ve muafiyet **insan kararı**
olarak koda yazılır.

**ON İHLAL — sınıfını Halil belirler:**

| betik | npm komutu |
|---|---|
| `canli-alis-ice-aktar` | VAR ⛔ **aktarım** |
| `canli-satis-ice-aktar` | VAR ⛔ **aktarım** |
| `canli-ice-aktarma-stok-bagi` | VAR |
| `canli-dosya-maliyet-kuru` | VAR |
| `canli-ileri-parti-onar` | VAR |
| `canli-k74-maliyet` | VAR |
| `canli-sayim-esas` | VAR |
| `fifo-dogrula` · `rma-prova` | VAR (test/bekçi) |
| `canli-deneme-sifirla` | yok |

⛔ **KOD DEĞİŞMEDİ.** Doğru sıra: **önce beyan kuralı, sonra kapsam.**

---

### ✅ BEYAN KURALI YAZILDI + KAPSAM `scripts/`E UZATILDI [29.08.2026]

    bekçi ölçütü 21 → 31 kontrol
    ⭐ VE TAM OLARAK ARIZAYI YAPAN İKİ AKTARIMI YAKALADI:
       canli-alis-ice-aktar · canli-satis-ice-aktar → "SUREKLI ama kapı yok"

**ON BETİĞİN SINIFI — Halil'in kararıyla, körlemesine değil:**

| sınıf | betik | gerekçe |
|---|---|---|
| **SUREKLI** | `canli-alis-ice-aktar` · `canli-satis-ice-aktar` | her yeni dosyada yeniden koşar; **29.08 arızasını bu sınıf yaptı** |
| TEK_SEFERLIK | `canli-ice-aktarma-stok-bagi` | K55, `--geri=<parti>` ile geri alınır |
| TEK_SEFERLIK | `canli-dosya-maliyet-kuru` | `dosya-maliyet-20260828` partisine kilitli |
| TEK_SEFERLIK | `canli-ileri-parti-onar` | `ileri-parti-onarim-20260829` partisine kilitli |
| TEK_SEFERLIK | `canli-k74-maliyet` | YEDİ sipariş kimliğine kilitli |
| TEK_SEFERLIK | `canli-sayim-esas` | sayım koduna kilitli, ikinci koşum 0 döndürür |
| TEK_SEFERLIK | `fifo-dogrula` · `rma-prova` | bekçi/prova — canlı stoğa dokunmaz |
| TEK_SEFERLIK | `canli-deneme-sifirla` | 23.08, ÜÇ sipariş numarasına kilitli |

**⚠ KOMUTSUZ BETİK — ÖLÇÜLDÜ, ÖLÜ KOD DEĞİL.** `canli-deneme-sifirla`
`package.json`da hiç yok (0 eşleşme) ama **koşulmuş**: üç sipariş
numarasına kilitli, ve iki betik (`canli-11467-geri-yukle` ·
`canli-11473-degisim-var`) ondan söz ediyor — biri onun bir kısmını GERİ
ALMIŞ. Yani "gövdesiz beyin" değil, **kayıt dışı koşulmuş bir araç.**
⭐ Asıl bulgu: `tsx` ile doğrudan koşulan betikler `package.json`
listesinde görünmüyor — **bekçi listesi oradan okunduğu için o betikler
hiçbir listeye girmiyor.** Beyan kuralı bunu kapatıyor: liste değil, dosyanın
kendisi konuşuyor.

**ÜÇ MUTASYON — AYRIM DOĞRU ÇALIŞTI:**
· beyanı SİL → **KIRMIZI** ✓
· `SUREKLI`→`TEK_SEFERLIK` gerekçeli çevir → **YEŞİL** ✓ (insan kararı)
· `TEK_SEFERLIK` gerekçesiz → **KIRMIZI** ✓ (muafiyet bedava değil)

⛔ İki `SUREKLI` aktarımda kapı hâlâ bağlı değil; **borç beyanı en görünür
yere** (dosyanın ilk satırlarına) konuldu ve doğru davranış yazılı:
_"betikte SORU SORULMAZ — ATLA VE RAPORLA."_

---

## 📐 ISRAR EKRANI — TASARIM (kod yazılmadı)

**NEREDE ÇIKAR:** duraksama, stok yazan **her yolun kendi onay adımında**
çıkar — ayrı bir ekran açılmaz. Üç yer:

| yol | nerede |
|---|---|
| **ekran işlemleri** (mal kabul · stok düzeltme · satış · iade) | kaydet düğmesine basınca, **kaydetmeden önce** araya giren onay bloğu |
| **toplu aktarım** (betikler) | ekran yok → **SORULMAZ, ATLANIR ve raporlanır**: "N satır sayım korumasına takıldı" |
| **API/otomatik** | aynı: atlanır + raporlanır |

⭐ **BETİKTE SORU SORULMAZ — VE BU BİLEREK.** Kimse başında değil; "ısrar"
kavramı orada yok. Atlamak, sessizce yazmaktan iyidir çünkü **atlanan satır
raporda görünür**, sessizce yazılan görünmez.

**NE SORAR** (metin sözlükten, İlke #5 — sebep ekranda yazar):

    ⚠ Bu ürün 29.08.2026'da SAYILDI.
    Yazmak üzere olduğunuz hareketin tarihi 27.07.2025 — sayımdan ÖNCE.

    [DÜŞÜREN ise]
    Sayımda rafta bulunan mal, bu kayıtla defterden düşecek.
    Sayım o malı GÖRDÜ; şimdi yok sayıyorsunuz.

    [ARTIRAN ise]
    Bu mal sayım sırasında raftaysa SAYAN KİŞİ ONU ZATEN SAYDI.
    Bu kayıt aynı malı İKİNCİ KEZ ekleyebilir ve stok şişer.

    ☐ Anlıyorum, yine de kaydet — bu varyantın sayımı GEÇERSİZLEŞECEK
      ve yeniden sayılması istenecek.
    Sebep: [kapalı liste ▾]  (açıklama zorunlu değilse "diğer" hariç)

⚠ **ONAY HER SEFERİNDE SORULUR** — "bir kez onayladım, artık sorma"
YOKTUR (anayasadaki ısrar kuralı).

**İZ NEYE YAZILIR — İKİ YERE:**
① `AuditLog` → `SAYIM_KORUMASI_ASILDI`: varyant · sayım tarihi · hareket
  tarihi · yön · sebep · kullanıcı. _(Geçmişe bakmak için.)_
② ⭐ **VARYANTIN KENDİSİNE**: `sayimGecersizAt` damgası — çünkü uyarı
  merkezi bunu **sorgulamak** zorunda ("N varyantın sayımı geçersizleşti").
  Merdiven: serbest metin geriye bakmaya yeter ama **sorgu gerekiyor**,
  o yüzden sütun. _(Anayasa: "geriye bakmak → serbest metin; SORGU → yapı".)_

⛔ Şema kalemi olduğu için **migration onayı ayrıca istenir.**

---

## 🆕 K89 — AD KARMAŞASININ SOMUT KANITI · 29.08.2026 · [ÖLÇÜLDÜ]

Dosya: `ISIM UZELLMEMIS.xlsx` · md5 **8e6df13a…** (teyit edildi) · 44 satır,
tek ürün (`LEGO Disney 43217 Up House`).

    ⭐ AD tekil değer : 5     ← aynı ürün, beş ad
    ⭐ SKU tekil      : 3     ← 41'i aynı: 5702017424842

**Beş ad:** ikisi görünmez karakterle ayrışıyor — `│` (U+2502) ve `|`
(U+007C). Gözle bakan "aynı ad" der, makine "farklı" der.

⭐ **AD EŞLEŞTİRMEYİ REDDETME KARARININ (26.08) SOMUT KANITI.** Karcher
`SC 3 → SC 4` vakasının kardeşi: orada ad **yanlış ürünü** buluyordu,
burada ad **aynı ürünü beş parçaya** bölüyor. Kodla eşleşen 41 satır
sorunsuz.

⚠ **AMA "SKU HEP AYNI" DEĞİL — KALAN ÜÇÜ ÖLÇÜLDÜ:** `trendyol` (2) ve
`B0BBSBDCP7` (1, Amazon ASIN'i). Yani kod sütunu da kirli; ad eşleştirmesi
reddedilirken bu üçü **başka bir kovaya** düşer, sessizce geçmez.

### ⛔ VE "FİRMA BARKODU BOŞ" TESPİTİ SİSTEME UYMUYOR — ÖLÇÜLDÜ

Dosyada `AXCALI BARKOD` sütunu **44/44 boş** ✓. Ama bu, üründe firma
kimliği olmadığı anlamına GELMİYOR:

    SİSTEMDE (1104 varyant)
      Firma SKU BOŞ         : 0     %0,0
      Barkod (EAN) BOŞ      : 1     %0,1
      HEM ikisi birden boş  : 0

⭐ **Boşluk DOSYANIN sütununda, KATALOGDA değil.** K35 (firma etiketi)
kaleminin gerekçesi bu rakamla **zayıflıyor** — okutulacak kimliği olmayan
varyant yok. _(Kalem kapanmıyor ama gerekçesi düzeltiliyor: sorun etiket
eksikliği değil, dosyaya yazılmaması.)_

### ⛔ İSİM DÜZELTME GEREKMİYOR — SİSTEMDE ZATEN İKİ AD VAR, BEŞ DEĞİL

    OYU-LG-598P-01  5702017866932  LEGO ® Disney "Yukarı Bak" Evi 43217 …
    axcali2601      5702017424842  Disney 43217 'Up' House
    ⭐ sistemdeki tekil ad: 2   (dosyada 5)

Beş ad **pazaryerinden gelen satış dosyasının** metni; katalogda karşılığı
yok. Mükerrer çift birleşince **tek ad kalır** — ayrı bir isim temizliği
işine gerek yok.

---

### ⚠ İKİ AÇIK NOT

**· `10415881283` — aynı kampanyanın dördü FARKLI maliyetle duruyor.**
Üçü ₺1,00 yazıldı, dördüncüsünde FIFO damgası ₺849 var ve ① kararı gereği
dokunulmadı. **Kararın doğal sonucu, hata değil.**
⭐ **AMA defterdeki ₺849 muhtemelen promosyon kaydedilirken yanlış
girilmiş. FIFO damgalarının doğruluğu bir gün ölçülürse İLK BAKILACAK
VAKA budur.**

**· `10030751247` — Türk Kahvesi ₺1.700, dosyada VAR, sisteme HİÇ girmemiş.**
K56 içe aktarmasının kaçırdıklarından olabilir.
⭐ **ÖLÇÜM (yazımdan sonra, ayrı iş):** dosyada olup sistemde hiç olmayan
BAŞKA satış var mı? Kaç tane, kaç TL? K56 bunu hangi kovaya koymuştu?

---

## ✅ K66 KAPANDI + ⚠ K68b AÇILDI — 28.08.2026

**KOMİSYON AÇIĞI KAPANDI.** 5200 satış · 5319 kalem yazıldı, **başarısız 0**.
`AuditLog: KOMISYON_ORANI_GERIYE_DOLDURULDU` · geri alma
`npm run canli:komisyon-doldur -- --geri`.
Oranı hâlâ boş: **14 kalem** (Amazon 11 + TY 2 + HB 1) — planlandığı gibi.
K67'nin kör kovası (**yalnız komisyon eksik**) `2829 → 3`.

⚠ **"MARJ DÜŞECEK" DEDİM, TABLO %34,00 GÖSTERDİ — İKİSİ DE YANLIŞ OKUMA.**
Önce/sonra toplamları **karşılaştırılamaz**: 2443 satışın `net2`'si YOKTU,
şimdi VAR. Küme değişti, oran değil. Kendi kuralımı kendi raporuma
uygulamam gerekti. _(Anayasa: "kıyasın iki tarafı aynı kümeden gelmeli".)_

Komisyonun etkisi doğrudan ölçüldü: `SaleFee KOMISYON` toplamı
**₺2.066.869,50**. ⚠ Bu defterdeki **TÜM** komisyondur; kuru koşumun
₺1.811.040'ı yalnız YENİ yazılanların tahminiydi — farklı kümeler.

### ⭐ %34,00 GEÇERSİZ — iki farklı rakamın karışımı

| | satış | ciro | Σ net2 | marj |
|---|---|---|---|---|
| **maliyeti OLAN** | 3248 | 10.406.700,83 | 1.151.847,40 | **%11,07** |
| **maliyeti YOK** | 2443 | 6.370.520,17 | 4.552.585,02 | **%71,46** ⚠ |

**GERÇEK MARJ ~%11,07** ve iki bağımsız ölçüm aynı yeri gösteriyor:
yazımdan ÖNCE `CALCULATED` kümesi **%11,10** diyordu.

### ⚠ K68b — KÖK BULUNDU: `kalemMaliyeti` boş listede `0` dönüyordu

`for (const h of hareketler)` hiç dönmeyince `dortBasamak(0)` dönüyordu.
Yani **"FIFO bağı yok"** ile **"maliyet gerçekten sıfır"** aynı görünüyordu:
kalem `CALCULATED` sayılıyor, `net2` maliyet düşülmeden yazılıyordu.

    bağı olmayan kalem      2573   ciro 6.585.533,44   yazılmış "net2" 4.573.976,43
      bunun CALCULATED'ı      2493   <-- maliyet 0 sayıldı

⭐ **AYRIM TERTEMİZ:** `MALIYET = 0` olup HAREKETİ OLAN kalem sayısı **0**.
Yani gerçekten sıfır maliyetli tek bir parti bile yok — her sıfır
"bilinmiyor" demekti. Belirsizlik yok, hipotez yok.

⚠ Bu, aynı gün komisyon tarafında düzeltilen null↔0 hatasının **kâr
tarafındaki hâli — ama TERS yönde**: orada `null` yazılıyordu ("komisyon
yok" denmesi gerekirken), burada `0` ("bilinmiyor" denmesi gerekirken).

| # | İş | Durum |
|---|---|---|
| ① | `kalemMaliyeti` boş listede `null` dönsün | **[KOŞTU 28.08.2026]** — 4 mutasyon, 4'ü de kırmızı |
| ② | Bağsız satışların kârının TAZELENMESİ | **[KOŞTU 28.08.2026]** — 2525/2525, hata 0 |
| ③ | Maliyet bağının kurulması | **[KOŞTU 28.08.2026]** — 12 bağlandı, **2561 kaldı** |

**③ SONUÇ — küçük çıktı ve sebebi yapısal:**

    BAĞLANACAK 12 · ATLANAN 2561 (528 varyant, hepsinin AÇIK PARTİSİ 0)
    StockMovement 5350 → 5362 (+12) ✓   ·   kâr tazelendi 12/12
    hâlâ bağsız satış 2510              ·   ikinci koşum: 0 ✓
    PANEL MARJI 11,56% — DEĞİŞMEDİ (12 kalem 5893'ün içinde iz bırakmadı)

⛔ **KALAN 2561 SATIŞ TARAFINDA KAPANMAZ** — ama sebebi TEK DEĞİL.

⚠ **BENİM HATAM, KULLANICI DÜZELTTİ (28.08.2026).** Hem betik hem raporum
_"o ürünlerin alımı sisteme hiç girilmemiş"_ diyordu. `axcali1869` bunu
çürüttü: alım **GİRİLMİŞ** (`ALM-HB-260815-09`, 4 adet, teslim alınmış)
ama **10 adet satılmış**. Alım yok değil, **YETMİYOR.**

    ⛔ ALIM HİÇ GİRİLMEMİŞ    328 varyant · 1501 kalem · ₺3.814.348
    ⚠ ALIM VAR AMA YETMİYOR   200 varyant · 1060 kalem · ₺2.758.690

**İKİSİ FARKLI İŞ TARİF EDER** ve tek cümle 200 varyanta yanlış iş
söylüyordu:
· _"alım hiç yok"_ → o ürünün alımını **GİR**
· _"alım yetmiyor"_ → **EKSİK ADEDİ** gir (mevcut alım doğru, tam değil)

Mesaj kaynağında düzeltildi; ayrım artık `PURCHASE_IN` toplamından
**ÖLÇÜLÜYOR**, tahmin edilmiyor. Üç ölçüt eklendi, üçü de mutasyonla
kırmızı yandı — biri özellikle **eski yanlış cümlenin geri gelmesini**
yasaklıyor.
_(Anayasa: "metin, sahip olmadığı anlamı iddia etmez".)_

### ⚠ GERİYE DÖNÜK BAĞ — kabul edildi, İZLİ

**12/12 hareket geriye dönük**: parti satıştan SONRA damgalı.

    gecikme: en küçük 96 gün · ortanca 142 gün · EN BÜYÜK 384 gün
    en uçtaki: satış 2025-08-09 → parti 2026-08-28

**KULLANICI KARARI 28.08.2026:** _"o malın gerçek alımı hiç kaydedilmedi;
bugün girilen alım o eksik kaydın yerine geçiyor. Maliyet GERÇEK (aynı
ürün, gerçek fatura), yalnız tarihi geç. Alternatif 'hiç maliyet' — daha
doğru değil, daha az bilgi."_

⚠ **VE TARİH SINIRI KONSAYDI KOŞUM 0 KALEM BAĞLARDI** — yani kullanıcının
alım girme işi hiçbir şey kazandırmazdı: girdiği her alım, girmeden önceki
satışlara bağlanamazdı.

**İZ:** her geriye dönük bağ `AuditLog`a gecikme günüyle yazılıyor
(`geriyeDonukBag`) **ve ekranda da basılıyor** — kaydedilip görünmemek
"kaydedilen ≠ görünen" hatası olurdu.

### ⚠ `sinir` PARAMETRESİ — İKİ KULLANIM AYRI, BEKÇİYLE SABİT

| Kullanım | `sinir` | Soru |
|---|---|---|
| **K55 stok bağı** | **VERİLMEZ** | "bu satışın maliyeti ne?" |
| **tarihli envanter** _(K53)_ | **ZORUNLU** | "o TARİHTE elimde ne vardı?" |

Karıştırılırsa iki farklı soruya tek cevap verilmiş olur. Beş ölçüt
eklendi (`ice-aktarma:dogrula`), beşi de mutasyonla kırmızı yandı:
K55'e `sinir` eklemek · tarihli envanterden kaldırmak · `AuditLog` izini silmek ·
ekran satırını silmek · gerekçe yorumunu silmek.
| ④ | `CALCULATED` olmayan satırlarda NET alanları | **[KOŞTU 28.08.2026]** — kod + veri |

**② SONUÇ — panel marjı ÖLÇÜLDÜ (tahmin değil):**

    ÖNCE                              SONRA
    CALCULATED  5691  5.704.432,43    CALCULATED  3245  1.147.279,90
    (boş)         82          0,00    NO_COST     2525  4.714.528,05
                                      (boş)          3          0,00
    PANEL MARJI  34,43%          →    PANEL MARJI  11,56%

⛔ Σ net2 yan yana yazıldı, **oranları BÖLÜNMEDİ** — küme değişti.
İkinci koşum: hedef aynı 2525, panel marjı **değişmedi (11,56%)** → idempotent.
Doğrulama taraması: **`CALCULATED` + maliyetsiz kalem = 0** (çıkış kodu 0).

**⚠ KULLANICININ YAKALADIĞI DÖRT SATIR — kaçış DEĞİLDİ.** `4071382273 ·
4558198425 · 4088751365 · 4106341348` teyit çıktısında hem `CALCULATED`
hem "maliyet bağı yok" görünüyordu. Ölçüldü: o an **107 kalem** o hâldeydi
ve **107/107'si hedef kümedeydi** — yani koşum onlara henüz ulaşmamıştı.
Koşum bitince sayı **0**'a indi. _(İki ihtimalden hangisi olduğu tahmin
edilmedi, ölçüldü.)_

### ⚠ ④ AÇIK — `NO_COST` satırlarda `net2Amount` DOLU

`karYenidenYaz` durumdan bağımsız olarak `net2Amount` yazıyor. Sonuç:
**2525/2525 `NO_COST` satırında `net2Amount` dolu** ve toplamı
**₺4.714.528** — maliyeti düşülmemiş bir rakam.

✅ **BUGÜN KİMSE ONU TOPLAMIYOR** (ölçüldü): `satis-toplami.ts` süzgeçte
`profitStatus: "CALCULATED"` şartını taşıyor, panel `durum`a bakıyor.
⛔ Ama alan bir İDDİADIR: `net2Amount` dolu olan bir satır "kârı budur"
der. Süzgeci unutan İLK tüketici ₺4,7M'yi kâra yazar.
_(Anayasa: "şemadaki alan da bir iddiadır — yazıcısı yoksa vaat boştur"
kuralının tersi: burada yazıcı VAR ama yazdığı şey geçersiz.)_
**KARAR VE SONUÇ (kullanıcı, 28.08.2026):** _"₺4,7M'lik iddiayı disipline
değil MEKANİZMAYA bağlarız."_

    ÖNCE   NO_COST 2525 · net1 5.668.424,24 · net2 4.714.528,05
    SONRA  NO_COST 2525 · net1         0,00 · net2         0,00
    temizlenen: satış 2526 · kalem 2574   ·   kalan ihlal: 0 ✓
    PANEL MARJI: 11,56% — DEĞİŞMEDİ (zaten süzülüyordu) ✓
    ikinci koşum: hedef 0 ✓

⚠ **`net1` DE ŞİŞİKTİ** — ölçüldü, ₺5.668.424. `net1 = satış − maliyet −
komisyon − stopaj` ve maliyet `0` sayılıyordu. İkisi birlikte temizlendi.

⚠ **KURAL DURUMA GENEL YAZILDI**, `NO_COST`a özel değil: `RULE_MISSING` ve
`CURRENCY_MISMATCH` de eksik bir hesabı temsil eder. Bugün o durumda satır
yok ama yarın doğan bir satır aynı yalanı taşırdı.

⚠ **TEMİZLİK 1 SATIR FAZLA:** 2526/2574 güncellendi (2525/2573 değil) —
fazlası bir İPTAL EDİLMİŞ satış. Ölçüt `iptalTarihi` süzmüyor ve bu
bilinçli: iptal satışın da geçersiz bir NET taşımasının sebebi yok.

⚠ **NE SİLİNDİ, NE KALDI:** yalnız `net1Amount` ve `net2Amount`.
`profitStatus`, `profitCurrency`, `SaleFee` kalemleri ve stok defteri
ELLENMEDİ — kesintiler ÖLÇÜLMÜŞ gerçeklerdir, geçersiz olan yalnız
onlardan türetilen NET.

⚠ **`karYenidenYaz` KULLANILMADI:** kod düzeltildi (`netYaz`) ama o yalnız
YENİ yazmaları etkiler. Var olan satırlar için motoru yeniden koşturmak
~40 dk sürer ve hiçbir hesabı değiştirmezdi — yapılacak tek şey geçersiz
bir değeri SİLMEKTİ. Hesaplama değil, temizlik.

**Süzgeç zorunluluğu KALDIRILMADI** — `satis-toplami.ts`teki
`profitStatus: "CALCULATED"` şartı ikinci savunma olarak duruyor.

⚠ **① TEK BAŞINA EKRANI DEĞİŞTİRMEZ:** `profitStatus` ve `net2Amount`
SAKLANIYOR; kod düzeldi ama defterdeki damgalar eski. Tazeleme koşmadan
panel hâlâ ₺4,5M sahte kârı gösterir.

✅ **VE PANEL KENDİLİĞİNDEN DÜZELECEK:** `donemOrtalamaMarji` hesaplanamayan
kalemleri hem paydan hem PAYDADAN çıkarıyor (`hesaplananCiro`). Yani ayrı
bir ekran yaması GEREKMİYOR — tazeleme yeter.

⚠ **BİR BEKÇİ ESKİ DAVRANIŞI SABİTLEMİŞTİ:** `iade:dogrula` içinde
_"hareket yoksa maliyet sıfır"_ ölçütü vardı ve **gerekçesizdi** — kodun o
anki davranışını sabitliyordu, bir kuralı değil. Sarmalayıcının kendi
belgesi zaten _"uydurulmaz"_ diyordu. Ölçüt tersine çevrildi, eski hâli
gerekçesiyle bırakıldı.

### ⚠ BEKÇİ KÖR NOKTASI — İlke #16 ölçütlerinde yaşandı

Yeni yazılan altı ölçüt **kör kaldı** ve sebebi öğreticiydi: blok
`panel-dogrula.ts`te **özetten SONRA** koşuyordu, `process.exitCode` çoktan
yazılmıştı. Ölçüm doğruydu, **karara ulaşmıyordu.**
_(Anayasa: "ölçüm ile karar arasındaki boru da ölçümün parçasıdır" —
`| tail -2` ve `echo $?` vakalarının bekçi içindeki hâli.)_
Blok özetin ÖNÜNE alındı, altı mutasyonun altısı da kırmızı yandı.

---

### ⭐ K66 — commissionRate BOŞ YAZILIYOR · 28.08.2026 · **EN BÜYÜK BULGU**

> İçe aktarma `commissionRate` alanını **hiç yazmıyor**. `null` "bilinmiyor"
> demek olduğu için kâr motoru komisyonu HİÇ DÜŞMÜYOR — ve NET olduğundan
> **YÜKSEK** çıkıyor.

| # | İş | Durum |
|---|---|---|
| ① | Kapsam ölçümü | **[KOŞTU 28.08.2026]** |
| ② | Geriye doldurma kuru koşumu | **[KOŞTU]** — `npm run canli:komisyon-doldur` |
| ③ | Yazma + `karYenidenYaz` | **[KURU KOŞUM HAZIR · ONAY BEKLİYOR]** |
| ④ | İçe aktarmanın oranı YAZMASI | **[KOŞTU 28.08.2026]** — beş yeni bekçi ölçütü, beşi de mutasyonla kırmızı yandı |
| ⑤ | AMAZON 11 kalem | **[BEKLİYOR]** — %1,00 doğrulanacak, HARİÇ tutuldu |

**③ KURU KOŞUM — Amazon HARİÇ:**

    DOLDURULABİLİR   5319 / 5333        TRENDYOL 3381 · HEPSIBURADA 1938
    etkilenecek satış  5200             belirsiz 2 · dosyada yok 1
    ciro          15.087.879,55
    komisyon (KDV hariç)   1.811.040,15
    komisyon (HB KDV'li)   1.979.025,43
    HARİÇ: AMAZON 11 kalem · 45.221,00 TL  (oran %1,00 — yer tutucu şüphesi)

⛔ **SONRAKİ NET-2 TAHMİN EDİLMEDİ.** Komisyon KDV'si indirilecek KDV'ye
giriyor ve NET-2 ödenecek KDV'yi de düşüyor; zinciri yalnız kâr motoru
bilir. Tahmini bir rakam basmak, sistemin kendi hesabı sanılacak bir sayı
üretirdi. Yazımdan SONRA aynı tablo yeniden basılır ve fark ÖLÇÜLÜR.

⚠ **MARJ DÜŞECEK VE BU BEKLENEN.** ₺1.811.040 komisyon ilk kez düşülüyor.
Düşüş **"bozuldu" değil, "İLK KEZ DOĞRU"** demektir.

**④ NE YAPILDI:** içe aktarma artık `KOMİSYON ORANI` kolonunu okuyup
`SaleItem.commissionRate`e yazıyor. Oranı okunamayan kalem **`oranYok`
kovasına düşüyor, sessizce boş yazılmıyor.** Komisyonsuz kanalda (DEPO)
oran `0` yazılır — `null` değil.

Beş ölçüt eklendi ve **beşi de mutasyonla kırmızı yandığı GÖRÜLDÜ**:
kaldıran yön (yazma satırı silindi · kapı silindi · `0` yerine `null` ·
makul aralık kapısı silindi) ve **yanlış kaynak yönü** (oran `KOMİSYON
TUTARI`ndan türetildi → KDV iki kez uygulanırdı).

**KAPSAM — ölçüldü:**

    iptalsiz kalem 5891 · oranı BOŞ 5333 (%90,5)
      TRENDYOL     3383 / 3910   (%86,5)
      HEPSIBURADA  1939 / 1964   (%98,7)
      AMAZON         11 /   11  (%100)
      N11             0 /    6    (%0)

    KAYNAK BAZINDA — ayrım keskin:
      satis-excel      5333 / 5333   (%100 boş)   ⭐
      elle girilmiş       0 /  147
      enumerasyon         0 /  411

**⭐ YÖN TERSİNE ÇIKTI — İLK HİPOTEZİM YANLIŞTI VE SİLİNMİYOR.**
"Oranı olmayan satışın `net2Amount`i null kalır, marj DÜŞÜK çıkar" dedim.
Ölçüm çürüttü: `net2Amount` **RULE_MISSING satışlarda da yazılıyor** —
yalnızca komisyon düşülmeden.

    profitStatus     satış   ciro            Σ net2          marj
    RULE_MISSING      2757    8.708.782,38    1.856.720,88   %21,32   ⭐
    CALCULATED         489    1.688.824,45      187.731,37   %11,12
    (boş)             2525    6.590.842,44             0,00       —

Yani ekrandaki marj **olduğundan YÜKSEK**, düşük değil. Komisyonu düşülmüş
kümenin marjı %11,12; düşülmemiş kümenin marjı %21,32.
⚠ **%11,12 "GERÇEK MARJ" DEĞİLDİR — BAYAT OKUMA RİSKİ.** Yalnız 489
satışlık, temsili olmayabilecek bir kümenin marjı; o küme `elle` ve
`enumerasyon` kaynaklı satışlardan oluşuyor ve `satis-excel` kümesini
temsil etmesi için hiçbir sebep yok. Kanıtladığı tek şey **yönün ters**
olduğu. Bu satır bir rapora alıntılanacaksa yanında bu şerh de gider.

**MARJ ŞERHİ BUNU HİÇ GÖRMÜYOR** — çünkü şerh MALİYET BAĞINI ölçüyor:

    ✓ ikisi de tam (maliyet + oran)            489 kalem
    ⚠ yalnız maliyet bağı eksik (oran var)      69 kalem   ← şerhin gördüğü
    ⭐ yalnız komisyon oranı eksik (maliyet var) 2829 kalem  ← şerh KÖR
    ⛔ ikisi de eksik                          2504 kalem

**② KURU KOŞUM SONUCU — dosyanın kendi kolonundan:**

    DOLDURULABİLİR 5330 / 5333  (%99,9)
      TRENDYOL 3381 · HEPSIBURADA 1938 · AMAZON 11
      belirsiz 2 · dosyada yok 1
    ciro 15.133.100,55  →  düşülecek komisyon (KDV hariç) 1.811.492,36

**KAYNAK SEÇİMİ — ikisi ölçümle ELENDİ:**
- **Tarife defteri:** yüklü 3 pencere var, oranı boş **5333 kalemin 0 tanesi**
  bir pencereye düşüyor. Ve zaten yasaktı — `dilimBul` kendi belgesinde
  _"kayda YAZILMAZ, kayıt kanalın kendi beyanından gelir (mimar kararı
  18.08.2026)"_ diyor. Tarife "ne olurdu"yu yanıtlar, "ne oldu"yu değil.
- **Hakediş:** 1284 kalem var, satışa bağlı olan **13**. Kaynak önceliğinde
  1. basamak ama kapsamı ~%1.
- **Satış dosyasının kolonu:** 2. basamak (kendi defterimiz), kapsam %99,9.

**⚠ KOLONUN NE ANLATTIĞI ÖLÇÜLDÜ — VE İLK OKUMAM YANLIŞTI:**
`(TUTAR/FİYAT) ÷ ORAN` dağılımı 3705 satırda `×1,20` çıkıyordu ve bunları
"tutmayan" diye saymıştım. Sapma değil — **Hepsiburada'nın komisyona
eklediği %20 KDV.** Anayasada yazılıydı; ölçütüm hesaba katmıyordu.

    5734 satır  ×1,00   (KDV'siz)
    3705 satır  ×1,20   (komisyona +%20 KDV)
      40 satır  başka   (kuyruk, ayrı sayılır)

⛔ Bu yüzden yazılacak değer `KOMİSYON ORANI` (**KDV HARİÇ**) olmalı,
`TUTAR/FİYAT` değil: motorda `HEPSIBURADA · KOMISYON_KDV · %20` kuralı
yüklü ve KDV'yi kendisi ekliyor. KDV dahil oran yazılsaydı **iki kez**
uygulanırdı.

**⚠ MARJ ŞERHİ ÜÇÜNCÜ SEBEBİ DE SAYMALI — AYRI KALEM (K67).** Şerh bugün
iki sebep ayrıştırıyor (`alimYok` · `bekleyen` · `donemDisi`), üçü de
MALİYET tarafında. **Komisyon oranı eksikliği hiç sayılmıyor** ve 2829
kalemi kör bırakıyor: o kalemlerin maliyeti VAR, şerh onları "kapsanan"
sayıyor, ama NET'leri komisyonsuz. Şerhin `kapsanmayanPay` ölçütü
maliyeti ölçüyor; NET'in DOĞRU hesaplandığını ölçmüyor.
⛔ ③ koştuktan sonra bu kova küçülecek ama SIFIRLANMAYACAK (Amazon 11 +
belirsiz 2 + dosyada yok 1 kalır) — o yüzden şerh yine de saymalı.

**⚠ AMAZON'UN %1'İ ŞÜPHELİ — YAZILMADAN ÖNCE DOĞRULANMALI.** 11 kalemin
hepsi tam `%1,00`. Amazon TR komisyonu tipik olarak %8–15. Bu bir yer
tutucu olabilir. _(Anayasa: "imkânsız görünen değer önce doğrulanır.")_

**⛔ ③ YAZMA TEK BAŞINA YETMEZ:** oran yazıldıktan sonra her satışın kârı
`karYenidenYaz` ile tazelenmeli, yoksa `net2Amount` komisyonsuz hâliyle
kalır ve ekran hiç değişmez.

**④ AÇIK KAPANMAZSA YENİDEN DOĞAR:** içe aktarma oranı yazmadığı sürece
her yeni koşum yine boş kalem üretir. Bugünkü 23 satış da öyle girdi.

---

## 🆕 K65 — ELDEN SATIŞ (DEPO) KANALI · 28.08.2026

> Kullanıcı düzeltmesi: `DEPO` bir depo hareketi DEĞİL, **elden yapılan
> satışların yazıldığı yer.** İçe aktarmadaki eski gerekçe çürüdü ve
> `canli-satis-ice-aktar.ts` içinde NIYE çevrildiğiyle birlikte duruyor.

| # | İş | Durum |
|---|---|---|
| ① | `DEPO` kanalı + `Elden Satış` hesabı + `KANAL_ESLEMESI` satırı | **[KOŞTU 28.08.2026]** — `AuditLog: KANAL_ACILDI`. Şema değişikliği YOK. |
| ② | 10 elden satışın içe aktarılması | **[BEKLİYOR]** — artık YALNIZ barkod/`Sale.code` sorunu |
| ③ | `Channel.type` vekil kaydı | **[KAYIT]** — kapanamaz, açılış şartı aşağıda |

**② NİYE BEKLİYOR — İKİ SEBEP, İKİSİ DE ÖLÇÜLDÜ:**
1. `Sipariş Numarası` kolonu DEPO satırlarında **BARKOD** taşıyor
   (`8720389039577`, `5702017747682`…). Olduğu gibi yazılsaydı barkod
   `Sale.code`a girerdi — hem yanlış hem `@unique` çakışması. Elden satışın
   sipariş numarası **yoktur**; doğru değer `null`.
2. ~~KDV ve stopaj elden satışta işliyor mu?~~ **CEVAPLANDI 28.08.2026** —
   kullanıcı: _"Elden satışta kargo ve pazaryeri yok, gerisi aynı."_
   Ve ölçüldü: **hiçbir `ChannelFee` gerekmiyor.**
   · KDV ürünün KENDİ kategorisinden geliyor (`kalem.kdvOrani`)
   · Stopaj motorun genel kuralı (`kar.ts:37`, `STOPAJ_ORANI = 1`)
   · Komisyon ve kargo YOK → kalem `commissionRate = 0` ile yazılır
   ⚠ `null` DEĞİL `0`: `null` "bilinmiyor" der ve `RULE_MISSING` üretir;
   `0` "komisyon yok" der ve NET hesaplanır (`kar.ts:198`).

Kapı mekanik: `ADIM2_BEKLEYEN` kümesi. Kuru koşumda **`adim2Bekliyor: 10`**
saydı — satırlar görünüyor ama yazılmıyor. Cevap gelince kümeden `DEPO`
çıkarılır.

**③ `type = OWN_STORE` VEKİLDİR — kapanamaz kayıt, görev DEĞİL.**
Elden satış "kendi siteniz" değildir; örtüşen şey DAVRANIŞ (üçüncü taraf
komisyonu yok), ad değil. Bugün zararsız çünkü **ölçüldü: `Channel.type`
kodun hiçbir yerinde OKUNMUYOR** — seed yazıyor, hiçbir ekran/karar branch
etmiyor. Şema değişikliği bu yüzden **hak edilmedi**.
> ⛔ **AÇILIŞ ŞARTI:** bir rapor/ekran ilk kez `Channel.type`a göre
> dallandığında gerçek enum değeri (`DIRECT`) eklenir — o gün migration hak
> edilmiş olur. Şartsız bekleyen alan, unutulmuş alandır.

**AYRI KOVALAR — 10'luk kümeye KARIŞTIRILMAZ:**
- `4440897248` — 10 hane "4" ile başlıyor: **HB iadesi**, DEPO değil ve
  **sistemde zaten var.** Kuru koşumda `TÜR=iade` olduğu için `turFarkli`
  kovasına düştü; DEPO kovasına hiç girmiyor. Bu turda **işlenmez.**
- `2024-07-07` — "Elden ( ahmet pekel )", komisyon 637 · kargo 120, kimliği
  çözülmüyor. Öteki 11'den farklı; `numarasiz` kovasında ayrı duruyor.

---

## 🆕 K64 — AMAZON SATIŞLARI · 28.08.2026

> Kullanıcı haklı çıktı: Amazon satışları **zaten `satis.xlsx` içinde** —
> 64/64 orada. Sisteme girmemeleri sessiz bir düşme değil, içe aktarmanın
> **bilinçli bekletmesiydi** (`KANAL_ESLEMESI` yalnız TY/HB/N11 taşıyordu).

| # | İş | Durum |
|---|---|---|
| ① | Amazon **SATIŞ** hesabı (`AMZN`) | **[KOŞTU 28.08.2026]** — `AuditLog: KANAL_HESABI_ACILDI` |
| ② | 23 satışın içe aktarılması (AMZN 11 + TY 12) | **[KOŞTU 28.08.2026]** — parti `satis-20260827234322` |
| ③ | 54 ASIN → varyant eşleştirmesi | **[BEKLİYOR]** — ②'den sonra |
| ④ | Amazon `ChannelFee` kuralları | **[BEKLİYOR]** — Amazon'un kendi hakediş raporu |
| ⑤ | `AMZN` hesabını PASİFE al | **[BEKLİYOR]** — ② bittikten sonra, Ayarlar → Kanallar |

**② KOŞTU — önce/sonra sayımı tuttu, ikinci koşum 0:**

    Sale           5780 → 5803   (fark 23, beklenen 23) ✓
    SaleItem       5900 → 5923   (fark 23, beklenen 23) ✓
    SALE_OUT       3323 → 3326   (fark  3, beklenen  3) ✓
    ikinci koşum:  plan 0 satış ✓

⚠ **23 KALEMİN YALNIZ 3'ÜNE STOK HAREKETİ YAZILDI — 20'sinde FIFO PARTİSİ
YOKTU.** Bu bir kusur değil, kural: parti yoksa hareket yazılmaz, negatif
stok üretilmez. Ama sonucu şu: o 20 ürünün stoğu DÜŞMEDİ ve maliyetleri
bağlanmadı — K55'in (alım defteri açığı) aynı kuyruğu.
Geri alma: `npm run canli:satis-aktar -- --geri=satis-20260827234322 --yaz`

**MAĞAZA KAPALI (kullanıcı, 28.08.2026) — hesap yine de açıldı.** Kapanmış bir
mağazanın geçmiş satışları da defterin parçasıdır; bağlanacak hesap olmasa
64 satış (₺255.555) hiçbir yere yazılamaz ve ciro eksik kalır. Kapanmışlık
`isActive` ile ifade edilir, hesabın YOKLUĞUYLA değil.
> ⚠ `isActive = true` açıldı ve sebebi yazılı: `false` olsaydı hesap satış
> listesinin SÜZGEÇ menüsünde de görünmezdi (`satislar/page.tsx:166`) ve
> kullanıcı kendi Amazon satışlarını süzemezdi. ② bitince ⑤ ile kapatılır.

**⚠ SORUM YANLIŞTI VE ÖLÇÜMLE DÜZELTİLDİ.** "Hangi hesap — S.ahmet, SEDA,
EKREM?" diye sordum; varsayımım satış hesabının bu üçünün içinde olduğuydu.
Ölçüm bunu çürüttü — **üçü de ALIŞ hesabı:**

    YAN1  EKREM     alisIcin=EVET  satisIcin=hayir   19 alım ·  0 satış
    ANA   S.ahmet   alisIcin=EVET  satisIcin=hayir   44 alım ·  0 satış
    YAN   SEDA      alisIcin=EVET  satisIcin=hayir   25 alım ·  0 satış

Yani Amazon **satış mağazası sistemde HİÇ TANIMLI DEĞİL.** Doğru soru:
_"Amazon'da sattığınız mağaza hesabının adı ne?"_ (TY/HB'de bu `AXCALI`.)

**ÖLÇÜLEN KAPSAM:** dosyada 65 Amazon satış satırı var; **54'ü SKU
kolonunda ASIN** (`B0…`) taşıyor ve hiçbir varyanta bağlı değil.
Kimliği bugün çözülen **11 satır · ₺45.221**.

**② KURU KOŞUM — içe aktarmanın KENDİ gövdesinden:**

    ② PLAN
       satış   23        KANAL BAŞINA:
       kalem   23          TY     12 satış     15856.00
       tutar   61077.00    AMZN   11 satış     45221.00

⚠ **AYRI SONDA YAZILDI VE `76` SAYDI — YANLIŞTI.** Sonda tarih kapısını,
belirsiz SKU elemesini ve kanal çelişkisi süzgecini taşımıyordu. Döküm
artık `yazilacaklar` dizisinden üretiliyor ve bunu bir bekçi ölçütü
sabitliyor (iki mutasyonla kırmızı yandığı görüldü).
_(Anayasa: "sonda parametresi ekranın parametresi değildir".)_

---

## 📌 AÇIK KALAN ÖLÇÜM ŞERHLERİ — 28.08.2026

| Kalem | Durum |
|---|---|
| **`axcali1752`** (Bialetti Moka Pot) | **[AÇIK]** — sistem dosyadan FAZLA gösteriyor; öteki yönün sorusu, ayrı ölçülecek |
| **A kalemi (HBCV) kapsamı** | **[KAPANMADI]** — "Listelerim" dökümü yalnız **AKTİF** listingleri veriyor; eşleşmeyen 385 kod KAPALI listinglerdir. Halil'in indirdiği dosya yanlış değil, **KAPSAMI dar.** Çare: kapalı listing dökümü ya da HB API |
| **C bölümü ölçüm kusuru** | **[KAYIT]** — "eşleşmeyen satırlar bu varyantların kodlarını taşıyor mu" sorusunun cevabı **tanım gereği sıfırdı**; döngüsel bir soruydu ve bulgu diye sunulmadı |

---

## 🚨 [YANLIŞ CEVAP VEREN EKRAN] — bu etiket varken YENİ CEPHE AÇILMAZ

> Bir ekran **rakam gösteriyor ve rakam yanlışsa**, o ekran susan bir
> ekrandan tehlikelidir: kullanıcı ona bakıp karar verir. Bu etiketi
> taşıyan kalem varken yeni bir cephe açılmaz — önce yanlış cevap susar.

| Ekran | Durum |
|---|---|
| **Nakit takvimi** | ✅ **ETİKET KALKTI 24.08.2026** — ekranın verdiği cevap, koşumun ölçtüğü diple **aynı**: 14 gün `−₺143.485,15` (dip 03.09) · 30 gün `−₺242.975,35` (dip 18.09). "Açık yok" artık yazılamıyor. |

> **Şu an bu etiketi taşıyan kalem YOK.**

---

## 📏 PANO KURALI — ORAN SAYISI KAPSAMIYLA YAZILIR

_Kullanıcı kararı 27.08.2026._ Bir marj/oran sayısı panoya girerken
**yanına ölçüldüğü KAPSAM da yazılır** — "kaç satış üstünden".

**Vaka:** _"gerçek marj %11,12"_ panoda **beş ayrı yerde** duruyordu. Kâr
tazeleme koşunca **%19,67** oldu ve eski rakam **çelişki gibi** göründü —
oysa ikisi de doğruydu: biri 487 satışın, öteki 3244 satışın marjı.

> **Kapsam yazılmayan bir oran, kapsam değiştiği an BAYATLAR — ve
> bayatlığı GÖRÜNMEZ olur.** Sayı hâlâ doğru göründüğü için kimse
> sorgulamaz; iki rakam yan yana gelince "hangisi doğru" diye tartışılır,
> oysa soru **"hangi küme"** olmalıdır.

⚠ Aşılan rakam **SİLİNMEZ**, `⚠ AŞILDI → yeni` diye işaretlenir. Elinde
eski rakam olan biri için kaynaksız bir sayı doğmasın.
⚠ **VE AYNI TABLO İKİ YERDEYSE İKİSİ DE İŞARETLENİR** — birini işaretleyip
ötekini bırakmak "hangisi güncel" sorusunu doğurur.
_("Kaynağı yazılmayan sayı kullanılamaz" kuralının oran tarafı.)_

## 📎 KAYIT ÇELİŞKİSİ — 25.08.2026, mimar düzeltmesi

> **Mimar tarafı da bir KAYIT KAYNAĞIDIR — ve pano ile çeliştiğinde
> ÖLÇÜM kazanır.** Bugün *"sıradaki teslim nakit takvimi, üç turdur
> bekliyor"* denildi; pano ise işi **24.08'de kapanmış** gösteriyordu
> (iki ayrı satırda, rakamlarıyla). Tahmin edilmedi, panoya bakıldı,
> çelişki kapandı: **kayıt geçerliydi, hatırlama bayattı.**

⚠ Aynı gün ikinci kez oldu: bugünün planı *"A3-① anahtar girilir
girilmez koş"* diyordu; pano **koştuğunu** yazıyordu. Yeniden koşuldu —
pano haklıydı, üstelik ölçüm tazelenmiş oldu.

**Not (iş değil, hatırlatma):** hakediş partilerinin düzenli yüklenmesi
**nakit ufkunun kendisidir** — tarife rutini (H10♻) gibi bir rutin satırı
hak ediyor. Sırası gelince açılır.

---

## ✅ 25.08.2026 — GÜN İÇİ KAPANANLAR

| İş | Durum |
|---|---|
| **K53 — TARİHLİ ENVANTER DEĞERİ** | ✅ **[KOŞTU]** — `/envanter-degeri?tarih=YYYY-MM-DD`. Kullanıcı tarih seçer, ekran o ana kadarki defteri kurar. 📊 **ÖLÇÜM ① — TÜR × İŞ TARİHİ ALANI:** sorunun varsayımı düzeltildi — **tür başına ayrı alan YOK, tek defter tek alan**: `StockMovement.occurredAt`, `[variantId, occurredAt]` indeksli. **15 yazma noktasının hepsi okundu, hepsi `occurredAt`i açıkça yazıyor** — yani "alanı olmayan tür" sınıfı yok. **Ama anlamı türe göre değişiyor ve asıl bulgu bu:** `PURCHASE_IN`·`SALE_OUT`·`RETURN_IN`·`ADJUSTMENT`·`COUNT_CORRECTION` → kullanıcı seçiyor (canlıda geriye tarihli kayıt VAR: 241/320 · 66/143 · 1/3 · 6/20 · 1/3 farklı gün) · `SALE_CANCEL_IN` ve satış düzenleme `ADJUSTMENT`'ları → `girdi.an` = işlem ANI, kullanıcı seçmiyor (0/7 farklı) · **`EXCHANGE_OUT` → `new Date()`, tek gerçek boşluk** (0/8 farklı). ⚠ **VEKİL KULLANILMADI** — `createdAt`e bağlamak tam yasaklanan şeydi; boşluk şerhle yaşıyor (bugün 8 hareket). 📊 **ÖLÇÜM ② — KURU KOŞUM:** `1 Haziran açılışı` → 78 `PURCHASE_IN`, net 265 adet, **başka tür YOK**; kaynak belge 84 alım · **0 satış** · 0 iade; defterin en eski hareketi `2025-08-18`. ⚠ **1 HAZİRAN SATIŞ TARAFINI HİÇ SINAMIYOR** (o tarihte defterde satış yok) — kullanıcı şartı gereği **İKİNCİ KURU KOŞUM `1 Ağustos`** koşuldu: giriş 531 · çıkış −5 · **LEDGER 526 = FIFO 526 ✓** — tüketim süzgeci ÇALIŞIYOR. **MOTOR:** `acikPartilerToplu(db, ids, sinir?)` — **ikinci motor açılmadı**, mevcut gövde parametrelendi; süzgeç **girişlere VE tüketimlere** uygulanıyor (yalnız girişlere uygulansaydı temmuzda tüketilen parti haziran fotoğrafında da tükenmiş görünürdü — stok DÜŞÜK çıkar, rakam makul, kimse fark etmez) ve **`occurredAt`ten, `createdAt`ten DEĞİL**. **DİL:** ekran adı "değer/fotoğraf", **"sayım" yasak ve bekçili**; kalıcı şerh _"kayıtlardan kurulmuş defter fotoğrafıdır — fiziksel sayım değildir"_ **koşulsuz** yazıyor (bugünün rakamı da fotoğraftır). **Pirinç şerh** kapsam için, **ay adı VERMEDEN** (ağustos %48 ölçüldü, öteki aylar ölçülmedi). **Sınır örnekle:** _"seçilen günün BAŞLANGICI itibarıyla"_. **Geçersiz/gelecek tarih sessizce bugüne DÜŞMEZ**, ekranda söylenir. **Excel aynı sınırı taşır** ve aynı gövdeden çözer. 🧪 `panel:dogrula` 507→**533** · **6 mutasyon** (tüketim süzgeci kaldırıldı · `createdAt`e bağlandı · başlığa "sayım" kondu · şerh koşula bağlandı · geçersiz tarih sessizleşti · Excel tarihi taşımadı) — 6'sı da kırmızı. ─── **② ARALIK MODU (26.08.2026, Halil seçimi):** ✅ **[KOŞTU]** — Halil dört okuma arasından bunu seçti (ölçülmüş rakamlarla soruldu: A 261 · B 266 · C 526 · D 531 adet — iki kata varan fark). **İKİ UÇ DA AÇIKÇA SEÇİLİR, BAZ TARİH YOK.** 📊 **GERÇEK KOŞUM:** `01.06 → 31.07` → açılış **265** (₺543.664,54) · kapanış **526** (₺1.379.065,09) · fark **+261** (₺835.400,55) · **çapraz ✓ ledger neti +261**. ⚠ **KOMUTTAKİ "1 Ağustos" BEKLENTİSİ DÜZELTİLDİ, RAKAM BÜKÜLMEDİ:** kabul edilen kurala göre **bitiş günü döneme DAHİL**, o yüzden `01.06 → 01.08` kapanışı **529** çıkıyor (1 Ağustos'ta 3 adet daha girmiş). Beklenen 526, `bitiş = 31 Temmuz`da çıkıyor. İkisi de doğru; sınır kuralı tam da tasarlandığı gibi çalışıyor. **SINIRLAR ASİMETRİK VE BİLİNÇLİ:** açılış = başlangıç gününün BAŞI, kapanış = bitiş gününün SONU. Aynı kuralla kurulsaydı dönem bir gün eksik olurdu ve **3 adet sessizce kaybolurdu**. ⚠ **ÜÇÜNCÜ HESAP YOLU AÇILMADI:** fark, iki fotoğrafın ÇIKARMASI; aynı motor iki kez koşuyor. ⚠ **İÇ TUTARLILIK ÇAPRAZI ÖLÇÜLDÜ, VARSAYILMADI — VE HEM SUSMAYI HEM KONUŞMAYI BİLİYOR:** `01.06–31.07` ve `01.06–01.08` → **✓ tutuyor**; `20.08–25.08` → **✗ ayrışma 2** — yani **K54 kendiliğinden görünür oldu**. Ekran bunu söylüyor ama **hüküm vermiyor**. ⚠ **TEK UÇ = HATA**, ters sıra = hata, gelecek = hata — **her sebep AYRI mesaj** (tek bir "geçersiz" mesajı NE yanlış yapıldığını gizlerdi). **Aynı gün geçerli** (tek günlük dönem meşru). ⚠ **TEK TARİH DAVRANIŞI KORUNDU** (geriye uyumlu, mutasyonla sınandı). **Excel ÜÇ SAYFA** — açılış · kapanış · fark, ve **çapraz şerhi dosyanın İÇİNDE** (ekranda uyarı görüp dosyayı indiren biri orada bulamazsa temiz sanır). 🧪 `panel:dogrula` 533→**560** · **6 mutasyon** (bitiş sınırı gün başı · ters sıra serbest · tek uç varsayılsın · fark ayrı sorgudan · tek tarih bozuldu · çapraz hep tutuyor desin) — 6'sı da kırmızı. ⚠ **"BİR ÇOK ÜRÜNDE BU DEĞER SIFIR, HESAPLAR YANLIŞ MI" — HESAP DOĞRU, SAĞLAMASI YAPILDI.** Kullanıcı üst üste `₺0,00` görüp sordu. **DÖRT BAĞIMSIZ YOLLA sağlandı** (`01.06→05.07`): ① ham hareketlerden ELLE kurulan FIFO **265 → 399 · ₺543.664,54 → ₺886.463,48** ② motor **birebir aynı, kuruşuna** ③ saf ledger toplamı (FIFO'ya hiç bakmadan) **265 → 399, fark +134** ④ kaynak belgeler **alım +136 · satış −2 = +134**. ⚠ **Motor kendi kendini onaylamasın diye ELLE yol motoru HİÇ ÇAĞIRMIYOR** (anayasa: kendi kendini doğrulayan ölçüm ölçüm değildir). **YANLIŞ OLAN EKRANDI:** 73 satırın **43'ü** dönemde hiç değişmemişti ve tablo **SIRASIZDI** (`Map` ekleme sırası) — hepsi tepede duruyordu. Üstelik **sıralama düğmeleri aralık görünümüne hiç etki etmiyordu**: duran ama iş yapmayan düğme (İlke #5). **Çözüm:** satırlar **mutlak para hareketine göre** sıralanıyor (azalış da üstte — stok erimesi görülmesi gereken şeydir), sıra **kararlı**, değişmeyen satır **gizlenmiyor ama SAYILIYOR ve ekranda söyleniyor**, ölü sıralama düğmeleri aralıkta çizilmiyor. 🧪 +7 kontrol · 5 mutasyon. ⚠ **VE HALİL TESTİ RAKAM UYUŞMAZLIĞIYLA DÜŞTÜ — HATA BENDEYDİ:** ekran açılışta `₺453.053,78`, teslim raporum `₺543.664,54` diyordu. **İKİSİ DE DOĞRUYDU:** ekran `Mal bedeli (KDV hariç)`, raporum ham `Ödenen (KDV dahil)` toplamını ölçmüştü. ⚠ **ADET RAKAMLARI BİREBİR TUTUYORDU** (265 · 526 · +261) — sapan yalnız paraydı. ⚠ **VE FARK SABİT ÇARPAN DEĞİL:** ölçüldü, açılışta oran tam `1,200000` (hepsi %20), kapanışta `1,194847` (karışık oran, KDV kategoriden). _"1,2'ye böl"_ diye çevrilemez. **Çözüm:** aralık görünümü artık **iki tabanı da ETİKETLİ** taşıyor — tek fotoğraf görünümü zaten öyle yapıyordu, aralığın yapmaması İlke #10 ihlaliydi. Sütun başlıkları ve Excel sütunları da tabanı söylüyor. Anayasaya madde: _"para rakamı tabanıyla birlikte yazılır."_ 🧪 +4 kontrol · 4 mutasyon — **biri önce YEŞİL kaldı** (desen fark sayfasının başlığında da geçiyordu → 9. vaka). ⚠ **CANLI ARIZA — HALİL BULGULADI VE ÖZELLİK HİÇ KULLANILAMIYORDU:** _"tarihler giriliyor fakat program tarihleri kaydetmiyor ve envanter rakamı değişmiyor."_ **Aralık alanına yazmak İMKÂNSIZDI:** alanların değeri doğrudan ADRESTEN geliyordu ve adrese gidiş yalnız iki uç da doluyken tetikleniyordu; ilk tarihi girerken ikinci uç zorunlu olarak boş → gidiş yok → adres değişmiyor → `value` hâlâ `""` → **React her tuşta girdiyi siliyor.** ⚠ **565 KONTROL YEŞİLDİ VE HİÇBİRİ SÖYLEMEDİ** — saf kural, sunucu, sözlük, Excel hepsi doğruydu; kullanıcıya ULAŞAN yol kopuktu. **Çözüm:** gerçeğin kaynağı YEREL DURUM, adres yalnız tamamlanmış sonucu taşır; öteki uç da yerelden okunuyor (çekirdek buydu). Yarım seçimde ekran ne beklendiğini SÖYLÜYOR. Anayasaya madde: _"kontrollü girdi, durumu olmadan yazılamaz."_ 🧪 +5 kontrol · 5 mutasyon — **biri önce YEŞİL kaldı** (render koşulu öldürüldü, iki desen dosyada durdu → desen tablosuna 8. vaka). ⚠ **VE DÖRT ÖLÇÜT ESKİDİ, SUSTURULMADI GENİŞLETİLDİ:** Excel parametresi tekten üçe çıktı · hata mesajı tekilden çoğula geçti · motor sayımı `typeof` yüzünden 3 sayıyordu (çağrı yerine bağlandı). |
| **K51 — MENÜ VERİYE DÖNDÜ** | ✅ **[KOŞTU]** — `/ayarlar/menu`. Sıra ve gruplama artık `Company.menuDuzeni`de; kullanıcı ok düğmeleriyle diziyor, açılır listeyle gruba taşıyor. 📊 **MERDİVEN ÖLÇÜLDÜ:** ① `Company`de serbest metin YOK (6 kolon ölçüldü) ② `AuditLog` current-state deposu DEĞİL — menü HER RENDER'da okunuyor, `ORDER BY + LIMIT 1` gerekirdi (232 satır, büyüyor) ③ türetilemez ④ **SÜTUN** (yeni tablo değil). Kuru koşum → canlı → **36 migration** → yerel. ⚠ **EN KRİTİK KİLİT: KAYITLI DÜZEN BİR EKRANI GİZLEYEMEZ.** Katalog KODDA; kayıt yalnız sırayı söyler. Tersi yapılsaydı koda eklenen yeni ekran menüde HİÇ görünmezdi ve kimse ayarlara girip eklemeyi düşünmezdi — `/iadeler`in 13.08'de sessizce kaybolmasının menü hâli. Katalogda var/kayıtta yok → varsayılan yerine **eklenir ve BEYAN edilir**; kayıtta var/katalogda yok → **yok sayılır ve SAYILIR**. ⚠ **BOŞ KAYIT MENÜYÜ BOŞALTAMAZ**, **bozuk JSON ÇÖKERTMEZ** (menü her sayfada çiziliyor), **aynı öğe iki yerde duramaz**, **grubu bulunamayan ekran günlüğe düşer**. ⚠ **`Panel` ve `Menü düzeni` KİLİTLİ** — kullanıcı kendi menüsünü kilitleyip bir daha açamasın diye; kilit hem katalogda hem YAZMA eyleminde, ikisi de mutasyonla sınandı. ⚠ **SÜRÜKLE-BIRAK YOK, bilerek:** telefonda parmakla tutup kaydırmak sayfayı da kaydırır; ok düğmeleri her cihazda aynı (44 px, İlke #8). ⚠ **V2 (grup ekleme/adlandırma) İÇİN BİÇİM HAZIR VE PROVA EDİLDİ:** grup kaydı isteğe bağlı `ad` alanı kabul ediyor, V1 yazmıyor ama **silmiyor da** — bekçi V2 şekilli bir kaydı V1 gövdesinden geçirip sıranın korunduğunu ölçüyor. İddia değil prova. ⚠ **BEKÇİ ÖLÇÜTÜ TAŞINDI, SUSTURULMADI:** _"hep açık liste en fazla N öğe"_ ve elle tutulan _"kullanıcının verdiği SIRA"_ kontrolleri **kaldırıldı** — ikisi de artık kullanıcının TERCİHİNİ polisliyordu. Yerlerine YAPI kontrolleri geldi: her katalog kaleminin ikonu/adresi/etiketi var mı · varsayılan grubu tanımlı mı · mükerrer anahtar var mı · sabit liste kenar çubuğuna geri geldi mi. **"7 → 8 → 9" tartışması böylece kapandı.** ⚠ **VE `el-kitabi:dogrula` KIRMIZI YANDI — HAKLIYDI:** menü kaynağı değişince `app-sidebar.tsx` metnini tarayan ölçüt "2 öğe buldum" dedi. Kod yanlış değildi, ölçüt eskimişti; katalogtan İÇERİ ALINACAK şekilde taşındı. ⚠ **VE `npm run build` BİR KUSUR YAKALADI — `tsc` + 51 BEKÇİ YEŞİLKEN:** `MENU_IZNI` sabiti `"use server"` dosyasından dışa aktarılıyordu, _"a 'use server' file can only export async functions"_. Derleme, bekçilerin görmediği ayrı bir kapıdır. 🧪 `panel:dogrula` 469→**503** · **8 mutasyon** (yeni ekran gizlensin · tanınmayan sessizce geçsin · aynı öğe iki yerde · bozuk JSON çöksün · ikonsuz kalem · kilit kalksın · yanlış grup adı · sabit liste geri gelsin) + **2 V2 mutasyonu** (`ad` reddedilsin · yazma `ad`ı silsin) — hepsi kırmızı. `el-kitabi:dogrula` +1 bölüm (Ayarlar — Menü düzeni, 2 sık hata). ⚠ **VE HALİL BULGULADI — TESLİMDEN DAKİKALAR SONRA:** _"ok'a bastım, bir üste çıkmıyor."_ **Taşıma ÇALIŞIYORDU; GÖRÜNMÜYORDU.** Saf mantık ayrıca koşturulup doğrulandı, buton doğru bağlıydı, deploy bekçisi yeşildi. Kusur **geri bildirimdeydi ve İKİ TANEYDİ:** ① sol menü kaydedene kadar değişmiyor (tasarım gereği) ama **ekran bunu söylemiyordu** — kullanıcı oka basıp SOL MENÜYE bakıyordu ② _"Kaydedilmemiş değişiklik var"_ ve **Kaydet düğmesi ~30 satırın altındaydı**, ekranın dışında. Çözüm: taşınan satır **mavi çerçeveyle vurgulanıyor** (ok VE grup seçici) · kaydet şeridi **yapışkan** · _"sol menü kaydettikten sonra değişir"_ ekranda yazıyor. ⚠ **DERS ANAYASADA ZATEN VARDI:** _"doğru davranışın GÖRÜNMEZLİĞİ de yalancı yeşildir"_ — muafiyet vakasının arayüz tarafı. **503 kontrol yeşildi ve hiçbiri özelliğin KULLANILAMAZ olduğunu söylemedi.** `panel:dogrula` 503→**507**, 4 mutasyon. ⚠ **VE ASIL KEŞİF SORUNU ORTAYA ÇIKTI:** kullanıcı `Menü düzeni` ekranını **`Ayarlar` altında aradı** — öyle bir grup YOKTU (ayar ekranları `Tanımlar` ve `Veri` altına dağılmıştı) ve ekrana hiç ulaşamadı. **`Ayarlar` grubu açıldı:** `Kullanıcılar · Roller · Menü düzeni`. Ölçüt net — `Tanımlar` **İŞ VERİSİ** tanımlar (raf, kategori, tedarikçi: operasyonun konuştuğu şeyler), `Ayarlar` **sistemin kendisidir**. _Bir ekranın nerede olması gerektiğini, onu ARAYAN söyler._ ⚠ Ve ölçüldü ki `menuDuzeni` canlıda **NULL** — kullanıcı hiç kaydetmemiş, yani yeni grup ona görünecek (kayıtlı düzen olsaydı kendi tercihi kazanırdı ve grup boş kalırdı). |
| **Menü sırası — kullanıcı listesi** | ✅ **[KOŞTU]** — kullanıcı sırayı 25.08'de BİREBİR verdi: `Panel · Satış · Alımlar · Ürünler · Stok · İade · Paketleme · Barkod okut · Fiyat Denemesi`. ⚠ **ÖNCEKİ SIRA BENİM ÇIKARIMIMDI** (_alım önce, çünkü stok önce gelir_); kullanıcı günü tersten yaşıyor — gün **satışla** açılıyor. **Sıra gerekçe istemez: sırayı işi yapan bilir.** ⚠ **İKİ EKRAN GRUPTAN GÜNLÜĞE ÇIKTI:** `urunler` ve `okut`. İkincisi 22.08'de *"sıklığa göre günlük listeye ait"* diye işaretlenmiş ve karar kullanıcıya SORULMUŞTU — cevap bu listeyle geldi. ⚠ **VE BİR EKRAN GÜNLÜKTEN ÇIKTI: `Kârlılık kartı` listede YOK.** Silinmedi, "Ürün ve kanal" grubuna taşındı; adresi (`/kart`) ve davranışı aynı, geri alınması **tek satır**. ✅ **ONAYLANDI 25.08.2026:** listeden düşmesi kasıtlı değildi (kullanıcı unutmuş) ama **grupta kalması onaylandı** — yani sonuç aynı, gerekçe netleşti. ⚠ **KAYDA GEÇEN İLKE:** _menü sırası KULLANIM GERÇEĞİNDEN gelir, çıkarımdan değil._ Benim dizilimim mantıklıydı (alım→stok→satış) ve **yanlıştı**; kullanıcının günü satışla açılıyor. Eski gerekçe (_"mağazada telefonla barkod okutup alım kararı verilen an"_) dosyada bırakıldı — çürüdüğü için değil, kullanıcı gününü daha iyi bildiği için taşındı. 🧪 `panel:dogrula` +1 kontrol · **sınır 8 → 9, kaynağıyla** (bu sayı bir ölçüm değil, kullanıcının onayladığı listenin uzunluğu — üç kararın üçü de yazılı). ⚠ **VE ARTIK YALNIZ SAYI DEĞİL SIRA DA SINANIYOR:** sayı sınırı listenin UZAMASINI durdurur ama İÇİNİN karışmasını durdurmaz; iki satırın yeri sessizce değişse hiçbir bekçi görmezdi. 2 mutasyon (sıra bozuldu · onuncu öge eklendi) — ikisi de kırmızı. ⏭ Kalıcı çözüm **K51**. |
| **K49 — tarife kapsam boşluğu** | ✅ **[KOŞTU]** — ekran üç pencereyi de AYRI AYRI doğru gösteriyordu ama **aralarındaki deliği hiç söylemiyordu**; 72 saat ancak veritabanına elle bakınca göründü. 📊 **ÖLÇÜM (canlı, salt okuma):** 3 pencere · `14–18.08` (96,0sa · 640 kalem) · `21–25.08` (96,0sa · 672) · `25.08–01.09` (**168,0sa** · 712). **DELİK: `18.08 07:59 → 21.08 08:00` = 72 saat 1 dakika · 2 TAM gün (19 · 20 Ağustos) · o aralıkta 14 SATIŞ var.** ⚠ **İLK ÖLÇÜM 16'YDI, AŞILDI — ve niye aşıldığı yazılıyor:** ilk sorguda iptal süzgeci yoktu ve `iptal:bekci` bunu KIRMIZI yakaladı. İptal edilmiş satışta zaten kâr hesaplanmıyor; onu saymak kaybı **olduğundan büyük** gösterirdi. Geçerli rakam **14**, eski **16** iptalli iki kaydı da içeriyordu. ⚠ **KAYIP TELAFİ EDİLEMEZ:** TY'nin tam dilimli ileri tarifesi arşivden inmiyor — delik **kapanmaz, yalnız görünür olur.** ⚠ **EŞİK GEDİĞE KONDU:** kaynak dosya pencereyi `07:59` bitirip `08:00` başlatıyor, yani bitişik pencerelerde bile **60 saniyelik dikiş** var. Ölçülen dağılım iki noktadan ibaret ve arası uçurum — `0,017sa (dikiş)` … `72sa (delik)`; eşik **1 saat**, tam gediğin içinde. ⚠ **GÜN SAYIMI EŞİKSİZ VE UÇLARI SAYMAZ:** 18.08 saat 07:59'a kadar, 21.08 saat 08:00'den sonra kapsanıyor — "4 gün" deseydik iki günü haksız yere kayıp ilan ederdik. Saat dilimi aritmetiği hiç yapılmadı, yalnız takvim günü kıyası. ⚠ **BOŞLUK BÜTÜN GEÇMİŞTEN hesaplanıyor**, listelenen son 10'dan değil — kesilmiş listeden hesaplansaydı 11. pencerenin öncesindeki delik hiç doğmaz ve ekran *"kapsam kesintisiz"* derdi (sayfalamanın yalancı yeşili). Listelenemeyen boşluk varsa **sayısı yazılıyor**. ⚠ **PANELE TAŞINMADI, BİLEREK:** kapanamayan bir uyarı görev kutusunda sonsuza kadar yanar ve rozetin tamamına olan güveni götürür. **İki yön de sınandı** — geçmiş delik rozeti YAKMIYOR, biten pencere hâlâ YAKIYOR. ⚠ **TUTANAK KUSUR İLE SINIRI AYIRT ETTİRİYOR (kullanıcı düzeltmesi):** kayıt ilk hâlinde _"ara verdin"_ diye okundu; **kronoloji tersini söylüyor ve ölçüldü** — sistemin İLK tarife kaydı `18.08 14:36` ve o kayıt bile **geriye dönük** (yüklediği pencere o sabah 07:59'da bitmişti); delik penceresi `18.08 08:00`'de, yani sistemde **henüz tek bir tarife bile yokken** 6,6 saat önce açıldı. `21.08` penceresi `22.08 00:50`'de (pencere AÇIKKEN), `25.08` penceresi `25.08 03:00`'te (pencere BAŞLAMADAN) yüklendi → **rutin kurulduğundan beri kaçan pencere 0.** Ekran artık bunu kendisi söylüyor. ⚠ **Ölçüt tarih gömülerek değil VERİDEN** (`min(yuklendiAt)`) — ve `pencereBaslangic` DEĞİL, çünkü ilk yükleme geriye dönüktü. ⚠ **Muafiyet sınırsız değil:** rutinden SONRA kaçan pencere hâlâ kusur (mutasyonla sınandı). ⚠ **UÇ DAMGASINDA SAAT VAR:** `.slice(0,10)` yapılsaydı 72 saatlik delik *"18→21, arada bir şey yok"* diye okunurdu — ekranın zaten bir kez düştüğü tuzağın ters yönü. ⚠ **VE BEKÇİ BU TESLİMDE GERÇEK BİR KUSUR YAKALADI:** boşluğa düşen satışları sayan sorgu iptal süzgeci taşımıyordu; `iptal:bekci` (kaynak tarayan, liste tutmayan bekçi) `page.tsx:121`'i adıyla gösterdi. Ekrana basılacak rakam **16 → 14**. ⚠ **VE BU BİR KAYIP ABARTISIYDI:** kaybı olduğundan küçük göstermek açık hatadır ve aranır; **büyük göstermek de aynı ölçüde hatadır ama kimse kontrol etmez** — kötü haber, iyi haberden daha az sorgulanır. Anayasaya madde olarak girdi. Bekçi turu rutin koşulmasaydı yanlış bir sayı yayımlanacaktı. ✅ **"14 SATIŞIN KOMİSYON ORANINI DÜZELTELİM Mİ" — KAPANDI 25.08.2026, ÖLÇÜLDÜ, DÜZELTİLECEK BİR ŞEY YOK.** Kullanıcı sordu; ölçüm (canlı, salt okuma): **14 satış · 14 kalem · komisyon oranı YOK: 0 · NET-2 hesaplanmamış: 0 · hepsi `CALCULATED`.** Oranlar kayıtlı ve kâr hesaplanmış. ⚠ **VE DELİK BU SATIŞLARA HİÇBİR ŞEY KAYBETTİRMEDİ:** tarife snapshot'ı (`commissionTarifeId`) **bütün defterde 0/140** — KAPSANAN pencerede duran 31 kalemde de boş. Yani deliğin bedeli bu satışlarda değil, **`Fiyat dene`de**: o dönem için _"şu fiyata satsam komisyon ne olur"_ sorusu cevapsız kalır. ⚠ **DELİĞİN GERÇEK BEDELİ BÖYLECE TANIMLANDI:** satış defteri DEĞİL, o dönem için `Fiyat dene`nin susması. Kayıp yeri yanlış tarif edilseydi düzeltilecek bir şey aranır ve doğru çalışan kayıtlara dokunulurdu. ⚠ **BULGU — `commissionTarifeId`'nin HİÇBİR YAZICISI YOK** (uygulama genelinde sıfır atama): şema _"bu tarifeden oran snapshot'lamış satış kalemleri"_ diyor, kod bunu hiç yapmıyor. Kolon başlığı bir iddiadır. **Bugün zararsız** — oran zaten `SaleItem.commissionRate`'te donmuş durumda ve doğruluğu ondan geliyor; kayıp yalnız **köken izi** (hangi pencereden geldiği). Kalem açıldı: **K52**. ⚠ **ORAN DOĞRU MU sorusu AYRIDIR ve cevabı tarifede değil FATURADADIR** — kullanıcının önerisi (_"satış faturalarından bakarız"_) kaynak sırasında **1. basamak**, tarifeden üstün: tarife niyeti, fatura sonucu söyler. Araç zaten var: `npm run canli:oran-denetimi -- --dosya="…"`. 🧪 `tarife:dogrula` 98→**132** · **16 mutasyon, 16'sı da kırmızı** (eşik ↑ · eşik ↓ · hesap ayrımı · gömülü pencere · gün sayımı uçları · render koşulu · kesilmiş liste · "kapanmaz" cümlesi · saat kırpması · **panel deliği görev sayarsa** · **rozet susturulursa** · görüş sınırı hepsini affeder · hiçbirini affetmez · kayıt yokken sınır iddia eder · sınır cümlesi çizilmez · sınır pencere tarihinden okunur). |
| **Gider kartla ödenebiliyor** | ✅ **[KOŞTU]** — kullanıcı: _"giderleri ve vergileri de kartla ödüyorum; bugün 4-5 binlik vergi ödedim."_ Ölçülen boşluk: `kartBorcuHesapla` YALNIZ alımlardan besleniyordu, kartla ödenen gider kart borcunda ve **nakit takviminde HİÇ görünmüyordu**. `Expense.creditCardId` + `installmentCount` (adlar alımla birebir aynı — iki ad, iki zihin modeli demekti). ⚠ **Taksit var çünkü kullanıcı SONRADAN böldürüyor:** _"devlete peşin kartla ödüyorum, sonra banka uygulamasına girip taksit seçeneği varsa böldürüyorum."_ Tek çekim varsayılsaydı borç yanlış aya yığılırdı. ⚠ **GERİ DOLDURMA YOK ve bu bilinçli** — mevcut giderlerin hangisinin kartla ödendiğini sistem bilmiyor; uydurulmuş bir kart bağı kart borcunu **olmayan bir borçla** şişirirdi. ⚠ **DÖNÜŞÜM TEK GÖVDEDE** (`lib/kart-gideri.ts`), dört çağrı yeri var; ayrı yazılsaydı iki ekran aynı kart için farklı borç gösterirdi. ⚠ **Para birimi ÇEVRİLMEZ**, atlanan gider **sayılır** ve ekranda söylenir. |
| **Gider formu kaydedilemiyordu** | ✅ **[KOŞTU] — CANLI HATA, BENİM HATAM.** Her kayıtta _"Taksit sayısı tam sayı olmalı"_ ve gider hiç kaydedilemiyordu. Kök neden: şema doğruluyordu, yazma kullanıyordu, **ama `formuOku` alanları formdan HİÇ OKUMUYORDU** — `veri.installmentCount` hep `undefined`. ⚠ **BEKÇİ NİYE YAKALAMADI:** zincirin **iki ucunu** sınıyordu (formda alan var mı · yazmada kullanılıyor mu) ama **ORTASINI** değil. Anayasaya madde olarak girdi: _"bir zincir, halkalarının VARLIĞIYLA değil BAĞLANTISIYLA sınanır."_ **Taksit isteğe bağlı yapıldı** (kullanıcı kararı): boş bırakmak meşru bir cevap — tek çekim. |
| **Ödeme yöntemi — Nakit / Havale / Kart** | ✅ **[KOŞTU]** — kullanıcı: _"havale ile ödeme veya cash ödeme ana kategorileri olmalı, kartla ödeme tıklanırsa altta kartlar açılsın."_ `Expense.odemeYontemi ENUM('NAKIT','HAVALE','KART') NULL` — kuru koşum (canlı, salt okuma: kolon yok · 11 gider · MariaDB 10.11) → canlı koşum → damga (**35 migration**) → yerel. ⚠ **SAKLANDI, ÇÜNKÜ SAKLAMAMANIN BEDELİ ÖLÇÜLDÜ:** form üç seçenek gösterip seçimi saklamasaydı düzenlemeye girildiğinde "Havale" seçilmiş bir gider ekranda **başka türlü görünürdü**. Ekranın yanlış bir şey göstermesi bir sütundan pahalıdır. ⚠ **GERİ DOLDURMA YOK:** eski kayıtlar `null` kalır, ekran **"Belirtilmedi"** der — "Nakit" VARSAYILMAZ. _(Alanın doğum tarihi 25.08.2026; ondan öncesi için boşluk hüküm değildir.)_ ⚠ **YÖNTEM YOK + KART VAR ise ekran "Kartla" DEMEZ**, `"Belirtilmedi · Garanti"` der — iki olgu ayrı yazılır, kartın varlığından yöntem **çıkarılmaz**. ⚠ **HİÇBİR HESABA GİRMİYOR** (bilinçli, bekçiyle kilitli): borç `creditCardId`den yürür, bu alan beyan/görünüm. Biri gün gelip hesaba bağlarsa bekçi kırmızı yanar ve karar **yeniden verilir**. ⚠ **NAKİT/HAVALE seçilince kart SESSİZCE SİLİNMEZ** — çelişki ekranda söylenir, kullanıcı tek tıkla kaldırır; sessiz silme kart borcunu uyarısız azaltırdı. ⚠ **Sütun AÇILMADI** (tablo zaten 8 sütunla tavanın üstünde); bilgi açıklama hücresinin ikinci satırında. Ekran ve Excel **aynı gövdeyi** çağırıyor (`lib/gider-odemesi.ts`). 🧪 `kart-odeme:dogrula` 135→**169** · **13 mutasyon**, ikisi önce YEŞİL kaldı ve bekçi düzeltildi (① `const celiski =` aranıyordu, render koşulu `{false ? (` yapılınca dal hiç çizilmedi ② `yontemSec`in karta dokunmadığı hiç ölçülmüyordu). |
| **Menü grupları açılıp kapanmıyordu** | ✅ **[KOŞTU] — İKİ AYRI KUSUR.** ① _"Tanımlar devamlı açık kalıyor"_: `acik = icindeSecili \|\| acikKayit` ifadesi, o grubun içindeki bir sayfadayken grubu **zorla açık** tutuyordu — başlığa basmak hiçbir şey yapmıyordu (tıklanınca iş yapmayan düğme = sessiz başarısızlık, #5). **Üç durum** yapıldı; otomatik açılma kaldırılmadı ama **açık tercih onu yeniyor**. ② _"Para kategorisi açılıp kapanmıyor"_: durum YALNIZ `localStorage`'ta yaşıyordu ve yazma başarısız olursa `catch {}` onu **sessizce yutuyordu**. Artık gerçeğin kaynağı **bellek**, depolama yalnız kalıcılık. ⚠ Anayasaya madde: _"kalıcılık katmanı, çalışma katmanının önkoşulu yapılmaz"_ — **sessiz yutma sınıfının üçüncü üyesi** (kamera `catch`i · menü `catch {}`). 🧪 `panel:dogrula` +3 kontrol · 3 mutasyon. |
| **Geçici betik kalıbı** | ✅ **[KOŞTU]** — `scripts/tmp/` + `.gitignore`. 24.08'de bir ölçüm betiği commit'e sızmıştı; sebep dikkatsizlik değil **sıralamaydı** (silme komutu yazma komutuyla aynı zincirde koşunca dosya doğmadan çalıştı). ⚠ **MEKANİZMA, ALIŞKANLIK DEĞİL:** _"bir dahaki sefere silerim"_ bir niyettir; niyet unutulur, `.gitignore` unutmaz. ⚠ **İZİN LİSTESİ, YASAK LİSTESİ DEĞİL:** her şey yok sayılır, `BENIOKU.md` tek istisna — `*.ts` yok sayılsaydı yarın yazılan bir `.mjs` sızardı. 🧪 `gecici:dogrula` (11 kontrol) — **ölçüt metin değil DAVRANIŞ**: `.gitignore` okunmuyor, **git'in kendisine soruluyor** (`git check-ignore`), yoksa kuralı ileride ezen bir satır görünmezdi. 3 mutasyon (kural kaldırıldı · `.ts`'e daraltıldı · istisna kaldırıldı) — 3'ü de kırmızı. **Bekçi sayısı 50 → 51.** |
| **El kitabı — gider bölümü** | ✅ **[KOŞTU]** — kullanıcı sormuştu: _"KDV yazmayın diyor; KDV çıkmadığı zaman ödenen damga vergisi var, 791 TL, onu yazıyor muyuz? Bir de gelir vergisini yazıyor muyuz? Kitapta detay yok."_ Kitap gerçekten susuyordu. **Eklendi:** hangi vergi nereye tablosu (damga · MTV · ödenen gelir vergisi → **EVET, KDV 0** · ödenecek KDV · stopaj → **HAYIR**) · **fark bloğu** (kâr motorunun reddedilmiş varsayımsal %15'i ≠ fiilen ödenen gelir vergisi — tek ortak yanı adı) · kart/taksit akışı (kullanıcının kendi anlattığı "bankada sonradan böldürme" sırasıyla) · para birimi kuralı · "Belirtilmedi" ne demek · 4 sık hata. 🧪 `el-kitabi:dogrula` 41→**52** · 6 mutasyon; **biri İKİ KEZ yeşil kaldı** — `"Damga vergisi"` bölümde ÜÇ kez geçiyor, satıra daraltınca da MTV satırının GEREKÇE hücresi (_"Damga vergisiyle aynı mantık"_) yakalanıyordu. Ancak **ilk hücreye** (kalem adı) bağlanınca kırmızı yandı. |
| **Push kapısı** | ✅ **[KOŞTU]** `.githooks/pre-push` → bekçi sıfır dönmeden push geçmez. `core.hooksPath` ile kurulur (`prepare`), yani **depoyla gelir** — kişisel alışkanlık değil. 🧪 **Mutasyonla sınandı** (kasıtlı derleme hatası → `exit 1`) **ve ilk gün gerçek bir push durdurdu**: `okuma:dogrula` eskimişti (raf dalı öne geçince desen kaydı), ölçüt **güncellendi, susturulmadı**. ⚠ **DÜRÜSTLÜK SINIRI KAYITLI:** `git push --no-verify` bu kapıyı atlar ve git'ten kaldırılamaz — koruma **"kazayla imkânsız"**, "mekanik imkânsız" DEĞİL. |
| **Kamera — kargo barkodu** | ✅ **KAPANDI 25.08.2026, Halil doğruladı: _"şimdi çalışıyor"_.** Kök neden **çözünürlük**: `getUserMedia` yalnız `facingMode` istiyordu, tarayıcı çoğu cihazda **640×480** veriyor. EAN-13 ürün barkodu ~95 modül → modül başına **~6 px** (okur); 16 haneli kargo barkodu ~220 modül, üstelik A4'ün köşesinde → **~3 px** (okumaz). `1920×1080` **`ideal`** ile istendi (`min` DEĞİL — desteklemeyen cihazda kamera hiç açılmazdı) + sürekli odak denemesi.

⚠ **TEŞHİSİ ÇÖZEN ŞEY HALİL'İN YAN CÜMLESİYDİ:** _"Okut kısmına ürün barkodu denedim OKUDU."_ O cümle olmadan iki yanlış yolda daha ilerlerdim. **Neyin ÇALIŞTIĞI, neyin çalışmadığı kadar bilgidir** — arıza raporunda "şu da denendi ve oldu" satırı, arızanın kendisinden daha ayırt edicidir.

⚠ **İKİ HİPOTEZ ÖLÇÜMLE ELENDİ, TAHMİNLE DEĞİL:** ① wasm sürüm uyumsuzluğu — `public/zxing_reader.wasm` paketteki 3.1.2 ile **birebir aynı bayt**; ② biçim listesi fırlatıyor — Node'da eski ve yeni liste denendi, **ikisi de OK** döndü.

⚠ **VE İKİNCİ BİR KUSUR ORTAYA ÇIKTI:** tarama döngüsünde `catch {}` vardı, **her kareyi sessizce yutuyordu.** Çözücü hiç çalışmasa bile kamera açık kalır ve teşhis edilecek tek iz kalmazdı — _"kameralar okumuyor"_ bildirildiğinde elimizde hiçbir hata kaydı yoktu. Artık ilk hata ekranda yazıyor (her karede değil). 🧪 `kamera:dogrula` 25→29 · **3 mutasyon, biri önce yeşil kaldı** (desen kamerayı AÇARKEN kullanılan başka bir `catch(e)+setHata` çiftini buluyordu → tarama döngüsüne daraltıldı). |
| **Raf modu `/okut`'ta** | ✅ **[KOŞTU]** — K50 ⑤. Etiketler zaten vardı (`/ayarlar/konumlar/etiketler`), **okuma tarafı yoktu**; Halil bulguladı. Sıra: ürün → satış → **RAF**. ⚠ **Ölçüm kovalarına GİRMİYOR** (`iziYaz`dan önce dönülüyor): raf okuması ürün okuması değildir, kovaya girseydi `BILINMEYEN` şişer ve haftalık kapsam ölçümü *"defter eksik"* derken aslında *"raf okutuldu"* demiş olurdu. ⚠ Başlık **"kayıt"**, envanter değil — çıkışlar rafı boşaltmıyor, adet iddiası yok. ⚠ **Son-yerleştirme sütunu YOK çünkü İZİ YOK** (K50 ③ gelince eklenir); `updatedAt` vekil YAPILMADI. |

---

## 🧭 OPERASYON — Halil, bugünden itibaren

### ⏳ HALİL'DE BEKLEYEN — dördü de kısa

| # | İş | Not |
|---|---|---|
| 1 | **Raf QR testi** | `/okut`'ta bir raf QR'ı okut (`A1`, `A10`…). Beklenen: *"Raf A1"* + o rafa kayıtlı ürünler + *"konum kaydıdır, adet sayımı değil"* notu. |
| 3 | **`11504122276` → İptal et** | Depodan ürün ÇIKMADIYSA `İptal et`. ⚠ `Değişim ürünü gönderildi` **geri alınamaz** bir stok çıkışı yazar. |
| 4 | **31.08 ekran görüntüsü** | "Reddedilen" detayı: **karar tarihi + kargo kodu + kalan süre aynı karede.** H25① rozetini `BEYAN` → `OLCULDU` yapar. ⚠ Sayaç **31.08.2026 12:35**'te doluyor — bugünden **6 gün**. _(Komutta "4 gün" yazıyordu; tarih yazıldı, gün sayısı bayatlamasın.)_ |

- **Yeni satış girerken panelden GÖNDERİ NUMARASINI da gir.** Alan formda
  duruyor; okutarak da girilebilir. Alan doluysa `/okut` **tekil siparişe**
  düşer ve elle sipariş seçme adımı kalkar.
- **Eski 121 satışa geri doldurma YOK** — kod uydurulamaz. Sonradan panelde
  görürsen satış detayından girilebilir; **zorunlu değil.**

---

### 🛡 A3 GÜVENLİK ÇERÇEVESİ — mimar kararı 25.08.2026

> **TEST DOMAİNİ AÇILMAYACAK.** Canlıda salt okuma disipliniyle
> ilerlenecek. Gerekçe: _"iki defter ayrışır, üçüncü bir mutabakat işi
> doğurur; koruma domain ayrımı değil, **YAZAMAYAN İSTEMCİDİR**."_

| # | Şart | Durum |
|---|---|---|
| 1 | API istemcisi TEK modülden çıkar, **yalnız GET/okuma** uçlarını bilir. Yazma ucu fonksiyon olarak BİLE tanımlanmaz — _çağrılamayan şey yanlışlıkla çağrılamaz._ İleride yazma gerekirse ayrı modül + ayrı karar. | ✅ bugün geçerli (iki betik, ikisi de yalnız GET) |
| 2 | **Bekçi:** API'ye dokunan kodda `POST/PUT/DELETE/PATCH` → KIRMIZI | ✅ **[KOŞTU]** `npm run api:dogrula` · mutasyonla sınandı |
| 3 | Ölçüm betikleri deftere YAZMAZ (`prisma.create/update/delete` → KIRMIZI) | ✅ **[KOŞTU]** aynı bekçide |
| 4 | Anahtar yalnız `.env.canli`de; log/rapor/commit'te maskeli | ✅ bekçi anahtar **DEĞERİNİ** arıyor (adı sır değil) |
| 5 | **İçe aktarma (A3-③) başlamadan kuru koşum raporu + mimar onayı** — migration disipliniyle aynı kapı | ⏳ sırası gelmedi |

⚠ **DOSYALAR ADLA DEĞİL İÇERİKLE BULUNUR** (`apigw.trendyol.com` izi):
yarın başka adla yazılan bir modül de kendiliğinden kapsama girer.
Elle liste tutulsaydı, listeye eklenmeyen dosya sessizce korumasız kalırdı.

---

## 🔴 KARAR BEKLEYEN — sırada bu var · 19.09.2026

_Bu bölüm 25.08.2026'dan beri güncellenmemişti. Tek kalem **A3 — "pazaryeri
API'si açılsın mı?"** idi ve o karar çoktan verilip uygulandı: K169
(Trendyol yazma, Halil testi geçti), K194 (N11 yazma, Halil testi geçti),
K181/K184 (ürün v2 + Hepsiburada canlı listing), K165 (HB sipariş içe
aktarma) ile pazaryeri API'leri okuma+yazma olarak canlıda çalışıyor
(bkz. ARSIV.md). Kalem bu yüzden çıkarıldı, gerekçesiyle burada kayıtlı —
"bakılmayacak" değil "bakıldı ve bitti."_

**Şu an bekleyen karar yok.**

---

## ⏸ HALİL'E BAĞLI — kod işi kalmadı · 19.09.2026

_H3 ("satışlarımızın ödendiği dosya") bu listeden çıkarıldı: K134 ile
hakediş bağı kuruldu ve eşleşme oranı %9 → %95'e çıktı (bkz. ARSIV.md →
K134). H3'ün bağlı olduğu A3 de kapandı (bkz. yukarıdaki 🔴 KARAR BEKLEYEN
notu)._

| # | İş | Ne gerekiyor |
|---|---|---|
| **H8** | **HB hizmet bedeli — soru değişti** | 🕓 **[BEKLİYOR] eylül ortası HB ekstresi.** Ölçüldü: hesabı kesilmiş 99 siparişin yalnız **14'ünde** ₺12,60 kesilmiş; motorumuz **%100'ünden** kesiyor. Koşul hiçbir dosyada görünmüyor. **Kural DEĞİŞTİRİLMEDİ** — sıfıra çekmek de en az mevcut hâli kadar dayanaksız. Kapanış: 13 HB satışımızın ekstresi düşünce satış satış kıyaslanır. |
| **H10♻** | **RUTİN: her Salı/Cuma tarife dosyasını indir** | ♻ **SÜREKLİ — ERİŞİM AÇILDI 24.08.2026.** Tam dilimli ileri tarife arşivden **inmiyor**; o hafta indirilmezse bir daha elde edilemez. ✅ **SALI DOSYASI GELDİ VE YÜKLENDİ 25.08.2026** — ekrandan, terminalsiz. **Yüklü: 3 pencere, üçü de Trendyol.** ⚠ **BU HAFTAKİ DOSYA 7 GÜNLÜK** (Salı→Salı), öncekiler 4 günlüktü (Cuma→Salı) — dosyanın kendi kolonu da `Tarih aralığı (7 Gün)` diyor. Cuma dosyası yine de **beklenir**: gelmezse kapsam zaten var, gelirse yüklenir.<br><br>⛔ **VE ÖLÇÜM KALICI BİR DELİK BULDU — 72 SAAT.** Gerçek sınırlar (İstanbul, `canli:tarife-yukle` raporundan değil **veritabanından** okundu):<br>`14.08 08:00 → 18.08 07:59` 640 kalem<br>**⛔ 18 · 19 · 20 Ağustos — KAPSAYAN PENCERE YOK**<br>`21.08 08:00 → 25.08 07:59` 672 kalem<br>`25.08 08:00 → 01.09 07:59` 712 kalem<br>**18.08 Salı dosyası hiç indirilmemiş.** O üç günün satışlarında `Fiyat dene` dilim veremez ve komisyon denetimi hüküm kuramaz. Arşivden inmediği için **kapatılamaz** — rutinin niye rutin olduğunun somut kanıtı. ⛔ **BU SATIR 21.09.2026'DA ÇÜRÜDÜ — ESKİ HÂLİ AŞAĞIDA, GEREKÇESİYLE.** Ölçüldü (`npm run canli:tarife-bagi` ② bölümü): **N11 09-21→10-04 · 142 kalem** · **HB 09-16→09-22 · 152 kalem** · **TY 09-15→09-22 · 704 kalem** — **üçü de bugünü kapsıyor.** K226/K227 ile HB ve N11 teklif dosyaları tarife olarak yüklenebiliyor. ⚠ **VE BU BAYATLIK ZARARSIZ DEĞİLDİ:** satırı bugün okuyan biri fiyat denemesine güvenmemeye karar verebilirdi — yani pano yanlış bilgi veriyordu. _Aşılan hâli:_ ~~"HEPSİBURADA TARİFESİ HÂLÂ SIFIR; üç kanal eşit zeminde kıyaslanmıyor"~~ — doğruydu, 21.09'a kadar. ⏰ **VE YARIN İKİ DOSYA DÜŞÜYOR:** TY ve HB pencereleri **22.09'da bitiyor** (TY Salı, HB Çarşamba yayımlar). İnmezse o hafta bir daha elde edilemez — bu satırın altındaki 72 saatlik delik onun kalıcı kanıtı. |
| **H18** | **Melontik ölçütü** | Çapraz teyit için **gerçek** Melontik çıktısı. _Sunumdaki rakamlar demoydu; doğrulanmamış ölçüte göre motor bozulmak üzereydi._ |
| **H25** | **İade süreci — iki ölçüm kaldı** | ✅ **10 GÜNLÜK SAAT KAPANDI:** Aras takibi `(KG)` "yola çıktı 21.08 12:35" ile TY ekranının sayacı **25 saniye** farkla buluştu; rozet `BEYAN → OLCULDU`. 🔻 **Kalan ① KÜÇÜLDÜ 25.08.2026 — ÜÇ SORUNUN İKİSİ CEVAPLANDI `(K)`:** birim **2 İŞ GÜNÜ** (takvim günü değil) · çıpa **KARAR ANI** — _"analizden dönen ürün seçeneklerden biri seçildiğinde"_, kargo kodu DEĞİL. ⚠ İki aday çıpa arasındaki mesafe de ölçeğiyle geldi: seçimden sonra kayıt **~1 saat** "İhtilaflı"da bekleyip aksiyona geçiyor — yani fark **saat**, gün değil (gece yarısını geçerse 1 iş günü eder). ✅ **ÜÇÜNCÜ SORU DA CEVAPLANDI 25.08.2026 `(K)` — ve cevap şıkların hiçbiri değil:** _"iade otomatik olarak MÜŞTERİNİN AÇTIĞI SEÇENEKTEN kapanır; kusurlu üründen açılmışsa ve biz değişim deyip göndermediysek **kusurlu ürün gönderme cezasıyla** kapanır, müşteriye parası yatırılır."_ ⚠ **Sonucu bizim eylemimiz değil MÜŞTERİNİN SEBEBİ belirliyor** — "ceza kesilir" demek eksik olurdu. ⚠ **Beş sayacın EN PAHALISI:** 2 ve 3 dolunca mal yok/para gitti; beşinci dolunca **mal BİZDE kalır, para yine gider, üstüne ceza biner.** ⛔ **Cezanın KENDİSİ ölçülmedi** (hangi sebep hangi ceza, tutar ne) — sistem mekanizmayı yazar, rakamı YAZMAZ. ⚠ **ROZET `BEYAN`, `OLCULDU` DEĞİL:** tek kaynak var; §12.2'deki `10 gün` üç bağımsız kaynakla terfi etmişti. ⚠ **KOD TARAFINDA İKİ EKSİK ÖLÇÜLDÜ:** `SAYAC_KURALLARI`nda **birim alanı yok** (öteki dördü takvim günü, hesap `gunEkle`) ve `isGunuEkle` **resmî tatil saymıyor, yalnız hafta sonu**. Şema DEĞİŞMİYOR — çıpa `GECIS_ANI`, sütun `islemSonTarihi`, ikisi de mevcut. ⚠ **KAPSAM AÇIK:** beyan **analiz yolunu** anlatıyor, sayaç `ITIRAZ_KABUL`e gelen **üç yolda** işliyor (`ITIRAZ_ACILDI` · `ITIRAZ_INCELEMEDE` · `ANALIZ`). Gereken (hem (c) hem terfi için): "Reddedilen" sekmesindeki bir iadenin detayı (karar tarihi + kargo kodu + kalan süre aynı ekranda). ⏳ **Kalan ②:** N11 — tecrübe yok, süresiz bekler. |
| **H15** | **N11 ritmi** | Komisyonlar hangi sıklıkla değişiyor? Cevapsızken envanter "ölçülemedi" diyor. |

---

## 🔨 BİZDE — iş bekleyen · 19.09.2026

_K8/H11 (hakediş eşleştirme) bu listeden çıkarıldı — K134 ile bağ kuruldu,
eşleşme %9 → %95 (bkz. ARSIV.md → K134). H4 (Philips kanal düzeltmesi)
çıkarıldı — kanal-değişince-kâr-tazelenir mekanizması çoktan canlıda ve
onlarca kanal taşımasında doğrulandı._

| # | İş | Durum |
|---|---|---|
| **K112b** | **TY TAM TARAMA — [KOŞTU 30.09.2026 · MİMAR ONAYI BEKLİYOR]** | ✅ **SEBEP BULUNDU VE KAPANDI:** üç yarım kalışın sebebi «tavan» DEĞİLDİ — TY onaylı ürün ucu ARADA BİR geçici `HTTP 500` dönüyor (ölçüldü 30.09: aynı dakikada sayfa 0 → 500, sayfa 1–2 → veri) ve ortak sayfa gezici (`scripts/ty/istemci.ts → tumSayfalar`) ilk hatada durup yarım listeyi «sayfa tavanına çarpıldı» diye raporluyordu; hata sebebi hiç görünmüyordu. **Çare:** geçici hata (5xx · 429 · ağ) aynı sayfada 4 kez yeniden denenir (1·2·4 sn); kalıcı hata (401/400/404) denenmez; kesilme SEBEBİYLE döner (`TAVAN` ↔ `HATA sayfa N`). Çağıranlar: listeleme senkronu eksik listede yine YAZMAZ ama sebebi yazar · sipariş içe aktarma yarım dilimi `dilimHata`ya sayar (eskiden sessizce atlıyordu) · tarama sebebi basar. **Bekçi** `ty-sayfa-gezici:dogrula` 12 · mutasyon 7/7 (zararsız yeşil). **SONUÇ (canlı, salt okuma, 30.09):** 17 sayfa · 1623 onaylı + 19 onaysız, geçici hata 3 kez yeniden denendi. Stoklu **226** varyantın **199**'u TY'de satışta; **27 satılamıyor**: TY'de hiç yok 14 · stoksuz/vitrinsiz 7 · pasif 5 · onay bekliyor 1. Liste: `veri/ozel/ty-urun-taramasi-2026-09-29.csv` (depoya girmez). |
| **K120** | **TÜKETİM ATAMASINI YENİDEN KURMA — [AÇIK · ŞARTA BAĞLI]** | K91 kapandığında geriye kalan TEK şekil. Kapasiteyi sağlayan bir onarım, satır satır yeniden yönlendirme DEĞİL, **varyant bazında bütün tüketim atamasının yeniden kurulması** olur. ⛔ **BUGÜN AÇILMAZ:** defterin yarısını yeniden yazar; para tarafına dokunmasa da risk/fayda oranı bugünkü ihtiyaca göre kötü — 803 ileri-yiyen bağ geçmiş çıkışların ATFINI etkiliyor, toplamı ve NET-2yi değil. ⭐ **AÇILIŞ ŞARTI: DIŞ TALEP** — bir müşteri ya da muhasebeci **parti bazlı maliyet denetimi** istediğinde. O gün atıf denetlenebilir olmak zorunda kalır ve iş kendini haklı çıkarır. _(Şartsız bekleyen kalem, unutulmuş kalemdir.)_ |
| **K109** | **PANEL GRAFİĞİNDE NOKTA TIKLANINCA RAKAM PENCERESİ · [KOD YAZILDI 30.09 — DEPLOY + HALİL TESTİ BEKLİYOR]** | Kullanıcı (31.08): _"buradaki noktalarda üzerine tıklandığında küçük bir pencerede rakamlar görünebilsin."_ **Yapıldı:** ciro·NET-2 grafikleri (günlük + 12 ay) ve envanter · ortalama marj grafikleri. Grafik SUNUCUDA kaldı; dokunma, grafiğin iç alanını noktalar arası ortadan dilimleyen boşluksuz şeritlerle (`grafik-nokta-seritleri.tsx`), pencere HTML olarak üstte (`grafik-nokta-penceresi.tsx`) — SVG telefonda %45'e küçüldüğü için içine yazılan yazı ~6 px olurdu. Pencere TAM tutarı yazar (kısaltma değil); NET-2 izni yoksa pencerede de yok; boş ay pencere açmaz. Kapanış: aynı nokta · × · Esc · dışarı dokunma. Operasyon grafiği (sütun) dokununca süzülmüş listeye GİDİYOR (21.08 kararı) — dokunulmadı. **Bekçi** `grafik-nokta:dogrula` 21 · mutasyon 7/7. **Halil testi:** Panel → Ciro ve NET-2 kartı → bir güne dokun → «29.09.2026 · Ciro ₺… · NET-2 ₺…» penceresi (tam tutar, tablodaki satırla BİREBİR) → aynı güne tekrar dokun, kapanır. Aşağıdaki 12 ay grafiğinde bir aya dokun → aynı. Envanter sekmesinde bir aya dokun → «Panel Envanter ₺…». Telefonda ve bilgisayarda. ─── ✅ **HALİL TESTİ GEÇTİ 30.09.2026** — mimar onayı bekliyor. |
| **K107** | **MALİYET YÖNTEMİ SEÇENEĞİ (FIFO ↔ hareketli ortalama) · [ERTELENDİ — açılış şartı: İKİNCİ FİRMA]** | 🕓 **[ÖLÇÜLDÜ 31.08.2026, KOD YAZILMADI]** ⚠ **Kimlik notu: kullanıcı bunu `K99` diye açtı ama o kod ALINMIŞTI** (iki farklı "tam yetkili" ölçütü, 30.08) — K107 olarak açıldı. **⛔ KARAR: PAKET 2·3·4 BUGÜN AÇILMIYOR.** _Gerekçe (kullanıcı, 31.08.2026):_ ① canlıda **tek firma** var ve FIFO kullanıyor — ortalama yöntemini bugün kimse kullanmayacak, yani **tüketicisi doğmadan yapı açmak** olurdu (K52 sınıfı: yazıcısı olmayan alan, boş bir vaat); ② `Company` **hiçbir veriye bağlı DEĞİL** (ölçüldü: ilişkileri yalnız `uyelikler` · `auditLogs` · `talepler`), yani _"firma bazında yöntem"_ bugün **"tek firma"** demek — çok-firma katmanı olmadan seçenek **fiilen yok**. ⏭ **AÇILIŞ ŞARTI: ikinci firma kaydı.** O gün paketler **1→2→3→4 sırayla** açılır. 📏 **FİZİBİLİTE ÖLÇÜMÜ (salt okuma, canlı):** **① Dağınıklık YOK — hüküm bu.** Maliyete dokunan 68 dosya var ama _"maliyet nedir"_ sorusunu cevaplayan **TEK gövde**: `src/lib/stok.ts` (`acikPartiler` · `acikPartilerToplu` · `fifoDagit` · `partileriSinirla`). Kalanlar ya onu **çağırıyor** (15 dosya) ya **damgayı okuyor** (32 dosya). Kullanıcının ölçütüyle _"1'e yakınsa iş orta"_ — **1'dir**, yani asıl kod işi görece küçük. **② ASIL MALİYET BEKÇİDE:** `fifo:dogrula` **23** · `parti-bagi:dogrula` **14** · `fifo-sinir:dogrula` **19** ölçüt ortalama yönteminde **tamamen anlamsızlaşır** (toplam **56**); ayrıca 8 bekçide **63 ölçüt** daha parti/FIFO/maliyet/damga değiyor → **~119 ölçüt etkilenir.** ⭐ **VE BEKÇİ YÖNTEMİ KARARA BAĞLANDI (kullanıcı, 31.08):** 119 ölçütü **tek tek şartlandırmak DEĞİL**, bekçi turunu **İKİ KÜMEYE ayırmak** — FIFO bekçileri yalnız FIFO firmasında koşar. _(Öneri olarak kayıtta; o gün ölçülüp kesinleşir.)_ **③ HAREKET YAPISI — beklenenden İYİ:** `StockMovement.unitCostAmount` **zaten var ve zaten dolu** (şemadaki yorumu bile _"ileride stok değerlemesi için saklanır"_ diyor). Canlı ölçüm: 10.774 hareket · giriş 4694/**4689 damgalı** · çıkış 6080/**6074 damgalı**. Ortalama yönteminde `SALE_OUT` damgası hareket anındaki hareketli ortalamadan gelir — **damga için yeni alan GEREKMİYOR.** ⛔ **AMA `sourceMovementId` SORUN:** bugün çıkışların **6080/6080'i (%100)** partiye bağlı; ortalama yönteminde parti kavramı yok → alan boş kalır → `parti-bagi:dogrula` **her ortalama-firmada her harekette** kırmızı yanar. **④ ŞEMA:** merdiven inildi — damga için ① mevcut alan **yeterli** ✓; yöntem ayarı için ①✗ ②✗ (menuDuzeni menünündür, overload olur) ③✗ → **2 sütun/tablo**: `Company.maliyetYontemi` + dönem kaydı. **⑤ ÖNERİ: HAREKETLİ ortalama** — basit ortalama dönem sonu ister ve **üç şeyi birden kırar**: fiyat denemesi anlık maliyet istiyor · NET satış anında snapshot'lanıyor · dönem içinde her satış `NO_COST` damgalanırdı (anayasa: _"bilinmeyen sıfıra çevrilmez"_). Sistem her hareketi sıralı tuttuğu için hareketli ortalama **hesaplanabilir** (teyit edildi). **⑦ LOT TAKİBİ TANITIMDA VAAT EDİLEBİLİR ✅** — parti alanları `hareketId · occurredAt · girenAdet · kalanAdet · birimMaliyet · paraBirimi · locationId`; satış→parti sorgusu **%100 dolu**; parti kodu ürün kartında görünür (`ALM-HB-260821-13`, tedarikçi ve giriş tarihiyle). Tanıtım metni buna göre güçlendirildi (**raf** izlenebilirliği eklendi). ⛔ **LIFO KAPSAM DIŞI:** ölçülmedi, tartışılmadı, şemaya konmadı. _Gerekçe:_ VUK ve TMS 2'de **yasak**; sisteme koymak kullanılamayacak bir yöntemi taşımak ve **her bekçiye üçüncü bir şart** eklemek olurdu. |
| **K98** | **HATA EKRANI KİMİN HATASI OLDUĞUNU SÖYLEMİYORDU · [HALİL TESTİ: A GEÇTİ · B AÇIK]** | ⏳ **[YAZILDI + BEKÇİSİ KOŞTU 30.08.2026]** Barındırma kesintisinde Halil `A server error occurred. ERROR 800923320` gördü; ekran kimin hatası olduğunu söylemiyordu — operatör "ben mi bozdum, sistem mi çöktü" diye bilemeyince çalışmayı bırakıyor _(İlke #5)_. ⛔ **SEBEP YAZILAMAZDI:** hata sınırına düşen `Error` üretimde yalnız `digest` taşır, mesajı taşımaz — _"veritabanına bağlanılamıyor"_ yazmak sistemin bilmediği şey hakkında iddia kurmak olurdu. ⭐ **ÇARE: EKRAN SORAR.** `SELECT 1` sondası (`src/app/hata-sondasi.ts`, salt okuma) veritabanına ulaşılıp ulaşılamadığını ÖLÇER; ekran ölçtüğünü söyler. Dört hâl AYRI tutuldu ve üçü farklı işe yol açıyor: `VERITABANI_YOK` (sağlayıcıya bakılır) · `SUNUCUYA_ULASILAMADI` (beklenir) · `SUNUCU_HATASI` (kod iletilir) · `KONTROL_EDILIYOR`. ⚠ **SONDA YETKİ İSTEMİYOR VE BU BİLİNÇLİ:** 30.08'de düşen tam da **giriş ekranıydı** (korumalı rotalar 307, çizilen tek sayfa `/giris` 500). `yetkiIste` çağırsaydı veritabanı çöktüğünde sonda da çöker, yani tam gerektiği anda susardı. Sızdırdığı bilgi ÖLÇÜLDÜ: dönen tek şey `true`/`false`. Muafiyet `yetki-dogrula.ts`e **gerekçesiyle** beyan edildi. ⚠ **`global-error.tsx` KÖK YERLEŞİMİN YERİNE GEÇİYOR**, yani `NextIntlClientProvider` düşmüş oluyor — oraya konacak bir `useTranslations` tam da her şeyin yandığı anda hata ekranının KENDİSİNİ düşürürdü. Metin yine de koda gömülmedi: `lib/hata/metinler.ts` sözlükten doğrudan okuyor. ✅ **BEKÇİ: `hata:dogrula` · 60 ölçüt · 6 bölüm (tur 66 → 68 doğrulama: bekçi + mutasyon harness'i)** — §1–§3 saf gövdeleri ÇAĞIRIP değer sınıyor (desen aranmıyor), kaynak taraması yalnız çizim/sunucu eylemi için ve YORUMSUZ kodda, kullanım bloğuna daraltılmış; pencereler kapanış işaretiyle ÖLÇÜLÜYOR. Bölüm sayacı var _(K93 şablonu)_. ✅ **MUTASYON: `hata-mutasyon:kontrol` · 17/17 yakalandı** (− kaldıran 11 · + fazladan 6). En kritik ikisi: `useTranslations`ı global-error'a KOYAN mutasyon ve `if (!iptal) setSonda({durum:"CEVAPSIZ"})` koşulunu `if (false)` yapan mutasyon (desen dosyada kalıyor, dal hiç çizilmiyor — deponun en sık yalancı yeşili). ⚠ **VE HARNESS'İN KENDİSİ KUSURLU ÇIKTI:** devralınan kapı 2 (`diskten.includes(bul)`) **EKLEYEN** mutasyonlarda yanlış alarm veriyor — bir satırın ÜSTÜNE ekleyen mutasyonda eski satır zaten yerinde kalır. İki `FAZLADAN` mutasyonu bu yüzden "ölçülemedi" düştü. **Kolay çare onları SİLMEK olurdu, yani "yanlış yanma" yönünü tamamen korumasız bırakmak.** Kapı tam eşitliğe (`diskten !== mutant`) çevrildi ve **üç harness'in üçünde de** düzeltildi _(kararın kapsamı uygulandığı yerle sınırlı sayılmaz)_; öteki ikisinde bugün ısırmadığı ÖLÇÜLDÜ (21 ve 9 çiftin 0'ı ekleyen). ✅ **DENEME ROTASI AÇILDI (kullanıcı kararı 30.08.2026, (A) seçeneği):** `/sistem/hata-denemesi` — **K98 testi için açıldı, ÜRETİM ÖZELLİĞİ DEĞİL.** Menüye konmadı; adresi Halil test listesinde. Sayfa hiçbir şey yazmaz, yalnız hata atar; `SUNUCU_HATASI` yolu böylece gerçek cihazda görülebiliyor. ⛔ **KAPI: yalnız TAM YETKİLİ rol; başka rol 404 alır** — "yetkiniz yok" bile denmez, rotanın VARLIĞI sızmaz. Ölçüt **izin kümesi**, rol adı değil (`tamYetkiliMi`, saf gövde). ⚠ **VE TABAN ÖLÇÜLEREK SEÇİLDİ:** `TUM_IZINLER` denseydi canlıdaki **CEO** rolü kapıdan geçemez, Halil **404** alırdı — sağlayıcı izinleri (`saglayici: true`) firma rollerine otomatik dağıtılmıyor (`otomatikDagitilacak` onları eliyor), yani sonradan doğmuş bir sağlayıcı izni CEO'da olmayabilir. Taban `FIRMA_IZINLERI` seçildi: bekçinin ve seed'in tabanıyla AYNI. Bekçide bu senaryonun kendi ölçütü var ("sağlayıcı izni OLMAYAN tam yetkili rol de geçer — CEO vakası"). ✅ **BEKÇİ 60 → 71 ölçüt / 6 → 7 bölüm · MUTASYON 17 → 24 (15 kaldıran · 9 fazladan).** §7'nin yedi mutasyonu ayrı ayrı kırmızı yandı ve GÖRÜLDÜ: kapıyı SİLEN · kapı ile hatanın YER DEĞİŞTİRDİĞİ (ikisi de dosyada durur, varlık ölçütleri yeşil kalır — sırayı ölçen kontrol yakaladı) · ret dalını `if (false)` yapan · ölçütü `every → some` gevşeten · yetki tabanını BOŞALTAN · hatayı atmayan · sayfaya `prisma` sokan. ✅ **HALİL TESTİ KOŞTU 30.08.2026 — CANLI ADRES, GERÇEK CİHAZ.** `axc-seven.vercel.app/sistem/hata-denemesi`. **Masaüstü:** rota açıldı (CEO 404 almadı) · başlık _"Bu ekran çizilemedi"_ + turuncu üçgen · ölçülen durum **birebir** _"Veritabanı çalışıyor; hata bu ekranın kendisinde."_ · ne-yapmalı satırı birebir · `Hata kodu: 503434463` · **"Tekrar dene" → aynı ekran, AYNI kod** (digest hatadan türetiliyor; değişmemesi doğrusu — gerçek arızada değişmesi ya da ekranın açılması beklenirdi) · ham hata mesajı ekranda YOK. **Telefon:** giriş yapıldıktan sonra ekran düzgün çizildi, "Tekrar dene" çalıştı. ⚠ **VE RAPORUM DÜZELTİLDİ — DENEME ROTASI SAYFA SINIRINI SINIYOR, KÖK SINIRI DEĞİL.** Ekran görüntüsünde **sol menü duruyor**, yani devreye giren `src/app/error.tsx`; kök yerleşim ayakta. Oysa 30.08 vakası tam da kök yerleşimin düşmesiydi (yerleşim oturum için veritabanına gidiyor, düşüyor, `/giris` 500 veriyor) — yani `global-error.tsx` **hâlâ gerçek cihazda görülmedi.** Dünkü rapor "SUNUCU_HATASI yolu sınandı" diyordu; doğrusu **"sayfa sınırındaki SUNUCU_HATASI yolu"**. ✅ **B4 GEÇTİ — VE İKİNCİ KAPIYI GÖSTERDİ.** Telefondan oturumsuz girilince **giriş ekranı** çıktı, 404 değil: istek `src/proxy.ts`te (Next 16'da `middleware.ts`in yerine geçen dosya) durdu, sayfa hiç koşmadı. Kapı iki katmanlı ve **ikisi ayrı ayrı sınanır**: ① oturum yok → `/giris` (proxy, varsayılan KAPALI) · ② oturum var + izin eksik → **404** (`sayfaTamYetki`). ⏭ **KAPANMADI — DÖRT YOL AÇIK:** ① **B testi** (kısıtlı ROL → 404) — Operasyon rolünde kullanıcı gerekiyor, ikinci katman hâlâ gerçek cihazda sınanmadı · ② `global-error.tsx` kök sınırı · ③ `VERITABANI_YOK` · ④ `SUNUCUYA_ULASILAMADI`. Son üçü emirle tetiklenemiyor; **gerçek kesintide doğrulanacak**. Tetiklenemeyen yolu "geçti" saymak testi değil raporu düzeltmek olurdu. ⏭ **KONTROLLÜ TETİK YOLU AÇILSIN MI (kök sınır için) — KARAR AÇIK:** anayasa _"ekran tetiklenemiyorsa tetikleyecek yol açılır"_ diyor, ama bunun bedeli **kök yerleşime dokunmak**: kapı yanlış kurulursa siteyi düşürür. Ayrı paket, ayrı onay; bugün açılmadı. ⚠ _(Kimlik notu: K97 kullanılmadı — kod dosyalarındaki yorumlar zaten K98 diyor, gap kasıtlı.)_ |
| **K52** | **`SaleItem.commissionTarifeId` — yazıcısı YOK, şema taşımadığı bilgiyi vaat ediyor · [AÇIK — ŞARTLI]** | 🕓 **[AÇILDI 25.08.2026, ÖLÇÜLDÜ]** Şema diyor ki _"bu tarifeden oran snapshot'lamış satış kalemleri"_; **uygulamada sıfır atama var** ve canlıda **0/140 kalem** dolu — kapsanan pencerede duran 31 kalemde de boş. Yani sistem, yaptığını söylediği şeyi hiç yapmıyor. ⚠ **BUGÜN ZARARSIZ ve bu ölçüldü:** oranın kendisi `SaleItem.commissionRate`'te satış anında DONUYOR, doğruluk oradan geliyor; kayıp yalnız **KÖKEN İZİ** — bir oranın hangi tarife penceresinden geldiği. Tarife üzerine yazılabildiği için (aynı pencere ikinci kez yüklenirse kalemler silinip yeniden kuruluyor) köken izi bugün zaten kırılgan. ⚠ **AÇILIŞ ŞARTI:** bir oran itirazı ya da denetim, _"bu oran nereden geldi"_ sorusunu gerçekten sorduğunda. Bugün o soruyu soran yok; olmayan ihtiyaca sütun doldurulmaz. ⚠ **VE ÜÇÜNCÜ SEÇENEK YOK:** ya bağlanır ya kaldırılır — _"dursun, ileride lazım olur"_ bir karar değil, kararın ertelenmesidir. Alan durduğu **her ay yanıltıcılığı artar**: onu boş bırakan gerekçeyi hatırlayan kişi sayısı azalır. Anayasaya madde olarak girdi. _(Kardeşi: K31'de bulunan üç ölü sütun — orada da şema bir şey vaat ediyordu, kod tutmuyordu.)_ |
| **K50** | **RAF MOTORU — 💤 ERTELENDİ 02.10.2026 (kullanıcı kararı: «rafı şimdi yapmak istemiyorum»)** | 💤 **ERTELEME GEREKÇESİ:** bugün ~30 paket/gün, tek kişi — raf düzeni ve göç şart değil. Ekranların çoğu zaten yazılı (`/ayarlar/depo` · etiket · `/yerlestir` · `/okut` raf modu · toplu taşıma); kalan: ① düzeni çizmek (kullanıcıda, kılavuz hazır) ② 43 eski rafın göçü ③ etiket basım izi. **Açılış şartı:** kullanıcı söyler (depo büyüdüğünde / ikinci kişi toplamaya başladığında). Önerilmez, yeniden sorulmaz.  📦 **ÜÇ KOMUT TEK KALEM.** 25.08'de sırayla geldi: ① _barkodlu raf sistemi_ (`K42-RAF` adıyla — çakışma, K50'ye alındı) ② _raf motoru: kurulum ekranı + esneklik + toplu taşıma_ ③ iki ek: _barkod üretimi sistemin içinde_ ve _etikette barkod + karekod birlikte_. İkinci komut birinciyi **kapsıyor ve düzeltiyor**, o yüzden ayrı kalem açılmadı.  ⚠ **ASIL DÜZELTME — DEPO DÜZENİ ARTIK VERİ, ŞABLON DEĞİL.** İlk komut Halil'den üç sayı istiyordu (koridor · ünite · göz). İkinci komut bunu iptal etti: _"depo düzeni firmadan firmaya değişir; kanal kesinti kuralları nasıl veri olduysa depo düzeni de VERİDİR — firma deposunu kendisi çizer."_ **Yani Halil'e soru sorulmuyor, ekran veriliyor** (`/ayarlar/depo`). Bu, benim _"üç sayıyı bekliyorum"_ dediğim engeli ortadan kaldırdı.  **KAPSAM — yedi başlık:** **①** `/ayarlar/depo`: bölüm ekle (ad serbest, KISALTMASI kurallı — büyük harf/rakam, boşluksuz, Türkçe karaktersiz, barkod-güvenli; ad ↔ kısaltma AYRI alanlar) · bölüme ünite, üniteye göz sayısı (bölüm bölüm farklı olabilir, ünite bazında istisna da) · **göz numarası YERDEN YUKARI, SABİT KURAL — ayar değil**, gerekçesi ekranda yazar (üste kat eklenince etiket sökülmez) · **ÖNİZLEME** (üretilecek kodlar + toplam) · onaysız tek raf yazılmaz. **②** **ETİKET SİSTEMİN İÇİNDE ÜRETİLİR** — SVG + kütüphane, **dış servis/API çağrısı YOK**. Her etikette **üç gösterim, TEK değer**: sol `Code128` (el terminali) · sağ `QR` (telefon) · alt okunabilir yazı (`RAF-A1-3`). ⚠ **QR'a zengin veri KONMAZ** (adres/URL/liste yasak) — iki kod ayrışırsa aynı etiket iki kimlik taşır. A4 toplu basım + **tek raf yeniden basımı**; yeniden basım AYNI kodu çizer (K35 kuralı). Basım izi `AuditLog`a. **③** `/yerlestir` okut-koy: raf okut → ürün okut → onay. Ardışık yerleştirme (tek raf, çok ürün). Konum GÜNCELLEMEDİR; eski→yeni `AuditLog`a. **④** `/paketle` konum doğrulaması (okut-al): _"beklenen rafta mıydı"_ → `AuditLog`, **NÖTR, akış DURMAZ**. Ekranda raf zaten var (K46), değişiklik yalnız iz. **⑤** `/okut` raf modu: `RAF-` önekli kod → o rafa kayıtlı ürün listesi. Başlık **"kayıt"**, "envanter" DEĞİL — adet iddiası yok. **⑥** **TOPLU TAŞIMA:** kaynak raf okut → hedef raf okut → liste + onay → tek harekette. **TEK `AuditLog` kaydı** (ürün başına satır değil), kısmî taşıma işaret kutularıyla. **⑦** **GÖÇ:** mevcut **41 raf** ilk açılışta gösterilir; düzen çizilince göç tablosu (eski ad → yeni kod) **önerilir**. ⚠ **ONAYSIZ TEK AD DEĞİŞMEZ.** 1090 ürünün raf bağı korunur, önce/sonra sayım raporlanır.  ⚠ **ESNEKLİK SINIRLARI — ekranda ve el kitabında da anlatılır:** raf kodu **KİMLİKTİR, KOORDİNAT DEĞİL** (ünite fiziksel taşınırsa sistemde hiçbir şey değişmez; _"rafı taşıdım"_ işlemi YOKTUR — eksiklik değil tasarım) · kapasite artırma = **ekleme**, mevcut kodlara dokunmaz · silme yalnız raf BOŞSA · **kod yeniden düzenleme YOK** (basılı etiket yalanlar, konum geçmişi kopar).  ✅ **İSİMLENDİRME ÇELİŞKİSİ KARARA BAĞLANDI 25.08.2026 — seçenek (a):** elle değişiklik **YALNIZ bölüm adı/kısaltmasında** ("Salon" → `SLN`; kısaltma kurallı: büyük harf/rakam, boşluksuz, TR karaktersiz). **Üretilen raf kodu ŞABLONA KİLİTLİ** (`RAF-<kısaltma><ünite>-<göz>`), elle düzenlenemez — içerikten ad türetme yasağı ve bekçileri aynen geçerli. ⚠ **KISALTMA SONRADAN DEĞİŞMEZ** (kod kalıcılığı): bölümün GÖRÜNEN adı değişebilir, kısaltması değişemez ve **ekran bunu baştan söyler**. _Gerekçe: kısaltma basılı etiketin içinde; değişirse etiket yalan söyler._  **SINIR (V1):** yalnız IZGARA düzeni (bölüm→ünite→göz). Serbest biçim (palet alanı, askı, tipli konum) **V2** — ihtiyaç ölçülünce. Olmayan ihtiyaca genel çözüm yazılmaz.  🧪 **BEKÇİ + MUTASYON (asgari set, komuttan):** şablon dışı kod üretimi · içerik-adlı raf · dolu raf silme · **göz numarasını üstten saydıran AYAR eklenmesi** (sabit kuralın kendisi sınanır) · kod yeniden adlandırma yolu · onaysız toplu taşıma · göç/taşımada ürün bağı kaybı (önce/sonra sayım) · **etiket sayfasında dış adres çağrısı** · **QR içeriği ≠ barkod içeriği**. Her mutasyonun UYGULANDIĞI teyit edilir.  ✅ **KOŞUM KİLİDİ AÇILDI** — API öncesi kapanış **5/5** kapandı (25.08). Bugünkü plan _"bugün başla"_ diyor. ⛔ **AMA ADIM (a) BUGÜN KOŞULAMIYOR:** iki ön ölçüm (raf doluluk + 41 adın biçimi) **canlı veritabanı gerektiriyor** ve yerel betikle bugün **altı kez** bağlanılamadı (`pool timeout`, `active=0` — tek bağlantı bile kurulamıyor). Canlı SİTE çalışıyor, yani veritabanı ayakta; tıkanan bizim yerel yolumuz. **Ölçüm yapılmadan göç tablosu üretilmez.** ─── ⑨ **İKİ RAF DESENİ BİRBİRİNİ TANIMIYORDU — [KAPANDI 01.09.2026]** ⛔ Kullanıcı _"depo düzeninin çalışma prensiplerini bilmediğimiz için çizmedik, kılavuz gerekiyor"_ dedi. Kılavuz yazılmadan ÖNCE ölçüldü ve kılavuzun okuyucuyu **duvara götüreceği** anlaşıldı: `kodSablonaUyuyorMu("RAF-SLN1-2")` **true**, `rafKoduGecerliMi("RAF-SLN1-2")` **FALSE**. Yani `/ayarlar/depo` bir raf üretir üretmez `/ayarlar/konumlar` onu **"biçimsiz"** diye işaretleyecek ve düzenleme formu kaydetmeyi reddedecekti — sadece ADINI değiştirmek isteyen biri duvara çarpardı. ⭐ İki biçim de geçerli oldu; **eski desen kaldırılmadı** (canlıdaki 43 rafın hepsi ona uyuyor ve göç onaylanana kadar yaşayacak), serbest metin hâlâ reddediliyor. **Bekçi `depo:dogrula` 196 → 209 · mutasyon 3/3 KIRMIZI** (şablon kodu reddediliyor · eski kodlar reddediliyor · kapı tamamen açıldı = yanlış yanma). ⏭ **KILAVUZ TESLİM EDİLDİ** — kod anatomisi, üç kavram, değişmeyen beş kural, Türkçe harf tuzağı, bugünkü 43 rafın ölçülmüş tablosu, dört adımlık kurulum, göç, geri alınabilirlik tablosu ve iki bilinen eksik. ⚠ **BİLİNEN EKSİK: etiket basımının izi tutulmuyor** — plan "basım izi kaydedilir" diyordu, kodda yok. | |
| **K41b** | **Barkodsuz iç etiket basılsın mı?** | 🔴 **KARAR HALİL'DE.** Gönderi numarası akışı bunu **BEKLEMİYOR** — pazaryeri etiketiyle çift okutma bugün çalışır durumda. Karar geciktiğinde hiçbir iş durmuyor. _(K35 etiket basımıyla kardeş; orada da açılış şartı yazıcı/etiket kararıydı.)_ |
| **K44** | **`Return` yazıldıktan sonra DÜZENLENEMİYOR · [① CANLIDA 27c4c20 — HALİL TESTİ BEKLİYOR · ② MIGRATION CANLIDA 30.09 · KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR]** | 🕓 **[AÇILMADI, KAYDA GEÇTİ] 24.08.2026.** Sistemde bir iadeyi düzenleyecek ekran ya da eylem **yok** — `/satislar/[id]/iade/` yalnız YENİ iade oluşturuyor, `return.update` çağıran hiçbir uygulama yolu bulunmuyor. Bugünkü form düzeltmesi (değişim kargosu alanı) **bundan sonraki** iadeleri kapsıyor; geçmiş kayda ulaşamıyor — `11473322212` vaka-bazlı betikle düzeltildi. ⛔ **BUGÜN GEREKÇESİZ:** kargo mutabakatında `(b) eksik bacak = 0` ve `(d)` farkları sistematik yuvarlama çıktı, yani geçmişte düzeltilecek bacak görünmüyor. **Açılış şartı:** geçmiş bir kayda dokunma ihtiyacı doğuran ilk gerçek vaka. _(K39'un kardeşi: orada kapanmış BİLDİRİM düzeltilemiyordu, burada kapanmış İADE.)_ ─── ② **30.09.2026 — AÇILDI (kullanıcı: «muhtemel yaşanacak bir problemde girişlerin kapalı olması mantıksız»).** **1. adım — stoğa dokunmayan alanlar:** satış detayında her iadede «Düzenle» → `/satislar/[id]/iade/[iadeId]/duzenle`: iade no · açıklama · hasar notu (hasarlıda zorunlu) · ceza notu · değişim teslim tarihi (yalnız değişimde) · iade kargosu · yeniden gönderim kargosu · ceza. Para değişirse kâr FARKLA tazelenir (`iadeParaFarki` — kargo KDV dahil, KDV farkı NET-2ye; ceza KDVsiz), yalnız genel para satırları yeniden yazılır, kalem ve tazminat satırlarına dokunulmaz; iade hesabı aynı gövdeyi kullanır (`iadeParaSatirlari`). Stok defterine DOKUNMAZ (bekçi sınıyor). Şartlı yazım (arada değişmişse yazmaz), dönem kapısı yalnız para değişince, iz `IADE_DUZENLENDI` eski+yeni. Bekçi `iade-duzenle:dogrula` 19 · mutasyon 9/9 (zararsız yeşil). **2. adım (açık):** «iadeyi geri al» — adet/sağlam-hasarlı/değişim ürünü/raf/tür için; şema (`Return` geri alındı alanları) + 16 okuyucu süzgeci gerekiyor, migration ONAY bekliyor. ─── ③ **2. ADIM — İADEYİ GERİ AL (30.09.2026, onay «devam et»).** Migration `20260930100000_iade_geri_alma` canlıda (yalnız BOŞ alan: `geriAlindiAt` · `geriAlmaNedeni` YANLIS_GIRIS/MUSTERI_VAZGECTI/DIGER · `geriAlmaNotu` · `geriAlanId`). İade kartında «İadeyi geri al» → neden → ÖNİZLE → onay (imzalı). İadenin her stok hareketi ters ADJUSTMENT ile çevrilir (giriş aynı partiden; değişim çıkışı yeni parti, satış bağı korunur → satış kârı tazelenir); iade «geri alındı» işaretlenir, bildirim yeniden açılır (vazgeçti→İPTAL, değilse MAL_GELDI). KİLİTLER: dönen mal satılmış/çıkmışsa · tazminat açılmışsa · zaten geri alınmışsa. «Bu iade sayılır mı» TEK GÖVDE `IADE_GECERLI` — 32 sorgu, bekçi DESEN YASAĞIYLA (dosya listesi yok, sorgu bloğuna bağlı; 5 beyanlı muafiyet: yedek · ürün hareket kilidi · raf birleştirme · stok hareket geçmişi · satış detayındaki iz). Bekçi ilk koşumda GERÇEK bir kaçak buldu: satış detayı kalem başına iade adedini süzgeçsiz okuyordu. Eskiyen üç ölçüt (panel · rapor · dönem penceresi · liste süzgeci) gerekçesiyle güncellendi. `iade-gecerli:dogrula` 25 · mutasyon 9/9. **Canlı prova (salt okuma):** 4423830471 → geri alınabilir (stok −1) · 11608801278 → alınabilir, stok değişmez · 11596313547 → ENGEL dönen mal satılmış · 11596336755 → ENGEL tazminat var. ─── ✅ **HALİL TESTİ GEÇTİ 30.09.2026 (① düzenleme + ② geri alma, engel testleri dahil)** — mimar onayı bekliyor. |
| **K45** | **Kargo faturası — düzenli mutabakat · [KAPANIŞ ÖNERİSİ 30.09 — MİMAR ONAYI BEKLİYOR]** | ✅ **RUTİN VAR, OTOMATİK:** K220-② ile TY kargo faturası API'den okunuyor (`canli-ty-kargo-gercek-olcum.ts`, günlük TY hakediş cron'unun içinde) — boş `cargoAmount` doldurulur, dolu olan EZİLMEZ, sapan sayılır. **Yayım ritmi ölçüldü (iz, 30.09):** yazım günleri 19 · 21 · 24 · 28 Eylül (≈ haftada iki). **Kuru koşum 30.09:** 14 fatura (15.08→29.09) · 392 kalem · boş-doldurulabilir **0** · bulunamayan **0** · uyumlu 297 · sapan 83 (dolu olana yazılmaz, K197 kararı: geçmişe dokunulmaz). Excel aracı (`canli:kargo-mutabakat`) yedek olarak durur. ⚠ **AÇIK GÖZLEM (ölçüm, hüküm yok):** 1–15 Eylül'ün 176 TY satışının yalnız **25**'inde gerçek kargo var; 16–25 Eylül 80'de 5; faturalardaki bütün siparişler zaten eşleşmiş. Yani bu satışlar henüz HİÇBİR kargo faturasında yok — sebep ölçülmedi. **Açılış şartı:** 15.10.2026'da aynı ölçüm; 1–15 Eylül hâlâ düşükse fatura kapsamı ayrıca incelenir. |
| **K24** | 🕓 **Alım KDV oranı SNAPSHOT değil** | **AÇIK SINIR, beyan edildi 21.08.2026.** KDV sekmesi çalışıyor ama iki taraf farklı: **satış** oranı `SaleItem.vatRate` ile satış anında DONDURULMUŞ; **alım** oranı ürünün BUGÜNKÜ kategorisinden çözülüyor (`PurchaseItem`de oran alanı yok). Bir kategorinin oranı değişirse **geçmiş alımların KDV'si geriye dönük kayar** ve eski bir dönemin "ödenecek KDV"si bugün başka çıkar. Ekranda yazılı. **Çare:** `PurchaseItem.vatRate` snapshot alanı — şema işi, ayrı karar. ⚠ Bugün risk düşük: 18 kategorinin oranları mevzuata bağlı ve nadir değişir; ama değiştiğinde SESSİZ kayar. ─── ② **30.09.2026 — KULLANICI SORUSU «zaten KDV dahil alıyoruz».** Tutar doğru; kayma yalnız ORANIN sonradan değişmesinden doğar (kategori oranı değişir ya da ürün başka orana taşınır) — ikisi de seyrek. **Karar önerisi: şimdi YAPILMAZ, açılış şartı:** bir kategorinin KDV oranı ilk kez değiştiğinde ya da ürün farklı oranlı kategoriye taşındığında. ⭐ AYNI GÜN ÖLÇÜLDÜ (TY ürün cevabı `vatRate`, barkodla, salt okuma): TYde bulunan **1.189** aktif varyantın **1.178**inde oran bizimle AYNI, **11**inde FARKLI — 8 şarjlı diş fırçası bizde %10 istisna / TYde %20 · Sonicare HX9911 kategori %10 / TY %20 · Braun oksimetre %20 / TY %10 · Tefal DT8250 ütü %20 / TY %0. Hangisi doğru FATURADAN okunur; kullanıcı «yarın haber vereceğim» dedi. Önerilen mekanizma (onay bekliyor): sabah listeleme çekiminde TY oranı ≠ bizim oran olanları panelde «KDV oranı uyuşmuyor (N)» diye göstermek. ─── ③ **30.09.2026 — KULLANICI HÜKMÜ:** 9 şarjlı diş fırçası / ağız duşu için doğru oran **%10** — BİZDEKİ KAYIT DOĞRU, Trendyol ilanları yanlış; kullanıcı pazaryerinde düzeltecek. Braun oksimetre → doğru **%10**, BİZDE yanlıştı (kategori «Sağlık & Medikal» %20): kullanıcı ürüne %10 istisnayı ELLE giriyor; geçmiş 2 satış (08.09.2025) snapshot olduğu için etkilenmez. Tefal DT8250 ütü → doğru **%20**, bizde doğru, TY ilanı düzeltilecek. ─── ④ **30.09.2026 — MEKANİZMA YAZILDI (kullanıcı onayı «YAP BUNLARI») · [MIGRATION CANLIDA · KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR].** `ChannelSku.kanalKdvOrani` (migration `20260930180000_kanal_kdv_orani`, canlıda koştu). TY listeleme senkronu onaylı ilanın `variants[].vatRate`ini yazar (onaysız uç ölçülmedi → boş); ilan kalkınca boşalır; iki ilan farklı oran söylerse boş. Çan «N ilanda KDV oranı uyuşmuyor» (amber, `kanalsku.yaz`) → `/kanal-sku?kdv=uyusmuyor` — ikisi AYNI gövdeden (`kdv-uyusmazligi.ts`). Satırdaki rozet «KDV: ilanda %X · bizde %Y» ürün düzenlemeye götürür. Karar VERMEZ: hangisi yanlışsa kullanıcı düzeltir. Bekçi `kdv-uyusmazligi:dogrula` 21 · mutasyon 10/10. ⚠ İlk senkron koşumuna kadar sütun boş, çan sessiz (ölçülmedi ≠ uyuşuyor). **Halil testi:** deploy + bir senkron koşumu sonrası çanda uyarı → tıkla → liste; kullanıcının düzeltmediği ilanlar kadar satır (bugünkü ölçümde 11'den düzeltilenler düşülmüş hâli) ve oksimetre istisnası girildiyse o satır listede OLMAMALI. |
| **K18** | **Sipariş no çakışması — VERİ DÜZELTMESİ** | ✅ Kod tarafı kapandı (kök sebep: çakışma kontrolü `iptalTarihi`yi süzmüyordu; ayrıntı arşivde). ⏳ **KALAN, HALİL'DE:** `115180181780` iptal → `11518018178` iptali geri al. Numara yeniden adlandırılamaz (`Sale.code @unique`). |
| **K19** | **₺15 TAKİPÇİ KUPONU · [① ÖLÇÜLDÜ 30.09 · ② KOD YAZILDI — DEPLOY + HALİL TESTİ BEKLİYOR]** | 🕓 **ÖLÇÜLDÜ 20.08.2026, iş açılmadı.** Mağazayı takip edene **₺15 kupon** (tek sefer, tüm ürünler, amaç takipçi artırmak) — TY ve HB'de var. **TY dökümü: 144 satırın 52'sinde (%36) `İndirim Tutarı = 15,00`; `Trendyol İndirim Tutarı` 144/144 SIFIR → kuponu tamamen MAĞAZA ödüyor.** ✅ **KAYIT DOĞRU:** Halil `Faturalanacak Tutar`ı giriyor (4.185), yani kupon düşülmüş hâli — düzeltilecek bir şey yok. Bu, gece boyunca üç üründe çıkan **"bizde ₺15 eksik"** farkının da açıklamasıdır. ⚠ **İKİ AÇIK SORU:** ① **Komisyon tabanı** — TY komisyonu 4.200'den mi 4.185'ten mi alıyor? Bu dosyada komisyon TUTARI yok, ölçülemez → **H3** ödeme dosyasıyla bakılır. ② **Fiyatlama simülasyonu** kuponu bilmiyor: Halil 4.200 deneyince aracın gösterdiği NET, satışların %36'sında ₺15 fazla çıkıyor. Bu ürünün marjı ~₺190 olduğuna göre ₺15 **marjın ~%8'i** — HB'nin ₺12,60'ıyla aynı mertebede. ─── ② **30.09.2026 — İKİ SORU KAPANDI.** ① ÖLÇÜLDÜ (canlı hakediş, salt okuma): kuponlu tek kalemli **389** TY satışının **374**ünde (%96) TYnin ödediği = defterdeki satış tutarı × (1 − oran); kupon satırı **349**unda tam `15 × (1 − oran)` → komisyon KUPON DÜŞÜLMÜŞ tutardan alınıyor, DEFTER DOĞRU. Tutmayan 15 satış kupon kaynaklı değil (biri ₺247 kupon, ötekiler oran farkı) — ayrı ölçüm kalemi. ② Fiyat denemesine «Takipçi kuponu (isteğe bağlı)» alanı: doluysa her kanal kutusunda «Kuponlu satışta NET-2» (motor «fiyat − kupon» ile koşar, ayrı formül yok); kupon dilim değiştiriyorsa ekranda yazar (dilimin hangi fiyata göre seçildiği ÖLÇÜLMEDİ). `kupon:dogrula` 13 · mutasyon 7/7. **Halil testi:** bir ürün kartı → Fiyat dene → fiyat 1.000 → kupon alanına 15 → her kanalda «Kuponlu satışta (₺15,00 kupon) NET-2: …» satırı; rakam, fiyat alanına 985 yazınca çıkan NET-2 ile BİREBİR aynı. ─── ✅ **HALİL TESTİ GEÇTİ 30.09.2026** — mimar onayı bekliyor. |
| **K32** | **HB «Hurda Geliri» · [ÖLÇÜLDÜ 30.09 — İKİ KALEM KULLANICI CEVABI BEKLİYOR]** | ⛔ **ÖLÇÜLMEDİ, AÇILMADI.** HB'de servis dalı Trendyol'dan farklı bitiyor: HB servisi beklemeden müşteriye parayı iade eder, satıcı tazmin talebi açar, kabul edilirse **HB'ye fatura keser**, ürün HB deposuna gider ve tutar hakedişe **"Hurda Geliri"** olarak düşer. İki eksik: ① iadenin `Compensation` kaydına bağlanması ② hakedişte bu GELİR kaleminin tanınması. ⚠ **Açılış şartı:** hurda gelirinin hakediş dosyasında hangi satır adıyla geldiğinin görülmesi — ölçmeden kalem açmak adını uydurmak olur. ─── ② **30.09.2026 — AÇILIŞ ŞARTI SAĞLANDI, ÖLÇÜLDÜ.** Satır adı «Hurda geliri» (içe aktarma `HURDA_GELIRI` diye zaten tanıyor): 4 satır · **₺27.117,22**, hiçbiri satışa bağlı değil ve kâra doğrudan girmiyor. ✅ ₺12.659,15 ve ₺5.996,62 → satış 4331598794 ve 4864463432nin TAHSİL EDİLMİŞ tazminat kayıtlarıyla kuruşuna aynı (kâra tazminat olarak zaten girmiş — hakediş satırı aynı paranın ikinci görüntüsü). ⚠ ₺3.327,17 · sipariş 4871211706 (Termos 2,3 L, ₺3.999): sistemde iade 02.04te SAĞLAM girilmiş ve stoğa dönmüş, ama HB bu ürüne hurda ödemiş — ikisi birlikte doğru olamaz. ⚠ ₺5.134,28 · sipariş no YOK, belge EFA2026000000055 — hangi ürün bilinmiyor. **Kullanıcıya soruldu (30.09):** termos hurdaya mı gitti · EFA…055 hangi ürün. Cevaba göre: iade geri al → hasarlı yeniden gir + tazminat kaydı. ─── ③ **30.09.2026 — KULLANICI CEVABI VE UYGULAMA.** **Termos 4871211706:** müşteri kullanmış, HB iadeyi kabul etmiş, tazmin talebimiz kabul edilmiş, ürün BİZDE kaldı (sonra yeniden satıldı) → iade «sağlam» DOĞRU. Tazminat `canli-k32-termos-tazmin.ts` ile yazıldı (kullanıcı onayı «yaz»): HB · iade kalemine bağlı · ₺3.327,17 · SETTLED · tahsil günü 14.04.2026 (izde `tahsilGunu`). Tekrar koşum «zaten yazılmış» dedi. ⚠ Tahsil gününü izden okuyan kod push bekliyor; o gidene kadar rapor bu tahsili 30.09'a yazar. **Ütü 4375727540 = EFA2026000000055:** tazmin ₺5.134,28 alınmış, ürün 09.03'te ₺275 kargoyla HB deposuna gönderilmiş → sistemdeki «sağlam» iade YANLIŞ: kâr ₺4.197 maliyeti geri dönmüş sayıyor. **Kullanıcıya ekran yolu verildi:** iadeyi geri al → 09.03 hasarlı 1, iade kargosu 760 (485+275) → tazminat ekranında HB talebi 5.134,28 (not EFA…055) → Kapandı → tahsil günü 14.04.2026. Net etki (ikisi): GERÇEK NET +₺3.989,45, Nisan. ─── ④ **30.09.2026 — KULLANICI UYGULADI, ÖLÇÜLDÜ.** Ütü: eski sağlam iade geri alındı, 09.03 hasarlı 1 · iade kargosu 760 · tazminat ₺5.134,28 SETTLED · tahsil 14.04 ✓. 4 eski kart iadesinin tahsil günleri girildi (11.08 · 21.08 · 21.08 · 10.09) ✓. ⚠ **BULGU:** ütü tazmininin karşı tarafı «Amazon» yazıldı — form iadeden açılan talepte karşı tarafı SEÇTİRMİYORDU (son alımın tedarikçisine sabit; eylemin yorumu «form değiştirilebilir gösterir» diyordu, kod yapmıyordu). Benim tarifim ekranda yapılamayacak bir şey istemişti. **Düzeltme (kullanıcı onayı «önerini yapalım»):** talep formunda karşı taraf seçimi (tedarikçiler + kargo firmaları, varsayılan öneri) · satırda karşı taraf düzeltme (tutar/adet/durum değişmez, iz `TAZMINAT_KARSI_TARAF_DEGISTI` eski/yeni). Bekçi `tazminat:dogrula` 100 · mutasyon 16/16. **Halil testi:** Tazminat → ütü satırında «Amazon ✎» → tıkla → Hepsi Burada → Kaydet → satır «Hepsi Burada» yazar; tutar ₺5.134,28 ve «Tahsil: 14.04.2026» değişmez. ✅ **HALİL TESTİ GEÇTİ 30.09.2026** — canlıda ölçüldü: karşı taraf Hepsi Burada · ₺5.134,28 · SETTLED · tahsil izi `tahsilGunu 2026-04-14` · `TAZMINAT_KARSI_TARAF_DEGISTI` izi eski/yeni kimlikle. |
| **K13c** | **HB'de zararına duran 6 ürün** | 🕓 Bugünkü fiyat + açık parti maliyetiyle NET-2 **negatif**: Philips 5000 10in1 (−46,11) · LEGO 101 Dalmaçyalı (−301,77) · LEGO Endgame (−289,07) · Hogwarts (−25,68) · LEGO "Yukarı Bak" (−291,92) · Hot Wheels Rhino (−58,13). **Fiyat mı yanlış maliyet mi — önce bakılır**, düzeltilmez. |
| **H12/H13** | **Hakediş teyidinde önce bakılacak satışlar** | `11331575354` (i9000 Ultra · 17.06 · **₺12.960** · oran %2,70 · "iade var" rozetli) — **tek başına üçlüden büyük.** Ayrıca `11493262226` · `11492798173` · `11492628481`. |
| **H14** | **Ödeme hizmeti hipotezi** | H2/K8 sırasında bakılacak: dosyada tahsilat/ödeme bedeli satırı var mı. |

---

## 🕓 ZAMANA / KOŞULA BAĞLI — bugün açılmaz · 19.09.2026

_H20 ("`soldAt` saat taşımıyor") bu listeden çıkarıldı: K163 ile karar
verildi ve uygulandı — TY API çekimi artık `soldAt`e gerçek anı yazıyor
(bkz. ARSIV.md → K163, K195)._

| # | İş | Açılış şartı |
|---|---|---|
| **K6** | **Eşik yeniden ölçümü** | Satış kalemi **200'ü geçince.** `veri-supheli.ts` eşikleri n=40 tabanından çıktı (p95 %154, p5 %44,8). Araç: `canli:bekleme-olcum`. _Eşik kaynağıyla anılır; taban büyüyünce kaynak eskir._ |
| **K7** | **`satis.veri.dogrula` ayrı izni** | **Faz 4 / RBAC.** Bugün `satis.duzenle` istiyor. Ayrı izin daha temiz ama iki bacaklı yetki işi doğurur ve tek kullanıcıda boş katmandır. |
| **K34** | **Sevkiyat doğrulaması — KİLİTLİ** | 📦 Depoda paketlerken barkod okutulur; sistem **kargoya verilmemiş** siparişler arasında arar, bulamazsa **uyarır**. Depo kuralı geçerli: _"uyarı sorar, kullanıcı ısrar ederse istisna kaydedilir."_ **İş değeri:** yanlış ürün göndermenin maliyeti = iade + iki kargo + ceza + itibar; entegratörler bunu ayrı paket olarak satıyor, bizde bu kontrol hiç yok. ⛔ **AÇILIŞ ŞARTI: AĞUSTOS DEFTERİNİN KAPANMASI.** Kontrol "kargoya verilmemiş siparişler" kümesinde arıyor ve o kümenin **%73,4'ü sistemde yok** (TY `01.08–20.08`: kanal 143, bizde 38 — araç `canli:eksik-siparis`; HB'de oran **%88,2**). Doğru ürün paketlenirken sistem "bulamadım" diyecek; sebep yanlış ürün değil, **satışın hiç girilmemiş olması.** Uyarı çoğunlukla HAKLI OLARAK çalar, kullanıcı her seferinde elle onaylar ve iki hafta içinde **uyarıyı okumadan tıklamayı öğrenir** — o noktada mekanizma yanmıştır, gerçek bir yanlış üründe de aynı tıkla geçilir. **YANLIŞ UYARI, UYARISIZLIKTAN KÖTÜDÜR.** ⛔ **ÖLÇÜLMEMİŞ DÖRT ŞEY** (kural yazılmayacak): ① barkod hangi kayda bakacak — EAN mi, Firma SKU mu, Kanal SKU mu? Halil'den depo etiketi fotoğrafı bekleniyor. ⚠ **Tek alana bağlanmayacak:** üçünde de aransın ve **hangisinde bulduğunu SÖYLESİN** — Soundcore vakası (`194645027819` / `194644037819`) tam bu yüzden hayalet kayıt doğurmuştu. ② çok satırlı siparişte "bu kalemi okuttum" izi yok (bugün yalnız `shippedAt: null`). ③ elle onayın izi nereye — `AuditLog` mu, satışa alan mı? Şema merdiveni: önce ucuzu ölçülür. ④ defter eksik (yukarıdaki şart). |
| **K35** | **Firma etiketi basımı — KİLİTLİ** | 🏷 Firma SKU barkoda çevrilir, etiket basılır; ürünün üstünde İKİ barkod olur (EAN üreticinin, Firma SKU bizim). Sistemde bugün barkod **ÜRETİMİ/BASIMI YOK** — yalnız okuma var. ⛔ **AÇILIŞ ŞARTI: yazıcı ve etiket kararı.** Etiket boyutu bilinmeden basım ekranı tasarlamak, ölçmeden kural yazmaktır. Ölçülecek: boyut · yazıcı türü (termal/lazer) · SKU'ların Code128 uygunluğu. ⚠ **GEREKÇE DÜZELTİLDİ 23.08.2026 — ÖLÇÜMLE.** Mimarın gerekçesi şuydu: _"EAN ürünü tanımlar, hangi MALI elde tuttuğunu tanımlamaz; Firma SKU o boşluğu kapatır."_ **Şemada karşılığı yok:** `sku` · `barcode` · `companySku` **üçü de varyant başına ve `@unique`**; FIFO partisi `StockMovement`ta ve **hiçbir etiket partiyi tanımlamıyor** — motor en eski açık partiyi kendi seçiyor. Firma SKU okutmak da "bu mal" demez. ⚠ **İKİNCİ GEREKÇE DE ÖLÇÜMLE DÜŞTÜ:** "EAN'ı olmayan ürün" — canlıda **1086 aktif varyantın 1085'inde EAN var** (%99,9); tek istisnada stok yok. Firma SKU'su boş olan: **0**. ✅ **AYAKTA KALAN TEK GEREKÇE:** kullanıcı beyanı — _"istisna birkaç üründe EAN farklı olabilir"_ (pakettekiyle kayıtlı olan tutmuyor). **Bu bizim defterimizden ölçülemez** çünkü fark ancak okutunca görünür. ⭐ **K34a tam bunu ölçüyor** — bir hafta paketlerken kaç EAN tutmadığı sayılırsa K35'in iş değeri rakama döner. Yani K35'in gerekçesi K34a'nın çıktısıdır. ⚠ **ÜÇ ALANDA ARANACAK** (bu kural ayakta): EAN · Firma SKU · Kanal SKU — ve **hangisinde bulduğu SÖYLENECEK**. Soundcore vakası (`194645027819` / `194644037819`) tam bu yüzden hayalet kayıt doğurmuştu. ⚠ **YENİ RİSK SINIFI — VE BU GEREKÇE SAĞLAM:** bugüne kadar bütün kimlikler DIŞARIDAN geldi (EAN üreticiden, Kanal SKU pazaryerinden). Basımla birlikte **ilk kez kimlik ÜRETEN taraf biz oluyoruz.** Yanlış basılmış etiket, yanlış girilmiş satırdan KALICIDIR: satır düzeltilir, etiket kutunun üstünde depoda durur ve altı ay sonra okutulur. Kapsama baştan girenler: ① **basılan her etiketin izi** (hangi SKU · ne zaman · kaç adet) — iki kez basılmış kod ya da hiç basılmamış SKU ancak bu izle bulunur; ② **yeniden basım TEKİL** — aynı SKU'nun ikinci etiketi AYNI kodu taşır, yeni kod üretmez. Bu koda gömülecek kural değil, açıkça verilmiş karardır. |
| **K36a** | **Değişim MAL maliyeti satışın NET'ine — ✅ [KOŞTU] 23.08.2026** | 💱 **Mimar kararı 23.08.2026:** değişimde giden ürünün **FIFO maliyeti + kargosu** o **SATIŞIN** NET'ine yazılır; iadenin NET'inde bırakılmaz. _Gerekçe: değişim o satışı kurtarmanın bedelidir; ayrı cebe konursa satış kârlı görünür, değildir._ ⚠ **HURDADAN FARKI AÇIKÇA KONDU:** hurdada satış ÖLDÜ (dönem kalemi), değişimde satış YAŞIYOR (satışın maliyeti). ⚠ **BUGÜN BÖYLE DEĞİL — ÖLÇÜLDÜ:** `EXCHANGE_OUT` hareketi yalnız `returnItemId` taşıyor ve para `iade.ts`te _"Değişim: yerine giden ürünün maliyeti"_ satırıyla **iadenin** `net2Amount`'ına yazılıyor. Satışın NET'i yalnız `saleItemId` taşıyan hareketlerden hesaplanıyor (`kalemMaliyeti`, tip bakmaz). ⚠ **İKİ YOL BİRDEN değişecek** (form yolu + yeni düğme) yoksa aynı fiziksel olay iki farklı cebe yazılır ve üç ay sonra karşılaştırılamaz. ⚠ **ÇİFT SAYIM TUZAĞI:** harekete `saleItemId` eklenirse `degisimMaliyeti` satırı iadeden KALDIRILMALI — yoksa aynı lira iki kez. 📌 Kapsam: canlıda bugün **1** `EXCHANGE_OUT` hareketi var; değişen kural mevcut kâr damgalarını bayatlatır, yeniden hesap gerekir. |
| **K42** | **Fire zararı düzeltme trafiğini kayıp sayıyor — [ÖLÇÜLDÜ, KARAR BEKLİYOR]** | 🔥 **MERDİVEN İNİLDİ 24.08.2026 ve UCUZ ÇÖZÜM ÇÜRÜDÜ.** **ÖLÇÜM:** ağustos fire zararı ₺15.951,36 · kazanç ₺13.475,20 · net **−2.476**. Eşleşen çift **4 tane, ₺13.475 — zararın %84,5'i**. Gerçek kayıp yalnız iki harekette: `Fire` ₺650 + `Hasar/kırılma` ₺1.799 ≈ **₺2.449**. **BASAMAK 1 DENENDİ:** elle düzeltme neden seçmeyi ZORUNLU tutuyor (`duzeltme-actions.ts`), sistem yazıcıları (`iptal-geri-alma`, `satis-duzenleme`) hiç neden vermiyor → _"fire zararı = BEYAN EDİLMİŞ kayıp"_ ölçütü mevcut alanla (`adjustmentReasonId`) kurulabiliyor, şema açılmıyor. ⚠ **AMA ÖLÇÜM ONU ÇÜRÜTTÜ:** süzgeçle zarar 9.926 · kazanç 11.076 · net **+1.150** — görünen net gerçeğe (−2.449) YAKLAŞMIYOR, UZAKLAŞIYOR. Sebep: sistem aynaları ASİMETRİK (zarar 6.025 ↔ kazanç 2.399), çünkü iptalin `+` tarafı `SALE_CANCEL_IN` fire süzgecinde HİÇ YOK, geri almanın `−` tarafı VAR. **Tek yönlü sızıntı.** ⚠ **VE ASIL GÜRÜLTÜ KALIYOR:** kalan ₺9.926 zararın ₺7.198'i KULLANICI GİRDİSİ bir çift (`OYU-LG-598P-01`: _"mükerrer kayıt"_ ↔ _"Sayım farkı"_) ve **hiçbir alan bu ikisini "aynı olay" diye işaretlemiyor.** Veriden ayırt edilemez. 💡 **İKİ AYRI İŞ, İKİ AYRI KARAR:** ① **tek yönlü sızıntı** — `SALE_CANCEL_IN`in `+` tarafı sayılmadığı hâlde geri almanın `−` tarafı sayılıyor; bu bir DOĞRULUK hatası, ayrı düzeltilebilir. ② **düzeltme mi kayıp mı** — nedenlere bir ayrım gerekir (`StockAdjustmentReason`e bayrak = **şema, basamak 4**) ya da rakam olduğu gibi bırakılıp ekranda kayıp/kazanç/net ÜÇÜ BİRDEN okunur yapılır. ⛔ **HİÇBİRİ UYGULANMADI** — ölçüm, ucuz çözümün işe yaramadığını gösterdi; yarım düzeltme görünen rakamı daha yanlış yapardı. |
| **K43** | **Yedi liste ekranı sütun tavanının üstünde — [AÇIK]** | 📐 **ÖLÇÜLDÜ 23.08.2026.** `yerlesim:dogrula` liste tablolarında **7 sütun tavanı** tutuyor ama ölçütü **elle tutulan üç dosyaydı**; `src/app` altında `<TableHeader>` taşıyan **20 sayfa** var ve **YEDİSİ tavanın üstünde**: `iadeler` **9** · `stok` · `kartlar` · `giderler` · `envanter-degeri` · `ayarlar/kanallar` · `alimlar/[id]` **8**. ⚠ **HÜKÜM DEĞİL, SORU.** Tavan (7) o üç ekranın İÇERİK genişliğine göre ölçüldü (_"~1045px'e sığıyor, 8. sütun taşırıyor"_). Sütunları dar olan bir ekran (rozet · ikon · kısa sayı) sekizle de sığabilir. Gerçek ölçüt piksel genişliği ve o **tarayıcı ister** — projede otomasyon yok (karar 08.08.2026). Yani sayı bir **VEKİLDİR** ve vekil, ölçüldüğü kümenin dışına uygulanamaz. ⚠ **BU YÜZDEN ÖLÇÜT KÖRLEMESİNE TERSİNE ÇEVRİLMEDİ:** hepsine uygulamak yedi ekranı birden **uydurma kırmızıyla** yakardı. `/kanal-sku` listeye eklendi (aynı şekilde metin ağırlıklı, tam 7 sütun). ⛔ ✅ **BEKÇİ TARAFI KAPANDI 01.09.2026 — LİSTE KALKTI, BEYAN GELDİ.** Ölçüt **dört dosyayı** sayıyordu; depoda `<TableHeader>` taşıyan **24 dosya** var, yani bekçi koruduğunu sandığı şeyin altıda birini ölçüyordu ve sekizinci ekran yarın eklenseydi sessizce yeşil kalırdı. Liste kaldırıldı: `src/app` **taranıyor**, tavanı aşan ekran kendi dosyasında `SUTUN TAVANI ISTISNASI: <n> — <gerekçe>` **beyan ediyor**, beyansız aşım **kırmızı**, beyan **sayıyla** okunuyor (8 beyan edip 9'a çıkan ekran yine kırmızı). Yedi ekran her koşumda **tutanak** olarak basılıyor. 🧪 mutasyon 5/5 kırmızı. ⛔ **AÇILIŞ ŞARTI DEĞİŞMEDİ — PİKSEL ÖLÇÜMÜ SENDE: gerçek cihazda bakış.** Halil dar viewport'ta yedi ekranı açıp yatay kaydırma çubuğu çıkıyor mu diye bakar; çıkanlar `iki-satir.tsx` ile daraltılır, çıkmayanlar için tavan o ekran sınıfına göre yeniden ölçülür. ─── ② **30.09.2026 — DURUM YENİDEN ÖLÇÜLDÜ:** yedi ekrandan **kartlar · giderler** satır kartına geçti, sayfalarında tablo YOK; **iadeler** ana listesi karta geçti, kalan iki özet tablo 6 ve 4 sütun — üçünün «istisna» beyanı BAYATTI ve bekçi görmüyordu (yalnız tavanı aşan tablolu ekrana bakıyordu). Beyanlar tarihçesiyle düştü; `yerlesim:dogrula`ya «istisnası kalmamış ekranda beyan olamaz» ölçütü eklendi (gerçek veride 3 bayatta KIRMIZI, 5 geçerli beyana dokunmadı). **stok · envanter-degeri · alimlar/[id]** telefonda KART gösteriyor, geniş tablo yalnız masaüstünde. **KALAN — GERÇEK CİHAZDA BAKIŞ (Halil):** telefonda ① Ayarlar → Kanal hesapları (8 sütun, kart yok) ② Rapor → Ürünler (9 sütun) ③ İadeler → pazaryeri kırılımı ve en çok iade tabloları ④ Envanter değeri → «bilinmeyen» tablosu: tablo kutusunun İÇİNDE yatay kaydırma olabilir (kabul), SAYFANIN yatay kaymaması gerekir. Bilgisayarda: Stok · Envanter değeri · Alım detayı · Kanal hesapları tabloları ekrana sığıyor mu. ─── ✅ **HALİL TESTİ GEÇTİ 30.09.2026** — mimar onayı bekliyor. |
| **K36b** | **Değişim kargosu — ✅ [KOŞTU] 24.08.2026, ŞEMA GEREKMEDİ** | 🚚 **KAPANDI.** Kalem _"kargo yanlış cebe yazılıyor"_ diye açılmıştı; ölçüm gösterdi ki kargo **hiçbir cebe yazılamıyordu** — alan (`Return.reshipCargoAmount`) ŞEMADA VARDI ama **iki kapıyla** birden kapalıydı: ① blok yalnız `returnType === DISPUTED` iken çiziliyordu (o iade NORMAL'di), ② input `disputedReshipPaidBySeller` false ise DISABLED'dı (TY'de false). ⚠ **BAYRAK YANLIŞ DEĞİL, KAPSAMININ DIŞINA UYGULANIYORDU** — şemadaki tanımı _"itirazlı iadede AYNI ürün müşteriye geri gönderilirken"_; değişimde giden YENİ bir üründür ve şema zaten _"değişimde her zaman satıcıda"_ diyordu. Ölçüt artık **"müşteriye mal çıkıyor mu"**; politika **kilit değil ipucu**. ✅ **VAKA KAPATILDI:** `11473322212`ye kanal belgesinden `₺174,32` yazıldı (`Değişim Gönderisi · 8 desi · ARAS`), iade NET-1 `1.698,00 → 1.523,68` · NET-2 `1.714,83 → 1.569,57`. Betik idempotent, iz `AuditLog`ta belgesiyle. ⚠ **ÇİFT SAYIM VE SIFIR SAYIM BİRLİKTE SINANDI:** `141,42 + 174,32 = 315,74` = TY panelindeki Kargo sütunu birebir; korkulan çift sayım değil, **ters yüzü** gerçekleşmişti — bacak hiç yazılmamıştı. 🧪 `rma:dogrula` 495→507 · 7 mutasyon, 7'si yakalandı. ⏭ **AÇIK KALAN (K36b'nin asıl sorusu):** kargo hâlâ İADENİN NET'inde; K36a kuralına göre SATIŞIN NET'ine mi gitmeli? Bu bir **atıf** sorusu, "kaydedilebiliyor mu" sorusu değil — ayrı karar. |
| **K37** | **Değişim ürünü gönderildi düğmesi — ✅ [KOŞTU] 23.08.2026** | 🔘 Bildirim satırında düğme: `EXCHANGE_OUT` hareketini **FIFO'dan doğrudan** yazar, iade formuna hiç uğramaz. ⚠ **NİYE GEREKLİ — ÖLÇÜLDÜ:** `11473322212` satışının 1 adedi zaten iade edilmiş, form _"Tamamı iade edildi"_ diyerek kapanıyor; oysa gönderilen değişim ürünü bir **iade değil bir ÇIKIŞ**. Kalan iade hakkı, iadeyle ilgisi olmayan bir stok çıkışını engelliyor. Hareket **bağlı** doğar (satış + bildirim) ve maliyeti K36 kuralıyla satışın NET'ine gider. 📌 İlk vaka: `11473322212`'nin açık `ITIRAZ_KABUL` bildirimi, 1 × `axcali1610` → stok **12 → 11** beklenir. |
| **K38** | **Hurda zararı — ✅ [KOŞTU] 23.08.2026** | 🗑 **Halil hükmü 23.08.2026:** `11473322212`'den dönen kırık `axcali1672` **çöp** — satılabilir stoktan düşülür. ⚠ **VAKA NASIL DOĞDU:** iade işlenirken form `1 sağlam` diye ön-dolu geliyordu (o hata bugün düzeltildi) ve kırık mal **stoğa girdi**: `RETURN_IN +1 × ₺1799`, ledger stoğu **1**. ✅ **KÂR TARAFI ÖLÇÜLDÜ — CEVAP (a)'ya YAKIN:** rapor **zaten** _fire zararı_ tutuyor (`ADJUSTMENT`+`COUNT_CORRECTION`, **FIFO maliyetiyle**, kayıp ve kazanç AYRI, **dönem** tarafında — satışın NET'ine değil). Yani istenen tasarımın çoğu kurulu. ⚠ **AMA BİR İSTİSNASI TAM BURAYA ÇARPIYOR:** `returnItemId` dolu hareketler fire toplamından **bilerek dışlanıyor** (çift sayım koruması; canlıda 08.2026'da net etki −1.327,99 ölçülmüş). Hurdayı iadeye bağlasaydık **hiçbir yere** yazılmayacaktı. **KARAR (mimar, 23.08):** hareket `returnItemId`**siz** yazılır → fire zararına girer; bağ **`AuditLog`'da YAPILANDIRILMIŞ (JSON)** durur: satış no + bildirim id + _"Halil hükmü 23.08: çöp"_. Serbest metin `note` tek başına yetmez — üç ay sonra aranamaz. 📌 Neden zaten var: _"Hasar / kırılma"_ (`ADJUSTMENT`, `EKSI`). Şema açılmıyor. Beklenen: `axcali1672` **1 → 0**. |
| **K39** | **Kapanmış bildirim iptal edilebilsin — ✅ [KOŞTU] 24.08.2026** | ✅ **TESLİM.** `KAPANDI → IPTAL` geçişi açıldı; ekranda gerekçe zorunlu diyalog (`en az 10 karakter`), iz `AuditLog`ta **önceki durum + gerekçe + kim** ile. ⚠ **SESSİZ YAN ETKİ YAKALANDI VE KAPATILDI:** `kapaliMi` eskiden _"ileri geçişi kalmamış"_ diye TÜRETİLİYORDU ve bu tesadüfen doğruydu. `KAPANDI`ya çıkış eklenince türetme bozulacaktı — `kapaliMi("KAPANDI")` **false** dönerdi ve iki şey birden sessizce yanlış çalışırdı: ① panel çanı kapanmış HER bildirimi "bekleyen iş" sayardı, ② `durumDegistir`in kapalı-bildirim kapısı açılırdı. Ölçüt artık AÇIKÇA yazılı (`UC_DURUMLAR`): kapalı olmak, çıkışı olmamak değildir. ⚠ **ÖLÇÜT "HANGİ VERİYİ BOZAR":** `returnId` doluysa arkasında işlenmiş iade var — iptal onu SAHİPSİZ bırakırdı (iade yaşar, doğuran bildirim "hiç olmadı" der). Bu kayıtlarda düğme **hiç çizilmiyor** ve sunucu ayrıca reddediyor. ⚠ **"TEST" İŞARETİ KONMADI** (mimar kararı): ikinci doğruluk kanalı yok, durum tek dil. ⚠ **İPTAL PARAYA VE STOĞA DOKUNMAZ** — bekçi bunu koşulur hâlde tutuyor (`stockMovement` ve `satisKarTazele` yasak). 📌 **SAYIM AŞILDI:** pano _"3 aday"_ diyordu; o rakam yalnız `11473322212`nin bildirimlerini sayıyordu. **Tüm defterde ölçüm (`npm run canli:k39-adaylar`): 19 bildirim · 11 KAPANDI · 8 IPTAL · aday 8 · korunan 3** (`11502693455` · `11471381662` · `11473322212`). Geçerli olan **8**. ⚠ Adaylardan biri (`11504122276`, 14.08 10:59) **1 adet ayrılmış** taşıyor — iptal ayırmayı düşürür, bakılsın. 🧪 `rma:dogrula` 464→495 · **22 mutasyon, 22'si de yakalandı.** |
| **K40** | **Hasarlı iadede tazmin sorusu geç kalıyor — ⏸ YARIN (iade paketi)** | ⏱ Tazmin sorusu iade **İŞLENMEDEN** sorulmalı; işlendikten sonra geç kalınıyor — bu vakada kaçtı (`11473322212`, kırık `axcali1672` stoğa girdi, tazmin hiç açılmadı). K31 ekranına ileride hatırlatma satırı olabilir. ⛔ **BUGÜN DEĞİL** — mimar açıkça iş açmadı, kalem yalnız kaydedildi ki unutulmasın. |

---

## 📌 Ölçüm kayıtları — iş değil, gerekçe

Bunlar kapanmış ölçümlerin **bugün geçerli** özetleri; ayrıntı arşivde.

- **TY İÇE AKTARMA ÇOK ADEDİ ÇOK SATIRA ÇEVİRİR (31.08.2026):** içe
  aktarılan satışların **%0,12'sinde** adet>1 (7/5688), elle girilenlerin
  **%1,5'inde** (3/194) — **12 kat** fark. Aynı satışta aynı varyanttan
  birden çok satır olan **86** satış var. **Para etkisi ÖLÇÜLDÜ: YOK** —
  sabit giderler (`SABIT_GIDER` 33 · `HIZMET_BEDELI` 4 · `ODEME_GIDERI` 4)
  bölünmüş satışların **hiçbirinde** birden çok kez yazılmamış; kalem
  başına olanlar (`KOMISYON` · `MALIYET` · `STOPAJ`) doğru şekilde satır
  başına. ⚠ **SATIR SAYISINA DAYALI BİR METRİK YAZILIRSA BU BİLİNMELİ** —
  "kaç kalem sattık" sorusuna satır sayarak cevap veren her rapor, içe
  aktarılan satışları olduğundan çok gösterir. _(Ölçüm:
  `scripts/canli-rakam-saglik.ts` · `scripts/canli-sabit-gider-kontrol.ts`)_

- **RAKAM SAĞLIĞI — ALIŞ · SATIŞ · MALİYET (31.08.2026, canlı):**
  geçerli satış **5843** (39 iptal), tamamı `CALCULATED` — ve damga
  **karşılıklı**: hareketi hiç olmayan 28 satış kalemi var ama bunları
  içeren **geçerli satış SIFIR** (hepsi iptallerde). Yani 28.08'in
  "2493 satış maliyetsiz hâlde hesaplandı sayılıyor" hatası **kapandı**.
  NET yazma kapısı iki yönde de temiz (0 / 0). Çıkışların **6082'sinin
  6'sında** birim maliyet yok ve **hiçbiri satışa bağlı değil**
  (`ADJUSTMENT`/`COUNT_CORRECTION`); parti bağı olmayan çıkış **0**.
  Alışta sıfır maliyetli kalem **0**; 1986 alımın **27'sinde** (%1,4) mal
  kabul tarihi yok.
  ⚠ **AÇIK KALAN ÜÇ ŞEY:** ① stoklu 231 varyantın **107'sinde** parti bağı
  şüpheli (K91b kapandı, onarım yolu yok) — geçmiş satışların maliyet
  ATFINI etkiler, toplamı değil; ② **1 satış kaleminde adet = 0**
  (K116②); ③ 29.08 sayımında **14 adet maliyetsiz** düşülmüş — envanter
  değerlemesinde boşluk, satış kârında değil (K116③).

- **K98 turunun üç bulgusu (30.08.2026):**
  · **Renk anlam taşır ve tek kaynaktan gelir.** Hata ekranının simgesine
    `text-amber-600` yazdım; `panel:dogrula` kırmızı yandı ve **haklıydı**.
    Doğrusu `DURUM_YAZISI.uyari` (`src/lib/renkler.ts`). Bekçi izlenmeyen
    dosyaları da tarıyor, o yüzden commit'ten ÖNCE yakaladı.
  · **Mutasyon harness'inin kapısı EKLEYEN mutasyonu ölçemiyordu.** Kapı
    _"diskte hâlâ eski satır var mı"_ diye bakıyordu; bir satırın ÜSTÜNE
    ekleyen mutasyonda eski satır zaten yerinde kalır. İki `FAZLADAN`
    mutasyonu "ölçülemedi" düştü. ⛔ **Kolay çare onları SİLMEK olurdu —
    yani "yanlış yanma" yönünü büsbütün korumasız bırakmak.** Kapı tam
    eşitliğe çevrildi ve **üç harness'e birden** uygulandı; ötekilerde bugün
    ısırmadığı ölçüldü (21 ve 9 çiftin 0'ı ekleyen).
  · **Bildirilen çıkış kodu İKİ KEZ yalan söyledi.** Hem bekçi turu hem push
    için ortam _"exit code 0"_ dedi; gerçek kod boruda başka yerdeydi
    (`| tail` ve `; echo` ikisi de yutuyor). İlk tur aslında **1**'di
    (`panel:dogrula`). Çıktı okunmasaydı **kırmızıyla push edilecekti** —
    anayasadaki `| tail -2` dersinin üçüncü vakası.
- **PWA Halil testi (22.08.2026, gerçek cihaz — Android, canlı adres):**
  **8/8 geçti.** İlk turda 7 madde ölçüldü, madde 4 (iPhone) cihaz yoktu;
  aynı gün iPhone bulundu ve **sorunsuz** geçti. Ölçülenler:
  kurulum teklifi çıktı · simge ve adres çubuksuz açılış ✓ · sistem çubuğu
  temayla döndü ✓ · uçak modunda **rakam değil "Bağlantı yok"** çıktı ✓ ·
  bağlantı gelince panel açıldı ✓ · el kitabında bölüm ✓ · **bilgisayardan
  değiştirilen satış telefonda yenileyince YENİ rakamla geldi ✓** — yani
  önbellek veriye dokunmuyor, tasarım sahada doğrulandı.
- **Eksik sipariş (22.08.2026, iki kanal, salt okuma):** TY `01.08–20.08` → 143 sipariş, bizde 38, **eksik 105** · HB `03.08–15.08` → 51 sipariş, bizde 6, **eksik 45**. Okunamayan satır **0/0**. Araç: `npm run canli:eksik-siparis -- "<dosya>"`. ⚠ HB dosyasında adresler tırnak içinde SATIR SONU taşıyor: naif ayrıştırma 62 ham satırı 62 kayıt sanıp "9 okunamadı" diye **olmayan bir eksiklik uydurmuştu**; doğru ayrıştırmayla 51 kayıt, 0 okunamayan.
- **N11 (fatura, 22.08.2026):** komisyon faturasındaki 3 siparişin **üçü de sistemde yok** (`218135584424` · `218277164422` · `231686994420`). Temmuzda 60 alım kaydına karşı **1 satış**; temmuzda stok düzeltmesi **0**, yani girmek çift düşme yaratmaz.
- **Hakediş örtüşmesi (24.08.2026, salt okuma — `npm run canli:hakedis-ortusme`):** 1136 kalem · **385 farklı sipariş no** · sistemde 121 satış · **kesişim 5**. Sipariş no BOŞ olan kalem 47. Biçim **uyuşuyor** (hakediş 10hane×129 + 11hane×256; satış 10hane×20 + 11hane×92 + 12hane×7). Vade ufku `08.07 → 03.09`, satış ufku `17.06 → 24.08` — **dönemler örtüşüyor.** ⚠ Yani `0`a yakın eşleşme bir gecikme değil, **kapsam boşluğu**: eksik olan kanalın satırı değil bizim siparişimiz. _Bu ölçüm H3'ün "~20.09'a kadar bekle" gerekçesini düşürdü._
- **Kapsam (en güçlü):** TY sipariş dökümü `01.08–20.08` → **143 sipariş, bizde 38, eksik 105.** Sipariş numarasıyla eşleştirildi.
- **Kapsam (tarife raporu):** geçerli olan **geniş** dosya `…19_04_51.xlsx` (97 satır, `30.06–21.08`) → rapor 227 adet, bizde 9, ciro **₺747.024** (`Toplam Tarifeli Brüt Ciro`, **KDV dahil** — ölçüldü, en büyük sapma %0,29). **Aşıldı:** dar dosya `…18_40_30.xlsx` → 72/8.
- **Oran denetimi:** **sapma 0** — _"~₺18.000 eksik kâr"_ tahmini çürüdü.
- **Aylık:** haziran 1 satır (net 0) · temmuz 1 satır (net 0) · ağustos 38 satır. **Ağustostan önce net sıfır TY satışı.**
- **Hesap:** TY'nin tek satış hesabı **AXCALI** (`externalId = 870249`, rapor dosyasının satıcı kimliği). `s.ahmet` ve `SEDA` **alım** hesapları, sıfır satış → kapsam karışmıyor.
- **`HIZMET_BEDELI` ₺12,60'ın payı:** fiyatın **binde 3'ü**, marjın **onda biri** (NET-2'ye oranla A max %5,54 · B max %15,18).
- **Buy box verisi (ölçüldü 21.08.2026, gerçek dosyalar):** Trendyol ürün
  listesinde **`BuyBox Fiyatı` kolonu VAR** — 1581 satırın 189'unda dolu ve
  o 189, `Durum` alanı temiz olan **canlı listelerin tamamı** (kalan 1392'nin
  hepsinde bir sorun var: 790 "stok girin", 373 "fiyat girin", 136 orijinallik
  şüphesi, 40 arşiv). Barkod **189/189** dolu → kimlikle eşleşir.
  **Hepsiburada fiyat VERMİYOR**, yalnız sıra veriyor (`Buybox Sırası`:
  1. sırada 1071 · 2-3'te 515 · 4+'ta 565). N11 dosyası elde yok, ölçülmedi.
  ⛔ **OTOMASYON BİLEREK AÇILMADI** — kullanıcı kararı 21.08.2026:
  _"buybox fiyatlarını manuel gireceğim, ürün arama sırasında anlık takip
  ediyorum; otomasyona ihtiyacım şu an yok."_ `ChannelSku`'ya sütun eklemek
  ve dosyadan doldurmak **teknik olarak hazır**; açılış şartı kullanıcının
  elle takibi yetersiz bulması. _Bu kalem yeniden açılana kadar iş değildir._
- **Fiyat farkı (aynı dosya):** bizim TY fiyatımız buy box'a göre ortanca
  **+%24,1** (p25 +5,6 · p75 +47,1 · max +177,2); **170/189 listede buy
  box'ın ÜSTÜNDEYİZ.** Kasıtlı mı bayat mı — sorulmadı.
- **Bekçi taraması (21.08.2026, hepsi koşturuldu):** 36 `dogrula` betiğinden
  **34'ü yeşil**, ikisi kırmızı (`yerlesim` → K23 · `yedek` → K25). Bütün
  bekçiler çıkış kodu üretiyor — sorun kodda değil, **koşulmuyor olmasında**.
  Her teslimde rutin olarak koşulan: `simulasyon · kar · panel · i18n · lint ·
  tsc · build` = **7 tanesi**. Kalan 29'u yalnız dokunulan alana göre
  koşuluyordu; `yedek:dogrula`nın kırmızısı bu yüzden görünmemişti.
  _Yetim dosya: `kart-dogrula.ts` (K26), npm girdisi yok._
- **Ölçüm anı:** rapor tarafı **donmuş**, sistem tarafı **akıyor** — aynı gün iki koşum 8→9 verdi. Her kıyasta iki damga yazılır.
