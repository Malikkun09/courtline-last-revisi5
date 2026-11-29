import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';

/**
 * Tactile 60fps magnetic pointer response powered by `gsap.quickTo`.
 * Automatically disabled on touch / coarse pointers and `prefers-reduced-motion`.
 */
export default function MagneticButton({ children, strength = 0.18, className = '' }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const isCoarse = window.matchMedia('(pointer: coarse)').matches;
    const isReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (isCoarse || isReduced) return undefined;

    const xTo = gsap.quickTo(el, 'x', { duration: 0.4, ease: 'power3.out' });
    const yTo = gsap.quickTo(el, 'y', { duration: 0.4, ease: 'power3.out' });

    const onMove = (e) => {
      const rect = el.getBoundingClientRect();
      const dx = Math.max(-8, Math.min(8, (e.clientX - rect.left - rect.width / 2) * strength));
      const dy = Math.max(-6, Math.min(6, (e.clientY - rect.top - rect.height / 2) * strength));
      xTo(dx);
      yTo(dy);
    };

    const onLeave = () => {
      xTo(0);
      yTo(0);
    };

    el.addEventListener('pointermove', onMove, { passive: true });
    el.addEventListener('pointerleave', onLeave, { passive: true });

    return () => {
      el.removeEventListener('pointermove', onMove);
      el.removeEventListener('pointerleave', onLeave);
      gsap.set(el, { x: 0, y: 0 });
    };
  }, [strength]);

  return (
    <span ref={ref} className={`inline-flex ${className}`}>
      {children}
    </span>
  );
}
