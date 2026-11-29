import { useRef, useEffect } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, ArrowDown, Star, Clock, ShieldCheck } from 'lucide-react';
import CountUp from '../animations/CountUp';
import MaskedHeading from '../motion/MaskedHeading';
import MagneticButton from '../motion/MagneticButton';
import LoadingVideo from '../ui/LoadingVideo';
import BookingLink from '../ui/BookingLink';
import { useSafeAutoplayVideo } from '../../hooks/useSafeAutoplayVideo';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';
import useVenueStats from '../../hooks/useVenueStats';
import { formatDateId } from '../../utils/formatDateId';
import { VENUE } from '../../config/site';
import { AYO_SNAPSHOT_UPDATED_AT } from '../../config/ayoSnapshot';

gsap.registerPlugin(ScrollTrigger);

export default function HeroSection() {
  const sectionRef = useRef(null);
  const bgParallaxRef = useRef(null);
  const heroStaggerRef = useRef(null);
  const videoRef = useRef(null);
  const venueStats = useVenueStats();
  const { scrollToTarget } = useSmoothScroll();

  useSafeAutoplayVideo(videoRef, { enabled: true, loop: true });

  // Single GSAP context for hero intro sequence + scrubbed video parallax
  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      if (bgParallaxRef.current) {
        gsap.to(bgParallaxRef.current, {
          yPercent: 14,
          ease: 'none',
          scrollTrigger: {
            trigger: section,
            start: 'top top',
            end: 'bottom top',
            scrub: 0.8,
          },
        });
      }

      if (heroStaggerRef.current) {
        const items = heroStaggerRef.current.querySelectorAll('[data-hero-enter]');
        gsap.fromTo(
          items,
          { opacity: 0, y: 20, willChange: 'transform, opacity' },
          {
            opacity: 1,
            y: 0,
            duration: 0.72,
            stagger: 0.08,
            delay: 0.28,
            ease: 'power3.out',
            clearProps: 'transform,willChange',
          },
        );
      }
    }, section);

    return () => ctx.revert();
  }, []);

  const updatedLabel = formatDateId(venueStats.updated_at || AYO_SNAPSHOT_UPDATED_AT);

  const handleAnchor = (e, targetId) => {
    const el = document.getElementById(targetId);
    if (el) {
      e.preventDefault();
      scrollToTarget(el, { offset: -72 });
    }
  };

  return (
    <section
      id="hero"
      ref={sectionRef}
      className="relative flex min-h-[100svh] flex-col justify-between overflow-hidden bg-obsidian-950 text-ivory-50"
    >
      {/* Background Venue Video with GSAP Scrubbed Parallax */}
      <div
        ref={bgParallaxRef}
        className="pointer-events-none absolute inset-0 -bottom-20 overflow-hidden"
        aria-hidden="true"
      >
        <LoadingVideo
          ref={videoRef}
          muted
          loop
          playsInline
          preload="metadata"
          poster="/images/optimized/full/hero-poster.webp"
          wrapperClassName="h-full w-full"
          posterClassName="scale-[1.03] object-cover"
          className="h-full w-full scale-[1.03] object-cover"
          shimmerDuration={1.6}
        >
          <source src="/videos/halaman-utama.mp4" type="video/mp4" />
        </LoadingVideo>

        {/* Overlay gelap tipis di atas video (maks 50%) agar video tetap jelas & teks mudah dibaca */}
        <div
          className="pointer-events-none absolute inset-0 z-10 bg-gradient-to-b from-obsidian-950/50 via-obsidian-950/40 to-obsidian-950/50"
          aria-hidden="true"
        />
        <div className="pointer-events-none absolute inset-x-8 bottom-24 top-24 z-10 hidden border border-white/[0.06] lg:block" />
      </div>

      {/* Main Content */}
      <div
        ref={heroStaggerRef}
        className="container-court relative z-20 flex flex-1 flex-col justify-center pb-12 pt-28 sm:pt-36 lg:pb-16"
      >
        <div className="max-w-4xl">
          <div data-hero-enter className="mb-6 flex flex-wrap items-center gap-2.5">
            <span className="inline-flex items-center gap-2 rounded-full border border-court-400/35 bg-obsidian-950/70 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-court-300 backdrop-blur-md">
              <span className="h-1.5 w-1.5 rounded-full bg-optic" />
              Cimahi Selatan · Bandung Raya
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-white/15 bg-obsidian-950/65 px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.14em] text-ivory-50/90 backdrop-blur-md">
              <ShieldCheck className="h-3.5 w-3.5 text-court-400" aria-hidden="true" />
              2 Lapangan IPF-Certified
            </span>
          </div>

          <MaskedHeading
            as="h1"
            immediate
            delay={0.14}
            className="heading-editorial text-[2.65rem] text-ivory-50 sm:text-6xl md:text-7xl lg:text-[5rem]"
            lines={[
              { text: 'Main Padel Indoor' },
              {
                text: 'di Cimahi.',
                className: 'font-serif text-[1.12em] font-normal italic tracking-normal text-court-400',
              },
            ]}
          />

          <p
            data-hero-enter
            className="mt-6 max-w-xl text-base leading-relaxed text-ivory-100/85 sm:text-lg"
          >
            Dua lapangan panoramik berstandar IPF di kawasan Blue Sky Industrial Estate, lengkap
            dengan tribun bertingkat, café, ruang ganti ber-AC, dan hot shower. Hujan di luar,
            jadwal main Anda tetap aman.
          </p>

          <div
            data-hero-enter
            className="mt-9 flex flex-col gap-3.5 sm:flex-row sm:items-center"
          >
            <MagneticButton>
              <BookingLink
                source="hero_primary"
                className="btn-primary w-full px-8 py-4 text-[15px] shadow-cta-green sm:w-auto"
              >
                <span>Cek Slot &amp; Harga di AYO</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </BookingLink>
            </MagneticButton>

            <a
              href="#courts"
              onClick={(e) => handleAnchor(e, 'courts')}
              className="btn-outline-light px-8 py-4 text-[15px]"
            >
              <span>Lihat Vibora &amp; Bandeja</span>
            </a>
          </div>

          <p data-hero-enter className="mt-4 text-xs text-ivory-100/60">
            Jadwal kosong dan tarif resmi diperbarui langsung di platform AYO Indonesia.
          </p>
        </div>
      </div>

      {/* Bottom Telemetry Bar */}
      <div className="relative z-20 border-t border-white/10 bg-obsidian-950/85 backdrop-blur-xl">
        <div className="container-court py-5 sm:py-6">
          <div className="grid grid-cols-1 gap-5 sm:grid-cols-3 sm:divide-x sm:divide-white/10 lg:grid-cols-12 lg:items-center">
            <div className="flex items-center gap-4 lg:col-span-3">
              <div className="font-display text-3xl font-bold text-ivory-50 sm:text-4xl">
                <CountUp end={VENUE.courtsCount} padZero immediate />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-ivory-50">
                  Lapangan Panoramik
                </p>
                <p className="mt-0.5 text-xs text-ivory-100/65">Vibora &amp; Bandeja Court</p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:pl-6 lg:col-span-4">
              <div className="flex items-baseline gap-1 font-display text-3xl font-bold text-ivory-50 sm:text-4xl">
                <CountUp end={venueStats.rating} decimals={1} immediate />
                <Star className="h-4 w-4 fill-optic text-optic" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="text-xs font-semibold uppercase tracking-wider text-ivory-50">
                  Rating AYO · <CountUp end={venueStats.review_count} immediate /> Penilaian
                </p>
                <p className="mt-0.5 text-xs text-ivory-100/65">
                  {updatedLabel ? `Data diperbarui ${updatedLabel}` : 'Data resmi AYO Indonesia'}
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4 sm:pl-6 lg:col-span-3">
              <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white/15 bg-white/5 text-court-400">
                <Clock className="h-4 w-4" aria-hidden="true" />
              </div>
              <div className="min-w-0">
                <p className="font-mono text-sm font-semibold text-ivory-50">{VENUE.hours.time}</p>
                <p className="mt-0.5 text-xs text-ivory-100/65">
                  {VENUE.hours.days} · Cek slot di AYO
                </p>
              </div>
            </div>

            <div className="hidden justify-end lg:col-span-2 lg:flex">
              <a
                href="#about"
                onClick={(e) => handleAnchor(e, 'about')}
                aria-label="Gulir ke bagian Tentang Courtline"
                className="group inline-flex items-center gap-2 font-mono text-[11px] uppercase tracking-[0.18em] text-ivory-100/65 transition-colors hover:text-court-400"
              >
                <span>Gulir</span>
                <span className="flex h-8 w-8 items-center justify-center rounded-full border border-white/15 transition-transform group-hover:translate-y-0.5 group-hover:border-court-400">
                  <ArrowDown className="h-3.5 w-3.5" aria-hidden="true" />
                </span>
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
