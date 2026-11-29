import { useState } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  CalendarCheck2,
  Check,
  ChevronDown,
  Info,
  MessageCircle,
  Smartphone,
  ShieldAlert,
} from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import StaggerChildren, { StaggerItem } from '../animations/StaggerChildren';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import BookingLink from '../ui/BookingLink';
import { BOOKING_URL, getWhatsAppUrl, VENUE } from '../../config/site';

const bookingSteps = [
  {
    step: '01',
    title: 'Buka profil Courtline di AYO',
    desc: 'Klik tombol booking untuk langsung membuka halaman resmi Courtline di web atau aplikasi AYO Indonesia.',
  },
  {
    step: '02',
    title: 'Pilih lapangan, tanggal, dan jam',
    desc: 'Lihat jam yang masih kosong beserta tarif aktual untuk Vibora Court atau Bandeja Court.',
  },
  {
    step: '03',
    title: 'Konfirmasi pembayaran di AYO',
    desc: 'Jadwal Anda resmi tercatat setelah transaksi selesai di AYO Indonesia.',
  },
];

const includedWithSession = [
  'Akses 1 lapangan padel panoramik IPF-Certified (Vibora atau Bandeja)',
  'Penggunaan ruang ganti ber-AC, hot shower, toilet marmer, dan hair dryer',
  'Akses tribun penonton bertingkat, stop kontak, musholla, dan Wi-Fi venue',
  'Lahan parkir mobil dan motor di lokasi',
];

export const BOOKING_FAQS = [
  {
    q: 'Berapa tarif sewa lapangan di Courtline?',
    a: 'Tarif sewa lapangan bersifat dinamis mengikuti hari (weekday atau weekend) dan jam bermain. Anda bisa mengecek nominal harga terbaru beserta slot yang kosong langsung di halaman resmi Courtline pada AYO Indonesia.',
  },
  {
    q: 'Apakah tersedia sewa raket dan bola padel di lokasi?',
    a: 'Ya, meja resepsionis dan area sports shop Courtline melayani kebutuhan perlengkapan bermain padel di tempat. Untuk kepastian stok raket pada jam tertentu, Anda juga bisa menghubungi WhatsApp kami sebelum berangkat.',
  },
  {
    q: 'Apakah reservasi bisa dibatalkan atau di-refund?',
    a: 'Tidak. Seluruh booking lapangan yang sudah dikonfirmasi di AYO Indonesia bersifat final dan tidak berlaku pembatalan maupun refund. Pastikan hari, jam, dan pilihan lapangan sudah tepat sebelum membayar.',
  },
  {
    q: 'Apakah pemula yang baru pertama kali main padel boleh datang?',
    a: 'Tentu saja. Banyak pemain di Courtline datang untuk sesi fun game, latihan bersama teman, atau belajar dari dasar. Pastikan saja Anda memakai sepatu olahraga ber-sol non-marking.',
  },
  {
    q: 'Bagaimana akses parkir untuk mobil dan motor?',
    a: 'Courtline berada di kawasan Blue Sky Industrial Estate, Jl. Nanjung No. 2, Cimahi Selatan, dengan area parkir mobil dan motor yang lapang langsung di lingkungan venue.',
  },
];

