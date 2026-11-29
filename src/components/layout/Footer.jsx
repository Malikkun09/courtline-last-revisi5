import { Link } from 'react-router-dom';
import { ArrowUpRight, Link2, MapPin, MessageCircle } from 'lucide-react';
import { InstagramIcon } from '../ui/BrandIcons';
import CourtlineLogo from '../ui/CourtlineLogo';
import BookingLink from '../ui/BookingLink';
import {
  INSTAGRAM_URL,
  LINKTREE_URL,
  MAPS_URL,
  NAV_ITEMS,
  VENUE,
  getWhatsAppUrl,
} from '../../config/site';

export default function Footer() {
  return (
    <footer className="border-t border-white/10 bg-obsidian-950 pb-24 text-ivory-50 lg:pb-12">
      <div className="container-court pt-16 sm:pt-20">
        <div className="grid gap-12 lg:grid-cols-12">
          {/* Brand Column */}
          <div className="lg:col-span-5">
            <Link
              to="/"
              aria-label="Kembali ke beranda Courtline Padel Bandung"
              className="inline-block"
            >
              <CourtlineLogo variant="on-dark" className="h-9 w-auto" showSubtitle />
            </Link>
            <p className="mt-5 max-w-sm text-sm leading-relaxed text-ivory-100/65">
              Destinasi padel indoor panoramik berstandar IPF di Cimahi Selatan, Bandung Raya.
              Ruang untuk bermain, terhubung, dan menikmati gaya hidup olahraga modern.
            </p>
            <div className="mt-6 flex flex-wrap items-center gap-2.5">
              <a
                href={INSTAGRAM_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Instagram resmi Courtline"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-medium text-ivory-100 transition-colors hover:border-court-400 hover:text-court-400"
              >
                <InstagramIcon className="h-4 w-4" />
                <span>{VENUE.handle}</span>
              </a>
              <a
                href={getWhatsAppUrl()}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp resmi Courtline"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-medium text-ivory-100 transition-colors hover:border-court-400 hover:text-court-400"
              >
                <MessageCircle className="h-4 w-4" aria-hidden="true" />
                <span>WhatsApp</span>
              </a>
              <a
                href={LINKTREE_URL}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Linktree resmi Courtline"
                className="inline-flex h-10 items-center gap-2 rounded-full border border-white/15 bg-white/[0.04] px-4 text-xs font-medium text-ivory-100 transition-colors hover:border-court-400 hover:text-court-400"
              >
                <Link2 className="h-4 w-4" aria-hidden="true" />
                <span>Linktree</span>
              </a>
            </div>
          </div>

          {/* Navigation Links */}
          <div className="sm:col-span-1 lg:col-span-3">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-court-400">
              Eksplorasi
            </h3>
            <ul className="mt-4 grid grid-cols-2 gap-x-4 gap-y-2.5 lg:grid-cols-1">
              {NAV_ITEMS.map((item) => (
                <li key={item.id}>
                  <a
                    href={item.href}
                    className="text-sm text-ivory-100/70 transition-colors hover:text-ivory-50"
                  >
                    {item.label}
                  </a>
                </li>
              ))}
              <li>
                <a
                  href="/#rules"
                  className="text-sm text-ivory-100/70 transition-colors hover:text-ivory-50"
                >
                  Aturan Bermain
                </a>
              </li>
              <li>
                <a
                  href="/#reviews"
                  className="text-sm text-ivory-100/70 transition-colors hover:text-ivory-50"
                >
                  Ulasan Pemain
                </a>
              </li>
            </ul>
          </div>

          {/* Location & Booking Column */}
          <div className="lg:col-span-4">
            <h3 className="font-mono text-[11px] font-semibold uppercase tracking-[0.22em] text-court-400">
              Lokasi &amp; Reservasi
            </h3>
            <p className="mt-4 text-sm leading-relaxed text-ivory-100/70">
              {VENUE.address.building}, {VENUE.address.street}, {VENUE.address.district},{' '}
              {VENUE.address.city}, {VENUE.address.region} {VENUE.address.postalCode}
            </p>
            <p className="mt-3 font-mono text-xs text-ivory-100/55">
              {VENUE.hours.days} · {VENUE.hours.time}
            </p>
            <p className="mt-1 font-mono text-xs text-ivory-100/75">{VENUE.phoneDisplay}</p>

            <div className="mt-6 flex flex-wrap gap-2.5">
              <BookingLink source="footer" className="btn-primary px-6 py-3 text-xs">
                <span>Booking via AYO</span>
                <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
              </BookingLink>
              <a
                href={MAPS_URL}
                target="_blank"
                rel="noopener noreferrer"
                className="btn-outline-light px-5 py-3 text-xs"
              >
                <MapPin className="h-3.5 w-3.5 text-court-400" aria-hidden="true" />
                <span>Google Maps</span>
              </a>
            </div>
          </div>
        </div>

        {/* Bottom Legal & Utility Row */}
        <div className="mt-14 flex flex-col items-center justify-between gap-4 border-t border-white/10 pt-7 text-xs text-ivory-100/45 sm:flex-row">
          <p>&copy; {new Date().getFullYear()} Courtline Padel Bandung. Hak cipta dilindungi.</p>
          <div className="flex items-center gap-5">
            <span>Cimahi Selatan · Jawa Barat</span>
            <Link
              to="/admin"
              className="font-mono text-[11px] text-ivory-100/35 transition-colors hover:text-court-400"
            >
              Kelola Info
            </Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
