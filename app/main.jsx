'use client';

import { useEffect, useRef } from 'react';

export default function Main({ children }) {
  const main = useRef(null);

  useEffect(() => {
    const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
    if (!motion.matches || !('IntersectionObserver' in window)) return;

    const rows = [...main.current.querySelectorAll('[data-reveal]')];
    // Leave anything already on screen untouched when the page hydrates.
    const pending = rows.filter(row => row.getBoundingClientRect().top >= window.innerHeight);
    if (!pending.length) return;

    const observer = new IntersectionObserver(entries => {
      let delay = 0;
      for (const entry of entries) {
        if (!entry.isIntersecting && entry.boundingClientRect.bottom > 0) continue;
        const row = entry.target;
        observer.unobserve(row);
        if (entry.isIntersecting) {
          row.style.setProperty('--delay', delay + 'ms');
          delay = Math.min(delay + 55, 165);
        }
        // A direct jump to a later anchor can skip an entire row.
        row.dataset.reveal = entry.isIntersecting ? 'shown' : '';
      }
    });

    function revealAll() {
      observer.disconnect();
      for (const row of pending) {
        row.dataset.reveal = '';
        row.style.removeProperty('--delay');
      }
    }

    for (const row of pending) {
      row.dataset.reveal = 'pending';
      observer.observe(row);
    }
    motion.addEventListener('change', revealAll);
    return () => {
      motion.removeEventListener('change', revealAll);
      revealAll();
    };
  }, []);

  return <main id="contenido" ref={main}>{children}</main>;
}
