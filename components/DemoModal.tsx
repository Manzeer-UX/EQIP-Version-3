'use client';

import { useCallback, useEffect, useRef, useState } from 'react';
import { DEMO } from '@/lib/content';

type Status = 'idle' | 'sending' | 'sent' | 'error';

/**
 * "Request a Demo" popup. Any link to `#demo` (every Talk to an Expert CTA) opens it.
 * Uses the native <dialog> for focus trapping, Esc to close and the top layer.
 */
export default function DemoModal() {
  const ref = useRef<HTMLDialogElement>(null);
  const formRef = useRef<HTMLFormElement>(null);
  const [status, setStatus] = useState<Status>('idle');
  const [error, setError] = useState('');

  const open = useCallback(() => {
    const d = ref.current;
    if (!d || d.open) return;
    setStatus((s) => (s === 'sent' ? 'idle' : s));
    setError('');
    document.documentElement.classList.add('modal-open');
    d.showModal();
    requestAnimationFrame(() => d.classList.add('is-open'));
  }, []);

  const close = useCallback(() => {
    const d = ref.current;
    if (!d || !d.open) return;
    d.classList.remove('is-open');
    window.setTimeout(() => d.close(), 260);
  }, []);

  useEffect(() => {
    const onClick = (e: MouseEvent) => {
      const a = (e.target as Element | null)?.closest?.('a[href="#demo"]');
      if (!a) return;
      e.preventDefault(); // PageEffects skips prevented clicks, so the page doesn't scroll
      open();
    };
    document.addEventListener('click', onClick, true);
    if (location.hash === '#demo') open();
    return () => document.removeEventListener('click', onClick, true);
  }, [open]);

  async function onSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setStatus('sending');
    setError('');
    try {
      const body = Object.fromEntries(new FormData(e.currentTarget));
      const res = await fetch('/api/demo', { method: 'POST', headers: { 'Content-Type': 'application/json' }, body: JSON.stringify(body) });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || DEMO.errorText);
      formRef.current?.reset();
      setStatus('sent');
    } catch (err) {
      setError(err instanceof Error ? err.message : DEMO.errorText);
      setStatus('error');
    }
  }

  return (
    <dialog
      ref={ref}
      className="demo"
      aria-labelledby="demo-title"
      aria-describedby="demo-sub"
      data-lenis-prevent=""
      onClose={() => document.documentElement.classList.remove('modal-open')}
      onCancel={(e) => { e.preventDefault(); close(); }}
      onClick={(e) => { if (e.target === e.currentTarget) close(); }}
    >
      <div className="demo__panel">
        <header className="demo__head">
          <div>
            <h2 id="demo-title" className="demo__title">{DEMO.title}</h2>
            <p id="demo-sub" className="demo__sub">{DEMO.subtitle}</p>
          </div>
          <button type="button" className="demo__close" onClick={close} aria-label="Close">
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M7 7l10 10M17 7L7 17" /></svg>
          </button>
        </header>

        {status === 'sent' ? (
          <div className="demo__done" role="status">
            <span className="demo__tick" aria-hidden="true">
              <svg viewBox="0 0 24 24"><path d="M5 12.5l4.5 4.5L19 7.5" /></svg>
            </span>
            <h3>{DEMO.successTitle}</h3>
            <p>{DEMO.successText}</p>
            <button type="button" className="demo__submit" onClick={close}>Close</button>
          </div>
        ) : (
          <form ref={formRef} className="demo__form" onSubmit={onSubmit}>
            <label className="demo__field">
              <span>Full Name</span>
              <input name="name" type="text" autoComplete="name" required maxLength={120} />
            </label>
            <label className="demo__field">
              <span>Work Email</span>
              <input name="email" type="email" autoComplete="email" required maxLength={200} />
            </label>
            <label className="demo__field">
              <span>Company Name</span>
              <input name="company" type="text" autoComplete="organization" required maxLength={160} />
            </label>
            <label className="demo__field">
              <span>Phone Number</span>
              <input name="phone" type="tel" autoComplete="tel" placeholder="+1 555 123 4567" maxLength={40} />
            </label>
            <label className="demo__field">
              <span>Message / Requirement</span>
              <textarea name="message" rows={4} maxLength={4000} />
            </label>
            {/* Honeypot: hidden from people, filled in by bots */}
            <input className="demo__hp" name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" />

            {error && <p className="demo__error" role="alert">{error}</p>}

            <button type="submit" className="demo__submit" disabled={status === 'sending'}>
              <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M21 3L10 14M21 3l-7 18-4-7-7-4 18-7z" /></svg>
              {status === 'sending' ? 'Sending…' : 'Submit'}
            </button>
          </form>
        )}
      </div>
    </dialog>
  );
}
