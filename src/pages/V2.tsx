import React, { useLayoutEffect, useRef, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Building2, Hammer, Repeat } from 'lucide-react';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { SplitText } from 'gsap/SplitText';

import { HeroSection } from '../components/HeroSection';
import { StrategyCardsSection } from '../components/StrategyCardsSection';

gsap.registerPlugin(ScrollTrigger, SplitText);

/*
  V2 preview — GSAP pass. Route /v2 only, not linked, not prerendered.

  The previous attempt added texture behind identical boxes and it read as
  wallpaper. This one changes the structure first: the hero is asymmetric
  instead of centred, and the three strategies become a pinned horizontal
  track instead of three equal cards in a row. Motion is doing work that the
  layout is set up for, rather than decorating a layout that was already flat.
*/

const strategies = [
  {
    index: '01',
    icon: Building2,
    title: 'Buy & Hold',
    lede: 'Know what each door actually earns.',
    description:
      'Per-property P&L, multi-entity tracking, and lender-ready reports for landlords and rental portfolio owners.',
    href: '/buy-and-hold',
  },
  {
    index: '02',
    icon: Hammer,
    title: 'Fix & Flip',
    lede: 'Know the real profit before you sell.',
    description:
      'Per-project cost tracking, rehab budgets, and true profit calculations on every flip.',
    href: '/fix-and-flip',
  },
  {
    index: '03',
    icon: Repeat,
    title: 'Wholesale',
    lede: 'Know which deals are worth repeating.',
    description:
      'Assignment fees, marketing ROI, and deal-by-deal profitability for high-volume wholesalers.',
    href: '/wholesale',
  },
];

function useReducedMotion() {
  const [reduced, setReduced] = useState(
    () =>
      typeof window !== 'undefined' &&
      window.matchMedia('(prefers-reduced-motion: reduce)').matches,
  );
  useLayoutEffect(() => {
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    const on = () => setReduced(mq.matches);
    mq.addEventListener('change', on);
    return () => mq.removeEventListener('change', on);
  }, []);
  return reduced;
}

function Label({ kind, note }: { kind: 'BEFORE' | 'AFTER'; note: string }) {
  const isAfter = kind === 'AFTER';
  return (
    <div
      className={
        'relative z-50 px-6 py-3 flex flex-wrap items-baseline gap-x-4 gap-y-1 ' +
        (isAfter ? 'bg-fern text-white' : 'bg-warm-900 text-cream')
      }
    >
      <span className="text-xs font-bold tracking-[0.2em] uppercase">{kind}</span>
      <span className="text-sm opacity-80">{note}</span>
    </div>
  );
}

