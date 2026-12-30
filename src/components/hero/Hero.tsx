import type { CSSProperties } from 'react';

import { HeroArxivButton } from '@/components/hero/HeroArxivButton';
import { HeroCodeLink } from '@/components/hero/HeroCodeLink';
import { HeroAffiliations, HeroAuthors } from '@/components/hero/HeroAuthors';
import { title } from '@/content/site';

function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties;
}

// The site hero: one centered masthead. The title, the author line, the
// affiliation credits and the action row share a center axis, so the fold reads
// as a title page instead of a split layout.
export function Hero() {
  return (
    <section
      aria-labelledby="hero-heading"
      className="relative isolate pb-8 pt-10 sm:pb-10 sm:pt-14 lg:pb-12 lg:pt-16"
    >
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[22rem] bg-[radial-gradient(58%_60%_at_50%_0%,var(--amber-wash),transparent_72%)] sm:h-[26rem]"
      />
      <div className="mx-auto w-full max-w-page px-gutter">
        <div className="mx-auto max-w-[52rem] text-center">
          <h1 id="hero-heading" className="reveal font-display text-ink">
            <span className="block text-[clamp(1.75rem,1.05rem_+_2.6vw,3.25rem)] font-semibold leading-[0.95] tracking-[-0.04em] text-accent">
              {title.lead}
            </span>{' '}
            <span className="mx-auto mt-3 block max-w-[34ch] text-[clamp(1.3125rem,1rem_+_1.2vw,2rem)] font-semibold leading-[1.14] tracking-[-0.015em]">
              {title.rest}
            </span>
          </h1>

          <div className="reveal mt-7 sm:mt-8" style={revealDelay(60)}>
            <HeroAuthors />
            <HeroAffiliations className="mt-6 sm:mt-7 lg:mt-8" />
          </div>

          <div
            data-hero-actions=""
            className="reveal mt-8 flex flex-wrap items-center justify-center gap-3 sm:mt-9"
            style={revealDelay(120)}
          >
            <HeroArxivButton />
            <HeroCodeLink />
          </div>
        </div>
      </div>
    </section>
  );
}
