# Courtline Padel Bandung — Website Resmi

Website resmi **Courtline Padel Bandung**, destinasi padel indoor panoramik berstandar IPF di Cimahi Selatan, Bandung Raya.

## Fitur Utama

- **Identitas Brand Arsitektural**: Palet obsidian charcoal, warm ivory, dan hijau khas *courtline.* yang diturunkan dari arsitektur fisik venue, dengan logo SVG adaptif kontras tinggi serta tipografi *Plus Jakarta Sans*, *Instrument Serif*, dan *JetBrains Mono*.
- **Cinematic Hero & Telemetry Bar**: Video latar venue asli yang aman di mobile, tombol booking resmi AYO Indonesia, serta statistik terverifikasi (jumlah lapangan panoramik, rating AYO & jumlah penilaian dari SQLite, serta jam operasional).
- **Showcase Interaktif 2 Lapangan**: Pemilih tab interaktif **Vibora Court** dan **Bandeja Court** dengan perpindahan sudut foto serta lightbox layar penuh.
- **Fasilitas & Amenitas Terverifikasi**: Tata letak editorial menggunakan foto asli venue (tribun bertingkat, lounge kayu, hot shower, ruang ganti ber-AC, vanity marmer, café, sports shop, musholla, area outdoor, parkir mobil/motor, Wi-Fi).
- **The Courtline Experience & Booking Transparan**: Alur 3 langkah reservasi resmi melalui **AYO Indonesia** tanpa harga statis yang kedaluwarsa, kebijakan pembatalan transparan, dan kontak WhatsApp terenkode.
- **Sistem Info, Promo & Komunitas Dinamis (SQLite + Express CMS)**:
  - API publik `GET /api/updates` dengan cache header dan filter kategori (`promotion`, `event`, `community`, `news`, `announcement`, `operational`).
  - Tampilan *empty state* yang jujur bila belum ada promo/event terkonfirmasi — tanpa promo atau jadwal fiktif.
  - **Panel Admin (`/admin`)** yang dilindungi `ADMIN_API_KEY` server-side untuk membuat/mengedit/menghapus promo & pengumuman, memoderasi komentar pengunjung, serta membaca pesan/saran masuk tanpa mengubah kode frontend.
- **Galeri Filterable & Lightbox**: 15 foto asli venue dengan filter kategori dan navigasi keyboard/geser.
- **SEO Lokal & Aksesibilitas**: Structured data `SportsActivityLocation`, Open Graph, `robots.txt`, `sitemap.xml`, skip-link navigasi keyboard, dan dukungan `prefers-reduced-motion`.

## Tech Stack

| Layer | Teknologi |
|---|---|
| Frontend | React 18, Vite 6, React Router 6 |
| Styling & Ikon | Tailwind CSS 3, Lucide React |
| Animasi | Motion (`motion/react`) |
| Backend | Express 4, express-rate-limit, CORS |
| Database | SQLite (`better-sqlite3`, file `server/courtline.db`) |

## Prasyarat

- Node.js v18 atau lebih baru (diuji pada Node.js v24)
- npm

## Instalasi & Menjalankan Secara Lokal

```bash
npm install
cp .env.example .env
```

Atur `ADMIN_API_KEY` di `.env` (atau lewat environment variable) agar endpoint admin dan halaman `/admin` aktif.

### Mode Pengembangan

Jalankan API backend dan Vite dev server bersamaan:

```bash
ADMIN_API_KEY="ganti-dengan-kunci-rahasia-anda" npm run dev:all
```

Atau jalankan secara terpisah:

```bash
# Terminal 1 — Backend API (port 3001)
ADMIN_API_KEY="ganti-dengan-kunci-rahasia-anda" npm run server

# Terminal 2 — Frontend Vite (port 5173, otomatis proxy /api -> :3001)
npm run dev
```

### Build Produksi

```bash
npm run build
npm run preview
```

Output statis berada di folder `dist/`. Pada server produksi (misalnya Nginx), arahkan rute `/api/*` ke backend Express (`http://127.0.0.1:3001`) dan fallback SPA (`try_files $uri /index.html`) ke `dist/index.html`.

## Ringkasan API Backend

### Endpoint Publik
- `GET /api/health` — Pemeriksaan status server
- `GET /api/venue_stats` — Rating & jumlah ulasan AYO terverifikasi
- `GET /api/reviews` — Ulasan AYO yang dipublikasikan
- `GET /api/comments` — Komentar pengunjung yang telah disetujui
- `GET /api/updates` — Promo, event, & pengumuman aktif (`?category=...`)
- `GET /api/updates/:idOrSlug` — Detail satu pembaruan
- `POST /api/comments` — Kirim komentar (rate limited, status awal `pending`)
- `POST /api/feedback` / `POST /api/contact` — Kirim pesan & saran (rate limited)

### Endpoint Admin (`Authorization: Bearer <ADMIN_API_KEY>`)
- `GET /api/admin/verify` — Verifikasi token admin
- `PUT /api/venue_stats` — Perbarui statistik rating/ulasan venue
- `GET / POST /api/admin/updates` & `PUT / DELETE /api/admin/updates/:id` — Kelola promo, event, & berita
- `GET /api/admin/comments`, `PATCH / DELETE /api/admin/comments/:id` — Moderasi komentar
- `GET /api/admin/feedback` — Daftar pesan & saran masuk

## Backup Database

```bash
npm run backup:db
```
