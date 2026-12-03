import type { LucideIcon } from "lucide-react";

import {
  DURUM_CIPI,
  DURUM_ISARETI,
  DURUM_SERIDI,
  type DurumRengi,
} from "@/lib/renkler";

/**
 * ============================================================================
 *  RAKAM KUTUSU VE UYARI KARTI — TASARIM REFERANSINA GÖRE
 * ----------------------------------------------------------------------------
 *  Kaynak: kullanıcının `Site Sayfaları.dc.html` tasarım dosyası (Claude
 *  Design projesi "Palet Spesifikasyonu Tasarımı"). Üç katmanın HANGİSİNİN
 *  NEREDE kullanılacağı orada gösteriliyor ve ilk uygulamamda yanlış
 *  yerleştirmiştim:
 *
 *    K1 sol şerit  → UYARI/BİLDİRİM kartları
 *    K2 pastel rozet → tablo satırları VE stat kartlarının rakamının ALTI
 *    K3 doygun çip  → YALNIZ uyarı kartındaki 28 px ikon kutusu
 *
 *  Ben K3'ü stat kutularının etiketinin yanına koymuştum. Referans stat
 *  kartında hiç çip kullanmıyor: orada durumu taşıyan şey rakamın altındaki
 *  PASTEL ROZET (ya da oran gösteren çubuk). Doygun renk uyarıya ayrılmış —
 *  makul, çünkü doygunluk bir dikkat çağrısıdır ve her rakam kutusunda
 *  tekrarlanırsa çağrı olmaktan çıkar.
 * ============================================================================
 */

/**
 * STAT KARTI — etiket / iri rakam / (rozet ya da çubuk).
 *
 * Panelde beş yerde elle yazılmış aynı kutu vardı; hepsi aynı göründüğü için
 * hiçbiri önemli durmuyordu ve sayfa "tek düze" okunuyordu.
 */
export function IstatistikKutusu({
  etiket,
  bas = false,
  cocuk,
  rozet,
  kiyas,
  altNot,
  mini,
  className,
}: {
  etiket: string;
  /** Başrol kutusu: rakam bir boy iri. Ekranda en fazla bir tane olmalı. */
  bas?: boolean;
  /** Rakamın kendisi — bağlantı, para bileşeni, ne gerekiyorsa. */
  cocuk: React.ReactNode;
  /**
   * Rakamın ALTINDAKİ pastel rozet ya da pay çubuğu. Referansta stat
   * kartının durumu buradan konuşuyor.
   */
  rozet?: React.ReactNode;
  /** Karşılaştırma rozeti (2a) — durum rozetinin ALTINDA ayrı satır. */
  kiyas?: React.ReactNode;
  /** Açıklama ya da ikincil bağlantı. */
  altNot?: React.ReactNode;
  /**
   * Sağ altta mini çubuklar (Algoritmo referansı, 07.10.2026; analiz §4.2).
   * Dönemin kendi serisinden (`miniKovalar`) — ayrı sorgu yok. Boşsa çizilmez.
   */
  mini?: readonly number[];
  /** Izgara yerleşimi için (ör. telefonda `max-sm:col-span-3`, K270). */
  className?: string;
}) {
  /* Tek kovalık seri (ör. «Bugün») bir eğilim anlatmaz — çubuk çizilmez (kullanıcı 11.10.2026).
     ⚠ TELEFONDA SAĞ PAY YOK: üçlü sıradaki dar kutuda 64 px'lik pay etiketi harf harf
     kırıyordu («Satı/ş/aded/i»); orada çubuklar yazının ALTINA akar. */
  const miniVar = mini !== undefined && mini.length >= 2;
  return (
    <div className={`bg-card relative flex min-w-0 flex-col gap-1.5 rounded-lg border p-3 ${miniVar ? "sm:pr-16" : ""} ${className ?? ""}`}>
      {/* Algoritmo KPI başlığı: 13px, orta kalınlık (analiz §2.2). */}
      <span className="text-muted-foreground min-w-0 text-[13px] font-medium break-words">
        {etiket}
      </span>
      {/* K388 (03.12.2026): rakam KUTUNUN genişliğine göre küçülür. Sabit boy
          (`text-3xl`) dar kutuda taşıyordu: panel NET-2 «₺15.054,2» kesik, hakediş
          «₺15.136, / 75» iki satır — 1366 ve 1440 genişlikte ölçüldü. Ölçü kabı
          (`@container`) KUTUDA DEĞİL bu sarmalayıcıda: kutu içeriğe göre genişlediği
          yerleşimde (sm:flex-wrap) genişliğini yine kendi içeriğinden alır.
          Üst sınır eski boy (3xl / 2xl), alt sınır K270'in telefon boyu (xl / lg). */}
      <div className="@container min-w-0">
        <span
          className={`block min-w-0 font-bold tabular-nums ${bas ? "text-[clamp(1.25rem,11cqi,1.875rem)]" : "text-[clamp(1.125rem,10cqi,1.5rem)]"}`}
        >
          {cocuk}
        </span>
      </div>
      {rozet ? <span className="flex min-w-0">{rozet}</span> : null}
      {kiyas ? <span className="flex min-w-0">{kiyas}</span> : null}
      {altNot ? <span className="min-w-0 text-xs">{altNot}</span> : null}
      {miniVar ? <MiniCubuklar degerler={mini} telefondaAkista /> : null}
    </div>
  );
}

/**
 * UYARI KARTI — üç katmanın hepsi bir arada: sol şerit + doygun çip + metin.
 *
 * Panelde uyarılar `amber-500` gibi ham Tailwind sınıflarıyla yazılmıştı;
 * yani palet dışından. Tek kapı kuralı burada da geçerli.
 *
 * Çipteki işaret (✓ − • →) paletten geliyor: renk tek başına konuşmaz, renk
 * körlüğünde ve siyah-beyaz çıktıda işaret ayakta kalır (kısıt #1).
 */
