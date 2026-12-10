/**
 * Tek kaynak: NAP (Name, Address, Phone) bilgileri.
 * Bu değerler Google Business Profile'daki bilgilerle BİREBİR aynı olmalıdır.
 * Değişiklik gerekirse sadece burayı güncelleyin — site geneli ve schema.org
 * çıktısı buradan beslenir.
 */
export const SITE = {
  name: "Aydemir Oto Kiralama",
  legalName: "Aydemir Oto Kiralama",
  url: "https://www.aydemirotokiralama.com",
  phoneDisplay: "0533 070 36 54",
  phoneE164: "+905330703654",
  whatsapp: "905330703654",
  email: "",
  address: {
    street: "Çamçeşme Mah. Katip Çelebi Cd. No:6/A",
    district: "Pendik",
    city: "İstanbul",
    postalCode: "34899",
    country: "TR",
  },
  geo: { lat: 40.871014, lng: 29.269372 },
  instagram: "https://www.instagram.com/aydemirotokiralama/",
  /**
   * Google Business Profile Place ID — işletmenin Google'daki benzersiz
   * kimliği. Maps bağlantısı bundan üretilir, adres aramasından daha
   * güvenilirdir (yanlış konumu göstermez).
   */
  placeId: "0x14cadd02f105b891:0x368b5eb59f256687",
  googleMaps:
    "https://www.google.com/maps/place/Aydemir+Oto+Kiralama/@40.871018,29.2667971,17z/data=!3m1!4b1!4m6!3m5!1s0x14cadd02f105b891:0x368b5eb59f256687!8m2!3d40.871014!4d29.269372",
  /** GBP "yorum yaz" kısa linki — tıklandığında doğrudan yıldız verme ekranı açılır. */
  googleReviewUrl: "https://g.page/r/CYdmJZ-1Xos2EBM/review",
  /** Havale/EFT bilgileri — /odeme sayfasında gösterilir. */
  bank: {
    accountHolder: "Muhammed Yusuf Aydemir",
    bankName: "Ziraat Bankası",
    iban: "TR53 0001 0090 1039 1587 5050 01",
  },
} as const;

export const ADDRESS_ONE_LINE =`${SITE.address.street}, ${SITE.address.postalCode} ${SITE.address.district}/${SITE.address.city}`;

/**
 * Ana sayfa meta açıklaması. AutoRental schema'sının `description` alanı da
 * buradan beslenir — ikisinin aynı olması yapay zekâ ve arama motorlarına
 * tutarlı bir işletme tanımı verir.
 */
export const SITE_DESCRIPTION =
  "Pendik'te araç ve araba kiralama (rent a car). Günlük ₺2.000'den başlayan fiyatlar, depozito yok, 7/24 açık. Sabiha Gökçen Havalimanı'na araç getiriyoruz.";

/**
 * Günlük kilometre sınırı (km). Sitedeki tüm metinler, SSS'ler, blog yazıları
 * ve yapay zekâ dosyaları (llms.txt, /ai/*.json) buradan beslenir — sınır
 * değişirse yalnızca bu sayıyı güncelleyin. İçerik değiştiği için ilgili
 * sayfaların güncelleme tarihlerini (HOME_UPDATED, lib/seo.ts → PAGE_UPDATED,
 * data/* → updatedAt) de ilerletmeyi unutmayın.
 */
export const DAILY_KM_LIMIT = 250;

/**
 * Ana sayfanın son içerik güncellemesi. Sayfada görünür tarih, WebPage
 * schema'sı ve sitemap aynı değeri kullanır. Ana sayfa içeriğini
 * değiştirdiğinizde bu tarihi de güncelleyin (her build'de "bugün" YAZMAYIN —
 * sahte tazelik sinyali olur, bkz. sitemap.ts).
 */
export const HOME_UPDATED = "2026-12-10";

/** Ön-doldurulmuş WhatsApp linki üretir. */
export function waLink(message: string): string {
  return `https://wa.me/${SITE.whatsapp}?text=${encodeURIComponent(message)}`;
}

/** Fiyatları ₺1.400 biçiminde yazar. */
export function formatPrice(value: number): string {
  return `₺${value.toLocaleString("tr-TR")}`;
}
