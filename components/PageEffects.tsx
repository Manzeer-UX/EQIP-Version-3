'use client';

import { useEffect } from 'react';
import Lenis from 'lenis';
import { clamp, scrollToHash, setLenis } from '@/lib/utils';

/** Page-wide behaviour: smooth scroll, loader, reveals, word highlights, magnetic buttons. */
export default function PageEffects() {
  useEffect(() => {
    const root = document.documentElement;
    const reduced = matchMedia('(prefers-reduced-motion: reduce)').matches;
    const cleanup: (() => void)[] = [];

    if (!reduced) {
      const lenis = new Lenis({ autoRaf: true, lerp: 0.095, smoothWheel: true });
      setLenis(lenis);
      cleanup.push(() => { lenis.destroy(); setLenis(null); });
    }

    // Loader: lift once fonts are ready (or after a timeout)
    let loadTimer = 0;
    Promise.race([document.fonts?.ready ?? Promise.resolve(), new Promise((r) => setTimeout(r, 2200))]).then(() => {
      loadTimer = window.setTimeout(() => root.classList.add('is-loaded'), reduced ? 0 : 650);
    });
    cleanup.push(() => clearTimeout(loadTimer));

    // In-page anchors
    const onClick = (e: MouseEvent) => {
      if (e.defaultPrevented) return; // e.g. #demo, handled by DemoModal
      const a = (e.target as Element | null)?.closest?.('a[href^="#"]');
      if (!a) return;
      const href = a.getAttribute('href') ?? '#';
      e.preventDefault();
      if (href.length > 1) scrollToHash(href);
    };
    document.addEventListener('click', onClick);
    cleanup.push(() => document.removeEventListener('click', onClick));

    // Reveal on enter
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add('is-in'); io.unobserve(e.target); } }),
      { rootMargin: '0px 0px -8% 0px', threshold: 0.12 },
    );
    document.querySelectorAll('[data-reveal],[data-split]').forEach((el) => io.observe(el));
    cleanup.push(() => io.disconnect());

    // Word highlight
    const blocks = Array.from(document.querySelectorAll<HTMLElement>('[data-highlight]')).map((el) => ({
      el, words: Array.from(el.querySelectorAll('.hw')), n: -1,
    }));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight;
      for (const b of blocks) {
        const r = b.el.getBoundingClientRect();
        const n = Math.round((reduced ? 1 : clamp((0.86 * vh - r.top) / (r.height + 0.34 * vh))) * b.words.length);
        if (n !== b.n) { b.words.forEach((w, k) => w.classList.toggle('on', k < n)); b.n = n; }
      }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    cleanup.push(() => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(frame); });

    // Magnetic buttons
    if (matchMedia('(pointer: fine)').matches && !reduced) {
      document.querySelectorAll<HTMLElement>('[data-magnetic]').forEach((el) => {
        const move = (e: PointerEvent) => {
          const r = el.getBoundingClientRect();
          el.style.setProperty('--mx', `${0.22 * (e.clientX - (r.left + r.width / 2))}px`);
          el.style.setProperty('--my', `${0.3 * (e.clientY - (r.top + r.height / 2))}px`);
        };
        const leave = () => { el.style.setProperty('--mx', '0px'); el.style.setProperty('--my', '0px'); };
        el.addEventListener('pointermove', move);
        el.addEventListener('pointerleave', leave);
        cleanup.push(() => { el.removeEventListener('pointermove', move); el.removeEventListener('pointerleave', leave); });
      });
    }

    return () => cleanup.forEach((fn) => fn());
  }, []);

  return null;
}