/* ---------------- AFTER: hero ---------------- */
function HeroV2({ reduced }: { reduced: boolean }) {
  const scope = useRef<HTMLElement>(null);

  useLayoutEffect(() => {
    if (reduced || !scope.current) return;

    /*
      gsap.context() only auto-collects animations created synchronously inside
      its callback. SplitText has to wait for webfonts, so these are built in a
      promise callback and escape that collection. Under StrictMode's double
      mount that meant two timelines ran on the same nodes: the second from()
      captured the first one's mid-fade opacity as its end state and the eyebrow,
      sub and CTA stuck at ~15%.

      ctx.add() re-enters the context so the late animations are still owned by
      it and revert cleanly, and `cancelled` stops the discarded mount's
      callback from ever building a second set.
    */
    const ctx = gsap.context(() => {}, scope);
    let cancelled = false;

    const build = () => {
      if (cancelled) return;
      ctx.add(() => {
        const split = SplitText.create('[data-split]', {
          type: 'lines',
          mask: 'lines',
          linesClass: 'split-line',
          autoSplit: true,
        });

        const tl = gsap.timeline({ defaults: { ease: 'power4.out' } });

        tl.from(split.lines, {
          yPercent: 115,
          duration: 1.1,
          stagger: 0.12,
        })
          .from('[data-eyebrow]', { opacity: 0, y: 14, duration: 0.7 }, 0.15)
          .from('[data-sub]', { opacity: 0, y: 18, duration: 0.8 }, '-=0.55')
          .from('[data-cta]', { opacity: 0, y: 18, duration: 0.8 }, '-=0.6')
          .from('[data-rule]', { scaleY: 0, duration: 0.9, transformOrigin: 'top' }, '-=0.7');

        // Headline drifts up slightly as the section leaves. Cheap depth.
        gsap.to('[data-parallax]', {
          yPercent: -12,
          ease: 'none',
          scrollTrigger: {
            trigger: scope.current,
            start: 'top top',
            end: 'bottom top',
            scrub: true,
          },
        });
      });
    };

    // SplitText measures text, so it has to run after webfonts land or the line
    // boxes get computed against the fallback face and the mask clips wrong.
    if (document.fonts?.ready) document.fonts.ready.then(build);
    else build();

    return () => {
      cancelled = true;
      ctx.revert();
    };
  }, [reduced]);

  return (
    <section
      ref={scope}
      className="relative min-h-screen flex items-center bg-cream overflow-hidden"
    >
      <div className="absolute inset-0 bg-gradient-to-br from-fern-50/50 via-cream to-cream" />

      <div className="relative z-10 w-full max-w-7xl mx-auto px-6 lg:px-10 py-28">
        <div className="grid lg:grid-cols-12 gap-10 items-end">
          <div className="lg:col-span-9" data-parallax>
            <p
              data-eyebrow
              className="text-xs font-semibold tracking-[0.28em] uppercase text-fern mb-8"
            >
              Bookkeeping for Real Estate Investors
            </p>

            <h1
              data-split
              className="font-serif font-medium tracking-[-0.02em] text-warm-900 leading-[0.92] text-[clamp(2.75rem,8.5vw,7.5rem)]"
            >
              Know your numbers. Grow your portfolio.
            </h1>
          </div>

          <div className="lg:col-span-3 flex gap-6">
            <div data-rule className="hidden lg:block w-px bg-fern/30 self-stretch" />
            <div>
              <p data-sub className="text-base text-warm-600 leading-relaxed mb-8">
                Clean QuickBooks for every property, entity, and deal. So you always know
                your true cash flow and returns.
              </p>
              <div data-cta>
                <span className="inline-flex items-center gap-2 bg-fern text-white px-7 py-4 rounded-full text-sm font-medium cursor-default">
                  Book Your Free Portfolio Review
                  <ArrowRight className="w-4 h-4" />
                </span>
                <p className="text-xs text-warm-400 mt-4">
                  Free 30 minutes. No commitment. No judgment.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* ---------------- AFTER: pinned horizontal strategies ---------------- */
function StrategiesV2({ reduced }: { reduced: boolean }) {
  const scope = useRef<HTMLDivElement>(null);
  const track = useRef<HTMLDivElement>(null);

  useLayoutEffect(() => {
    if (reduced || !scope.current || !track.current) return;

    const ctx = gsap.context(() => {
      const el = track.current!;
      const distance = () => Math.max(0, el.scrollWidth - window.innerWidth);

      gsap.to(el, {
        x: () => -distance(),
        ease: 'none',
        scrollTrigger: {
          trigger: scope.current,
          pin: true,
          scrub: 1,
          start: 'top top',
          end: () => '+=' + distance(),
          invalidateOnRefresh: true,
        },
      });

      gsap.to('[data-progress]', {
        scaleX: 1,
        ease: 'none',
        transformOrigin: 'left',
        scrollTrigger: {
          trigger: scope.current,
          scrub: true,
          start: 'top top',
          end: () => '+=' + distance(),
          invalidateOnRefresh: true,
        },
      });
    }, scope);

    return () => ctx.revert();
  }, [reduced]);

  return (
    <div ref={scope} className="relative bg-forest overflow-hidden">
      <div className={reduced ? 'py-24' : 'h-screen flex flex-col justify-center'}>
        <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full mb-12">
          <p className="text-xs font-semibold tracking-[0.28em] uppercase text-accent mb-4">
            Your Strategy. Our Expertise.
          </p>
          <h2 className="text-4xl md:text-6xl font-serif font-medium tracking-tight text-white">
            Built for how you invest.
          </h2>
        </div>

        <div
          ref={track}
          className={
            reduced
              ? 'flex flex-col gap-8 max-w-7xl mx-auto px-6 lg:px-10 w-full'
              : 'flex gap-8 pl-6 lg:pl-10 will-change-transform'
          }
        >
          {strategies.map((s) => (
            <Link
              key={s.index}
              to={s.href}
              className={
                'group relative flex flex-col justify-between rounded-3xl border border-white/10 bg-forest-100/70 p-10 lg:p-14 transition-colors duration-500 hover:border-accent/50 hover:bg-forest-200/70 ' +
                (reduced ? 'w-full' : 'shrink-0 w-[78vw] md:w-[52vw] lg:w-[40vw] min-h-[52vh]')
              }
            >
              <div>
                <div className="flex items-center justify-between mb-10">
                  <s.icon className="w-9 h-9 text-fern-light" />
                  <span className="font-serif text-6xl lg:text-7xl text-white/10 group-hover:text-accent/40 transition-colors duration-500">
                    {s.index}
                  </span>
                </div>
                <h3 className="font-serif text-3xl lg:text-5xl font-medium text-white mb-5 leading-tight">
                  {s.title}
                </h3>
                <p className="text-fern-light text-lg lg:text-xl mb-5">{s.lede}</p>
                <p className="text-forest-400 leading-relaxed text-base lg:text-lg max-w-md">
                  {s.description}
                </p>
              </div>
              <span className="mt-10 inline-flex items-center gap-2 text-white font-medium group-hover:gap-4 transition-all duration-300">
                Learn more <ArrowRight className="w-4 h-4" />
              </span>
            </Link>
          ))}
        </div>

        {!reduced && (
          <div className="max-w-7xl mx-auto px-6 lg:px-10 w-full mt-12">
            <div className="h-px w-full bg-white/10">
              <div data-progress className="h-px bg-accent scale-x-0 origin-left w-full" />
            </div>
            <p className="text-xs tracking-[0.2em] uppercase text-forest-400 mt-4">
              Scroll to explore
            </p>
          </div>
        )}
      </div>
    </div>
  );
}

export default function V2() {
  const reduced = useReducedMotion();

  useLayoutEffect(() => {
    const t = setTimeout(() => ScrollTrigger.refresh(), 300);
    return () => clearTimeout(t);
  }, []);

  return (
    <>
      <div id="intro" className="bg-warm-900 text-cream px-6 py-10 text-center">
        <p className="text-xs font-bold tracking-[0.25em] uppercase text-accent mb-3">
          Internal preview — GSAP pass
        </p>
        <h1 className="text-3xl md:text-4xl font-serif font-medium mb-3">
          Structure first, motion second
        </h1>
        <p className="text-warm-300 max-w-2xl mx-auto">
          Scroll slowly. The hero headline reveals by line with SplitText. The strategy
          section pins and scrolls sideways instead of sitting as three equal boxes.
        </p>
      </div>

      <div id="before-hero">
        <Label kind="BEFORE" note="Hero today. Centred, symmetrical, everything the same weight." />
        <HeroSection />
      </div>

      <div id="after-hero">
        <Label kind="AFTER" note="Asymmetric 9/3 split. SplitText line reveal + scroll parallax." />
        <HeroV2 reduced={reduced} />
      </div>

      <div id="before-cards">
        <Label kind="BEFORE" note="Three equal cards in a row. The most default arrangement there is." />
        <StrategyCardsSection />
      </div>

      <div id="after-cards">
        <Label kind="AFTER" note="Pinned section, horizontal scroll track, oversized numerals." />
        <StrategiesV2 reduced={reduced} />
      </div>

      <div className="bg-warm-900 text-cream px-6 py-16 text-center">
        <p className="text-warm-300">End of preview.</p>
      </div>
    </>
  );
}
