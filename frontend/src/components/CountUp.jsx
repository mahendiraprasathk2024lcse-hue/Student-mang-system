import React, { useEffect, useRef, useState } from 'react';

/**
 * Animated number counter that eases from 0 to `value`.
 */
export default function CountUp({ value, duration = 1200 }) {
  const [display, setDisplay] = useState(0);
  const raf = useRef(null);

  useEffect(() => {
    if (value === null || value === undefined) return;

    const start = performance.now();
    const from = 0;
    const to = value;

    const tick = (now) => {
      const elapsed = now - start;
      const progress = Math.min(elapsed / duration, 1);
      // ease-out cubic for a satisfying slowdown at the end
      const eased = 1 - Math.pow(1 - progress, 3);
      setDisplay(Math.round(from + (to - from) * eased));
      if (progress < 1) {
        raf.current = requestAnimationFrame(tick);
      }
    };

    raf.current = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf.current);
  }, [value, duration]);

  if (value === null || value === undefined) {
    return <span className="stat-value">&mdash;</span>;
  }

  return <span className="stat-value">{display}</span>;
}
