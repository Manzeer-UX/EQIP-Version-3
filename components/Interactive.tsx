'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';
import { Arrow } from './Text';
import { clamp, cssVars } from '@/lib/utils';
import type { EstateScene, SceneTarget } from '@/lib/estateScene';

const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches;

/* ---------- WebGL background, driven by [data-scene] sections ---------- */
const KEYS = ['state', 'x', 'tilt', 'scale', 'opacity', 'scan'] as const;
const smoothstep = (a: number, b: number, v: number) => { const s = clamp((v - a) / (b - a)); return s * s * (3 - 2 * s); };

export function EstateCanvas() {
  const ref = useRef<HTMLCanvasElement>(null);
  useEffect(() => {
    const scenes = Array.from(document.querySelectorAll<HTMLElement>('[data-scene]')).map((el) => {
      const d = el.dataset;
      const desktop: SceneTarget = {
        state: parseFloat(d.scene ?? '0'), x: parseFloat(d.x ?? '0'), tilt: parseFloat(d.tilt ?? '0'),
        scale: parseFloat(d.scale ?? '1'), opacity: parseFloat(d.opacity ?? '1'), scan: parseFloat(d.scan ?? '0'),
      };
      const mobile: SceneTarget = {
        ...desktop,
        x: d.xMobile !== undefined ? parseFloat(d.xMobile) : 0.3 * desktop.x,
        opacity: d.opacityMobile !== undefined ? parseFloat(d.opacityMobile) : 0.7 * desktop.opacity,
      };
      return { el, desktop, mobile };
    });
    if (!scenes.length || !ref.current) return;

    const target = { ...scenes[0].desktop };
    const getTarget = () => {
      const mobile = window.innerWidth < 900, vh = window.innerHeight, mid = 0.5 * vh, band = 0.42 * vh;
      const pick = (s: (typeof scenes)[number]) => (mobile ? s.mobile : s.desktop);
      Object.assign(target, pick(scenes[0]));
      let prevBottom = scenes[0].el.getBoundingClientRect().bottom;
      for (let i = 1; i < scenes.length; i++) {
        const r = scenes[i].el.getBoundingClientRect(), edge = (prevBottom + r.top) / 2;
        const w = smoothstep(edge - band, edge + band, mid);
        if (w <= 0) break;
        const s = pick(scenes[i]);
        for (const k of KEYS) target[k] += (s[k] - target[k]) * w;
        prevBottom = r.bottom;
      }
      return target;
    };

    let scene: EstateScene | null = null, cancelled = false;
    const canvas = ref.current;
    import('@/lib/estateScene')
      .then(({ EstateScene: Scene }) => {
        if (cancelled) return;
        try { scene = new Scene(canvas, getTarget); }
        catch { document.documentElement.classList.add('no-webgl'); }
      })
      .catch(() => document.documentElement.classList.add('no-webgl'));
    return () => { cancelled = true; scene?.dispose(); };
  }, []);
  return <canvas id="gl" ref={ref} aria-hidden="true" />;
}

/* ---------- Tilt card (pillars) ---------- */
export function TiltCard({ children, delay = 0, className = '' }: { children: ReactNode; delay?: number; className?: string }) {
  const ref = useRef<HTMLElement>(null);
  return (
    <div className="pillar-wrap" data-reveal="" style={cssVars({ '--d': `${delay}ms` })}>
      <article
        ref={ref}
        className={`pillar ${className}`.trim()}
        onPointerMove={(e) => {
          if (e.pointerType !== 'mouse' || !ref.current) return;
          const el = ref.current, r = el.getBoundingClientRect();
          const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
          el.style.setProperty('--ry', `${(x - 0.5) * 12}deg`);
          el.style.setProperty('--rx', `${(0.5 - y) * 12}deg`);
          el.style.setProperty('--gx', `${100 * x}%`);
          el.style.setProperty('--gy', `${100 * y}%`);
        }}
        onPointerLeave={() => { ref.current?.style.setProperty('--rx', '0deg'); ref.current?.style.setProperty('--ry', '0deg'); }}
      >
        <div className="pillar__glow" aria-hidden="true" />
        {children}
      </article>
    </div>
  );
}

