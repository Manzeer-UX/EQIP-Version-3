'use client';

import { useEffect, useState } from 'react';
import { Arrow, Button } from './Text';
import { getLenis } from '@/lib/utils';
import { NAV_LINKS, CTA } from '@/lib/content';

export default function Nav() {
  const [scrolled, setScrolled] = useState(false);
  const [hidden, setHidden] = useState(false);
  const [open, setOpen] = useState(false);
  const [active, setActive] = useState<string | null>(null);

  useEffect(() => {
    let last = window.scrollY;
    const onScroll = () => {
      const y = window.scrollY;
      setScrolled(y > 30);
      if (y > last + 4 && y > 520) setHidden(true);
      else if (y < last - 4) setHidden(false);
      last = y;
    };
    onScroll();
    window.addEventListener('scroll', onScroll, { passive: true });
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  useEffect(() => {
    const targets = NAV_LINKS.map((l) => document.getElementById(l.href.slice(1))).filter((el): el is HTMLElement => !!el);
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => {
        const id = e.target.id;
        if (e.isIntersecting) setActive(id);
        else setActive((cur) => (cur === id ? null : cur));
      }),
      { rootMargin: '-48% 0px -48% 0px' },
    );
    targets.forEach((t) => io.observe(t));
    return () => io.disconnect();
  }, []);

  useEffect(() => {
    document.documentElement.classList.toggle('menu-open', open);
    const lenis = getLenis();
    if (open) lenis?.stop(); else lenis?.start();
  }, [open]);

  const cls = ['nav', scrolled && 'is-scrolled', hidden && !open && 'is-hidden'].filter(Boolean).join(' ');
  const isActive = (href: string) => (active === href.slice(1) ? 'is-active' : undefined);

  return (
    <>
      <header className={cls}>
        <div className="nav__inner">
          <a className="nav__logo" href="#top" aria-label="EQIP - home">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img src="/assets/eqip-logo.png" alt="EQIP" width={560} height={134} />
          </a>
          <nav className="nav__links" aria-label="Primary">
            {NAV_LINKS.map((l) => (
              <a key={l.href} href={l.href} className={isActive(l.href)}>{l.label}</a>
            ))}
          </nav>
          <Button href={CTA.href} size="sm" magnetic className="nav__cta">{CTA.label}</Button>
          <button className="nav__toggle" type="button" aria-label="Menu" aria-expanded={open} aria-controls="mobile-menu" onClick={() => setOpen((o) => !o)}>
            <span /><span />
          </button>
        </div>
      </header>

      <div className="mobile-menu" id="mobile-menu" aria-hidden={!open}>
        <div className="mobile-menu__glow" aria-hidden="true" />
        <p className="mobile-menu__eyebrow" style={{ transitionDelay: open ? '120ms' : '0ms' }}>
          <b className="qtail" aria-hidden="true" />Navigate
        </p>
        <nav className="mobile-menu__links" aria-label="Mobile">
          {NAV_LINKS.map((l, i) => (
            <a
              key={l.href}
              href={l.href}
              className={isActive(l.href)}
              style={{ transitionDelay: open ? `${180 + 55 * i}ms` : '0ms' }}
              tabIndex={open ? 0 : -1}
              onClick={() => setOpen(false)}
            >
              <span className="mobile-menu__idx">{String(i + 1).padStart(2, '0')}</span>
              <span className="mobile-menu__label">{l.label}</span>
              <Arrow className="mobile-menu__arrow" />
            </a>
          ))}
        </nav>
        <div className="mobile-menu__foot" style={{ transitionDelay: open ? `${200 + 55 * NAV_LINKS.length}ms` : '0ms' }}>
          <Button href={CTA.href} size="lg" className="mobile-menu__cta" tabIndex={open ? 0 : -1} onClick={() => setOpen(false)}>{CTA.label}</Button>
          <p className="mobile-menu__note">Know what your systems know</p>
        </div>
      </div>
    </>
  );
}
