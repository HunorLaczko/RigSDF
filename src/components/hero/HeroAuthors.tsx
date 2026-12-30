import Image from 'next/image';

import type { AffiliationId } from '@/content/site';
import { authorAffiliationPhrase, authorMarkers, authors, affiliations } from '@/content/site';
import { withBasePath } from '@/lib/basePath';

// A centered citation-style author line. The items stay inline (not flex) so a
// wrapped line keeps each comma attached to the name it follows: only the name
// and its markers are unbreakable, and the separator keeps the wrap opportunity.
const AUTHOR_LIST = 'text-[0.9375rem] leading-[1.9] text-ink lg:text-[1.0625rem]';

// One settled column below 640px, then a single centered row: each mark keeps its
// own optical size, so the row reads as three peers rather than three widths.
const AFFILIATION_ROW =
  'flex flex-col items-center justify-center gap-y-5 sm:flex-row sm:flex-wrap sm:gap-x-9 sm:gap-y-5 lg:gap-x-11';

// Heights are set per mark and keyed by id: a wide wordmark needs more height to
// read at the same weight as the narrow crest, so they cannot share one size.
const MARK_SIZE: Record<AffiliationId, string> = {
  1: 'h-[42px] sm:h-[46px] lg:h-[52px]',
  2: 'h-9 sm:h-10 lg:h-11',
  3: 'h-[48px] sm:h-[52px] lg:h-[62px]',
};

// The two university marks are dark ink that would vanish on the dark canvas.
// UAB is a single green ink, so a white knock-out is a faithful reproduction.
// UB's crest is multi-coloured and a knock-out flattens it into a solid white
// plaque, so it is inverted with a 180-degree hue rotation instead: the near-black
// lettering lifts to light ink and the crest's heraldry stays readable. Google
// keeps its brand colours and is never filtered.
const MARK_THEME: Record<AffiliationId, string> = {
  1: 'dark:brightness-0 dark:invert',
  2: '',
  3: 'dark:invert dark:hue-rotate-180',
};

// `w-auto` is mandatory: next/image writes a width attribute, and without it the
// mark stretches to that intrinsic width instead of keeping its aspect ratio.
// `shrink-0` keeps the mark from letterboxing beside the number in the flex row.
const MARK_BASE = 'block w-auto shrink-0 max-w-full object-contain';

// The marker repeats the author superscript, so a reader can match a number to a
// mark. It is decorative: the alt text stays the credit's only accessible name.
// Proportional figures keep the ink-to-ink gap to the mark even across 1, 2 and 3.
const MARK_NUMBER =
  'shrink-0 text-[0.75rem] font-semibold leading-none text-accent sm:text-[0.8125rem] lg:text-[0.875rem]';

// Joins the three layers, skipping the empty theme entry so id 2 emits no gap.
function markClassName(id: AffiliationId): string {
  return [MARK_BASE, MARK_SIZE[id], MARK_THEME[id]].filter((entry) => entry !== '').join(' ');
}

export function HeroAuthors() {
  return (
    <ol role="list" aria-label="Authors" className={AUTHOR_LIST}>
      {authors.map((author, index) => (
        <li key={author.name} className="inline">
          <span className="whitespace-nowrap">
            {author.name}
            <sup
              aria-hidden="true"
              className="ml-0.5 align-super text-[0.6em] font-semibold leading-none text-accent"
            >
              {authorMarkers(author)}
            </sup>
            <span className="sr-only">, {authorAffiliationPhrase(author)}</span>
          </span>
          {index < authors.length - 1 ? (
            <span aria-hidden="true" className="text-ink-muted">
              ,{' '}
            </span>
          ) : null}
        </li>
      ))}
    </ol>
  );
}

type HeroAffiliationsProps = {
  className?: string;
};

// Logo-only credits: each mark sits directly on the canvas with no plate, and the
// alt text carries the institution name, so each credit is announced exactly once.
// The visible number in front of each mark is the key to the author superscripts.
export function HeroAffiliations({ className }: HeroAffiliationsProps) {
  return (
    <ul
      role="list"
      aria-label="Affiliations"
      className={`${AFFILIATION_ROW} ${className ?? ''}`}
    >
      {affiliations.map((affiliation) => (
        <li
          key={affiliation.id}
          className="flex items-center justify-center gap-x-2.5 sm:gap-x-3 lg:gap-x-3.5"
        >
          <span aria-hidden="true" data-affiliation-number={affiliation.id} className={MARK_NUMBER}>
            {affiliation.id}
          </span>
          <Image
            src={withBasePath(affiliation.logo.src)}
            alt={affiliation.logo.alt}
            width={affiliation.logo.width}
            height={affiliation.logo.height}
            loading="eager"
            className={markClassName(affiliation.id)}
          />
        </li>
      ))}
    </ul>
  );
}
