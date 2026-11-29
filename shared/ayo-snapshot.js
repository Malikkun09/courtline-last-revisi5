/**
 * Snapshot data terverifikasi dari https://ayo.co.id/v/courtline
 * Perbarui saat ada sinkronisasi terbaru dari platform resmi AYO Indonesia.
 * Terakhir disinkronkan: 23 Juni 2026
 */
export const AYO_SOURCE_URL = 'https://ayo.co.id/v/courtline';
export const AYO_SNAPSHOT_UPDATED_AT = '2026-06-23';

export const AYO_VENUE_STATS = {
  rating: 5.0,
  review_count: 199,
  review_total: 30,
  cleanliness_rating: 4.98,
  court_condition_rating: 4.96,
  communication_rating: 4.96,
};

export const AYO_DESCRIPTION_ID =
  '2 lapangan padel panoramik berstandar IPF-Certified dengan area komunal yang luas dan berkelas, dirancang untuk kenyamanan bermain sekaligus bersosialisasi.';

/**
 * @deprecated Jangan tampilkan harga statis di UI karena tarif di AYO bersifat dinamis
 * sesuai hari & jam bermain. Arahkan pengunjung langsung ke AYO Indonesia.
 */
export const AYO_STARTING_PRICE_IDR = 95000;

/** Ulasan asli yang ditampilkan di halaman venue AYO Indonesia (urutan terbaru dulu) */
export const AYO_REVIEWS = [
  {
    source: 'ayo',
    name: 'Arasy',
    message:
      'lapang terbaik di cimahi sejauh ini sih. cuman req kak buat promosi/diskon/dll juga biar ga kalah sama sebelah 😁',
    court: 'Vibora Court',
    rating: 5,
    review_date: '2026-05-12',
  },
  {
    source: 'ayo',
    name: 'Armanda Chandra',
    message: 'keren',
    court: 'Bandeja Court',
    rating: 5,
    review_date: '2026-04-02',
  },
  {
    source: 'ayo',
    name: 'Rilo Puji Adicondro',
    message: 'terbaik courtline',
    court: 'Bandeja Court',
    rating: 5,
    review_date: '2026-02-11',
  },
  {
    source: 'ayo',
    name: 'Valqy Putra',
    message: 'yaa',
    court: 'Vibora Court',
    rating: 5,
    review_date: '2026-02-05',
  },
  {
    source: 'ayo',
    name: 'Batin Permaisuri',
    message: 'venuenya keren bangett.. de best pkoknya',
    court: 'Vibora Court',
    rating: 5,
    review_date: '2026-01-21',
  },
  {
    source: 'ayo',
    name: 'Ivan Budiman',
    message: 'TOP 👍',
    court: 'Vibora Court',
    rating: 5,
    review_date: '2026-01-09',
  },
];
