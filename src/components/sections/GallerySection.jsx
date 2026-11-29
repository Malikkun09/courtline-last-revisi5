import { useState, useMemo, useRef, useEffect } from 'react';
import { Expand, Images, ChevronDown } from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import MaskedHeading from '../motion/MaskedHeading';
import GalleryModal from '../gallery/GalleryModal';
import LoadingImage from '../ui/LoadingImage';
import { galleryPhotos } from '../../data/galleryPhotos';

const GALLERY_FILTERS = [
  { id: 'all', label: 'Semua Foto' },
  { id: 'courts', label: 'Lapangan' },
  { id: 'lounge', label: 'Lounge & Café' },
  { id: 'comfort', label: 'Kenyamanan' },
];

const INITIAL_ALL_COUNT = 5;

/**
 * Viewport-gated lazy gallery card:
 * 1. Only mounts/downloads the WebP thumbnail once scrolled within 200px of viewport.
 * 2. Smooth 60fps GPU-only entrance (transform + opacity) triggered once in view & loaded.
 */
function LazyGalleryCard({ photo, index, spanClass, aspectClass, onOpen }) {
  const cardRef = useRef(null);
  const [inView, setInView] = useState(false);

  useEffect(() => {
    const el = cardRef.current;
    if (!el || typeof IntersectionObserver === 'undefined') {
      setInView(true);
      return undefined;
    }

    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setInView(true);
          obs.disconnect();
        }
      },
      { rootMargin: '80px 0px', threshold: 0.05 },
    );

    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const delayMs = Math.min((index % 3) * 75, 180);

  return (
    <figure
      ref={cardRef}
      style={{
        transitionDelay: `${delayMs}ms`,
        contain: 'layout paint',
      }}
      className={`group relative overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950 transition-[opacity,transform] duration-700 ease-out motion-reduce:translate-y-0 motion-reduce:opacity-100 motion-reduce:transition-none ${spanClass} ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <button
        type="button"
        onClick={() => onOpen(photo.src)}
        className={`relative block w-full cursor-zoom-in text-left ${aspectClass}`}
        aria-label={`Lihat foto ${photo.title} dalam layar penuh`}
      >
        <LoadingImage
          src={photo.thumb || photo.src}
          alt={`${photo.title} di Courtline Padel Bandung`}
          deferUntilVisible
          rootMargin="200px 0px"
          showLoadingBadge
          wrapperClassName="h-full w-full"
          skeletonClassName="on-dark"
          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.04]"
        />

        <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/85 via-obsidian-950/15 to-transparent opacity-85 transition-opacity duration-300 group-hover:opacity-100" />

        <span className="pointer-events-none absolute right-3.5 top-3.5 flex h-9 w-9 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/75 text-ivory-50 opacity-0 backdrop-blur-md transition-opacity duration-300 group-hover:opacity-100">
          <Expand className="h-4 w-4" aria-hidden="true" />
        </span>

        <figcaption className="pointer-events-none absolute inset-x-0 bottom-0 p-4 sm:p-5">
          <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-court-400">
            {photo.tag}
          </span>
          <p className="mt-0.5 font-display text-base font-bold text-ivory-50 sm:text-lg">
            {photo.title}
          </p>
        </figcaption>
      </button>
    </figure>
  );
}

export default function GallerySection() {
  const [activeCategory, setActiveCategory] = useState('all');
  const [showAll, setShowAll] = useState(false);
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);

  const filteredPhotos = useMemo(() => {
    if (activeCategory === 'all') return galleryPhotos;
    return galleryPhotos.filter((photo) => photo.category === activeCategory);
  }, [activeCategory]);

  const displayedPhotos = useMemo(() => {
    if (activeCategory !== 'all' || showAll) return filteredPhotos;
    return filteredPhotos.slice(0, INITIAL_ALL_COUNT);
  }, [activeCategory, showAll, filteredPhotos]);

  const remainingCount = filteredPhotos.length - displayedPhotos.length;

  const handleSelectCategory = (catId) => {
    setActiveCategory(catId);
    if (catId !== 'all') setShowAll(false);
  };

  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight') {
      e.preventDefault();
      handleSelectCategory(GALLERY_FILTERS[(idx + 1) % GALLERY_FILTERS.length].id);
    } else if (e.key === 'ArrowLeft') {
      e.preventDefault();
      handleSelectCategory(
        GALLERY_FILTERS[(idx - 1 + GALLERY_FILTERS.length) % GALLERY_FILTERS.length].id,
      );
    }
  };

  const openModalAt = (photoSrc) => {
    const idx = filteredPhotos.findIndex((p) => p.src === photoSrc);
    setModalIndex(idx >= 0 ? idx : 0);
    setModalOpen(true);
  };

  return (
    <section
      id="gallery"
      className="relative bg-obsidian-900 py-24 text-ivory-50 sm:py-32 lg:py-36"
    >
      <div className="container-court">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-court-400">Galeri Venue</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ivory-50"
              lines={[{ text: 'Foto asli dari setiap sudut' }, { text: 'Courtline Cimahi.' }]}
            />
            <ScrollReveal className="mt-4 text-base leading-relaxed text-ivory-100/75 sm:text-lg">
              Dari hall masuk, kedua lapangan panoramik, tribun penonton, hingga kamar mandi. Foto
              dimuat bertahap saat Anda menggulir supaya tetap ringan — klik foto mana saja untuk
              resolusi penuh.
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08}>
            <div
              role="tablist"
              aria-label="Filter galeri foto Courtline"
              className="flex flex-wrap gap-2"
            >
              {GALLERY_FILTERS.map((filter, idx) => {
                const isActive = activeCategory === filter.id;
                return (
                  <button
                    key={filter.id}
                    type="button"
                    role="tab"
                    tabIndex={isActive ? 0 : -1}
                    aria-selected={isActive}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    onClick={() => handleSelectCategory(filter.id)}
                    className={`rounded-full px-4 py-2 text-xs font-semibold tracking-wide transition-colors sm:text-sm ${
                      isActive
                        ? 'bg-court-500 text-white'
                        : 'border border-white/15 bg-white/5 text-ivory-100/75 hover:border-white/30 hover:text-white'
                    }`}
                  >
                    {filter.label}
                  </button>
                );
              })}
            </div>
          </ScrollReveal>
        </div>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-12">
          {displayedPhotos.map((photo, index) => {
            const spanClass =
              activeCategory === 'all'
                ? index === 0
                  ? 'sm:col-span-2 lg:col-span-7 lg:row-span-2'
                  : index === 1 || index === 2
                    ? 'lg:col-span-5'
                    : index % 5 === 3 || index % 5 === 4
                      ? 'lg:col-span-6'
                      : 'lg:col-span-4'
                : 'lg:col-span-4';

            const aspectClass =
              activeCategory === 'all' && index === 0
                ? 'aspect-[4/3] lg:h-full lg:min-h-[460px]'
                : 'aspect-[16/11]';

            return (
              <LazyGalleryCard
                key={`${activeCategory}-${photo.src}`}
                photo={photo}
                index={index}
                spanClass={spanClass}
                aspectClass={aspectClass}
                onOpen={openModalAt}
              />
            );
          })}
        </div>

        {/* Progressive Load-More Trigger (keeps initial gallery payload ultra-light) */}
        {remainingCount > 0 && (
          <div className="mt-10 flex justify-center">
            <button
              type="button"
              onClick={() => setShowAll(true)}
              className="btn-outline-light gap-2.5 px-7 py-3.5 text-sm"
            >
              <Images className="h-4 w-4 text-court-400" aria-hidden="true" />
              <span>Tampilkan {remainingCount} Foto Lainnya</span>
              <ChevronDown className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        )}
      </div>

      <GalleryModal
        isOpen={modalOpen}
        initialIndex={modalIndex}
        items={filteredPhotos}
        onClose={() => setModalOpen(false)}
        loop
      />
    </section>
  );
}
