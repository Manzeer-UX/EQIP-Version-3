import { Fragment } from 'react';
import Nav from '@/components/Nav';
import PageEffects from '@/components/PageEffects';
import DemoModal from '@/components/DemoModal';
import { EstateCanvas, HorizontalTrack, Question, Story, TiltCard, Trail } from '@/components/Interactive';
import { Button, Eyebrow, Highlight, Split } from '@/components/Text';
import { ArtCapture, ArtCost, ArtDiscover, ArtEvolve, ArtHedge, ArtProtect, ArtSecurity } from '@/components/Art';
import { cssVars } from '@/lib/utils';
import {
  ABOUT, AGENTS, CAPABILITIES, CLOSING, CTA, EVIDENCE, FIELD, FOOTER, HERO, NAV_LINKS,
  PROBLEM, QUESTION, SEE, STRIP, TERMS, WHERE, WHY_AI,
} from '@/lib/content';

const pad = (n: number) => String(n).padStart(2, '0');
const PILLAR_ART = [ArtDiscover, ArtCapture, ArtProtect, ArtEvolve];
const TERM_ART = [ArtCost, ArtSecurity, ArtHedge];

export default function Home() {
  let capNo = 0;
  let agentNo = 0;

  return (
    <>
      <PageEffects />
      <DemoModal />

      <div className="loader" aria-hidden="true">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img className="loader__logo" src="/assets/eqip-logo.png" alt="" width={560} height={134} />
        <div className="loader__bar"><i /></div>
      </div>
      <EstateCanvas />
      <div className="vignette" aria-hidden="true" />

      <Nav />

      <main id="top">
        {/* ---------- Hero ---------- */}
        <section className="hero hero--v2" data-scene="0" data-x="0.44" data-tilt="0.12" data-scale="1" data-opacity="1" data-scan="1" data-x-mobile="0" data-opacity-mobile="0.5">
          <div className="container hero__inner">
            <p className="eyebrow" data-reveal="" style={cssVars({ '--d': '200ms' })}>
              <b className="qtail" aria-hidden="true" />{HERO.eyebrow}
            </p>
            <Split as="h1" className="display hero__title" text={HERO.title} />
            <div className="hero__body">
              <p className="lead" data-reveal="" style={cssVars({ '--d': '450ms' })}>{HERO.lead}</p>
              <div className="cta-row" data-reveal="" style={cssVars({ '--d': '600ms' })}>
                <Button href={CTA.href} magnetic>{CTA.label}</Button>
                <Button href={HERO.secondary.href} variant="ghost">{HERO.secondary.label}</Button>
              </div>
            </div>
          </div>
          <div className="hero__scroll" aria-hidden="true"><i /></div>
        </section>

        <Marquee />

        {/* ---------- 01 Problem ---------- */}
        <section className="problem" id="problem" data-scene="1" data-x="0" data-tilt="0.05" data-scale="1.05" data-opacity="0.55" data-scan="0">
          <div className="container">
            <Eyebrow idx="01">The problem</Eyebrow>
            <Split className="h2 problem__title" text={PROBLEM.title} />
            <Highlight className="highlight-text" text={PROBLEM.highlight} />

            <div className="define" data-reveal="">
              <p className="define__term"><span>ontology</span> <i>noun</i></p>
              <p className="define__text">{PROBLEM.definition} <strong>{PROBLEM.definitionEnd}</strong></p>
            </div>

            <div className="risks">
              {PROBLEM.risks.map((r, i) => (
                <article className="risk" data-reveal="" style={cssVars({ '--d': `${i * 110}ms` })} key={r.title}>
                  <span className="risk__idx">Risk {pad(i + 1)}</span>
                  <h3 className="risk__title">{r.title}</h3>
                  <p className="risk__text">{r.text}</p>
                </article>
              ))}
            </div>

            <div className="problem__bridge" data-reveal="">
              <svg className="trace" viewBox="0 0 120 120" aria-hidden="true"><path d="M16 6 H50 L90 46 V114" /><rect x="4" y="0" width="12" height="12" /></svg>
              <p>{PROBLEM.bridge}</p>
            </div>
          </div>
        </section>

        <Question {...QUESTION} data-scene="1" data-x="0" data-tilt="0" data-scale="1.3" data-opacity="0.32" data-scan="0" />

        {/* ---------- 02 What EQIP makes visible ---------- */}
        <section className="see" id="what-we-see" data-scene="2" data-x="0.5" data-tilt="0.5" data-scale="0.95" data-opacity="1" data-scan="0.4" data-x-mobile="0" data-opacity-mobile="0.45">
          <div className="container">
            <div className="see__head">
              <Eyebrow idx="02">What EQIP makes visible</Eyebrow>
              <Split className="h2" text={SEE.title} />
              <div className="see__copy">
                <p className="lead" data-reveal="">{SEE.lead}</p>
                <p className="body-muted" data-reveal="">{SEE.body}</p>
              </div>
            </div>
            <div className="pillars">
              {SEE.pillars.map((p, i) => {
                const Art = PILLAR_ART[i];
                return (
                  <TiltCard delay={i * 110} key={p.name}>
                    <Art />
                    <span className="pillar__idx">{pad(i + 1)} · {p.name}</span>
                    <h3 className="pillar__title">{p.title}</h3>
                    <p className="pillar__text">{p.text}</p>
                  </TiltCard>
                );
              })}
            </div>
          </div>
        </section>

        {/* ---------- 03 Why AI starts here ---------- */}
        <section className="why" id="why-ai" data-scene="2" data-x="-0.5" data-tilt="0.6" data-scale="1.05" data-opacity="0.5" data-scan="0.2" data-x-mobile="0" data-opacity-mobile="0.3">
          <div className="container">
            <div className="why__head">
              <Eyebrow idx="03">Why AI starts here</Eyebrow>
              <Split className="h2" text={WHY_AI.title} />
              <p className="lead" data-reveal="">{WHY_AI.lead}</p>
            </div>
            <ol className="reasons">
              {WHY_AI.reasons.map((r, i) => (
                <li className="reason" data-reveal="" style={cssVars({ '--d': `${i * 110}ms` })} key={r.title}>
                  <span className="reason__num" aria-hidden="true">{pad(i + 1)}</span>
                  <div className="reason__body">
                    <h3 className="reason__title">{r.title}</h3>
                    <p className="reason__text">{r.text}</p>
                  </div>
                </li>
              ))}
            </ol>
            <Split as="blockquote" className="pullquote" text={WHY_AI.quote} />
          </div>
        </section>

        {/* ---------- 04 Capabilities ---------- */}
        <section className="caps" id="capabilities" data-scene="2" data-x="-0.5" data-tilt="0.65" data-scale="1.05" data-opacity="0.4" data-scan="0" data-x-mobile="0" data-opacity-mobile="0.25">
          <div className="container">
            <div className="caps__head">
              <Eyebrow idx="04">The capabilities behind EQIP</Eyebrow>
              <Split className="h2" text={CAPABILITIES.title} />
              <p className="lead" data-reveal="">{CAPABILITIES.lead}</p>
            </div>
            <div className="caps__groups">
              {CAPABILITIES.groups.map((g, gi) => (
                <div className="caps__group" key={g.name}>
                  <h3 className="caps__label" data-reveal=""><span className="caps__label-idx">{pad(gi + 1)}</span>{g.name}</h3>
                  <ul className="caps__list">
                    {g.items.map((c, i) => (
                      <li className="cap" data-reveal="" style={cssVars({ '--d': `${i * 90}ms` })} key={c.title}>
                        <span className="cap__num" aria-hidden="true">{pad(++capNo)}</span>
                        <h4 className="cap__title">{c.title}</h4>
                        <p className="cap__text">{c.text}</p>
                      </li>
                    ))}
                  </ul>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* ---------- 05 AI agents ---------- */}
        <section className="agents" id="agents" data-scene="2" data-x="0" data-tilt="0.75" data-scale="1.15" data-opacity="0.3" data-scan="0" data-opacity-mobile="0.2">
          <div className="container">
            <div className="agents__head">
              <Eyebrow idx="05">Core intelligence modules</Eyebrow>
              <Split className="h2" text={AGENTS.title} />
              <p className="lead" data-reveal="">{AGENTS.lead}</p>
            </div>
            <div className="modules">
              {AGENTS.modules.map((m, i) => (
                <article className="module" data-reveal="" style={cssVars({ '--d': `${(i % 3) * 110}ms` })} key={m.title}>
                  <header className="module__head">
                    <div>
                      <p className="module__stage">{m.agents.length} agents · {m.stage}</p>
                      <h3 className="module__title">{m.title}</h3>
                    </div>
                    <span className="module__idx">{pad(i + 1)}</span>
                  </header>
                  <p className="module__tag">{m.tag}</p>
                  <ol className="module__list">
                    {m.agents.map((a) => (
                      <li className="agent" key={a}><span className="agent__num" aria-hidden="true">{pad(++agentNo)}</span>{a}</li>
                    ))}
                  </ol>
                </article>
              ))}
            </div>
            <div className="agents__close">
              <Highlight className="highlight-text" text={AGENTS.close} />
              <p className="lead" data-reveal="">{AGENTS.support}</p>
            </div>
          </div>
        </section>

        <Marquee />

        {/* ---------- 06 Your AI, on your terms ---------- */}
        <section className="terms" id="cost-security" data-scene="3" data-x="0.5" data-tilt="0.42" data-scale="1.1" data-opacity="0.55" data-scan="0" data-x-mobile="0" data-opacity-mobile="0.3">
          <div className="container">
            <div className="terms__head">
              <Eyebrow idx="06">{TERMS.eyebrow}</Eyebrow>
              <Split className="h2" text={TERMS.title} />
              <p className="lead" data-reveal="">{TERMS.lead}</p>
            </div>
            <div className="term-grid">
              {TERMS.cards.map((c, i) => {
                const Art = TERM_ART[i];
                return (
                  <TiltCard delay={i * 110} className="term" key={c.label}>
                    <Art />
                    <span className="pillar__idx">{pad(i + 1)} · {c.label}</span>
                    <h3 className="pillar__title">{c.title}</h3>
                    <p className="pillar__text">{c.text}</p>
                  </TiltCard>
                );
              })}
            </div>
            <Split as="blockquote" className="pullquote" text={TERMS.quote} />
            <p className="terms__close" data-reveal="">{TERMS.close} <strong>{TERMS.closeEnd}</strong></p>
          </div>
        </section>

        {/* ---------- 07 Where it matters ---------- */}
        <HorizontalTrack
          className="where" id="where-it-matters"
          data-scene="2" data-x="0" data-tilt="0.85" data-scale="1.25" data-opacity="0.55" data-scan="0"
          head={
            <div className="container where__head">
              <Eyebrow idx="07">Where it matters most</Eyebrow>
              <Split className="h2" text={WHERE.title} />
              <p className="lead where__lead" data-reveal="">{WHERE.lead}</p>
            </div>
          }
        >
          {WHERE.cases.map((c, i) => (
            <article className="usecase" key={c.title}>
              <div className="usecase__top" aria-hidden="true"><b className="qtail" /><span className="usecase__trace" /></div>
              <div className="usecase__num" aria-hidden="true">{pad(i + 1)}</div>
              <div className="usecase__body">
                <p className="usecase__label">{c.label}</p>
                <h3 className="usecase__title">{c.title}</h3>
                <p className="usecase__text">{c.text}</p>
              </div>
            </article>
          ))}
        </HorizontalTrack>

        {/* ---------- 08 Evidence ---------- */}
        <section className="evidence" id="evidence" data-scene="2" data-x="0" data-tilt="0.5" data-scale="1" data-opacity="0" data-scan="0">
          <div className="container evidence__grid">
            <div className="evidence__intro">
              <Eyebrow idx="08" dark>{EVIDENCE.eyebrow}</Eyebrow>
              <Split className="h2" text={EVIDENCE.title} />
              <p className="evidence__copy" data-reveal="">{EVIDENCE.body}</p>
              <p className="evidence__kicker" data-reveal="">{EVIDENCE.kicker}</p>
            </div>
            <Trail points={EVIDENCE.points} />
          </div>
        </section>

        {/* ---------- 09 About ---------- */}
        <section className="about" id="about" data-scene="0" data-x="-0.55" data-tilt="0.2" data-scale="0.8" data-opacity="0.5" data-scan="0.3" data-x-mobile="0" data-opacity-mobile="0.3">
          <div className="container">
            <div className="about__grid">
              <div className="about__copy">
                <Eyebrow idx="09">Built on experience</Eyebrow>
                <Split className="h2" text={ABOUT.title} />
                <p className="lead" data-reveal="">{ABOUT.lead}</p>
              </div>
              <div className="strata" data-reveal="">
                {ABOUT.themes.map((t, k) => (
                  <div className="stratum" style={cssVars({ '--k': k })} key={t.title}>
                    <div className="stratum__plate"><i /></div>
                    <span className="stratum__label"><span><b>{t.title}</b><small>{t.text}</small></span></span>
                  </div>
                ))}
              </div>
            </div>
            <div className="about__foot">
              <Highlight className="about__statement" text={ABOUT.statement} />
              <p className="body-muted" data-reveal="">{ABOUT.aside}</p>
            </div>
          </div>
        </section>

        {/* ---------- 10 Field ---------- */}
        <section className="field" id="field" data-scene="2" data-x="0" data-tilt="1.1" data-scale="1.5" data-opacity="0.35" data-scan="0">
          <div className="container">
            <div className="field__head">
              <Eyebrow idx="10">Evidence from the field</Eyebrow>
              <Split className="h2" text={FIELD.title} />
            </div>
            <div className="stories">
              {FIELD.stories.map((s, i) => (
                <Story key={s.kind} {...s} href={CTA.href} linkLabel={FIELD.linkLabel} delay={i * 140} />
              ))}
            </div>
          </div>
        </section>

        {/* ---------- Closing ---------- */}
        <section className="closing" id="contact" data-scene="3" data-x="0" data-tilt="0.42" data-scale="1.35" data-opacity="0.9" data-scan="0" data-opacity-mobile="0.5">
          <div className="container closing__inner">
            <Eyebrow>{CLOSING.eyebrow}</Eyebrow>
            <Split className="closing__title" text={CLOSING.title} />
            <p className="lead closing__lead" data-reveal="">{CLOSING.lead}</p>
            <div className="cta-row cta-row--center" data-reveal="">
              <Button href={CTA.href} size="lg" magnetic>{CTA.label}</Button>
              <Button href={CLOSING.secondary.href} variant="ghost" size="lg">{CLOSING.secondary.label}</Button>
            </div>
          </div>
        </section>
      </main>

      <footer className="footer" data-scene="3" data-x="0" data-tilt="1.25" data-scale="1.8" data-opacity="0.3" data-scan="0">
        <div className="container footer__grid">
          <div className="footer__brand">
            <a className="footer__logo" href="#top" aria-label="EQIP - back to top">
              {/* eslint-disable-next-line @next/next/no-img-element */}
              <img src="/assets/eqip-logo.png" alt="EQIP" width={560} height={134} loading="lazy" />
            </a>
            <p className="footer__tag"><b className="qtail" aria-hidden="true" />{FOOTER.tag}</p>
          </div>
          <p className="footer__line">{FOOTER.line}</p>
          <nav className="footer__nav" aria-label="Footer">
            {NAV_LINKS.map((l) => <a key={l.href} href={l.href}>{l.label}</a>)}
            <a href={CTA.href}>{CTA.label}</a>
          </nav>
        </div>
      </footer>
    </>
  );
}

/** Scrolling keyword strip (v1 marquee), used after the hero and after the Agents section. */
function Marquee() {
  return (
    <div className="marquee">
      <p className="sr-only">{STRIP.map((s) => s.text).join(', ')}</p>
      <div className="marquee__track" aria-hidden="true">
        {[0, 1, 2, 3].map((copy) => (
          <Fragment key={copy}>
            {STRIP.map((s) => (
              <span className="marquee__item" key={`${copy}-${s.text}`}>
                <span className={s.accent ? 'is-accent' : undefined}>{s.text}</span>
                <b className="qtail" />
              </span>
            ))}
          </Fragment>
        ))}
      </div>
    </div>
  );
}
