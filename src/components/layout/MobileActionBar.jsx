import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { ArrowUpRight, MessageCircle } from 'lucide-react';
import BookingLink from '../ui/BookingLink';
import { getWhatsAppUrl } from '../../config/site';

/**
 * Tasteful persistent mobile conversion bar — appears only after scrolling past the hero
 * so it never clutters initial impression or obscures hero CTAs.
 */
export default function MobileActionBar() {
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setVisible(window.scrollY > 480);
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  return (
    <AnimatePresence>
      {visible && (
        <motion.div
          initial={{ y: 96, opacity: 0 }}
          animate={{ y: 0, opacity: 1 }}
          exit={{ y: 96, opacity: 0 }}
          transition={{ duration: 0.3, ease: [0.22, 1, 0.36, 1] }}
          className="fixed bottom-0 left-0 right-0 z-[80] border-t border-white/15 bg-obsidian-950/95 px-4 pb-[max(0.75rem,env(safe-area-inset-bottom))] pt-2.5 shadow-[0_-12px_32px_-8px_rgba(0,0,0,0.6)] backdrop-blur-xl lg:hidden"
        >
          <div className="mx-auto flex max-w-lg items-center gap-2.5">
            <BookingLink
              source="mobile_sticky_bar"
              className="flex flex-1 items-center justify-center gap-2 rounded-full bg-court-500 px-4 py-3 text-sm font-semibold text-white shadow-lg shadow-court-950/40 active:scale-[0.98]"
            >
              <span>Booking via AYO</span>
              <ArrowUpRight className="h-4 w-4" aria-hidden="true" />
            </BookingLink>
            <a
              href={getWhatsAppUrl()}
              target="_blank"
              rel="noopener noreferrer"
              aria-label="Hubungi Courtline melalui WhatsApp"
              className="flex h-11 items-center justify-center gap-1.5 rounded-full border border-white/15 bg-white/[0.08] px-4 text-sm font-medium text-ivory-50 active:scale-[0.98]"
            >
              <MessageCircle className="h-4 w-4 text-court-400" aria-hidden="true" />
              <span>Chat</span>
            </a>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
