import { useState, useRef, useEffect, lazy, Suspense } from 'react';
import { motion, AnimatePresence, useReducedMotion } from 'motion/react';
import { ArrowUpRight, Expand, ShieldCheck, Check, Box, Camera } from 'lucide-react';
import ScrollReveal from '../animations/ScrollReveal';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import GalleryModal from '../gallery/GalleryModal';
import LoadingImage from '../ui/LoadingImage';
import BookingLink from '../ui/BookingLink';

// Strictly lazy-loaded WebGL chunks — zero bytes in initial FCP/LCP bundle!
const CourtAtmosphereShader = lazy(() => import('../webgl/CourtAtmosphereShader'));
const PadelCourt3DViewer = lazy(() => import('../webgl/PadelCourt3DViewer'));

const courts = [
  {
    id: 'vibora',
    number: '01',
    name: 'Vibora Court',
    tagline: 'Pukulan tajam, kontrol rapat.',
    primaryImage: '/images/optimized/full/lapanganpadelvibora.webp',
    secondaryImages: [
      {
        src: '/images/optimized/full/lapanganpadelvibora.webp',
        thumb: '/images/optimized/thumbs/lapanganpadelvibora.webp',
        label: 'Tampak Lapangan Vibora',
      },
      {
        src: '/images/optimized/full/hero-poster.webp',
        thumb: '/images/optimized/thumbs/hero-poster.webp',
        label: 'Dinding Kaca Panoramik',
      },
    ],
    summary:
      'Lapangan padel indoor panoramik berstandar IPF dengan jarak pandang bersih dari seluruh sudut. Pas untuk match kompetitif, sparring rutin, maupun latihan intensif bersama partner Anda.',
    atmosphere: 'Pencahayaan indoor merata tanpa silau dan akustik ruang yang nyaman sepanjang sesi.',
    specs: [
      { label: 'Sertifikasi', value: 'IPF-Certified Panoramic' },
      { label: 'Dimensi', value: '20m × 10m Indoor' },
      { label: 'Konstruksi', value: 'Kaca Panoramik Tanpa Pilar' },
      { label: 'Booking', value: 'AYO Indonesia' },
    ],
    highlights: [
      'Akses dekat selasar utama dan tribun penonton',
      'Rumput sintetis padel terawat dengan pantulan konsisten',
      'Cocok untuk pertandingan kompetitif maupun sesi latihan',
    ],
  },
  {
    id: 'bandeja',
    number: '02',
    name: 'Bandeja Court',
    tagline: 'Ritme stabil, jarak pandang langsung ke tribun.',
    primaryImage: '/images/optimized/full/lapanganpadelbandeja.webp',
    secondaryImages: [
      {
        src: '/images/optimized/full/lapanganpadelbandeja.webp',
        thumb: '/images/optimized/thumbs/lapanganpadelbandeja.webp',
        label: 'Tampak Sisi Tribun',
      },
      {
        src: '/images/optimized/full/lapangan-other-side.webp',
        thumb: '/images/optimized/thumbs/lapangan-other-side.webp',
        label: 'Sudut Bermain Bandeja',
      },
    ],
    summary:
      'Lapangan padel indoor panoramik kedua kami dengan standar kualitas yang sama persis. Posisinya berdampingan langsung dengan tribun penonton bertingkat, jadi seru untuk mabar, coaching, dan mini-sparring.',
    atmosphere: 'Dekat dengan tribun sehingga teman atau tim bisa menonton dan mendukung langsung.',
    specs: [
      { label: 'Sertifikasi', value: 'IPF-Certified Panoramic' },
      { label: 'Dimensi', value: '20m × 10m Indoor' },
      { label: 'Posisi', value: 'Menghadap Tribun Bertingkat' },
      { label: 'Booking', value: 'AYO Indonesia' },
    ],
    highlights: [
      'Menghadap langsung ke tribun penonton dan stop kontak',
      'Kualitas kaca panoramik dan rumput setara Vibora Court',
      'Sering dipilih untuk coaching, pemula, dan mabar komunitas',
    ],
  },
];

const allCourtModalItems = [
  {
    src: '/images/optimized/full/lapanganpadelvibora.webp',
    title: 'Vibora Court',
    tag: 'IPF-Certified Panoramic',
    description:
      'Lapangan padel indoor panoramik Vibora Court di Courtline Padel Bandung, siap dimainkan di segala cuaca.',
  },
  {
    src: '/images/optimized/full/hero-poster.webp',
    title: 'Dinding Kaca Panoramik Courtline',
    tag: 'IPF-Certified Panoramic',
    description: 'Dinding kaca tempered panoramik dengan pandangan terbuka bagi pemain dan penonton.',
  },
  {
    src: '/images/optimized/full/lapanganpadelbandeja.webp',
    title: 'Bandeja Court',
    tag: 'IPF-Certified Panoramic',
    description:
      'Lapangan Bandeja Court berdampingan langsung dengan tribun penonton bertingkat Courtline.',
  },
  {
    src: '/images/optimized/full/lapangan-other-side.webp',
    title: 'Sudut Bermain Bandeja Court',
    tag: 'IPF-Certified Panoramic',
    description: 'Pencahayaan indoor merata dan permukaan rumput sintetis terawat pada Bandeja Court.',
  },
];

