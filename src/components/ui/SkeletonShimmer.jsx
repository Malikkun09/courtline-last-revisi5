import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';

/**
 * Pure CSS GPU-composited shimmer block (zero JS RAF overhead when many cards load at once).
 */
export function ShimmerBlock({
  className = '',
  variant = 'default',
}) {
  const palette =
    variant === 'dark'
      ? 'bg-[linear-gradient(110deg,rgba(255,255,255,0.04)_25%,rgba(255,255,255,0.11)_50%,rgba(255,255,255,0.04)_75%)]'
      : 'bg-[linear-gradient(110deg,#EAE6DD_25%,#FAF9F5_50%,#EAE6DD_75%)]';

  return (
    <div
      className={`relative overflow-hidden rounded-md bg-[length:220%_100%] animate-shimmer ${palette} ${className}`}
      aria-hidden="true"
    />
  );
}

export function SkeletonShimmerCard({
  className = '',
  variant = 'default',
}) {
  const cardSurface =
    variant === 'dark'
      ? 'border-white/10 bg-obsidian-800/80 shadow-black/30'
      : 'border-obsidian-900/10 bg-ivory-50 shadow-card';

  const blockVariant = variant === 'dark' ? 'dark' : 'default';

  return (
    <div
      className={`overflow-hidden rounded-2xl border p-5 sm:p-6 ${cardSurface} ${className}`}
      aria-busy="true"
      aria-label="Memuat konten"
    >
      <ShimmerBlock variant={blockVariant} className="h-36 w-full rounded-xl sm:h-44" />
      <ShimmerBlock variant={blockVariant} className="mt-5 mb-3 h-4 w-2/5 max-w-[10rem]" />
      <ShimmerBlock variant={blockVariant} className="mb-3 h-3 w-full" />
      <ShimmerBlock variant={blockVariant} className="h-3 w-4/5" />
    </div>
  );
}

export default function SkeletonShimmer({
  children,
  loading: loadingProp,
  loadDelay = 1200,
  variant = 'default',
  className = '',
  onLoadingComplete,
}) {
  const isControlled = loadingProp !== undefined;
  const [internalLoading, setInternalLoading] = useState(!isControlled);
  const loading = isControlled ? loadingProp : internalLoading;

  useEffect(() => {
    if (isControlled) return undefined;
    setInternalLoading(true);
    const timer = window.setTimeout(() => {
      setInternalLoading(false);
      onLoadingComplete?.();
    }, loadDelay);
    return () => window.clearTimeout(timer);
  }, [isControlled, loadDelay, onLoadingComplete]);

  return (
    <div className={className}>
      <AnimatePresence mode="wait">
        {loading ? (
          <motion.div
            key="skeleton"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.25 }}
          >
            <SkeletonShimmerCard variant={variant} />
          </motion.div>
        ) : (
          <motion.div
            key="content"
            initial={{ opacity: 0, y: 8 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35, ease: [0.22, 1, 0.36, 1] }}
          >
            {children}
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
