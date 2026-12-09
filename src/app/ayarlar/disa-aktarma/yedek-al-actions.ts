"use server";

import { revalidatePath } from "next/cache";
import { getTranslations } from "next-intl/server";

import { gunlukYedekYaz } from "@/lib/yedek-yaz";
import { yetkiIste } from "@/lib/yetki";
import { canliYedekUretilebilirMi } from "@/lib/yedek-bicim";

/**
 * ============================================================================
 *  ŞİMDİ YEDEK AL — ELLE TETİKLEME
 * ----------------------------------------------------------------------------
 *  ⚠ NEDEN VAR (mimar onayı 17.08.2026)
 *
 *  Yedek uyarısı kırmızı yandığında kullanıcıyı `/ayarlar/disa-aktarma`ya
 *  götürüyordu ama o ekranda yedek ALACAK bir şey yoktu — yalnız "indir"
 *  (tarayıcıya indirir, depoya yazmaz) ve geçmiş listesi. Uyarı ÇIKMAZA
 *  götürüyordu; 17.08'de yedek ancak Vercel paneline girip Run diyerek
 *  alınabildi.
 *
 *  Anayasa notu: "gösterdiğim link var olan bir ekrana mı gidiyor" sorusunun
 *  kardeşi — gidilen ekran SORUNU ÇÖZEBİLİYOR MU.
 *
 *  KOPYA MANTIK YOK: cron route'u ile bu eylem AYNI `gunlukYedekYaz`
 *  fonksiyonunu çağırır. Elle alınan yedek ile gece yedeği birebir aynı işi
 *  yapar; ikisi ayrışamaz.
 * ============================================================================
 */

export type ElleYedekSonucu =
  | { tamam: true; gun: string; satir: number; boyutKb: number }
  | { tamam: false; hata: string };

export async function simdiYedekAl(): Promise<ElleYedekSonucu> {
  await yetkiIste("veri.aktar");
  const t = await getTranslations("DisaAktarma");

  /* K390: canlıda düğme ekranda yok; eski sekmeden gelen çağrı da sunucuyu düşürmesin. */
  if (!canliYedekUretilebilirMi({ VERCEL: process.env.VERCEL })) {
    return { tamam: false, hata: t("sunucudaUretilmez") };
  }

  const sonuc = await gunlukYedekYaz();

  if (!sonuc.tamam) {
    /**
     * SESSİZ BAŞARISIZLIK YASAK: depo bağlı değilse kullanıcı bunu görür ve
     * ne yapacağını bilir. Ham hata metni ekrana basılmaz — çeviriden geçen
     * anlaşılır bir cümle döner, ayrıntı sunucu günlüğünde durur.
     */
    /**
     * ⛔ ÜÇ KOD, ÜÇ CÜMLE — "OKUNAMADI" GENEL HATAYA GÖMÜLMEZ (K119b).
     *
     * "Yedek alınamadı" demek, dosyanın yazıldığı ama geri okunamadığı
     * durumda YANLIŞ bilgi verir: kullanıcı "tekrar dene" der, her denemede
     * dosya yeniden yazılır ve hiçbiri okunamaz. Doğru cümle depoyu işaret
     * etmeli. _(Anayasa: "metin, sahip olmadığı anlamı iddia etmez".)_
     */
    return {
      tamam: false,
      hata:
        sonuc.kod === "DEPO_YOK"
          ? t("depoYok")
          : sonuc.kod === "OKUNAMADI"
            ? t("yedekOkunamadi")
            : t("yedekAlinamadi"),
    };
  }

  // Liste ve uyarı tazelensin: yeni yedek hemen görünsün, çan sönsün.
  revalidatePath("/ayarlar/disa-aktarma");
  revalidatePath("/");

  return {
    tamam: true,
    gun: sonuc.gun,
    satir: sonuc.satir,
    boyutKb: Math.max(1, Math.round(sonuc.boyutBayt / 1024)),
  };
}
