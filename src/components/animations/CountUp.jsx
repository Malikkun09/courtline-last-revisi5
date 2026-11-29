import { useEffect, useRef, useState } from 'react';
import { animate, useInView, useReducedMotion } from 'motion/react';

export default function CountUp({
  end,
  duration = 1.2,
  suffix = '',
  prefix = '',
  decimals = 0,
  padZero = false,
  immediate = false,
  className = '',
}) {
  const ref = useRef(null);
  const isInView = useInView(ref, { once: true, amount: 'some' });
  const prefersReduced = useReducedMotion();
  const [value, setValue] = useState(prefersReduced ? end : 0);

  const shouldStart = immediate || isInView;

  useEffect(() => {
    if (!shouldStart) return undefined;
    if (prefersReduced) {
      setValue(end);
      return undefined;
    }

    const controls = animate(0, end, {
      duration,
      ease: [0.22, 1, 0.36, 1],
      onUpdate: (latest) => setValue(latest),
    });

    return () => controls.stop();
  }, [shouldStart, end, duration, prefersReduced]);

  const formatted = (() => {
    if (decimals > 0) return value.toFixed(decimals);
    const rounded = Math.round(value);
    if (padZero && rounded < 10) return `0${rounded}`;
    return rounded.toLocaleString('id-ID');
  })();

  return (
    <span ref={ref} className={`tabular-nums ${className}`}>
      {prefix}
      {formatted}
      {suffix}
    </span>
  );
}