/* ---------- Sticky question with scrambled answer ---------- */
const LETTERS = 'abcdefghijklmnopqrstuvwxyz';
export function Question({ question, lead, answer, after, ...scene }: { question: string; lead: string; answer: string; after?: string } & Record<`data-${string}`, string>) {
  const ref = useRef<HTMLElement>(null);
  const answerRef = useRef<HTMLSpanElement>(null);
  useEffect(() => {
    const sec = ref.current, out = answerRef.current;
    if (!sec || !out) return;
    const words = Array.from(sec.querySelectorAll<HTMLElement>('.qw'));
    if (reducedMotion()) { words.forEach((w) => w.style.setProperty('--t', '1')); sec.classList.add('is-answered', 'is-static'); return; }
    let answered = false, scramble = 0, frame = 0;
    const paint = () => {
      frame = 0;
      const vh = window.innerHeight, r = sec.getBoundingClientRect();
      const p = clamp(-r.top / Math.max(1, r.height - vh));
      sec.style.setProperty('--p', p.toFixed(4));
      const t = clamp((0.55 * vh - r.top) / (1.1 * vh));
      words.forEach((w, k) => w.style.setProperty('--t', clamp((t - 0.13 * k) / 0.4).toFixed(3)));
      if (p > 0.52 && !answered) {
        answered = true; sec.classList.add('is-answered'); cancelAnimationFrame(scramble);
        const t0 = performance.now();
        const step = (now: number) => {
          const k = Math.min(1, (now - t0) / 1300), shown = Math.floor(k * answer.length);
          let s = '';
          for (let j = 0; j < answer.length; j++) {
            const c = answer[j];
            s += j < shown || c === ' ' || c === '.' || c === '’' ? c : LETTERS[Math.floor(Math.random() * 26)];
          }
          out.textContent = s;
          if (k < 1) scramble = requestAnimationFrame(step);
        };
        scramble = requestAnimationFrame(step);
      } else if (p < 0.4 && answered) { answered = false; sec.classList.remove('is-answered'); }
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(frame); cancelAnimationFrame(scramble); };
  }, [answer]);

  return (
    <section ref={ref} className="question" id="question" {...scene}>
      <div className="question__sticky">
        <div className="container question__inner">
          <h3 className="question__q" aria-label={question}>
            {question.split(' ').map((w, i) => <span key={i}><span className="qw" aria-hidden="true">{w}</span> </span>)}
          </h3>
          <p className="question__a">
            <span className="question__lead">{lead}</span>
            <span className="sr-only">{answer}</span>
            <span className="question__answer" ref={answerRef} aria-hidden="true">{answer}</span>
            {after && <span className="question__after">{after}</span>}
          </p>
        </div>
      </div>
    </section>
  );
}

