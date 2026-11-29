import { useState } from 'react';
import {
  ArrowUpRight,
  Clock,
  Link2,
  Map,
  MapPin,
  MessageCircle,
  Navigation,
  Phone,
  Send,
} from 'lucide-react';
import { InstagramIcon } from '../ui/BrandIcons';
import ScrollReveal from '../animations/ScrollReveal';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import BookingLink from '../ui/BookingLink';
import LoadingImage from '../ui/LoadingImage';
import { API_ENDPOINTS } from '../../config/api';
import {
  INSTAGRAM_URL,
  LINKTREE_URL,
  MAPS_DIRECTIONS_URL,
  MAPS_EMBED_URL,
  MAPS_URL,
  VENUE,
  getWhatsAppUrl,
} from '../../config/site';

export default function ContactSection() {
  const [showLiveMap, setShowLiveMap] = useState(false);
  const [mapFailed, setMapFailed] = useState(false);
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [subject, setSubject] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  const handleFeedbackSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await fetch(API_ENDPOINTS.feedback, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          name: name.trim(),
          email: email.trim(),
          subject: subject.trim(),
          message: message.trim(),
        }),
      });
      if (res.ok) {
        setName('');
        setEmail('');
        setSubject('');
        setMessage('');
        setStatusMessage('Pesan terkirim ke tim Courtline. Terima kasih atas masukannya.');
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || 'Pesan gagal dikirim. Coba periksa isian Anda.');
      }
    } catch {
      setErrorMessage('Server belum merespons. Untuk balasan cepat, hubungi WhatsApp resmi kami.');
    } finally {
      setSubmitting(false);
    }
  };

  return (
    <section
      id="contact"
      className="relative bg-ivory-200/75 py-24 text-ink sm:py-32 lg:py-36"
    >
      <div className="container-court">
        <div className="grid gap-6 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-court-600">Lokasi &amp; Kontak</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[
                { text: 'Temukan kami di' },
                {
                  text: 'Cimahi Selatan, Bandung Raya.',
                  className: 'font-serif font-normal italic tracking-normal text-court-700',
                },
              ]}
            />
          </div>
          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <p className="section-subtitle">
              Lokasi kami di dalam kawasan Blue Sky Industrial Estate, Jl. Nanjung No. 2, Cimahi
              Selatan. Akses mudah dari Cimahi maupun Bandung dengan parkir mobil dan motor yang
              lega.
            </p>
          </ScrollReveal>
        </div>

        {/* Location Card + Verified Business Info */}
        <div className="mt-12 grid gap-6 lg:grid-cols-12">
          <div className="relative z-0 isolate lg:col-span-7">
            <div className="flex h-full flex-col overflow-hidden rounded-2xl border border-obsidian-900/15 bg-ivory-50 shadow-card">
              <div className="relative min-h-[340px] flex-1 overflow-hidden bg-obsidian-900 sm:min-h-[410px]">
                {showLiveMap && !mapFailed ? (
                  <>
                    <iframe
                      title="Peta Interaktif Lokasi Courtline Padel Bandung di Cimahi Selatan"
                      src={MAPS_EMBED_URL}
                      width="100%"
                      height="100%"
                      className="absolute inset-0 z-0 h-full w-full"
                      style={{ border: 0 }}
                      loading="lazy"
                      referrerPolicy="no-referrer-when-downgrade"
                      onError={() => setMapFailed(true)}
                    />
                    <button
                      type="button"
                      onClick={() => setShowLiveMap(false)}
                      className="absolute right-3.5 top-3.5 z-10 rounded-full border border-obsidian-900/15 bg-ivory-50/95 px-3.5 py-1.5 text-xs font-semibold text-ink shadow-md backdrop-blur-md transition-colors hover:bg-obsidian-900 hover:text-ivory-50"
                    >
                      Tutup Peta
                    </button>
                  </>
                ) : (
                  <div className="relative flex h-full min-h-[340px] flex-col justify-between p-6 text-ivory-50 sm:min-h-[410px] sm:p-8">
                    <div className="pointer-events-none absolute inset-0">
                      <LoadingImage
                        src="/images/optimized/thumbs/courtline.webp"
                        alt="Lokasi venue Courtline Padel Bandung di Cimahi Selatan"
                        deferUntilVisible
                        wrapperClassName="h-full w-full"
                        skeletonClassName="on-dark"
                        className="h-full w-full object-cover opacity-40"
                      />
                      <div className="absolute inset-0 bg-gradient-to-t from-obsidian-950 via-obsidian-950/75 to-obsidian-950/60" />
                      <div className="court-grid-pattern absolute inset-0 opacity-80" />
                    </div>

                    <div className="relative z-10 flex flex-wrap items-center justify-between gap-2">
                      <span className="inline-flex items-center gap-2 rounded-full border border-court-400/35 bg-obsidian-950/80 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-court-300 backdrop-blur-md">
                        <span className="h-1.5 w-1.5 rounded-full bg-optic" />
                        Cimahi Selatan · Kota Cimahi
                      </span>
                      <span className="rounded-full border border-white/15 bg-obsidian-950/80 px-3 py-1 font-mono text-[10px] text-ivory-100/80 backdrop-blur-md">
                        -6.9049° S, 107.5334° E
                      </span>
                    </div>

                    <div className="relative z-10 my-6 flex flex-col items-start gap-4">
                      <div className="flex items-center gap-3.5">
                        <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-court-500 text-white shadow-[0_0_0_8px_rgba(13,125,65,0.25)]">
                          <MapPin className="h-5 w-5" aria-hidden="true" />
                        </div>
                        <div>
                          <p className="font-display text-xl font-bold tracking-tight text-ivory-50 sm:text-2xl">
                            Courtline Padel Bandung
                          </p>
                          <p className="mt-0.5 text-xs text-ivory-100/80 sm:text-sm">
                            {VENUE.address.building} · {VENUE.address.street}
                          </p>
                        </div>
                      </div>

                      <div className="flex flex-wrap gap-2.5 pt-1">
                        <button
                          type="button"
                          onClick={() => {
                            setMapFailed(false);
                            setShowLiveMap(true);
                          }}
                          className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-5 py-2.5 text-xs font-semibold text-ivory-50 backdrop-blur-md transition-colors hover:border-court-400 hover:bg-court-500 hover:text-white"
                        >
                          <Map className="h-4 w-4" aria-hidden="true" />
                          <span>Muat Peta Interaktif</span>
                        </button>
                        <a
                          href={MAPS_DIRECTIONS_URL}
                          target="_blank"
                          rel="noopener noreferrer"
                          className="inline-flex items-center gap-2 rounded-full bg-ivory-50 px-5 py-2.5 text-xs font-semibold text-obsidian-950 transition-colors hover:bg-court-500 hover:text-white"
                        >
                          <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                          <span>Rute Google Maps</span>
                        </a>
                      </div>
                    </div>

                    <div className="relative z-10 grid gap-2.5 border-t border-white/10 pt-4 text-xs text-ivory-100/80 sm:grid-cols-2">
                      <div className="rounded-xl border border-white/10 bg-obsidian-950/65 px-3.5 py-2.5 backdrop-blur-sm">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-court-400">
                          Kawasan Venue
                        </span>
                        <span className="mt-0.5 block">Blue Sky Industrial Estate, Cimahi Selatan</span>
                      </div>
                      <div className="rounded-xl border border-white/10 bg-obsidian-950/65 px-3.5 py-2.5 backdrop-blur-sm">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-court-400">
                          Akses Kendaraan
                        </span>
                        <span className="mt-0.5 block">Parkir mobil &amp; motor luas di lokasi</span>
                      </div>
                    </div>
                  </div>
                )}
              </div>

              <div className="relative z-10 flex flex-col justify-between gap-3 border-t border-obsidian-900/10 bg-ivory-50 p-4 sm:flex-row sm:items-center sm:px-6">
                <div className="flex items-center gap-2 text-xs text-ink-muted">
                  <MapPin className="h-4 w-4 shrink-0 text-court-600" aria-hidden="true" />
                  <span className="truncate font-medium">
                    Jl. Nanjung No. 2, Cimahi Selatan, Kota Cimahi
                  </span>
                </div>
                <div className="flex flex-wrap gap-2">
                  <a
                    href={MAPS_DIRECTIONS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1.5 rounded-full bg-obsidian-900 px-4 py-2 text-xs font-semibold text-ivory-50 transition-colors hover:bg-court-500"
                  >
                    <Navigation className="h-3.5 w-3.5" aria-hidden="true" />
                    <span>Petunjuk Arah</span>
                  </a>
                  <a
                    href={MAPS_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-1 rounded-full border border-obsidian-900/15 px-4 py-2 text-xs font-semibold text-ink transition-colors hover:border-obsidian-900"
                  >
                    <span>Buka Google Maps</span>
                    <ArrowUpRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </a>
                </div>
              </div>
            </div>
          </div>

          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-obsidian-900 p-7 text-ivory-50 shadow-dark-float sm:p-8">
              <div className="space-y-6">
                <div className="flex items-start gap-4">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-court-400">
                    <MapPin className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-court-400">
                      Alamat Resmi
                    </p>
                    <address className="mt-1.5 not-italic text-sm leading-relaxed text-ivory-100/85">
                      {VENUE.address.building}
                      <br />
                      {VENUE.address.street}
                      <br />
                      {VENUE.address.district}, {VENUE.address.city}
                      <br />
                      {VENUE.address.region} {VENUE.address.postalCode}, {VENUE.address.country}
                    </address>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-court-400">
                    <Clock className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div>
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-court-400">
                      Jam Operasional
                    </p>
                    <p className="mt-1.5 font-display text-base font-bold text-ivory-50">
                      {VENUE.hours.days} · {VENUE.hours.time}
                    </p>
                    <p className="mt-1 text-xs leading-relaxed text-ivory-100/60">
                      {VENUE.hours.note}
                    </p>
                  </div>
                </div>

                <div className="flex items-start gap-4 border-t border-white/10 pt-6">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/15 bg-white/5 text-court-400">
                    <Phone className="h-4 w-4" aria-hidden="true" />
                  </div>
                  <div className="w-full">
                    <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-court-400">
                      Kontak &amp; Kanal Resmi
                    </p>
                    <a
                      href={`tel:${VENUE.phone}`}
                      className="mt-1.5 block font-mono text-base font-semibold text-ivory-50 transition-colors hover:text-court-400"
                    >
                      {VENUE.phoneDisplay}
                    </a>
                    <div className="mt-3 flex flex-wrap gap-2">
                      <a
                        href={INSTAGRAM_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-ivory-100 transition-colors hover:border-court-400 hover:text-court-300"
                      >
                        <InstagramIcon className="h-3.5 w-3.5" />
                        <span>{VENUE.handle}</span>
                      </a>
                      <a
                        href={LINKTREE_URL}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-white/5 px-3.5 py-1.5 text-xs font-medium text-ivory-100 transition-colors hover:border-court-400 hover:text-court-300"
                      >
                        <Link2 className="h-3.5 w-3.5" aria-hidden="true" />
                        <span>Linktree</span>
                      </a>
                    </div>
                  </div>
                </div>
              </div>

              <div className="mt-8 grid gap-2.5 border-t border-white/10 pt-6 sm:grid-cols-2">
                <MagneticButton className="w-full">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-primary w-full justify-center px-5 py-3.5 text-xs sm:text-sm"
                  >
                    <MessageCircle className="h-4 w-4" aria-hidden="true" />
                    <span>Chat WhatsApp</span>
                  </a>
                </MagneticButton>
                <BookingLink
                  source="contact_card"
                  className="btn-outline-light justify-center px-5 py-3.5 text-xs sm:text-sm"
                >
                  <span>Booking AYO</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </BookingLink>
              </div>
            </div>
          </ScrollReveal>
        </div>

        {/* Direct Inquiry & Feedback Form */}
        <ScrollReveal className="mt-10">
          <div className="surface-light grid gap-8 p-7 sm:p-10 lg:grid-cols-12">
            <div className="lg:col-span-5">
              <p className="text-sm font-semibold text-court-600">Pesan &amp; Kolaborasi</p>
              <h3 className="mt-2 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                Kirim pesan ke tim Courtline
              </h3>
              <p className="mt-3 text-sm leading-relaxed text-ink-muted">
                Pakai formulir ini untuk masukan fasilitas, kerja sama brand, atau rencana event
                komunitas. Kalau butuh jawaban cepat soal jam kosong hari ini, chat langsung lewat
                WhatsApp di atas.
              </p>
            </div>

            <form onSubmit={handleFeedbackSubmit} className="space-y-4 lg:col-span-7">
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label htmlFor="fb-name" className="mb-1.5 block text-xs font-semibold text-ink">
                    Nama Lengkap *
                  </label>
                  <input
                    id="fb-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nama Anda"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 sm:text-sm"
                  />
                </div>
                <div>
                  <label htmlFor="fb-email" className="mb-1.5 block text-xs font-semibold text-ink">
                    Email (Opsional)
                  </label>
                  <input
                    id="fb-email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="nama@email.com"
                    maxLength={150}
                    className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 sm:text-sm"
                  />
                </div>
              </div>

              <div>
                <label htmlFor="fb-subject" className="mb-1.5 block text-xs font-semibold text-ink">
                  Topik / Subjek
                </label>
                <input
                  id="fb-subject"
                  name="subject"
                  type="text"
                  value={subject}
                  onChange={(e) => setSubject(e.target.value)}
                  placeholder="Contoh: Kolaborasi Komunitas atau Saran Fasilitas"
                  maxLength={150}
                  className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 sm:text-sm"
                />
              </div>

              <div>
                <label htmlFor="fb-message" className="mb-1.5 block text-xs font-semibold text-ink">
                  Pesan Anda *
                </label>
                <textarea
                  id="fb-message"
                  name="message"
                  value={message}
                  onChange={(e) => setMessage(e.target.value)}
                  placeholder="Tulis pesan atau saran Anda untuk tim Courtline..."
                  rows={4}
                  required
                  maxLength={2000}
                  className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 sm:text-sm"
                />
              </div>

              {/* Stable WCAG 2.2 live regions */}
              <div role="status" aria-live="polite">
                {statusMessage && (
                  <p className="rounded-xl bg-court-100 px-4 py-2.5 text-xs font-medium text-court-900">
                    {statusMessage}
                  </p>
                )}
              </div>
              <div role="alert" aria-live="assertive">
                {errorMessage && (
                  <p className="rounded-xl bg-red-50 px-4 py-2.5 text-xs font-medium text-red-700">
                    {errorMessage}
                  </p>
                )}
              </div>

              <button
                type="submit"
                disabled={submitting}
                className="btn-dark w-full sm:w-auto disabled:opacity-60"
              >
                <Send className="h-4 w-4" aria-hidden="true" />
                <span>{submitting ? 'Mengirim...' : 'Kirim Pesan'}</span>
              </button>
            </form>
          </div>
        </ScrollReveal>
      </div>
    </section>
  );
}
