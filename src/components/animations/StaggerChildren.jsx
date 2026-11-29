import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Single ScrollTrigger group animating child `[data-stagger-item]` elements
 * with GSAP stagger (more efficient than creating individual triggers per card).
 */
export default function StaggerChildren({ children, className = '', staggerDelay = 0.07 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      const items = el.querySelectorAll('[data-stagger-item]');
      if (!items.length) return;

      gsap.fromTo(
        items,
        { opacity: 0, y: 24, willChange: 'transform, opacity' },
        {
          opacity: 1,
          y: 0,
          duration: 0.72,
          stagger: staggerDelay,
          ease: 'power3.out',
          clearProps: 'transform,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [staggerDelay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}

export function StaggerItem({ children, className = '' }) {
  return (
    <div data-stagger-item className={className}>
      {children}
    </div>
  );
}
