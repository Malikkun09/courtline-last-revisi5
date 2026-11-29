import { AYO_DESCRIPTION_ID, AYO_SOURCE_URL } from './ayoSnapshot.js';

export const SITE_URL = (import.meta.env.VITE_SITE_URL || 'https://courtline.malikfajar.me').replace(/\/$/, '');
export const BOOKING_URL = AYO_SOURCE_URL;
export const INSTAGRAM_URL = 'https://www.instagram.com/courtline.bdg/';
export const LINKTREE_URL = 'https://linktr.ee/courtline.bdg';

export const WHATSAPP_NUMBER = '6282261401164';
export const PHONE_DISPLAY = '+62 822-6140-1164';
export const PHONE_E164 = '+6282261401164';
export const WHATSAPP_DEFAULT_MESSAGE =
  'Halo Courtline! Saya ingin menanyakan ketersediaan lapangan dan informasi booking.';

export function getWhatsAppUrl(message = WHATSAPP_DEFAULT_MESSAGE) {
  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}

export const MAPS_URL =
  'https://www.google.com/maps/place/Courtline+Bandung/@-6.9053193,107.5303385,1104m/data=!3m1!1e3!4m6!3m5!1s0x2e68e5963c8ef369:0x8bb96b7b82274324!8m2!3d-6.9049455!4d107.5334262!16s%2Fg%2F11md_z7lqh?entry=ttu';

export const MAPS_DIRECTIONS_URL =
  'https://www.google.com/maps/dir/?api=1&destination=-6.9049455,107.5334262&destination_place_id=ChIJafOOBpblaC4RJEMngntr7Ys';

export const MAPS_EMBED_URL =
  'https://www.openstreetmap.org/export/embed.html?bbox=107.5265%2C-6.9100%2C107.5405%2C-6.8998&layer=mapnik&marker=-6.9049455%2C107.5334262';

export const VENUE = {
  name: 'Courtline Padel Bandung',
  shortName: 'Courtline',
  handle: '@courtline.bdg',
  tagline: 'Destinasi Padel Indoor & Gaya Hidup Olahraga di Cimahi, Bandung Raya',
  description: AYO_DESCRIPTION_ID,
  address: {
    building: 'Blue Sky Industrial Estate (BSI) Gudang',
    street: 'Jl. Nanjung No. 2, Utama',
    district: 'Kec. Cimahi Selatan',
    city: 'Kota Cimahi',
    region: 'Jawa Barat',
    postalCode: '40533',
    country: 'Indonesia',
    full: 'Blue Sky Industrial Estate Gudang, Jl. Nanjung No. 2, Utama, Kec. Cimahi Selatan, Kota Cimahi, Jawa Barat 40533',
  },
  phone: PHONE_E164,
  phoneDisplay: PHONE_DISPLAY,
  hours: {
    days: 'Senin – Minggu',
    time: '06.00 – 00.00 WIB',
    schema: 'Mo-Su 06:00-24:00',
    note: 'Jam operasional dapat menyesuaikan pada hari libur nasional atau event khusus. Cek slot aktif langsung di AYO Indonesia.',
  },
  geo: {
    latitude: -6.9049455,
    longitude: 107.5334262,
  },
  courtsCount: 2,
  certification: 'IPF-Certified Panoramic Courts',
};

export const NAV_ITEMS = [
  { id: 'hero', label: 'Beranda', href: '/#hero' },
  { id: 'about', label: 'Tentang', href: '/#about' },
  { id: 'courts', label: 'Lapangan', href: '/#courts' },
  { id: 'facilities', label: 'Fasilitas', href: '/#facilities' },
  { id: 'experience', label: 'Pengalaman', href: '/#experience' },
  { id: 'updates', label: 'Info & Promo', href: '/#updates' },
  { id: 'gallery', label: 'Galeri', href: '/#gallery' },
  { id: 'contact', label: 'Kontak', href: '/#contact' },
];