export default function CourtsSection() {
  const sectionRef = useRef(null);
  const [shaderReady, setShaderReady] = useState(false);
  const [selectedCourtIdx, setSelectedCourtIdx] = useState(0);
  const [angleIdx, setAngleIdx] = useState(0);
  const [viewMode, setViewMode] = useState('photo'); // 'photo' | '3d'
  const [modalOpen, setModalOpen] = useState(false);
  const [modalIndex, setModalIndex] = useState(0);
  const prefersReduced = useReducedMotion();

  // Mount lazy ambient GLSL shader only when user scrolls close to CourtsSection
  useEffect(() => {
    const el = sectionRef.current;
    if (!el) return undefined;
    const obs = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) {
          setShaderReady(true);
          obs.disconnect();
        }
      },
      { rootMargin: '240px 0px' },
    );
    obs.observe(el);
    return () => obs.disconnect();
  }, []);

  const activeCourt = courts[selectedCourtIdx];
  const currentPhoto = activeCourt.secondaryImages[angleIdx] || activeCourt.secondaryImages[0];

  const handleSelectCourt = (idx) => {
    setSelectedCourtIdx(idx);
    setAngleIdx(0);
  };

  // ARIA APG keyboard navigation for court tabs
  const handleTabKeyDown = (e, idx) => {
    if (e.key === 'ArrowRight' || e.key === 'ArrowLeft') {
      e.preventDefault();
      const next = (idx + 1) % courts.length;
      handleSelectCourt(next);
    }
  };

  const openLightbox = () => {
    const foundIdx = allCourtModalItems.findIndex((item) => item.src === currentPhoto.src);
    setModalIndex(foundIdx >= 0 ? foundIdx : 0);
    setModalOpen(true);
  };

  return (
    <section
      id="courts"
      ref={sectionRef}
      className="relative overflow-hidden bg-obsidian-900 py-24 text-ivory-50 sm:py-32 lg:py-36"
    >
      {/* Lazy-Loaded Custom GLSL Fragment Shader Backdrop */}
      {shaderReady && (
        <Suspense fallback={null}>
          <CourtAtmosphereShader className="opacity-90" />
        </Suspense>
      )}

      <div className="container-court relative z-10">
        {/* Header + Court Selector */}
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-2xl">
            <p className="text-sm font-semibold text-court-400">Lapangan Kami</p>
            <MaskedHeading
              as="h2"
              className="section-title mt-3 text-ivory-50"
              lines={[{ text: 'Vibora dan Bandeja,' }, { text: 'keduanya IPF-Certified.' }]}
            />
            <ScrollReveal className="mt-4 text-base leading-relaxed text-ivory-100/75 sm:text-lg">
              Pilih lapangan yang ingin Anda cek, lihat foto aslinya, atau putar model 3D 20m × 10m
              untuk melihat tata letak kaca panoramiknya.
            </ScrollReveal>
          </div>

          <ScrollReveal delay={0.08} className="flex flex-wrap items-center gap-3">
            {/* Court Switcher Tabs */}
            <div
              role="tablist"
              aria-label="Pilih lapangan Courtline"
              className="inline-flex rounded-full border border-white/15 bg-obsidian-950/80 p-1.5 backdrop-blur-md"
            >
              {courts.map((court, idx) => {
                const isSelected = idx === selectedCourtIdx;
                return (
                  <button
                    key={court.id}
                    type="button"
                    role="tab"
                    tabIndex={isSelected ? 0 : -1}
                    aria-selected={isSelected}
                    aria-controls={`court-panel-${court.id}`}
                    onKeyDown={(e) => handleTabKeyDown(e, idx)}
                    onClick={() => handleSelectCourt(idx)}
                    className={`relative rounded-full px-5 py-2.5 text-sm font-semibold transition-colors sm:px-6 ${
                      isSelected ? 'text-obsidian-950' : 'text-ivory-100/75 hover:text-ivory-50'
                    }`}
                  >
                    {isSelected && (
                      <motion.span
                        layoutId="court-tab-indicator"
                        transition={{ type: 'spring', stiffness: 360, damping: 30 }}
                        className="absolute inset-0 -z-10 rounded-full bg-ivory-50"
                      />
                    )}
                    <span className="mr-2 font-mono text-[11px] opacity-65">{court.number}</span>
                    {court.name}
                  </button>
                );
              })}
            </div>

            {/* Photo vs Interactive 3D WebGL Toggle */}
            <div
              role="group"
              aria-label="Mode tampilan lapangan"
              className="inline-flex rounded-full border border-white/15 bg-obsidian-950/80 p-1 backdrop-blur-md"
            >
              <button
                type="button"
                aria-pressed={viewMode === 'photo'}
                onClick={() => setViewMode('photo')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  viewMode === 'photo'
                    ? 'bg-court-500 text-white'
                    : 'text-ivory-100/75 hover:text-white'
                }`}
              >
                <Camera className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Foto Asli</span>
              </button>
              <button
                type="button"
                aria-pressed={viewMode === '3d'}
                onClick={() => setViewMode('3d')}
                className={`inline-flex items-center gap-1.5 rounded-full px-3.5 py-2 text-xs font-semibold transition-colors ${
                  viewMode === '3d'
                    ? 'bg-court-500 text-white'
                    : 'text-ivory-100/75 hover:text-white'
                }`}
              >
                <Box className="h-3.5 w-3.5" aria-hidden="true" />
                <span>Eksplorasi 3D</span>
              </button>
            </div>
          </ScrollReveal>
        </div>

        {/* Main Showcase Stage */}
        <AnimatePresence mode="wait">
          <motion.div
            key={activeCourt.id}
            id={`court-panel-${activeCourt.id}`}
            role="tabpanel"
            initial={prefersReduced ? false : { opacity: 0, y: 16 }}
            animate={{ opacity: 1, y: 0 }}
            exit={prefersReduced ? undefined : { opacity: 0, y: -10 }}
            transition={{ duration: 0.36, ease: [0.22, 1, 0.36, 1] }}
            className="mt-12 grid gap-8 lg:grid-cols-12 lg:items-stretch"
          >
            {/* Visual / Interactive 3D Stage (7 cols) */}
            <div className="flex flex-col gap-4 lg:col-span-7">
              <div className="group relative flex-1 overflow-hidden rounded-2xl border border-white/10 bg-obsidian-950 shadow-dark-float">
                {viewMode === '3d' ? (
                  <Suspense
                    fallback={
                      <div className="flex h-full min-h-[340px] flex-col items-center justify-center gap-3 bg-obsidian-950 p-8 text-center sm:min-h-[440px]">
                        <div className="h-8 w-8 animate-spin rounded-full border-2 border-court-400 border-t-transparent" />
                        <p className="font-mono text-xs text-ivory-100/70">
                          Menyiapkan ruang 3D {activeCourt.name}...
                        </p>
                      </div>
                    }
                  >
                    <PadelCourt3DViewer
                      courtId={activeCourt.id}
                      courtName={activeCourt.name}
                      fallbackImage={activeCourt.primaryImage}
                    />
                  </Suspense>
                ) : (
                  <>
                    <AnimatePresence mode="wait">
                      <motion.div
                        key={currentPhoto.src}
                        initial={prefersReduced ? false : { opacity: 0.25, scale: 1.03 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={prefersReduced ? undefined : { opacity: 0.25 }}
                        transition={{ duration: 0.4, ease: [0.22, 1, 0.36, 1] }}
                        className="h-full min-h-[300px] sm:min-h-[420px] lg:min-h-[490px]"
                      >
                        <button
                          type="button"
                          onClick={openLightbox}
                          className="relative block h-full w-full cursor-zoom-in text-left"
                          aria-label={`Perbesar foto ${activeCourt.name} — ${currentPhoto.label}`}
                        >
                          <LoadingImage
                            src={currentPhoto.src}
                            alt={`${activeCourt.name} — ${currentPhoto.label}`}
                            wrapperClassName="h-full min-h-[300px] w-full sm:min-h-[420px] lg:min-h-[490px]"
                            skeletonClassName="on-dark"
                            className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-[1.03]"
                          />
                          <div className="pointer-events-none absolute inset-0 bg-gradient-to-t from-obsidian-950/80 via-transparent to-obsidian-950/20" />
                        </button>
                      </motion.div>
                    </AnimatePresence>

                    <div className="pointer-events-none absolute left-5 top-5 flex flex-wrap items-center gap-2">
                      <span className="inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-obsidian-950/75 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-wider text-ivory-50 backdrop-blur-md">
                        <ShieldCheck className="h-3.5 w-3.5 text-court-400" aria-hidden="true" />
                        IPF-Certified
                      </span>
                    </div>

                    <button
                      type="button"
                      onClick={openLightbox}
                      className="absolute right-5 top-5 flex h-10 w-10 items-center justify-center rounded-full border border-white/20 bg-obsidian-950/75 text-ivory-50 backdrop-blur-md transition-colors hover:border-court-400 hover:bg-court-500"
                      aria-label="Lihat foto dalam layar penuh"
                    >
                      <Expand className="h-4 w-4" aria-hidden="true" />
                    </button>

                    <div className="pointer-events-none absolute bottom-5 left-5 right-5 flex items-end justify-between gap-4">
                      <div>
                        <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-court-400">
                          Court {activeCourt.number} / 02
                        </p>
                        <p className="mt-0.5 text-sm font-medium text-ivory-100">
                          {currentPhoto.label}
                        </p>
                      </div>
                      <span className="hidden rounded-full border border-white/15 bg-obsidian-950/75 px-3 py-1 font-mono text-[10px] uppercase tracking-wider text-ivory-100/80 backdrop-blur-md sm:inline-block">
                        Klik untuk perbesar
                      </span>
                    </div>
                  </>
                )}
              </div>

              {/* Angle Switcher Thumbnails (visible in Photo mode) */}
              {viewMode === 'photo' && (
                <div className="grid grid-cols-2 gap-3">
                  {activeCourt.secondaryImages.map((img, i) => (
                    <button
                      key={img.src}
                      type="button"
                      onClick={() => setAngleIdx(i)}
                      className={`flex items-center gap-3 rounded-xl border p-2 text-left transition-colors ${
                        angleIdx === i
                          ? 'border-court-400/70 bg-obsidian-800 text-ivory-50'
                          : 'border-white/10 bg-obsidian-950/60 text-ivory-100/65 hover:border-white/25 hover:text-ivory-50'
                      }`}
                    >
                      <img
                        src={img.thumb || img.src}
                        alt=""
                        loading="lazy"
                        decoding="async"
                        className="h-12 w-16 shrink-0 rounded-lg object-cover"
                      />
                      <div className="min-w-0">
                        <span className="block font-mono text-[10px] uppercase tracking-wider text-court-400">
                          Sudut 0{i + 1}
                        </span>
                        <span className="block truncate text-xs font-medium">{img.label}</span>
                      </div>
                    </button>
                  ))}
                </div>
              )}
            </div>

            {/* Specifications & Booking Panel (5 cols) */}
            <div className="surface-dark flex flex-col justify-between p-7 sm:p-9 lg:col-span-5">
              <div>
                <div className="flex items-center justify-between border-b border-white/10 pb-5">
                  <div>
                    <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-court-400">
                      Lapangan {activeCourt.number}
                    </p>
                    <h3 className="mt-1 font-display text-3xl font-bold tracking-tight text-ivory-50 sm:text-4xl">
                      {activeCourt.name}
                    </h3>
                  </div>
                  <span className="font-mono text-2xl font-medium text-white/20">
                    {activeCourt.number}
                  </span>
                </div>

                <p className="mt-4 text-sm font-medium text-optic">{activeCourt.tagline}</p>

                <p className="mt-3 text-sm leading-relaxed text-ivory-100/80 sm:text-base">
                  {activeCourt.summary}
                </p>

                <p className="mt-4 rounded-xl border border-white/10 bg-obsidian-950/70 p-4 text-sm text-ivory-100/80">
                  {activeCourt.atmosphere}
                </p>

                <dl className="mt-6 grid grid-cols-2 gap-3">
                  {activeCourt.specs.map((spec) => (
                    <div
                      key={spec.label}
                      className="rounded-xl border border-white/10 bg-white/5 p-3.5"
                    >
                      <dt className="font-mono text-[10px] uppercase tracking-[0.16em] text-ivory-100/55">
                        {spec.label}
                      </dt>
                      <dd className="mt-1 text-xs font-semibold text-ivory-50 sm:text-sm">
                        {spec.value}
                      </dd>
                    </div>
                  ))}
                </dl>

                <ul className="mt-6 space-y-2.5">
                  {activeCourt.highlights.map((item) => (
                    <li
                      key={item}
                      className="flex items-start gap-2.5 text-sm text-ivory-100/80"
                    >
                      <Check
                        className="mt-0.5 h-4 w-4 shrink-0 text-court-400"
                        aria-hidden="true"
                      />
                      <span>{item}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="mt-8 border-t border-white/10 pt-6">
                <MagneticButton className="w-full">
                  <BookingLink
                    source={`court_${activeCourt.id}`}
                    className="btn-primary w-full justify-center py-4 text-sm"
                  >
                    <span>Cek Slot {activeCourt.name} di AYO</span>
                    <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                  </BookingLink>
                </MagneticButton>
                <p className="mt-3 text-center text-xs text-ivory-100/55">
                  Pemilihan tanggal, jam, dan konfirmasi pembayaran dilanjutkan di AYO Indonesia.
                </p>
              </div>
            </div>
          </motion.div>
        </AnimatePresence>
      </div>

      <GalleryModal
        isOpen={modalOpen}
        initialIndex={modalIndex}
        items={allCourtModalItems}
        onClose={() => setModalOpen(false)}
        loop
      />
    </section>
  );
}
