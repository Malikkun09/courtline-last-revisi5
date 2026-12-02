import { useState, useEffect, useCallback } from 'react';
import { createPortal } from 'react-dom';
import { motion, AnimatePresence } from 'motion/react';
import {
  ArrowUpRight,
  Calendar,
  CheckCircle2,
  Link2,
  Megaphone,
  MessageCircle,
  RefreshCw,
  Tag,
  Users,
  X,
} from 'lucide-react';
import { InstagramIcon } from '../ui/BrandIcons';
import ScrollReveal from '../animations/ScrollReveal';
import MaskedHeading from '../motion/MaskedHeading';
import LoadingImage from '../ui/LoadingImage';
import { ShimmerBlock } from '../ui/SkeletonShimmer';
import { API_ENDPOINTS } from '../../config/api';
import { INSTAGRAM_URL, LINKTREE_URL, getWhatsAppUrl, VENUE } from '../../config/site';
import { formatDateId } from '../../utils/formatDateId';

const CATEGORY_META = {
  all: { label: 'Semua', badgeClass: 'bg-obsidian-900 text-ivory-50' },
  promotion: { label: 'Promo & Penawaran', badgeClass: 'bg-court-100 text-court-800' },
  event: { label: 'Event & Turnamen', badgeClass: 'bg-amber-100 text-amber-900' },
  community: { label: 'Komunitas & Mabar', badgeClass: 'bg-emerald-100 text-emerald-900' },
  news: { label: 'Berita Terbaru', badgeClass: 'bg-slate-200 text-slate-900' },
  announcement: { label: 'Pengumuman', badgeClass: 'bg-indigo-100 text-indigo-900' },
  operational: { label: 'Info Operasional', badgeClass: 'bg-stone-200 text-stone-900' },
};

const FILTER_TABS = [
  { id: 'all', label: 'Semua' },
  { id: 'promotion', label: 'Promo' },
  { id: 'event', label: 'Event' },
  { id: 'community', label: 'Komunitas' },
  { id: 'news', label: 'Berita & Info' },
];

function UpdateDetailModal({ item, onClose }) {
  useEffect(() => {
    if (!item) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKey = (e) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener('keydown', onKey);
    };
  }, [item, onClose]);

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {item && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={item.title}
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="fixed inset-0 z-[210] flex items-center justify-center p-4 sm:p-6"
        >
          <button
            type="button"
            aria-label="Tutup detail informasi"
            onClick={onClose}
            className="absolute inset-0 bg-obsidian-950/80 backdrop-blur-md"
          />

          <motion.article
            initial={{ opacity: 0, y: 20, scale: 0.98 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 12, scale: 0.98 }}
            transition={{ duration: 0.24, ease: [0.22, 1, 0.36, 1] }}
            className="relative z-10 max-h-[88dvh] w-full max-w-2xl overflow-y-auto rounded-2xl border border-obsidian-900/10 bg-ivory-50 text-ink shadow-2xl"
          >
            <button
              type="button"
              onClick={onClose}
              aria-label="Tutup modal"
              className="absolute right-4 top-4 z-20 flex h-10 w-10 items-center justify-center rounded-full border border-obsidian-900/15 bg-ivory-50/90 text-ink backdrop-blur-md transition-colors hover:bg-obsidian-900 hover:text-ivory-50"
            >
              <X className="h-4 w-4" />
            </button>

            {item.cover_image && (
              <div className="aspect-[16/9] w-full overflow-hidden bg-obsidian-900">
                <LoadingImage
                  src={item.cover_image}
                  alt={item.title}
                  loading="eager"
                  wrapperClassName="h-full w-full"
                  className="h-full w-full object-cover"
                />
              </div>
            )}

            <div className="p-6 sm:p-8">
              <div className="flex flex-wrap items-center gap-2">
                <span
                  className={`rounded-full px-3 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                    CATEGORY_META[item.category]?.badgeClass || 'bg-ivory-200 text-ink'
                  }`}
                >
                  {CATEGORY_META[item.category]?.label || item.category}
                </span>
                {item.is_verified && (
                  <span className="inline-flex items-center gap-1 rounded-full border border-court-600/25 bg-court-50 px-2.5 py-1 font-mono text-[10px] font-medium text-court-800">
                    <CheckCircle2 className="h-3 w-3" aria-hidden="true" />
                    {item.source_label || 'Resmi Courtline'}
                  </span>
                )}
              </div>

              <h3 className="mt-4 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                {item.title}
              </h3>

              <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1 font-mono text-xs text-ink-subtle">
                {item.published_at && <span>Dipublikasikan: {formatDateId(item.published_at)}</span>}
                {item.updated_at && <span>Diperbarui: {formatDateId(item.updated_at)}</span>}
                {item.valid_until && (
                  <span className="font-semibold text-court-700">
                    Berlaku hingga: {formatDateId(item.valid_until)}
                  </span>
                )}
              </div>

              <div className="mt-6 space-y-4 whitespace-pre-line text-sm leading-relaxed text-ink-muted sm:text-base">
                {item.content}
              </div>

              {item.terms && (
                <div className="mt-6 rounded-xl border border-obsidian-900/10 bg-ivory-100 p-4">
                  <p className="font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-ink">
                    Syarat &amp; Ketentuan
                  </p>
                  <p className="mt-2 whitespace-pre-line text-xs leading-relaxed text-ink-muted">
                    {item.terms}
                  </p>
                </div>
              )}

              {item.cta_url && (
                <div className="mt-7 border-t border-obsidian-900/10 pt-5">
                  <a
                    href={item.cta_url}
                    target={item.cta_url.startsWith('http') ? '_blank' : undefined}
                    rel={item.cta_url.startsWith('http') ? 'noopener noreferrer' : undefined}
                    className="btn-primary"
                  >
                    <span>{item.cta_label || 'Lihat Informasi Lengkap'}</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </a>
                </div>
              )}
            </div>
          </motion.article>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}

