/**
 * Official Courtline wordmark faithfully reflecting the physical venue signage
 * ("court" + green "line." with signature underline bar beneath "line.").
 *
 * Automatically maintains sharp contrast on both dark and light backgrounds.
 */
export default function CourtlineLogo({
  variant = 'on-dark',
  className = 'h-7 w-auto',
  showSubtitle = false,
}) {
  const courtFill = variant === 'on-dark' ? '#FAF9F5' : '#121614';
  const lineFill = variant === 'on-dark' ? '#16C167' : '#0D8A47';

  return (
    <span className="inline-flex flex-col items-start leading-none select-none">
      <svg
        viewBox="0 0 218 46"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={className}
        role="img"
        aria-label="Courtline"
      >
        <text
          x="0"
          y="33"
          fontFamily="'Plus Jakarta Sans', system-ui, sans-serif"
          fontWeight="800"
          fontSize="37"
          letterSpacing="-1.4"
        >
          <tspan fill={courtFill}>court</tspan>
          <tspan fill={lineFill}>line.</tspan>
        </text>
        <rect x="96" y="40" width="90" height="3.2" rx="1.6" fill={lineFill} />
      </svg>
      {showSubtitle && (
        <span
          className={`mt-1 font-mono text-[9px] uppercase tracking-[0.26em] ${
            variant === 'on-dark' ? 'text-ivory-100/55' : 'text-ink-muted'
          }`}
        >
          Padel Club · Cimahi
        </span>
      )}
    </span>
  );
}