/* ---------- Horizontal use-case track (pinned on desktop) ---------- */
export function HorizontalTrack({ head, children, ...rest }: { head: ReactNode; children: ReactNode; id?: string; className?: string } & Record<`data-${string}`, string>) {
  const secRef = useRef<HTMLElement>(null), trackRef = useRef<HTMLDivElement>(null), barRef = useRef<HTMLElement>(null);
  useEffect(() => {
    const sec = secRef.current, track = trackRef.current, bar = barRef.current;
    if (!sec || !track || !bar) return;
    const mq = matchMedia('(min-width: 900px)');
    const cards = Array.from(track.querySelectorAll('.usecase'));
    let dist = 0, frame = 0;
    const paint = () => {
      frame = 0;
      if (!dist) return;
      const p = clamp(-sec.getBoundingClientRect().top / dist);
      track.style.transform = `translate3d(${-p * dist}px,0,0)`;
      bar.style.transform = `scaleX(${p})`;
      const mid = 0.55 * window.innerWidth;
      cards.forEach((c) => { const b = c.getBoundingClientRect(); c.classList.toggle('is-active', b.left < mid && b.right > 0.6 * mid); });
    };
    const layout = () => {
      if (!mq.matches || reducedMotion()) { dist = 0; sec.style.height = ''; track.style.transform = ''; return; }
      dist = Math.max(0, track.scrollWidth - window.innerWidth);
      sec.style.height = `${window.innerHeight + dist}px`;
      paint();
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    layout();
    const ro = new ResizeObserver(layout);
    ro.observe(track);
    window.addEventListener('resize', layout);
    window.addEventListener('scroll', queue, { passive: true });
    return () => { ro.disconnect(); window.removeEventListener('resize', layout); window.removeEventListener('scroll', queue); cancelAnimationFrame(frame); };
  }, []);

  return (
    <section ref={secRef} {...rest}>
      <div className="where__sticky">
        {head}
        <div className="where__track" ref={trackRef}>{children}</div>
        <div className="container where__progress" aria-hidden="true"><i ref={barRef} /></div>
      </div>
    </section>
  );
}

/* ---------- Case study with auto-advancing steps ---------- */
export function Story({ kind, title, steps, href, linkLabel, delay = 0 }: {
  kind: string; title: string; steps: { label: string; text: string }[]; href: string; linkLabel: string; delay?: number;
}) {
  const ref = useRef<HTMLElement>(null);
  const [current, setCurrent] = useState(0);
  const [visible, setVisible] = useState(false);
  const [hover, setHover] = useState(false);
  const [auto, setAuto] = useState(true);

  useEffect(() => {
    if (reducedMotion()) setAuto(false);
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(([e]) => setVisible(e.isIntersecting), { threshold: 0.4 });
    io.observe(el);
    return () => io.disconnect();
  }, []);

  return (
    <article
      ref={ref}
      className={`story${auto ? '' : ' is-manual'}`}
      data-reveal=""
      style={cssVars({ '--play': auto && visible && !hover ? 'running' : 'paused', '--d': `${delay}ms` })}
      onPointerEnter={(e) => e.pointerType === 'mouse' && setHover(true)}
      onPointerLeave={() => setHover(false)}
    >
      <p className="story__kind">{kind}</p>
      <h3 className="story__title">{title}</h3>
      <div className="story__steps" role="tablist" aria-label={kind}>
        {steps.map((s, i) => (
          <button
            key={s.label}
            type="button"
            role="tab"
            aria-selected={i === current}
            className={`story__step${i === current ? ' is-active' : ''}${i < current ? ' is-done' : ''}`}
            onClick={() => setCurrent(i)}
          >
            <span>{s.label}</span>
            <b>
              <i
                key={i === current ? `on-${current}` : `off-${i}`}
                onAnimationEnd={i === current && auto ? () => setCurrent((c) => (c + 1) % steps.length) : undefined}
              />
            </b>
          </button>
        ))}
      </div>
      <div className="story__panels">
        {steps.map((s, i) => (
          <p key={s.label} role="tabpanel" className={`story__panel${i === current ? ' is-active' : ''}`} aria-hidden={i !== current}>{s.text}</p>
        ))}
      </div>
      <a className="link-arrow" href={href}><span>{linkLabel}</span><Arrow className="" /></a>
    </article>
  );
}

/* ---------- Evidence trail that fills as you scroll ---------- */
export function Trail({ points }: { points: string[] }) {
  const ref = useRef<HTMLOListElement>(null);
  useEffect(() => {
    const trail = ref.current;
    if (!trail) return;
    const items = Array.from(trail.querySelectorAll<HTMLElement>('.trail__item'));
    let frame = 0;
    const paint = () => {
      frame = 0;
      const line = 0.62 * window.innerHeight, r = trail.getBoundingClientRect();
      const f = items[0].getBoundingClientRect(), l = items[items.length - 1].getBoundingClientRect();
      const a = f.top + f.height / 2, b = l.top + l.height / 2;
      trail.style.setProperty('--fill', clamp((line - a) / (b - a)).toFixed(4));
      trail.style.setProperty('--line-top', `${a - r.top}px`);
      trail.style.setProperty('--line-bottom', `${r.bottom - b}px`);
      items.forEach((it) => { const x = it.getBoundingClientRect(); it.classList.toggle('is-on', x.top + x.height / 2 < line); });
    };
    const queue = () => { if (!frame) frame = requestAnimationFrame(paint); };
    paint();
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    return () => { window.removeEventListener('scroll', queue); window.removeEventListener('resize', queue); cancelAnimationFrame(frame); };
  }, []);

  return (
    <ol className="trail" ref={ref}>
      {points.map((p) => (
        <li className="trail__item" key={p}>
          <span className="trail__node" aria-hidden="true"><svg viewBox="0 0 16 16"><path d="M4 8.5l2.6 2.5L12 5.5" /></svg></span>
          <span className="trail__text">{p}</span>
        </li>
      ))}
    </ol>
  );
}
