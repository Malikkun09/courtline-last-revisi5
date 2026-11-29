import { useEffect } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import CourtlineLogo from '../ui/CourtlineLogo';

/**
 * Lightweight, non-blocking architectural entrance curtain.
 * Preloads only critical hero poster & fonts so first paint and SEO remain instant.
 */
export default function LoadingScreen({ visible, progress = 0, onComplete }) {
  const prefersReduced = useReducedMotion();

  useEffect(() => {
    if (!visible) return undefined;
    if (prefersReduced) {
      onComplete?.();
      return undefined;
    }

    if (progress >= 100) {
      const timer = window.setTimeout(() => {
        onComplete?.();
      }, 280);
      return () => window.clearTimeout(timer);
    }
    return undefined;
  }, [visible, progress, prefersReduced, onComplete]);

  if (prefersReduced) return null;

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          className="fixed inset-0 z-[300] flex flex-col items-center justify-center overflow-hidden bg-obsidian-950 court-grid-pattern"
          initial={{ opacity: 1 }}
          exit={{ opacity: 0, y: -16 }}
          transition={{ duration: 0.5, ease: [0.22, 1, 0.36, 1] }}
          aria-live="polite"
          aria-label="Memuat Courtline Padel Bandung"
        >
          {/* Subtle architectural center court line */}
          <motion.div
            className="pointer-events-none absolute left-1/2 top-0 h-full w-px -translate-x-1/2 bg-gradient-to-b from-transparent via-court-500/25 to-transparent"
            initial={{ scaleY: 0 }}
            animate={{ scaleY: 1 }}
            transition={{ duration: 0.6, ease: [0.22, 1, 0.36, 1] }}
            aria-hidden="true"
          />

          <div className="relative z-10 flex flex-col items-center gap-7 px-6 text-center">
            <motion.div
              initial={{ opacity: 0, y: 12 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.45, ease: [0.22, 1, 0.36, 1] }}
            >
              <CourtlineLogo variant="on-dark" className="h-11 w-auto sm:h-14" />
            </motion.div>

            <div className="w-52 sm:w-64">
              <div className="h-[2px] w-full overflow-hidden rounded-full bg-white/10">
                <motion.div
                  className="h-full bg-court-500"
                  initial={{ width: '0%' }}
                  animate={{ width: `${Math.min(100, Math.max(15, progress))}%` }}
                  transition={{ duration: 0.25, ease: 'easeOut' }}
                />
              </div>
              <div className="mt-3 flex items-center justify-between font-mono text-[10px] uppercase tracking-[0.2em] text-ivory-100/50">
                <span>Cimahi · Bandung Raya</span>
                <span className="tabular-nums text-court-400">{Math.round(progress)}%</span>
              </div>
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
