import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Accessible kinetic line-mask heading powered by GSAP.
 * Preserves the full unsplit accessible name on the heading element while animating
 * visual line masks with GPU-only transforms. Instantly visible under reduced motion.
 */
export default function MaskedHeading({
  as: Tag = 'h2',
  lines = [],
  className = '',
  immediate = false,
  delay = 0,
}) {
  const ref = useRef(null);

  const plainLabel = lines
    .map((line) => (typeof line === 'string' ? line : line.text))
    .join(' ');

  useEffect(() => {
    const el = ref.current;
    if (!el) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const lineNodes = el.querySelectorAll('.kinetic-line');
      if (!lineNodes.length) return;

      const animVars = {
        yPercent: 0,
        opacity: 1,
        duration: 0.9,
        stagger: 0.1,
        delay,
        ease: 'power4.out',
        clearProps: 'transform,willChange',
      };

      if (!immediate) {
        animVars.scrollTrigger = {
          trigger: el,
          start: 'top 86%',
          once: true,
        };
      }

      gsap.fromTo(
        lineNodes,
        { yPercent: 108, opacity: 0, willChange: 'transform, opacity' },
        animVars,
      );
    }, el);

    return () => ctx.revert();
  }, [immediate, delay]);

  return (
    <Tag ref={ref} aria-label={plainLabel} className={className}>
      {lines.map((line, index) => {
        const text = typeof line === 'string' ? line : line.text;
        const lineClass = typeof line === 'string' ? '' : line.className || '';
        return (
          <span key={`${text}-${index}`} className="kinetic-mask block" aria-hidden="true">
            <span className={`kinetic-line ${lineClass}`}>{text}</span>
          </span>
        );
      })}
    </Tag>
  );
}