export default function UpdatesCommunitySection() {
  const [items, setItems] = useState([]);
  const [lastUpdated, setLastUpdated] = useState(null);
  const [activeFilter, setActiveFilter] = useState('all');
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [selectedItem, setSelectedItem] = useState(null);

  const loadUpdates = useCallback(async () => {
    setLoading(true);
    setError(false);
    try {
      const res = await fetch(API_ENDPOINTS.updates);
      if (res.status === 404) {
        setItems([]);
        setLastUpdated(null);
        return;
      }
      if (!res.ok) throw new Error('HTTP error');
      const contentType = res.headers.get('content-type') || '';
      if (!contentType.includes('application/json')) {
        setItems([]);
        setLastUpdated(null);
        return;
      }
      const data = await res.json();
      setItems(Array.isArray(data?.items) ? data.items : []);
      setLastUpdated(data?.last_updated || null);
    } catch {
      setError(true);
      setItems([]);
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    loadUpdates();
  }, [loadUpdates]);

  const filteredItems = items.filter((item) => {
    if (activeFilter === 'all') return true;
    if (activeFilter === 'news') {
      return ['news', 'announcement', 'operational'].includes(item.category);
    }
    return item.category === activeFilter;
  });

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      setActiveFilter(FILTER_TABS[(idx + 1) % FILTER_TABS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      setActiveFilter(FILTER_TABS[(idx - 1 + FILTER_TABS.length) % FILTER_TABS.length].id);
    }
  };

  const hasPublishedItems = items.length > 0;

  return (
    <section
      id="updates"
      className="relative bg-ivory-100 py-24 text-ink sm:py-32 lg:py-36"
    >
      <span id="community" className="sr-only" aria-hidden="true" />
      <span id="promotions" className="sr-only" aria-hidden="true" />

      <div className="container-court">
        <div className="flex flex-col justify-between gap-6 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-court-600">Info, Promo &amp; Komunitas</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ink"
              lines={[{ text: 'Promo resmi dan agenda' }, { text: 'komunitas Courtline.' }]}
            />
            <ScrollReveal className="mt-4 text-base leading-relaxed text-ink-muted sm:text-lg">
              Semua info promo, mabar, turnamen, dan penyesuaian jam buka di halaman ini hanya
              ditampilkan bila sudah resmi dikonfirmasi manajemen Courtline.
            </ScrollReveal>
          </div>

          {lastUpdated && (
            <p className="font-mono text-xs text-ink-subtle">
              Terakhir diperbarui: {formatDateId(lastUpdated)}
            </p>
          )}
        </div>

        {(loading || hasPublishedItems) && (
          <div
            role="tablist"
            aria-label="Filter kategori pembaruan Courtline"
            className="mt-10 flex flex-wrap gap-2"
          >
            {FILTER_TABS.map((tab, idx) => {
              const active = activeFilter === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  role="tab"
                  tabIndex={active ? 0 : -1}
                  aria-selected={active}
                  onKeyDown={(e) => handleTabKeyDown(e, idx)}
                  onClick={() => setActiveFilter(tab.id)}
                  className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                    active
                      ? 'bg-obsidian-900 text-ivory-50'
                      : 'border border-obsidian-900/15 bg-ivory-50 text-ink-muted hover:border-obsidian-900/35 hover:text-ink'
                  }`}
                >
                  {tab.label}
                </button>
              );
            })}
          </div>
        )}

        <div className="mt-10">
          {loading ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {[0, 1, 2].map((n) => (
                <div key={n} className="surface-light overflow-hidden p-5">
                  <ShimmerBlock className="h-44 w-full rounded-xl" />
                  <ShimmerBlock className="mt-4 h-3 w-24" />
                  <ShimmerBlock className="mt-3 h-5 w-4/5" />
                  <ShimmerBlock className="mt-2 h-3 w-full" />
                  <ShimmerBlock className="mt-1.5 h-3 w-2/3" />
                </div>
              ))}
            </div>
          ) : error ? (
            <div className="surface-light flex flex-col items-start justify-between gap-4 border-amber-800/20 bg-amber-50/50 p-6 sm:flex-row sm:items-center">
              <div>
                <p className="font-display text-base font-bold text-ink">
                  Daftar pembaruan belum dapat dimuat saat ini
                </p>
                <p className="mt-1 text-sm text-ink-muted">
                  Pantau kabar promo dan agenda terbaru lewat Instagram resmi {VENUE.handle}.
                </p>
              </div>
              <button
                type="button"
                onClick={loadUpdates}
                className="btn-outline-dark shrink-0 px-5 py-2.5 text-xs"
              >
                <RefreshCw className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Muat Ulang</span>
              </button>
            </div>
          ) : filteredItems.length > 0 ? (
            <div className="grid gap-6 md:grid-cols-2 lg:grid-cols-3">
              {filteredItems.map((item) => (
                <article
                  key={item.id}
                  className="surface-light-interactive group flex flex-col overflow-hidden"
                >
                  {item.cover_image ? (
                    <div className="aspect-[16/10] w-full overflow-hidden bg-obsidian-900">
                      <LoadingImage
                        src={item.cover_image}
                        alt={item.title}
                        wrapperClassName="h-full w-full"
                        className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-[1.04]"
                      />
                    </div>
                  ) : (
                    <div className="flex h-32 items-end bg-obsidian-900 p-5 court-grid-pattern">
                      <span className="font-mono text-[10px] uppercase tracking-[0.2em] text-court-400">
                        {CATEGORY_META[item.category]?.label || item.category}
                      </span>
                    </div>
                  )}

                  <div className="flex flex-1 flex-col justify-between p-6">
                    <div>
                      <div className="flex flex-wrap items-center justify-between gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.14em] ${
                            CATEGORY_META[item.category]?.badgeClass || 'bg-ivory-200 text-ink'
                          }`}
                        >
                          {CATEGORY_META[item.category]?.label || item.category}
                        </span>
                        {item.published_at && (
                          <span className="font-mono text-[11px] text-ink-subtle">
                            {formatDateId(item.published_at)}
                          </span>
                        )}
                      </div>

                      <h3 className="mt-4 font-display text-xl font-bold tracking-tight text-ink">
                        {item.title}
                      </h3>
                      <p className="mt-2.5 line-clamp-3 text-sm leading-relaxed text-ink-muted">
                        {item.summary}
                      </p>

                      {item.valid_until && (
                        <p className="mt-3 inline-flex items-center gap-1.5 font-mono text-[11px] font-medium text-court-600">
                          <Calendar className="h-3.5 w-3.5" aria-hidden="true" />
                          Berlaku s/d {formatDateId(item.valid_until)}
                        </p>
                      )}
                    </div>

                    <div className="mt-6 flex items-center justify-between border-t border-obsidian-900/10 pt-4">
                      <span className="inline-flex items-center gap-1 font-mono text-[10px] uppercase tracking-wider text-ink-subtle">
                        <CheckCircle2 className="h-3.5 w-3.5 text-court-600" aria-hidden="true" />
                        {item.source_label}
                      </span>
                      <button
                        type="button"
                        onClick={() => setSelectedItem(item)}
                        className="text-xs font-semibold text-court-600 underline-offset-4 hover:underline"
                      >
                        Baca detail
                      </button>
                    </div>
                  </div>
                </article>
              ))}
            </div>
          ) : hasPublishedItems ? (
            <div className="surface-light p-8 text-center">
              <p className="font-display text-lg font-bold text-ink">
                Belum ada informasi terverifikasi pada kategori ini.
              </p>
              <button
                type="button"
                onClick={() => setActiveFilter('all')}
                className="mt-4 text-sm font-semibold text-court-600 underline underline-offset-4"
              >
                Tampilkan semua pembaruan
              </button>
            </div>
          ) : null}
        </div>

        {/* Truthful Promotions & Community Hub */}
        <div className="mt-10 grid gap-6 lg:grid-cols-12">
          <ScrollReveal className="lg:col-span-6">
            <div className="flex h-full flex-col justify-between rounded-2xl border border-obsidian-900/15 bg-obsidian-900 p-7 text-ivory-50 shadow-dark-float sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full border border-court-400/30 bg-court-500/20 px-3.5 py-1 font-mono text-[10px] uppercase tracking-[0.16em] text-court-300">
                    <Tag className="h-3 w-3" aria-hidden="true" />
                    Promo &amp; Penawaran
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-100/50">
                    Status Resmi
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ivory-50 sm:text-3xl">
                  {hasPublishedItems
                    ? 'Tanya penawaran & paket terbaru'
                    : 'Belum ada promo aktif yang diumumkan di website'}
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ivory-100/75 sm:text-base">
                  Kami tidak memasang diskon pancingan. Untuk mengecek promo musiman, voucher di
                  AYO, atau paket bermain rutin yang sedang berjalan hari ini, cek Instagram resmi
                  kami atau chat admin lewat WhatsApp.
                </p>

                <div className="mt-6 grid grid-cols-2 gap-3 border-t border-white/10 pt-5 text-xs text-ivory-100/75">
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-court-400">
                      Membership &amp; Voucher
                    </p>
                    <p className="mt-1">Tersedia resmi lewat Aplikasi AYO Indonesia.</p>
                  </div>
                  <div className="rounded-xl border border-white/10 bg-white/5 p-3.5">
                    <p className="font-mono text-[10px] uppercase tracking-wider text-court-400">
                      Update Tercepat
                    </p>
                    <p className="mt-1">Diposting lebih dulu di Instagram {VENUE.handle}.</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={INSTAGRAM_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-primary px-6 py-3 text-xs sm:text-sm"
                >
                  <InstagramIcon className="h-4 w-4" />
                  <span>Ikuti {VENUE.handle}</span>
                </a>
                <a
                  href={getWhatsAppUrl(
                    'Halo Courtline! Apakah ada promo, bundling, atau penawaran membership yang sedang berlaku saat ini?',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-light px-6 py-3 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4 text-court-400" aria-hidden="true" />
                  <span>Tanya Promo via WhatsApp</span>
                </a>
              </div>
            </div>
          </ScrollReveal>

          <ScrollReveal delay={0.1} className="lg:col-span-6">
            <div className="surface-light flex h-full flex-col justify-between p-7 sm:p-9">
              <div>
                <div className="flex items-center justify-between gap-3">
                  <span className="inline-flex items-center gap-2 rounded-full bg-court-100 px-3.5 py-1 font-mono text-[10px] font-semibold uppercase tracking-[0.16em] text-court-800">
                    <Users className="h-3 w-3" aria-hidden="true" />
                    Komunitas &amp; Event
                  </span>
                  <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-ink-subtle">
                    Bandung – Cimahi
                  </span>
                </div>

                <h3 className="mt-5 font-display text-2xl font-bold tracking-tight text-ink sm:text-3xl">
                  Main bareng, sparring, dan agenda komunitas
                </h3>

                <p className="mt-3 text-sm leading-relaxed text-ink-muted sm:text-base">
                  Courtline terbuka buat pemain pemula yang baru mencoba padel, sesi friendly match,
                  mabar rutin, sampai kolaborasi komunitas dan acara kantor di Bandung Raya dan
                  Cimahi.
                </p>

                <ul className="mt-6 space-y-2.5 border-t border-obsidian-900/10 pt-5 text-sm text-ink-muted">
                  <li className="flex items-start gap-2.5">
                    <Megaphone
                      className="mt-0.5 h-4 w-4 shrink-0 text-court-600"
                      aria-hidden="true"
                    />
                    <span>
                      Jadwal mabar terbuka, coaching clinic, atau turnamen hanya kami tayangkan di
                      sini setelah tanggalnya pasti.
                    </span>
                  </li>
                  <li className="flex items-start gap-2.5">
                    <Users className="mt-0.5 h-4 w-4 shrink-0 text-court-600" aria-hidden="true" />
                    <span>
                      Punya rencana bikin mini-event komunitas atau corporate padel day? Hubungi
                      tim kami lewat WhatsApp.
                    </span>
                  </li>
                </ul>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={LINKTREE_URL}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-dark px-6 py-3 text-xs sm:text-sm"
                >
                  <Link2 className="h-4 w-4" aria-hidden="true" />
                  <span>Buka Linktree Resmi</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </a>
                <a
                  href={getWhatsAppUrl(
                    'Halo Courtline! Saya tertarik dengan kegiatan komunitas / kolaborasi event padel di Courtline.',
                  )}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="btn-outline-dark px-6 py-3 text-xs sm:text-sm"
                >
                  <MessageCircle className="h-4 w-4" aria-hidden="true" />
                  <span>Kolaborasi Komunitas</span>
                </a>
              </div>
            </div>
          </ScrollReveal>
        </div>
      </div>

      <UpdateDetailModal item={selectedItem} onClose={() => setSelectedItem(null)} />
    </section>
  );
}
