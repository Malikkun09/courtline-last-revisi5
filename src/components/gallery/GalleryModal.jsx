import { useCallback, useEffect, useState } from 'react';
import { createPortal } from 'react-dom';
import { AnimatePresence, motion } from 'motion/react';
import LoadingImage from '../ui/LoadingImage';

const slideVariants = {
  enter: (direction) => ({
    x: direction > 0 ? 80 : -80,
    opacity: 0,
  }),
  center: {
    x: 0,
    opacity: 1,
  },
  exit: (direction) => ({
    x: direction < 0 ? 80 : -80,
    opacity: 0,
  }),
};

function NavButton({ label, onClick, children, className = '' }) {
  return (
    <button
      type="button"
      aria-label={label}
      onClick={onClick}
      className={`flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-white backdrop-blur-md transition-all hover:scale-105 hover:bg-white/20 active:scale-95 sm:h-12 sm:w-12 ${className}`}
    >
      {children}
    </button>
  );
}

/**
 * Fullscreen gallery lightbox — reusable across any image list.
 *
 * @param {boolean} isOpen
 * @param {number} initialIndex
 * @param {Array<{ src: string, title: string, tag?: string, description: string }>} items
 * @param {() => void} onClose
 * @param {boolean} [loop=true]
 */
export default function GalleryModal({
  isOpen,
  initialIndex = 0,
  items = [],
  onClose,
  loop = true,
}) {
  const [index, setIndex] = useState(initialIndex);
  const [direction, setDirection] = useState(0);

  useEffect(() => {
    if (isOpen) {
      setIndex(initialIndex);
      setDirection(0);
    }
  }, [isOpen, initialIndex]);

  useEffect(() => {
    if (!isOpen || !items[initialIndex]?.src) return;
    const img = new Image();
    img.src = items[initialIndex].src;
  }, [isOpen, initialIndex, items]);

  useEffect(() => {
    if (!isOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prevOverflow;
    };
  }, [isOpen]);

  const goTo = useCallback(
    (nextIndex, nextDirection) => {
      if (!items.length) return;

      let target = nextIndex;
      if (loop) {
        target = ((nextIndex % items.length) + items.length) % items.length;
      } else {
        target = Math.max(0, Math.min(nextIndex, items.length - 1));
        if (target === index) return;
      }

      setDirection(nextDirection);
      setIndex(target);
    },
    [index, items.length, loop],
  );

  const goNext = useCallback(() => goTo(index + 1, 1), [goTo, index]);
  const goPrev = useCallback(() => goTo(index - 1, -1), [goTo, index]);

  useEffect(() => {
    if (!isOpen) return undefined;

    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
      if (e.key === 'ArrowRight') goNext();
      if (e.key === 'ArrowLeft') goPrev();
    };

    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [isOpen, onClose, goNext, goPrev]);

  const current = items[index];
  const canGoPrev = loop || index > 0;
  const canGoNext = loop || index < items.length - 1;

  if (typeof document === 'undefined') return null;

  return createPortal(
    <AnimatePresence>
      {isOpen && current && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label={`Galeri: ${current.title}`}
          className="fixed inset-0 z-[200] flex h-dvh max-h-dvh flex-col overflow-hidden"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          transition={{ duration: 0.25 }}
        >
          {/* Backdrop */}
          <motion.button
            type="button"
            aria-label="Tutup galeri"
            className="absolute inset-0 bg-obsidian-950/90 backdrop-blur-xl"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={onClose}
          />

          {/* Close */}
          <button
            type="button"
            aria-label="Tutup"
            onClick={onClose}
            className="absolute right-4 top-[max(1rem,env(safe-area-inset-top,0px))] z-20 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-black/40 text-white backdrop-blur-md transition-all hover:bg-white/20 sm:right-6 sm:top-6 sm:h-11 sm:w-11"
          >
            <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
              <path strokeLinecap="round" strokeLinejoin="round" d="M6 18L18 6M6 6l12 12" />
            </svg>
          </button>

          {/* Viewer */}
          <div className="relative z-10 mx-auto flex min-h-0 w-full max-w-6xl flex-1 flex-col overflow-y-auto overscroll-contain px-4 pb-[max(1.25rem,env(safe-area-inset-bottom,0px))] pt-14 sm:px-6 lg:flex-row lg:items-center lg:gap-10 lg:overflow-visible lg:px-10 lg:pb-10 lg:pt-10">
            {/* Image stage */}
            <div className="relative flex min-h-0 w-full flex-1 items-center justify-center lg:min-h-[72vh]">
              {canGoPrev && (
                <NavButton
                  label="Foto sebelumnya"
                  onClick={goPrev}
                  className="absolute left-0 z-20 hidden sm:flex"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </NavButton>
              )}

              <div className="relative flex h-full min-h-0 w-full items-center justify-center overflow-hidden px-10 sm:px-14">
                <AnimatePresence initial={false} custom={direction} mode="wait">
                  <motion.div
                    key={index}
                    custom={direction}
                    variants={slideVariants}
                    initial={direction === 0 ? false : 'enter'}
                    animate="center"
                    exit="exit"
                    transition={{ type: 'spring', stiffness: 320, damping: 32 }}
                    drag="x"
                    dragConstraints={{ left: 0, right: 0 }}
                    dragElastic={0.12}
                    onDragEnd={(_, info) => {
                      if (info.offset.x < -60 || info.velocity.x < -400) goNext();
                      else if (info.offset.x > 60 || info.velocity.x > 400) goPrev();
                    }}
                    className="flex w-full items-center justify-center"
                  >
                    <LoadingImage
                      src={current.src}
                      alt={current.title}
                      loading="eager"
                      wrapperClassName="flex w-full items-center justify-center"
                      className="max-h-full w-auto max-w-full select-none object-contain sm:max-h-[56vh] lg:max-h-[70vh]"
                      draggable={false}
                    />
                  </motion.div>
                </AnimatePresence>
              </div>

              {canGoNext && (
                <NavButton
                  label="Foto berikutnya"
                  onClick={goNext}
                  className="absolute right-0 z-20 hidden sm:flex"
                >
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </NavButton>
              )}
            </div>

            {/* Info panel */}
            <motion.div
              key={`info-${index}`}
              initial={{ opacity: 0, y: 16 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ duration: 0.3, delay: 0.05 }}
              className="mt-5 flex-shrink-0 rounded-2xl border border-white/10 bg-white/5 p-5 backdrop-blur-md sm:p-6 lg:mt-0 lg:w-[min(100%,22rem)]"
            >
              {current.tag && (
                <span className="mb-3 inline-flex rounded-full border border-white/15 bg-white/10 px-3 py-1 text-[10px] font-semibold uppercase tracking-widest text-white/80">
                  {current.tag}
                </span>
              )}
              <h3 className="font-display text-xl font-bold text-white sm:text-2xl">{current.title}</h3>
              <p className="mt-3 text-sm leading-relaxed text-white/70 sm:text-base">{current.description}</p>
              <p className="mt-5 text-xs font-medium tracking-wider text-white/45">
                {index + 1} / {items.length}
              </p>

              {/* Mobile nav */}
              <div className="mt-5 flex items-center justify-between gap-3 sm:hidden">
                <NavButton label="Foto sebelumnya" onClick={goPrev} className={!canGoPrev ? 'opacity-40' : ''}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M15 19l-7-7 7-7" />
                  </svg>
                </NavButton>
                <NavButton label="Foto berikutnya" onClick={goNext} className={!canGoNext ? 'opacity-40' : ''}>
                  <svg className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor" strokeWidth={2}>
                    <path strokeLinecap="round" strokeLinejoin="round" d="M9 5l7 7-7 7" />
                  </svg>
                </NavButton>
              </div>
            </motion.div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>,
    document.body,
  );
}
