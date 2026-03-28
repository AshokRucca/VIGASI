/*
  useScrollReveal.js
 ─────────────────────────────────────────────────────────────────────────────
 Custom React hook — triggers a visible flag once an element scrolls
 into the viewport. Used to animate cards, titles, and sections on scroll.
 
 HOW IT WORKS:
    1. Attach the returned `ref` to any DOM element.
    2. `visible` flips to `true` once the element enters the viewport.
    3. The observer disconnects after first trigger (animate once, not repeat).
 
 USAGE:
    const [ref, visible] = useScrollReveal({ threshold: 0.1 });
    <div ref={ref} style={{ opacity: visible ? 1 : 0 }}>...</div>
 
 OPTIONS:
    threshold   (0–1)  — how much of the element must be visible. Default 0.12
    rootMargin  string — offset from viewport edge. Default '0px'
 ─────────────────────────────────────────────────────────────────────────────
 */

import { useRef, useState, useEffect } from 'react';

/**
 * @param {Object} options
 * @param {number} [options.threshold=0.12] - Intersection ratio to trigger visibility
 * @param {string} [options.rootMargin='0px'] - Margin around root viewport
 * @returns {[React.RefObject, boolean]} [ref, visible]
 */
function useScrollReveal(options = {}) {
  const ref = useRef(null);
  const [visible, setVisible] = useState(false);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        // Once visible, stay visible — disconnect so it doesn't toggle back
        if (entry.isIntersecting) {
          setVisible(true);
          observer.disconnect();
        }
      },
      {
        threshold:  options.threshold  ?? 0.12,
        rootMargin: options.rootMargin ?? '0px',
      }
    );

    observer.observe(el);
    return () => observer.disconnect();
  }, []);

  return [ref, visible];
}

export default useScrollReveal;