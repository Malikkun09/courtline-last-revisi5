import { useState, useEffect } from 'react';
import { ArrowUpRight, Star, CheckCircle2, MessageSquarePlus } from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import BookingLink from '../ui/BookingLink';
import useVenueStats from '../../hooks/useVenueStats';
import { API_ENDPOINTS } from '../../config/api';
import { AYO_REVIEWS, AYO_SOURCE_URL, AYO_SNAPSHOT_UPDATED_AT } from '../../config/ayoSnapshot';
import { formatDateId } from '../../utils/formatDateId';

const SOURCE_LABELS = {
  ayo: 'AYO Indonesia',
  curated: 'Courtline',
  local: 'Pengunjung Web',
};

function StarRow({ rating = 5 }) {
  return (
    <div className="flex items-center gap-0.5" aria-label={`Rating ${rating} dari 5 bintang`}>
      {[...Array(5)].map((_, i) => (
        <Star
          key={i}
          className={`h-3.5 w-3.5 ${
            i < rating ? 'fill-amber-400 text-amber-400' : 'text-obsidian-900/15'
          }`}
          aria-hidden="true"
        />
      ))}
    </div>
  );
}

function MetricBar({ label, score }) {
  const numeric = typeof score === 'number' ? score : null;
  const pct = numeric ? Math.min(100, Math.round((numeric / 5) * 100)) : 0;

  return (
    <div>
      <div className="flex items-center justify-between text-xs">
        <span className="font-medium text-ink-muted">{label}</span>
        <span className="font-mono font-semibold text-ink">
          {numeric != null ? numeric.toFixed(2) : '—'}
        </span>
      </div>
      <div className="mt-1.5 h-1.5 w-full overflow-hidden rounded-full bg-obsidian-900/10">
        <div
          className="h-full rounded-full bg-court-500 transition-all duration-700"
          style={{ width: `${pct}%` }}
        />
      </div>
    </div>
  );
}

