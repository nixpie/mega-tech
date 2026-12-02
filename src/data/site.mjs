// Jedno miejsce na dane firmy i ustawienia wdrożenia.
// Adres strony i tryb podglądu można zmienić zmiennymi środowiskowymi (patrz README):
//   SITE_URL=https://megatech1.pl/  PREVIEW=0  npm run build

const url = (process.env.SITE_URL || 'https://nixpie.github.io/mega-tech/').replace(/\/?$/, '/');

export const site = {
  name: 'Mega-Tech',
  legalName: 'Mega-Tech Sławomir Trojanowski',
  url,
  base: new URL(url).pathname,                 // np. "/mega-tech/" (potrzebne dla strony 404)
  preview: process.env.PREVIEW !== '0',        // true = noindex, nofollow (wersja pokazowa)
  phone: '+48 512 095 200',
  phoneHref: '+48512095200',
  email: 'biuromegatech1@gmail.com',
  street: 'ul. Dębowa 11',
  zip: '64-920',
  city: 'Piła',
  country: 'Polska',
  nip: '764 156 18 07',
  nipRaw: 'PL7641561807',
  founded: 1999,
  hours: 'Pn–Pt 08:00–16:00',
  geo: { lat: '53.151003', lng: '16.784918' },
  youtube: 'https://www.youtube.com/@megatech3332',
  // Formularz wysyłany przez Formspree (jak na dotychczasowej stronie).
  formEndpoint: 'https://formspree.io/f/xaygodeb',
  year: new Date().getFullYear(),
};

export const mapsLink = `https://www.google.com/maps/search/?api=1&query=${site.geo.lat},${site.geo.lng}`;
export const mapsEmbed = `https://maps.google.com/maps?q=${site.geo.lat},${site.geo.lng}&z=15&output=embed`;
