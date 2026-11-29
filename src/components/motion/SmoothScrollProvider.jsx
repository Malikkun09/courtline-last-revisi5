import { createContext, useContext, useEffect, useState, useCallback } from 'react';
import Lenis from 'lenis';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

const SmoothScrollContext = createContext({
  lenis: null,
  scrollToTarget: () => {},
});

export function useSmoothScroll() {
  return useContext(SmoothScrollContext);
}

/**
 * Sole smooth-scroll engine (Lenis) wired directly to GSAP ticker & ScrollTrigger.
 * Completely bypassed under `prefers-reduced-motion: reduce` or when `disabled` is true (e.g. /admin).
 */
export default function SmoothScrollProvider({ disabled = false, children }) {
  const [lenisInstance, setLenisInstance] = useState(null);

  useEffect(() => {
    if (disabled || typeof window === 'undefined') {
      setLenisInstance(null);
      return undefined;
    }

    const mediaQuery = window.matchMedia('(prefers-reduced-motion: reduce)');
    if (mediaQuery.matches) {
      setLenisInstance(null);
      return undefined;
    }

    const lenis = new Lenis({
      lerp: 0.09,
      smoothWheel: true,
      wheelMultiplier: 0.95,
      touchMultiplier: 1.5,
      autoRaf: false,
    });

    lenis.on('scroll', ScrollTrigger.update);

    const onTick = (time) => {
      lenis.raf(time * 1000);
    };

    gsap.ticker.add(onTick);
    gsap.ticker.lagSmoothing(0);
    setLenisInstance(lenis);

    const refreshScrollTrigger = () => ScrollTrigger.refresh();
    if (document.fonts?.ready) {
      document.fonts.ready.then(refreshScrollTrigger).catch(() => {});
    }
    window.addEventListener('load', refreshScrollTrigger);

    return () => {
      window.removeEventListener('load', refreshScrollTrigger);
      gsap.ticker.remove(onTick);
      lenis.destroy();
      setLenisInstance(null);
    };
  }, [disabled]);

  const scrollToTarget = useCallback(
    (target, { offset = -72 } = {}) => {
      const reduced =
        typeof window !== 'undefined' &&
        window.matchMedia('(prefers-reduced-motion: reduce)').matches;

      if (lenisInstance && !reduced) {
        if (target === 0 || target === 'top') {
          lenisInstance.scrollTo(0, { duration: 1.0 });
        } else {
          lenisInstance.scrollTo(target, { offset, duration: 1.0 });
        }
        return;
      }

      if (target === 0 || target === 'top') {
        window.scrollTo({ top: 0, behavior: reduced ? 'auto' : 'smooth' });
      } else if (typeof target === 'string') {
        const el = document.querySelector(target);
        if (el) el.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      } else if (target instanceof HTMLElement) {
        target.scrollIntoView({ behavior: reduced ? 'auto' : 'smooth' });
      }
    },
    [lenisInstance],
  );

  return (
    <SmoothScrollContext.Provider value={{ lenis: lenisInstance, scrollToTarget }}>
      {children}
    </SmoothScrollContext.Provider>
  );
}
