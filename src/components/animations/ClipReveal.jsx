import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * GPU-friendly editorial clip-path + image settle reveal via GSAP ScrollTrigger.
 */
export default function ClipReveal({ children, className = '', delay = 0 }) {
  const ref = useRef(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) {
      return undefined;
    }

    const ctx = gsap.context(() => {
      gsap.fromTo(
        el,
        {
          clipPath: 'inset(6% 0% 6% 0% round 16px)',
          opacity: 0.45,
          scale: 1.025,
          willChange: 'clip-path, transform, opacity',
        },
        {
          clipPath: 'inset(0% 0% 0% 0% round 16px)',
          opacity: 1,
          scale: 1,
          duration: 0.9,
          delay,
          ease: 'power4.out',
          clearProps: 'clipPath,transform,willChange',
          scrollTrigger: {
            trigger: el,
            start: 'top 85%',
            once: true,
          },
        },
      );
    }, el);

    return () => ctx.revert();
  }, [delay]);

  return (
    <div ref={ref} className={className}>
      {children}
    </div>
  );
}
