import Link from "@/components/niyetli-baglanti";
import { getTranslations } from "next-intl/server";
import { AlertTriangle, ArrowRight, CalendarClock } from "lucide-react";

import { DurumRozeti } from "@/components/durum-rozeti";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { bicimlendirici } from "@/lib/bicim";
import {
  TAKVIM_PARA_BIRIMI,
  type NakitTakvimi,
} from "@/lib/panel/nakit-takvimi";
import { DURUM_YAZISI, tutarDurumu, type DurumRengi } from "@/lib/renkler";
import { KUTU_ETIKETI, KUTU_RAKAMI } from "@/lib/kutu-bicimi";

/**
 * ============================================================================
 *  NAKİT ÖZETİ — PANELDEKİ HÂLİ (ÜÇ RAKAM)
 * ----------------------------------------------------------------------------
 *  14.08.2026 — KULLANICI HAKLIYDI, PANEL BOZULMUŞTU.
 *
 *  Nakit takvimi ilk teslimde 14 günü GÜN GÜN panele basıyordu. Hakediş
 *  kalemleri sipariş SATIRI başına geldiği için tek bir günde onlarca satır
 *  oluşuyor, üstelik çoğunun başlığı "—" çıkıyordu (kalem bir satışa
 *  bağlanmamışsa gösterilecek ad yok). Sonuç: isimsiz rakam duvarı ve
 *  "özet" olmaktan çıkmış bir panel.
 *
 *  DERS: PANEL YÖNETİCİ ÖZETİDİR. Buraya bir LİSTE değil, bir HÜKÜM konur —
 *  "önümüzdeki 14 günde durumum ne?" sorusunun üç rakamlık cevabı. Ayrıntı
 *  kendi sayfasında yaşar (`/nakit-takvimi`).
 *
 *  ÖLÇÜT: panelde duran her blok tek bakışta okunabilmeli. Satır sayısı
 *  veriyle birlikte BÜYÜYEN hiçbir şey panele konmaz — bugün 3 satırla
 *  masum görünen liste, hacim artınca ekranı yutar.
 * ============================================================================
 */

export async function NakitOzeti({
  takvim,
  pencereGun,
}: {
  takvim: NakitTakvimi;
  pencereGun: number;
}) {
  const t = await getTranslations("NakitTakvimi");
  const bicim = await bicimlendirici();

  const para = (n: number) => bicim.para(n, TAKVIM_PARA_BIRIMI);
  const acikMi = takvim.netPozisyon < 0;
  const netDurumu: DurumRengi = tutarDurumu(takvim.netPozisyon);
  const gecikmisSayisi = takvim.gecikmis.length;
  const vadesizSayisi = takvim.vadesizler.length;

  return (
    /**
     * ⚠ KART YÜKSEKLİĞİ KOMŞUSUNDAN GELİR (kullanıcı 21.08.2026).
     *
     * Bu kart, solundaki iki görev kartının TOPLAM yüksekliğine yayılıyor
     * ve içeriği yalnız üst kısmı doldurduğu için altında ölü boşluk
     * kalıyordu. `flex h-full flex-col` + `flex-1` ile içerik aşağı doğru
     * BÜYÜYOR: kutular yükseliyor, rakamlar dikeyde ortalanıyor.
     *
     * Boşluk bilgi taşımaz (İlke #12); ama boşluğu kapatmak için METİN
     * eklenmedi — var olan içerik yayıldı.
     */
    <Card className="flex h-full min-w-0 flex-col">
      <CardHeader className="pb-3">
        <CardTitle className="flex flex-wrap items-center justify-between gap-2">
          <span className="flex items-center gap-2">
            <CalendarClock className="size-5" />
            {t("ozetBaslik", { gun: pencereGun })}
          </span>
          {/* Ayrıntıya TEK TIK: panelde hüküm, sayfada döküm. */}
          <Link
            href="/nakit-takvimi"
            className="text-muted-foreground hover:text-foreground inline-flex items-center gap-1 text-sm font-normal"
          >
            {t("takvimiAc")}
            <ArrowRight className="size-4" />
          </Link>
        </CardTitle>
      </CardHeader>

      <CardContent className="flex flex-1 flex-col gap-3">
        {/* ── RAKAM BOYUTU — AKIŞKAN, SABİT DEĞİL ────────────────────────
            Kullanıcı 21.08.2026: "rakamları sığacak kadar büyütüp ortala".

            ⚠ SABİT BÜYÜK PUNTO YAZILAMAZ. 15.08.2026'da tam tersi bir hata
            yaşandı: `₺210.942,81` gibi uzun tutar kutunun DIŞINA taştı ve
            çare punto küçültmek olmuştu. Sabit `text-3xl` yazsaydım o
            hatayı geri getirirdim — dar ekranda kutu 3 sütuna bölünüyor.

            Çare `clamp`: taban `1.125rem` (eski `text-xl` civarı, dar
            ekranda güvenli), tavan `1.875rem`, arası viewport'la büyüyor.
            Yani geniş ekranda rakam kutuyu dolduruyor, telefonda taşmıyor.
            `break-words` yerinde duruyor — clamp taşmayı azaltır, garanti
            etmez. */}
        {/* ⚠ `flex-1` — üç kutu kalan yüksekliği paylaşır ve büyür. */}
        <div className="grid flex-1 gap-2 sm:grid-cols-3">
          {/* ÇIKACAK amber (uyarı), GİRECEK mavi (öngörü) — renk sistemi
              (bkz. lib/panel/renkler.ts). Zemin nötr, yalnız rakam renkli. */}
          <Kutu
            etiket={t("cikacak")}
            deger={para(takvim.cikacakToplam)}
            durum="uyari"
          />
          <Kutu
            etiket={t("girecek")}
            deger={para(takvim.girecekToplam)}
            durum="bilgi"
          />
          {/* NET POZİSYON: açıkta kırmızı, fazlada yeşil, sıfırda nötr.
              Kenarlık da renkleniyor ama ZEMİN pastel kalıyor (kısıt #2).
              ⚠ ARTIK AYNI `Kutu` — rozet ALTA, rakam hizası bozulmasın. */}
          <Kutu
            etiket={t("netPozisyon")}
            deger={para(takvim.netPozisyon)}
            durum={netDurumu}
            /* RENK TEK BAŞINA KONUŞMAZ (kısıt #1): durumu kelime söyler. */
            rozet={
              <DurumRozeti durum={netDurumu} isaretsiz>
                {acikMi ? t("acikVarKisa") : t("acikYokKisa")}
              </DurumRozeti>
            }
          />
        </div>

        {/* UYARI SATIRI — yalnız gerçekten bir şey varsa çıkar. Panelde
            "sorun yok" demek için satır harcanmaz; sorun VARSA görünür. */}
        {gecikmisSayisi > 0 ? (
          /* ⚠ ORTALI (kullanıcı isteği): kutuların altındaki uyarı satırı
             sola yapışık kalınca kartın alt yarısı dengesiz görünüyordu. */
          <p className="text-destructive flex items-center justify-center gap-2 text-center text-sm">
            <AlertTriangle className="size-4 shrink-0" />
            {t("gecikmisUyarisi", {
              sayi: gecikmisSayisi,
              tutar: para(takvim.gecikmisCikacak + takvim.gecikmisGirecek),
            })}
          </p>
        ) : null}

        {vadesizSayisi > 0 ? (
          <p className="text-muted-foreground text-center text-xs">
            {t("vadesizUyarisi", { sayi: vadesizSayisi })}
          </p>
        ) : null}
      </CardContent>
    </Card>
  );
}

