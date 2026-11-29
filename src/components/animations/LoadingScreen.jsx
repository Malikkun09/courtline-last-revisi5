import { useEffect, useState } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import CourtlineLogo from '../ui/CourtlineLogo';

const SKIP_AFTER_MS = 12000;

/**
 * Full-screen entrance curtain. It stays up while ALL site media (images + videos)
 * is downloaded into the browser cache, so every section renders instantly afterwards.
 * Percentage sits bottom-right; file counter + current asset sit bottom-left.
 * Only transform/opacity are animated (GPU-composited).
 */
export default function LoadingScreen({
  visible,
  progress = 0,
  done = 0,
  total = 0,
  current = '',
  onComplete,
}) {
  const prefersReduced = useReducedMotion();
  const [canSkip, setCanSkip] = useState(false);

  useEffect(() => {
    if (!visible) return undefined;
    const t = window.setTimeout(() => setCanSkip(true), SKIP_AFTER_MS);
    return () => window.clearTimeout(t);
  }, [visible]);

  useEffect(() => {
    if (!visible) return undefined;
    if (prefersReduced) {
      onComplete?.();
      return undefined;
    }
    if (progress >= 100) {
      const timer = window.setTimeout(() => onComplete?.(), 450);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [visible, progress, prefersReduced, onComplete]);

  if (prefersReduced) return null;

  const pct = Math.min(100, Math.max(0, Math.round(progress)));
  const finished = pct >= 100;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[300] overflow-hidden bg-obsidian-950 text-ivory-50"
          initial={{ y: 0 }}
          exit={{ y: '-100%' }}
          transition={{ duration: 0.85, ease: [0.76, 0, 0.24, 1] }}
          role="status"
          aria-live="polite"
          aria-label={`Memuat Courtline Padel Bandung, ${pct} persen`}
        >
          <div className="court-grid-pattern pointer-events-none absolute inset-0 opacity-70" aria-hidden="true" />
          <div
            className="pointer-events-none absolute inset-0 bg-[radial-gradient(60%_50%_at_80%_100%,rgba(34,197,94,0.14),transparent_70%)]"
            aria-hidden="true"
          />

          {/* Court blueprint lines */}
          <svg
            className="pointer-events-none absolute right-[-6%] top-1/2 hidden h-[78%] -translate-y-1/2 text-court-500/25 md:block"
            viewBox="0 0 200 400"
            fill="none"
            stroke="currentColor"
            strokeWidth="1"
            aria-hidden="true"
          >
            <rect x="10" y="10" width="180" height="380" />
            <line x1="10" y1="200" x2="190" y2="200" strokeWidth="2" />
            <line x1="10" y1="120" x2="190" y2="120" />
            <line x1="10" y1="280" x2="190" y2="280" />
            <line x1="100" y1="120" x2="100" y2="280" />
          </svg>

          {/* Top bar */}
          <div className="absolute inset-x-0 top-0 flex items-start justify-between px-6 pt-6 sm:px-10 sm:pt-9">
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
            >
              <CourtlineLogo variant="on-dark" className="h-9 w-auto sm:h-11" />
            </motion.div>
            <p className="hidden pt-1 font-mono text-[10px] uppercase tracking-[0.22em] text-ivory-100/50 sm:block">
              Cimahi Selatan · Bandung Raya
            </p>
          </div>

          {/* Headline */}
          <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 px-6 sm:px-10">
            <motion.p
              className="font-mono text-[11px] uppercase tracking-[0.24em] text-court-400"
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              transition={{ delay: 0.15, duration: 0.5 }}
            >
              Padel · Indoor · Panoramik
            </motion.p>
            <h2 className="mt-4 max-w-3xl font-display text-[clamp(2.4rem,7vw,5.5rem)] font-bold leading-[0.98] tracking-tight">
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.2, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {finished ? 'Lapangan siap.' : 'Menyiapkan'}
                </motion.span>
              </span>
              <span className="block overflow-hidden pb-1">
                <motion.span
                  className="block font-serif font-normal italic text-court-400"
                  initial={{ y: '105%' }}
                  animate={{ y: 0 }}
                  transition={{ delay: 0.32, duration: 0.8, ease: [0.22, 1, 0.36, 1] }}
                >
                  {finished ? 'Selamat datang.' : 'lapangan untukmu.'}
                </motion.span>
              </span>
            </h2>
          </div>

          {/* Bottom-left: asset counter */}
          <div className="absolute bottom-8 left-6 max-w-[55%] sm:bottom-10 sm:left-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-100/50">
              Mengunduh media
            </p>
            <p className="mt-1.5 font-mono text-sm tabular-nums text-ivory-50">
              {String(done).padStart(2, '0')}
              <span className="text-ivory-100/40"> / {String(total).padStart(2, '0')}</span>
            </p>
            <p className="mt-1 truncate font-mono text-[10px] text-ivory-100/40" aria-hidden="true">
              {finished ? 'selesai' : current}
            </p>
            {canSkip && !finished && (
              <button
                type="button"
                onClick={() => onComplete?.()}
                className="mt-3 rounded-full border border-white/20 px-3.5 py-1.5 font-mono text-[10px] uppercase tracking-[0.18em] text-ivory-100/70 transition-colors hover:border-court-400 hover:text-white focus-visible:outline focus-visible:outline-2 focus-visible:outline-court-400"
              >
                Lewati
              </button>
            )}
          </div>

          {/* Bottom-right: percentage */}
          <div className="absolute bottom-5 right-6 text-right sm:bottom-7 sm:right-10">
            <p className="font-display font-bold leading-none tracking-tighter text-ivory-50 tabular-nums text-[clamp(4.5rem,15vw,11rem)]">
              {pct}
              <span className="ml-1 align-top text-[0.32em] font-semibold text-court-400">%</span>
            </p>
          </div>

          {/* Progress line (scaleX, GPU only) */}
          <div className="absolute inset-x-0 bottom-0 h-[3px] bg-white/10" aria-hidden="true">
            <div
              className="h-full origin-left bg-court-500 transition-transform duration-300 ease-out"
              style={{ transform: `scaleX(${pct / 100})` }}
            />
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
