import { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Link, useLocation } from 'react-router-dom';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ArrowUpRight, Menu, X, MessageCircle } from 'lucide-react';
import { InstagramIcon } from '../ui/BrandIcons';
import CourtlineLogo from '../ui/CourtlineLogo';
import BookingLink from '../ui/BookingLink';
import MagneticButton from '../motion/MagneticButton';
import { useSmoothScroll } from '../motion/SmoothScrollProvider';
import { NAV_ITEMS, INSTAGRAM_URL, getWhatsAppUrl, VENUE } from '../../config/site';

gsap.registerPlugin(ScrollTrigger);

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [activeId, setActiveId] = useState('hero');
  const progressRef = useRef(null);
  const location = useLocation();
  const { scrollToTarget } = useSmoothScroll();
  const isHome = location.pathname === '/';

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 36);
    handleScroll();
    window.addEventListener('scroll', handleScroll, { passive: true });
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  // GPU-only scaleX scroll progress hairline via GSAP ScrollTrigger
  useEffect(() => {
    const bar = progressRef.current;
    if (!bar || !isHome) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      gsap.set(bar, { scaleX: 0 });
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        bar,
        { scaleX: 0 },
        {
          scaleX: 1,
          ease: 'none',
          scrollTrigger: {
            trigger: document.documentElement,
            start: 'top top',
            end: 'bottom bottom',
            scrub: 0.2,
          },
        },
      );
    });

    return () => ctx.revert();
  }, [isHome]);

  useEffect(() => {
    setMobileOpen(false);
  }, [location]);

  // Body scroll lock when mobile drawer is open + Escape close
  useEffect(() => {
    if (!mobileOpen) return undefined;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    const onKeyDown = (e) => {
      if (e.key === 'Escape') setMobileOpen(false);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [mobileOpen]);

  // Deterministic active section scroll spy
  useEffect(() => {
    if (!isHome) return undefined;

    const updateActiveSection = () => {
      const scrollMarker = window.scrollY + 180;
      let current = NAV_ITEMS[0].id;

      for (const item of NAV_ITEMS) {
        const el = document.getElementById(item.id);
        if (!el) continue;
        const top = el.getBoundingClientRect().top + window.scrollY;
        if (top <= scrollMarker) {
          current = item.id;
        }
      }

      setActiveId(current);
    };

    updateActiveSection();
    window.addEventListener('scroll', updateActiveSection, { passive: true });
    window.addEventListener('resize', updateActiveSection, { passive: true });
    return () => {
      window.removeEventListener('scroll', updateActiveSection);
      window.removeEventListener('resize', updateActiveSection);
    };
  }, [isHome]);

  const handleNavClick = (e, item) => {
    setMobileOpen(false);
    if (isHome && item.href.startsWith('/#')) {
      const target = document.getElementById(item.id);
      if (target) {
        e.preventDefault();
        setActiveId(item.id);
        scrollToTarget(target, { offset: -72 });
      }
    }
  };

  const handleHomeClick = (e) => {
    setMobileOpen(false);
    if (isHome) {
      e.preventDefault();
      setActiveId('hero');
      scrollToTarget(0);
    }
  };

  return (
    <>
      <header
        className={`fixed left-0 right-0 top-0 z-[100] transition-colors duration-150 ${
          scrolled || !isHome
            ? 'border-b border-white/10 bg-obsidian-950/95 shadow-[0_12px_40px_-16px_rgba(0,0,0,0.75)] backdrop-blur-xl'
            : 'border-b border-white/5 bg-obsidian-950/80 backdrop-blur-md'
        }`}
      >
        <nav
          aria-label="Navigasi utama Courtline"
          className="container-court flex h-[70px] items-center justify-between gap-4 sm:h-[78px]"
        >
          <Link
            to="/"
            onClick={handleHomeClick}
            aria-label="Kembali ke beranda Courtline Padel Bandung"
            className="group flex shrink-0 items-center rounded-lg py-1"
          >
            <CourtlineLogo
              variant="on-dark"
              className="h-7 w-auto transition-transform duration-200 group-hover:scale-[1.02] sm:h-8"
            />
          </Link>

          {/* Desktop Navigation Links */}
          <div className="hidden items-center gap-0.5 xl:flex">
            {NAV_ITEMS.map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  aria-current={isActive ? 'page' : undefined}
                  className={`relative rounded-full px-3.5 py-2 text-[13px] font-medium transition-colors duration-200 ${
                    isActive ? 'text-ivory-50' : 'text-ivory-100/80 hover:text-ivory-50'
                  }`}
                >
                  {isActive && (
                    <motion.span
                      layoutId="nav-active-pill"
                      transition={{ type: 'spring', stiffness: 380, damping: 32 }}
                      className="absolute inset-0 -z-10 rounded-full border border-white/15 bg-white/10"
                    />
                  )}
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Compact Desktop Links for lg screens */}
          <div className="hidden items-center gap-0.5 lg:flex xl:hidden">
            {NAV_ITEMS.filter((item) =>
              ['about', 'courts', 'facilities', 'updates', 'gallery', 'contact'].includes(item.id),
            ).map((item) => {
              const isActive = isHome && activeId === item.id;
              return (
                <a
                  key={item.id}
                  href={item.href}
                  onClick={(e) => handleNavClick(e, item)}
                  className={`relative rounded-full px-3 py-2 text-[13px] font-medium transition-colors ${
                    isActive ? 'bg-white/10 text-ivory-50' : 'text-ivory-100/80 hover:text-ivory-50'
                  }`}
                >
                  {item.label}
                </a>
              );
            })}
          </div>

          {/* Right CTA & Mobile Trigger */}
          <div className="flex items-center gap-2.5">
            <MagneticButton className="hidden sm:inline-flex">
              <BookingLink
                source="navbar"
                className="inline-flex items-center gap-2 rounded-full bg-court-500 px-5 py-2.5 text-[13px] font-semibold tracking-wide text-white transition-colors duration-200 hover:bg-court-600 hover:shadow-cta-green active:scale-[0.98]"
              >
                <span>Cek Jadwal di AYO</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </BookingLink>
            </MagneticButton>

            <button
              type="button"
              onClick={() => setMobileOpen((prev) => !prev)}
              className="flex h-11 w-11 items-center justify-center rounded-full border border-white/15 bg-white/10 text-ivory-50 transition-colors hover:bg-white/20 lg:hidden"
              aria-label={mobileOpen ? 'Tutup menu navigasi' : 'Buka menu navigasi'}
              aria-expanded={mobileOpen}
              aria-controls="mobile-nav-drawer"
            >
              {mobileOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
            </button>
          </div>
        </nav>

        {/* Subtle 2px GPU-composited scroll progress indicator */}
        {isHome && (
          <div
            ref={progressRef}
            aria-hidden="true"
            className="pointer-events-none absolute bottom-0 left-0 right-0 h-[2px] origin-left scale-x-0 bg-court-400/85"
          />
        )}
      </header>

      {/* Fullscreen Mobile Navigation Drawer */}
      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            id="mobile-nav-drawer"
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            transition={{ duration: 0.22 }}
            className="fixed inset-0 z-[90] flex flex-col bg-obsidian-950/95 backdrop-blur-2xl lg:hidden"
          >
            <div className="container-court flex flex-1 flex-col justify-between overflow-y-auto pb-8 pt-24">
              <div>
                <p className="mb-4 font-mono text-[11px] uppercase tracking-[0.2em] text-court-400">
                  Menu
                </p>
                <ul className="divide-y divide-white/10">
                  {NAV_ITEMS.map((item, idx) => {
                    const isActive = isHome && activeId === item.id;
                    return (
                      <motion.li
                        key={item.id}
                        initial={{ opacity: 0, x: -12 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 0.25, delay: idx * 0.03 }}
                      >
                        <a
                          href={item.href}
                          onClick={(e) => handleNavClick(e, item)}
                          className={`flex items-center justify-between py-3.5 text-xl font-semibold tracking-tight transition-colors ${
                            isActive ? 'text-court-400' : 'text-ivory-50 hover:text-court-400'
                          }`}
                        >
                          <span>{item.label}</span>
                          <span className="font-mono text-xs text-ivory-100/40">
                            {String(idx + 1).padStart(2, '0')}
                          </span>
                        </a>
                      </motion.li>
                    );
                  })}
                </ul>
              </div>

              <div className="mt-8 space-y-3 border-t border-white/10 pt-6">
                <BookingLink
                  source="mobile_drawer"
                  onClick={() => setMobileOpen(false)}
                  className="btn-primary w-full justify-center py-4 text-sm"
                >
                  <span>Cek Slot &amp; Booking di AYO</span>
                  <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
                </BookingLink>
                <div className="grid grid-cols-2 gap-2.5">
                  <a
                    href={getWhatsAppUrl()}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light px-4 py-3 text-xs"
                  >
                    <MessageCircle className="h-4 w-4 text-court-400" aria-hidden="true" />
                    <span>WhatsApp</span>
                  </a>
                  <a
                    href={INSTAGRAM_URL}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="btn-outline-light px-4 py-3 text-xs"
                  >
                    <InstagramIcon className="h-4 w-4 text-court-400" />
                    <span>{VENUE.handle}</span>
                  </a>
                </div>
                <p className="pt-2 text-center font-mono text-[11px] text-ivory-100/50">
                  {VENUE.address.district}, {VENUE.address.city} · {VENUE.hours.time}
                </p>
              </div>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