function Kutu({
  etiket,
  deger,
  durum,
  rozet,
}: {
  etiket: string;
  deger: string;
  durum: DurumRengi;
  /** Rakamın ALTINDA duran işaret — yalnız net pozisyonda var. */
  rozet?: React.ReactNode;
}) {
  return (
    /**
     * ── ÜÇ SATIRLI SABİT İSKELET — RAKAMLAR AYNI HİZADA ────────────────────
     * ⚠ VAKA 21.08.2026: net pozisyon kutusunda rozet rakamla AYNI satırda
     * duruyordu; dar sütunda alt satıra sarınca içerik uzuyor ve kutu
     * dikeyde ortalı olduğu için RAKAM YUKARI KAYIYORDU. Üç kutunun rakamı
     * aynı hizada durmuyordu.
     *
     * Çare: rozet kendi satırına alındı ve o satır ÜÇ KUTUDA DA ayrıldı
     * (`min-h-6`), rozeti olmayanlarda boş duruyor. Böylece etiket ve rakam
     * her kutuda aynı yükseklikte başlıyor.
     *
     * Kullanıcı onayı: _"fazla yazısı biraz altta olabilir, problem yok"_ —
     * yani hizayı rozet değil RAKAM belirliyor.
     */
    <div className="flex min-w-0 flex-col items-center justify-center gap-1 rounded-lg border p-3 text-center">
      <div className={KUTU_ETIKETI}>{etiket}</div>
      {/* K388 (04.12.2026, kullanıcı: «hatalar var, taşmalar var»): boy PENCEREYE
          (`2.1vw`) değil KUTUYA göre. Üçlü sırada kutu dar kalınca «₺57.854,00»
          çerçeveden taşıyor, «−₺42.717,25» eksi işaretinden iki satıra bölünüyordu.
          Ölçü kabı sarmalayıcıda (`w-full`: kutu ortaya hizalı, kendiliğinden uzamaz). */}
      <div className="@container w-full min-w-0">
        <div
          className={`text-[clamp(1.125rem,11cqi,1.875rem)] leading-tight break-words ${KUTU_RAKAMI} ${DURUM_YAZISI[durum]}`}
        >
          {deger}
        </div>
      </div>
      {/* ⚠ SATIR HER KUTUDA AYRILIR — boşken bile yer tutar, yoksa rozetli
          kutunun rakamı ötekilerden kayar. */}
      <div className="flex min-h-6 items-center">{rozet}</div>
    </div>
  );
}
