import type { CSSProperties } from 'react';
import type Lenis from 'lenis';

/** Clamp a value into [min, max] (default 0..1). */
export const clamp = (v: number, min = 0, max = 1) => Math.min(max, Math.max(min, v));

/** Typed helper for CSS custom properties in inline styles. */
export const cssVars = (vars: Record<string, string | number>) => vars as CSSProperties;

/* Shared Lenis instance (smooth scroll), set by PageEffects. */
let lenis: Lenis | null = null;
export const setLenis = (l: Lenis | null) => { lenis = l; };
export const getLenis = () => lenis;

/** Scroll to an in-page anchor ("#id" or "#top"), smoothly when Lenis is running. */
export function scrollToHash(hash: string) {
  const target: HTMLElement | number | null = hash === '#top' ? 0 : document.querySelector<HTMLElement>(hash);
  if (target === null) return;
  if (lenis) lenis.scrollTo(target, { duration: 1.6, force: true });
  else if (typeof target === 'number') window.scrollTo({ top: 0, behavior: 'smooth' });
  else target.scrollIntoView({ behavior: 'smooth' });
  history.replaceState(null, '', hash);
}