export default function ReviewsSection() {
  const venueStats = useVenueStats();
  const [reviews, setReviews] = useState([]);
  const [comments, setComments] = useState([]);
  const [loadingReviews, setLoadingReviews] = useState(true);
  const [name, setName] = useState('');
  const [message, setMessage] = useState('');
  const [submitting, setSubmitting] = useState(false);
  const [statusMessage, setStatusMessage] = useState('');
  const [errorMessage, setErrorMessage] = useState('');

  useEffect(() => {
    let active = true;
    const load = async () => {
      try {
        const [reviewsRes, commentsRes] = await Promise.all([
          fetch(API_ENDPOINTS.reviews),
          fetch(API_ENDPOINTS.comments),
        ]);
        if (!active) return;
        if (reviewsRes.ok) {
          const data = await reviewsRes.json();
          setReviews(Array.isArray(data) && data.length > 0 ? data : AYO_REVIEWS);
        } else {
          setReviews(AYO_REVIEWS);
        }
        if (commentsRes.ok) {
          const cData = await commentsRes.json();
          setComments(Array.isArray(cData) ? cData : []);
        }
      } catch {
        if (!active) return;
        setReviews(AYO_REVIEWS);
      } finally {
        if (active) setLoadingReviews(false);
      }
    };
    load();
    return () => {
      active = false;
    };
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitting(true);
    setErrorMessage('');
    setStatusMessage('');
    try {
      const res = await fetch(API_ENDPOINTS.comments, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ name: name.trim(), message: message.trim() }),
      });
      if (res.ok) {
        setName('');
        setMessage('');
        setStatusMessage(
          'Komentar diterima. Tim Courtline akan meninjau sebelum menampilkannya di halaman ini.',
        );
      } else {
        const data = await res.json().catch(() => ({}));
        setErrorMessage(data.error || 'Komentar gagal dikirim. Coba kirim ulang beberapa saat lagi.');
      }
    } catch {
      setErrorMessage('Server belum merespons. Silakan coba lagi nanti.');
    } finally {
      setSubmitting(false);
    }
  };

  const updatedLabel = formatDateId(venueStats.updated_at || AYO_SNAPSHOT_UPDATED_AT);

  return (
    <section id="reviews" className="relative bg-ivory-100 py-24 text-ink sm:py-32 lg:py-36">
      <div className="container-court">
        <div className="grid gap-10 lg:grid-cols-12 lg:items-end">
          <div className="lg:col-span-7">
            <p className="text-sm font-semibold text-court-600">Ulasan Pemain</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[{ text: 'Kesan asli pemain' }, { text: 'di halaman AYO Courtline.' }]}
            />
            <ScrollReveal className="mt-4 max-w-xl text-base leading-relaxed text-ink-muted">
              Semua kutipan di bawah diambil apa adanya dari ulasan terverifikasi pemain di profil
              resmi{' '}
              <a
                href={AYO_SOURCE_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="font-medium text-court-600 underline decoration-court-600/40 underline-offset-4 hover:text-court-700"
              >
                AYO Indonesia
              </a>
              .
            </ScrollReveal>
          </div>

          {/* Verified Rating Ledger */}
          <ScrollReveal delay={0.08} className="lg:col-span-5">
            <div className="surface-light p-6 sm:p-7">
              <div className="flex items-center justify-between border-b border-obsidian-900/10 pb-5">
                <div className="flex items-baseline gap-2.5">
                  <span className="font-display text-4xl font-bold text-ink sm:text-5xl">
                    {venueStats.rating.toFixed(1)}
                  </span>
                  <div>
                    <StarRow rating={Math.round(venueStats.rating)} />
                    <p className="mt-1 font-mono text-[11px] text-ink-muted">
                      {venueStats.review_count} Rating · {venueStats.review_total} Ulasan
                    </p>
                  </div>
                </div>
                <a
                  href={AYO_SOURCE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-1 rounded-full border border-obsidian-900/15 px-3 py-1.5 font-mono text-[10px] font-semibold uppercase tracking-wider text-ink transition-colors hover:border-court-500 hover:text-court-600"
                >
                  <span>AYO</span>
                  <ArrowUpRight className="h-3 w-3" aria-hidden="true" />
                </a>
              </div>

              <div className="mt-5 space-y-3">
                <MetricBar label="Kebersihan Venue" score={venueStats.cleanliness_rating} />
                <MetricBar label="Kondisi Lapangan" score={venueStats.court_condition_rating} />
                <MetricBar label="Komunikasi & Layanan" score={venueStats.communication_rating} />
              </div>

              {updatedLabel && (
                <p className="mt-5 font-mono text-[10px] text-ink-subtle">
                  Sumber: AYO Indonesia · Diperbarui {updatedLabel}
                </p>
              )}
            </div>
          </ScrollReveal>
        </div>

        {/* Real Verbatim AYO Reviews (Editorial Attribution, Zero Fake/Initials Avatars) */}
        <div className="mt-12 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {!loadingReviews &&
            reviews.map((review, idx) => (
              <ScrollReveal
                key={review.id || `${review.name}-${idx}`}
                delay={Math.min(idx * 0.04, 0.2)}
              >
                <article className="surface-light flex h-full flex-col justify-between p-6">
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      {review.rating ? <StarRow rating={review.rating} /> : <span />}
                      <span className="inline-flex items-center gap-1 rounded-full bg-ivory-200 px-2.5 py-0.5 font-mono text-[10px] font-medium text-ink-muted">
                        <CheckCircle2 className="h-3 w-3 text-court-600" aria-hidden="true" />
                        {SOURCE_LABELS[review.source] || review.source}
                      </span>
                    </div>

                    <p className="mt-4 text-sm leading-relaxed text-ink sm:text-[15px]">
                      &ldquo;{review.message}&rdquo;
                    </p>
                  </div>

                  <div className="mt-6 flex items-end justify-between border-t border-obsidian-900/10 pt-4">
                    <div className="min-w-0">
                      <p className="truncate text-sm font-bold text-ink">{review.name}</p>
                      {review.court && (
                        <p className="mt-0.5 font-mono text-[11px] text-court-600">
                          {review.court}
                        </p>
                      )}
                    </div>
                    <time className="shrink-0 font-mono text-[10px] text-ink-subtle">
                      {formatDateId(review.review_date || review.created_at)}
                    </time>
                  </div>
                </article>
              </ScrollReveal>
            ))}
        </div>

        {/* Approved Local Visitor Comments */}
        {comments.length > 0 && (
          <div className="mt-14 border-t border-obsidian-900/10 pt-12">
            <h3 className="font-display text-xl font-bold text-ink">Komentar Pengunjung Website</h3>
            <div className="mt-6 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
              {comments.map((comment) => (
                <article key={comment.id} className="surface-light border-dashed p-5">
                  <div className="flex items-center justify-between gap-2">
                    <p className="text-sm font-bold text-ink">{comment.name}</p>
                    <span className="font-mono text-[10px] text-ink-subtle">
                      {formatDateId(comment.created_at)}
                    </span>
                  </div>
                  <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">{comment.message}</p>
                </article>
              ))}
            </div>
          </div>
        )}

        {/* Visitor Comment Form + CTA */}
        <div className="mt-14 grid gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-7">
            <div className="surface-light p-6 sm:p-8">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-court-100 text-court-800">
                  <MessageSquarePlus className="h-5 w-5" aria-hidden="true" />
                </div>
                <div>
                  <h3 className="font-display text-lg font-bold text-ink">Tulis ulasan singkat</h3>
                  <p className="text-xs text-ink-muted">
                    Komentar ditinjau dulu oleh admin sebelum tampil di halaman ini.
                  </p>
                </div>
              </div>

              <form onSubmit={handleSubmit} className="mt-6 space-y-4">
                <div>
                  <label htmlFor="comment-name" className="mb-1.5 block text-xs font-semibold text-ink">
                    Nama Anda
                  </label>
                  <input
                    id="comment-name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    value={name}
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Contoh: Raka Pratama"
                    required
                    maxLength={100}
                    className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 sm:text-sm"
                  />
                </div>
                <div>
                  <label
                    htmlFor="comment-message"
                    className="mb-1.5 block text-xs font-semibold text-ink"
                  >
                    Komentar (maksimal 500 karakter)
                  </label>
                  <textarea
                    id="comment-message"
                    name="message"
                    value={message}
                    onChange={(e) => setMessage(e.target.value)}
                    placeholder="Bagikan kesan bermain Anda di Vibora atau Bandeja Court..."
                    rows={3}
                    required
                    maxLength={500}
                    className="w-full rounded-xl border border-obsidian-900/15 bg-white px-4 py-3 text-base text-ink placeholder:text-ink-subtle focus:border-court-500 focus:outline-none focus:ring-2 focus:ring-court-500/20 sm:text-sm"
                  />
                </div>

                {/* Stable WCAG 2.2 live regions mounted before messages populate */}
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
                  {submitting ? 'Mengirim...' : 'Kirim Komentar'}
                </button>
              </form>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-5">
            <div className="flex h-full flex-col justify-between rounded-2xl bg-obsidian-900 p-7 text-ivory-50 shadow-dark-float court-grid-pattern sm:p-8">
              <div>
                <p className="text-xs font-semibold text-court-400">Siap coba sendiri?</p>
                <h3 className="mt-3 font-display text-2xl font-bold tracking-tight sm:text-3xl">
                  Pesan sesi berikutnya di Courtline.
                </h3>
                <p className="mt-3 text-sm leading-relaxed text-ivory-100/75">
                  Lihat semua ulasan pemain terbaru, jam yang masih kosong hari ini, dan selesaikan
                  booking resmi Anda lewat AYO Indonesia.
                </p>
              </div>
              <div className="mt-8">
                <MagneticButton className="w-full">
                  <BookingLink
                    source="reviews_cta"
                    className="btn-primary w-full justify-center py-4"
                  >
                    <span>Cek Slot &amp; Booking di AYO</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </BookingLink>
                </MagneticButton>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>
    </section>
  );
}