export default function BookingSection() {
  const [openFaq, setOpenFaq] = useState(0);

  return (
    <section id="pricing" className="relative bg-ivory-200/75 py-24 text-ink sm:py-32">
      <span id="booking" className="sr-only" aria-hidden="true" />

      <div className="container-court">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-court-600">Reservasi &amp; Tarif Resmi</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[{ text: 'Cek jadwal & harga terbaru' }, { text: 'langsung di AYO Indonesia.' }]}
            />
          </div>
          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <p className="section-subtitle">
              Kami tidak memasang daftar harga statis agar Anda tidak kecewa oleh perbedaan tarif
              jam prime time atau weekend. Semua jadwal kosong dan tarif resmi terpusat di AYO
              Indonesia.
            </p>
          </ScrollReveal>
        </div>

        {/* Live Booking Callout */}
        <ScrollReveal className="mt-10">
          <div className="flex flex-col justify-between gap-5 rounded-2xl border border-obsidian-900/15 bg-obsidian-900 p-6 text-ivory-50 shadow-dark-float sm:flex-row sm:items-center sm:p-8">
            <div className="flex items-start gap-4">
              <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-court-500/20 text-court-400">
                <CalendarCheck2 className="h-5 w-5" aria-hidden="true" />
              </div>
              <div>
                <p className="font-mono text-[11px] uppercase tracking-[0.16em] text-court-400">
                  Booking Resmi · {VENUE.hours.time}
                </p>
                <p className="mt-1 text-base font-semibold text-ivory-50 sm:text-lg">
                  Cek harga terkini dan ketersediaan jadwal melalui platform booking resmi kami.
                </p>
                <p className="mt-1 text-sm text-ivory-100/70">
                  Menekan tombol di samping membuka halaman resmi Courtline di AYO Indonesia.
                  Reservasi baru terkonfirmasi setelah pembayaran selesai di AYO.
                </p>
              </div>
            </div>
            <MagneticButton className="shrink-0">
              <BookingLink
                source="booking_banner_top"
                className="btn-primary px-7 py-4 text-sm"
              >
                <span>Buka AYO Indonesia</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </BookingLink>
            </MagneticButton>
          </div>
        </ScrollReveal>

        {/* 3-Step Sequential Process */}
        <StaggerChildren className="mt-10 grid gap-5 md:grid-cols-3">
          {bookingSteps.map((item) => (
            <StaggerItem key={item.step}>
              <div className="surface-light h-full p-6">
                <span className="font-mono text-xs font-semibold tracking-[0.16em] text-court-600">
                  LANGKAH {item.step}
                </span>
                <h3 className="mt-3 font-display text-lg font-bold text-ink">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-muted">{item.desc}</p>
              </div>
            </StaggerItem>
          ))}
        </StaggerChildren>

        {/* Two Booking Options */}
        <div className="mt-8 grid gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-7">
            <div className="surface-light flex h-full flex-col justify-between border-court-500/30 p-7 sm:p-9">
              <div>
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <span className="rounded-full bg-court-100 px-3.5 py-1 font-mono text-[11px] font-semibold uppercase tracking-[0.14em] text-court-800">
                    Booking Per Sesi
                  </span>
                  <span className="font-mono text-xs text-ink-subtle">
                    Vibora &amp; Bandeja Court
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Reservasi Lapangan Reguler
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Cocok untuk main rutin bareng teman, sparring, atau sesi latihan. Pilih jam pagi,
                  sore, sampai malam dan lihat tarif resminya langsung di AYO Indonesia.
                </p>

                <div className="mt-7 border-t border-obsidian-900/10 pt-6">
                  <p className="mb-3.5 text-xs font-semibold text-ink">
                    Yang termasuk dalam setiap sesi:
                  </p>
                  <ul className="space-y-3">
                    {includedWithSession.map((feature) => (
                      <li key={feature} className="flex items-start gap-3 text-sm text-ink">
                        <Check
                          className="mt-0.5 h-4 w-4 shrink-0 text-court-600"
                          aria-hidden="true"
                        />
                        <span>{feature}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap items-center gap-4 pt-4">
                <MagneticButton>
                  <BookingLink source="booking_regular_card" className="btn-primary">
                    <span>Cek Tarif &amp; Booking di AYO</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </BookingLink>
                </MagneticButton>
                <a
                  href={BOOKING_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="font-mono text-xs text-ink-subtle underline decoration-ink-subtle/40 underline-offset-4 hover:text-court-700"
                >
                  ayo.co.id/v/courtline
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <div className="surface-light flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-ivory-200 text-court-600">
                  <Smartphone className="h-5 w-5" aria-hidden="true" />
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink">
                  Membership &amp; Sesi Grup
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                  Paket membership resmi Courtline tersedia di Aplikasi AYO Indonesia. Jika Anda
                  berencana pesan beberapa jam untuk mabar komunitas atau acara kantor, chat tim
                  kami lewat WhatsApp.
                </p>

                <div className="mt-6 space-y-3 rounded-xl border border-obsidian-900/10 bg-ivory-100 p-4 text-xs text-ink-muted">
                  <div className="flex items-start gap-2.5">
                    <Info className="mt-0.5 h-4 w-4 shrink-0 text-court-600" aria-hidden="true" />
                    <span>
                      Benefit dan harga membership mengikuti katalog resmi terbaru di Aplikasi AYO.
                    </span>
                  </div>
                  <div className="flex items-start gap-2.5">
                    <ShieldAlert
                      className="mt-0.5 h-4 w-4 shrink-0 text-amber-700"
                      aria-hidden="true"
                    />
                    <span>
                      <strong className="text-ink">Kebijakan final:</strong> Reservasi terkonfirmasi
                      tidak dapat dibatalkan dan tidak berlaku refund.
                    </span>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-col gap-2.5 sm:flex-row lg:flex-col xl:flex-row">
                <BookingLink
                  source="booking_membership_card"
                  className="btn-dark flex-1 justify-center px-5 py-3 text-xs sm:text-sm"
                >
                  <span>Cek di AYO</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </BookingLink>
                <a
                  href={getWhatsAppUrl(
                    'Halo Courtline! Saya ingin menanyakan informasi membership atau booking sesi komunitas/grup.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark flex-1 justify-center px-5 py-3 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Tanya WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* CRO Quick-Decision FAQ Accordion */}
        <ScrollReveal className="mt-12">
          <div className="surface-light p-7 sm:p-9">
            <div className="mb-6 flex flex-col justify-between gap-2 sm:flex-row sm:items-end">
              <div>
                <h3 className="font-display text-2xl font-bold tracking-tight text-ink">
                  Pertanyaan yang Sering Ditanyakan
                </h3>
                <p className="mt-1 text-sm text-ink-muted">
                  Jawaban singkat sebelum Anda memesan lapangan pertama Anda di Courtline.
                </p>
              </div>
            </div>

            <div className="divide-y divide-obsidian-900/10 border-t border-obsidian-900/10">
              {BOOKING_FAQS.map((faq, idx) => {
                const isOpen = openFaq === idx;
                const panelId = `faq-panel-${idx}`;
                return (
                  <div key={faq.q}>
                    <button
                      type="button"
                      aria-expanded={isOpen}
                      aria-controls={panelId}
                      onClick={() => setOpenFaq(isOpen ? -1 : idx)}
                      className="flex w-full items-center justify-between gap-4 py-4 text-left text-sm font-semibold text-ink transition-colors hover:text-court-600 sm:text-base"
                    >
                      <span>{faq.q}</span>
                      <ChevronDown
                        className={`h-4 w-4 shrink-0 text-ink-muted transition-transform duration-200 ${
                          isOpen ? 'rotate-180 text-court-600' : ''
                        }`}
                        aria-hidden="true"
                      />
                    </button>
                    <AnimatePresence initial={false}>
                      {isOpen && (
                        <motion.div
                          id={panelId}
                          initial={{ height: 0, opacity: 0 }}
                          animate={{ height: 'auto', opacity: 1 }}
                          exit={{ height: 0, opacity: 0 }}
                          transition={{ duration: 0.22, ease: [0.22, 1, 0.36, 1] }}
                          className="overflow-hidden"
                        >
                          <p className="pb-4 pr-8 text-sm leading-relaxed text-ink-muted">
                            {faq.a}
                          </p>
                        </motion.div>
                      )}
                    </AnimatePresence>
                  </div>
                );
              })}
            </div>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
