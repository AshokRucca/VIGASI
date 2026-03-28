/**
 * AnimatedCounter.jsx
 * ─────────────────────────────────────────────────────────────────────────────
 * Counts from 0 up to `endValue` over `duration` ms.
 * Uses requestAnimationFrame for smooth 60fps animation.
 * Animation triggers ONLY when the element enters the viewport
 * (via IntersectionObserver) and runs exactly once.
 *
 * PROPS:
 *   endValue   number     — target number to count to  (e.g. 500)
 *   suffix     string     — suffix appended after number (e.g. '+' or '%')
 *   duration   number     — animation duration in ms   (default 1800)
 *   decimals   number     — decimal places to show     (default 0)
 *   className  string     — optional extra CSS class
 *
 * USAGE:
 *   <AnimatedCounter endValue={500} suffix="+" duration={1800} />
 *   <AnimatedCounter endValue={4.9} suffix="/5" decimals={1} />
 * ─────────────────────────────────────────────────────────────────────────────
 */

import React, { useState, useEffect, useRef } from 'react';
import useScrollReveal from '../useScrollReveal';
import './AnimatedCounter.css';

/**
 * @param {{
 *   endValue: number,
 *   suffix?: string,
 *   duration?: number,
 *   decimals?: number,
 *   className?: string
 * }} props
 */
const AnimatedCounter = ({
  endValue,
  suffix     = '',
  duration   = 1800,
  decimals   = 0,
  className  = '',
}) => {
  const [count, setCount] = useState(0);
  const [ref, visible] = useScrollReveal({ threshold: 0.5 });
  const hasAnimated = useRef(false);

  useEffect(() => {
    if (!visible || hasAnimated.current) return;
    hasAnimated.current = true;

    let startTime  = null;
    let rafId      = null;

    const animate = (timestamp) => {
      if (!startTime) startTime = timestamp;

      const elapsed   = timestamp - startTime;
      const progress  = Math.min(elapsed / duration, 1);

      // Ease-out: fast start, smooth landing
      const eased = progress === 1
        ? 1
        : 1 - Math.pow(2, -10 * progress);

      setCount(eased * endValue);

      if (progress < 1) {
        rafId = requestAnimationFrame(animate);
      } else {
        // Ensure we land exactly on the end value
        setCount(endValue);
      }
    };

    rafId = requestAnimationFrame(animate);

    return () => {
      if (rafId) cancelAnimationFrame(rafId);
    };
  }, [visible, endValue, duration]);

  return (
    <span
      ref={ref}
      className={`animated-counter ${className}`.trim()}
      aria-live="polite"
    >
      {count.toFixed(decimals)}{suffix}
    </span>
  );
};

export default AnimatedCounter;