/**
 * MİNİ ÇUBUKLAR — sağ altta, eksensiz (analiz §4.2: 6px genişlik, 4px aralık).
 * Boy en büyük MUTLAK değere göre; eksi kova (zarar) kırmızı çizilir ki
 * «küçük artı» sanılmasın. Süs: ekran okuyucudan gizli, rakam zaten yazılı.
 */
export function MiniCubuklar({ degerler, telefondaAkista = false }: { degerler: readonly number[]; telefondaAkista?: boolean }) {
  const tavan = Math.max(...degerler.map((d) => Math.abs(d)), 0);
  return (
    <span
      className={`absolute right-3 bottom-3 flex h-11 items-end gap-1 ${telefondaAkista ? "max-sm:static max-sm:mt-auto max-sm:h-7 max-sm:self-end" : ""}`}
      aria-hidden
    >
      {degerler.map((d, i) => (
        <span
          key={i}
          className={`w-1.5 rounded-sm ${d < 0 ? "bg-destructive" : "bg-primary/70"}`}
          style={{ height: `${tavan > 0 ? Math.max(8, (Math.abs(d) / tavan) * 100) : 8}%` }}
        />
      ))}
    </span>
  );
}

export function UyariKarti({
  durum,
  baslik,
  altSatir,
  eylem,
  ikon: Ikon,
}: {
  durum: DurumRengi;
  baslik: React.ReactNode;
  altSatir?: React.ReactNode;
  /** Sağdaki düğme/bağlantı — "sorunluları gör" gibi. */
  eylem?: React.ReactNode;
  /**
   * Çipteki ikon. Verilmezse durumun kendi işareti (✓ − • →) yazılır;
   * ikonsuz da anlam kaybolmasın diye.
   */
  ikon?: LucideIcon;
}) {
  return (
    <div
      className={`bg-card flex min-w-0 flex-wrap items-center gap-3 rounded-lg border p-3 ${DURUM_SERIDI[durum]}`}
    >
      <span
        className={`flex size-7 shrink-0 items-center justify-center rounded-md text-sm font-bold ${DURUM_CIPI[durum]}`}
        aria-hidden="true"
      >
        {Ikon ? <Ikon className="size-4" /> : DURUM_ISARETI[durum]}
      </span>
      <div className="min-w-0 flex-1 text-sm leading-snug">
        <span className="font-medium break-words">{baslik}</span>
        {altSatir ? (
          <span className="text-muted-foreground block text-xs break-words">
            {altSatir}
          </span>
        ) : null}
      </div>
      {eylem ? <span className="shrink-0">{eylem}</span> : null}
    </div>
  );
}

/**
 * PAY ÇUBUĞU — uzunluk bilgi taşır.
 *
 * Referanstaki "Kota kullanımı" kartının karşılığı. Kanal kartları bir ızgara
 * dolusu birbirinin aynıydı; hangi kanalın yükü taşıdığı ancak rakamlar tek
 * tek okunup kafada karşılaştırılınca anlaşılıyordu.
 *
 * Renk taşımıyor, UZUNLUK taşıyor: tek aksan tonu yeterli. Kanal başına ayrı
 * renk verilseydi 11 ton dört durum rengiyle karışır ve "yeşil = iyi" anlamı
 * çökerdi.
 *
 * ⛔ BU KARAR KANAL KARTLARI İÇİN ÇEVRİLDİ (K255, 23.09.2026) — GEREKÇE
 * SİLİNMEDİ. Kullanıcı demoyu onayladı: kanal kartında çubuklar o kanalın
 * KİMLİK rengini taşıyor (halka ile aynı palet, `KANAL_RENKLERI`). «Yeşil =
 * iyi» çökmüyor, çünkü kartta iyi/kötüyü söyleyen şey renk değil HÜKÜM
 * cümlesi ve marj çipi (durum paleti). Kanal rengi yalnız «bu çubuk bu
 * kanalın» der — kategori paleti, durum paleti değil. `renk` verilmezse
 * eski nötr ton: öteki kullanımlar değişmedi.
 *
 * Yüzde metni de yazılıyor: çubuk tek başına okunmaz (kısıt #1).
 */
export function PayCubugu({
  oran,
  etiket,
  renk,
  soluk = false,
}: {
  /** 0–1 arası. Sınır dışı değer kırpılır: bozuk veri ekranı taşırmaz. */
  oran: number;
  /** Ekran okuyucu ve gören kullanıcı için yazılı karşılık ("%38"). */
  etiket: string;
  /** Ham renk (SVG/inline) — yalnız KATEGORİ paleti (`KANAL_RENKLERI`). */
  renk?: string;
  /** Aynı rengin soluk tonu — kartta ciro payı soluk, NET payı tam (demo). */
  soluk?: boolean;
}) {
  const guvenli = Math.max(0, Math.min(1, Number.isFinite(oran) ? oran : 0));
  return (
    <span className="flex min-w-0 flex-1 items-center gap-2">
      <span className="bg-muted h-2 min-w-0 flex-1 overflow-hidden rounded-full">
        <span
          className={renk ? "block h-full rounded-full" : "block h-full rounded-full bg-[#2F7FD1]"}
          style={{
            width: `${(guvenli * 100).toFixed(1)}%`,
            ...(renk ? { backgroundColor: renk, opacity: soluk ? 0.45 : 1 } : {}),
          }}
        />
      </span>
      <span className="text-muted-foreground shrink-0 text-xs tabular-nums">
        {etiket}
      </span>
    </span>
  );
}
