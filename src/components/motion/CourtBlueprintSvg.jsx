import { useEffect, useRef } from 'react';
import { gsap } from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';

gsap.registerPlugin(ScrollTrigger);

/**
 * Architectural 20m × 10m panoramic padel court technical blueprint drawn cleanly
 * via GSAP ScrollTrigger SVG stroke-dashoffset animation.
 * Renders immediately completed under `prefers-reduced-motion`.
 */
export default function CourtBlueprintSvg({ className = '' }) {
  const svgRef = useRef(null);

  useEffect(() => {
    const svg = svgRef.current;
    if (!svg) return undefined;

    const prefersReduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    if (prefersReduced) return undefined;

    const ctx = gsap.context(() => {
      const strokes = svg.querySelectorAll('[data-draw-line]');
      strokes.forEach((node) => {
        const length = typeof node.getTotalLength === 'function' ? node.getTotalLength() : 200;
        gsap.set(node, {
          strokeDasharray: length,
          strokeDashoffset: length,
        });
      });

      gsap.to(strokes, {
        strokeDashoffset: 0,
        duration: 1.15,
        stagger: 0.08,
        ease: 'power3.out',
        scrollTrigger: {
          trigger: svg,
          start: 'top 84%',
          once: true,
        },
      });
    }, svg);

    return () => ctx.revert();
  }, []);

  return (
    <figure className={`rounded-2xl border border-obsidian-900/10 bg-ivory-50 p-5 shadow-card ${className}`}>
      <div className="mb-3 flex items-center justify-between font-mono text-[11px] text-ink-muted">
        <span>Denah Standar IPF Panoramic</span>
        <span className="font-semibold text-court-600">20m × 10m</span>
      </div>

      <svg
        ref={svgRef}
        viewBox="0 0 420 220"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className="h-auto w-full"
        role="img"
        aria-label="Diagram arsitektur lapangan padel panoramik standar IPF berukuran 20 meter kali 10 meter dengan garis servis dan net tengah"
      >
        {/* Turf surface fill */}
        <rect x="20" y="20" width="380" height="180" rx="6" fill="#0D7D41" fillOpacity="0.08" />

        {/* Panoramic glass rear & corner walls */}
        <path
          data-draw-line
          d="M 20 80 L 20 20 L 96 20 M 20 140 L 20 200 L 96 200"
          stroke="#0B0F0D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />
        <path
          data-draw-line
          d="M 400 80 L 400 20 L 324 20 M 400 140 L 400 200 L 324 200"
          stroke="#0B0F0D"
          strokeWidth="3.2"
          strokeLinecap="round"
        />

        {/* Court outer perimeter */}
        <rect
          data-draw-line
          x="20"
          y="20"
          width="380"
          height="180"
          rx="4"
          stroke="#0D7D41"
          strokeWidth="1.8"
        />

        {/* Service lines (6.95m from center net on each side) */}
        <line data-draw-line x1="80" y1="20" x2="80" y2="200" stroke="#0D7D41" strokeWidth="1.5" />
        <line data-draw-line x1="340" y1="20" x2="340" y2="200" stroke="#0D7D41" strokeWidth="1.5" />

        {/* Center service line */}
        <line data-draw-line x1="80" y1="110" x2="340" y2="110" stroke="#0D7D41" strokeWidth="1.5" />

        {/* Center net */}
        <line
          data-draw-line
          x1="210"
          y1="14"
          x2="210"
          y2="206"
          stroke="#0B0F0D"
          strokeWidth="2.4"
          strokeDasharray="4 3"
        />

        {/* Net posts */}
        <circle cx="210" cy="14" r="3.5" fill="#0D7D41" />
        <circle cx="210" cy="206" r="3.5" fill="#0D7D41" />

        {/* Dimension labels */}
        <text
          x="210"
          y="216"
          textAnchor="middle"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9"
          fill="#525C56"
        >
          20.00 m
        </text>
        <text
          x="11"
          y="113"
          textAnchor="middle"
          fontFamily="'JetBrains Mono', monospace"
          fontSize="9"
          fill="#525C56"
          transform="rotate(-90 11 113)"
        >
          10.00 m
        </text>
      </svg>

      <figcaption className="mt-3 flex flex-wrap items-center justify-between gap-2 text-xs text-ink-muted">
        <span>Kaca panoramik belakang &amp; sudut untuk pandangan tanpa pilar</span>
        <span className="font-mono text-[11px] text-ink">Vibora · Bandeja</span>
      </figcaption>
    </figure>
  );
}
