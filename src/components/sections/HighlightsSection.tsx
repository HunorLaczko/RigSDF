import type { CSSProperties } from 'react';
import Image from 'next/image';

import { ScrollFrame } from '@/components/ui/ScrollFrame';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';
import { highlights, type HighlightSegment } from '@/content/site';
import { withBasePath } from '@/lib/basePath';

type FigureVariant = 'card' | 'band';

type FigureLayout = {
  readonly variant: FigureVariant;
  readonly frame: string;
};

type HighlightId = (typeof highlights)[number]['id'];
type HighlightEntry = (typeof highlights)[number];

// Three figures in reading order: the two portrait plates share the first row,
// and the landscape speed chart closes the section on a centred, slightly
// narrower measure. Keying by id instead of position makes a new entry in
// src/content/site.ts a compile error here until it declares its own frame.
const FIGURE_LAYOUT: Record<HighlightId, FigureLayout> = {
  'contact-fields': {
    variant: 'card',
    frame: 'aspect-[5/6]',
  },
  downstream: {
    variant: 'card',
    frame: 'aspect-[5/6]',
  },
  'fast-queries': {
    variant: 'band',
    frame: 'aspect-[1954/823]',
  },
};

function revealDelay(ms: number): CSSProperties {
  return { '--reveal-delay': `${ms}ms` } as CSSProperties;
}

// The band body is the leaf prose block the caption test measures, so it is
// marked here and only from the band branch; the two portrait cards keep their
// narrower ch measure.
function CardBody({
  segments,
  className,
  captionBlock = false,
}: {
  segments: readonly HighlightSegment[];
  className: string;
  captionBlock?: boolean;
}) {
  return (
    <p className={className} data-caption-block={captionBlock ? '' : undefined}>
      {segments.map((segment, index) =>
        segment.emphasis ? (
          <strong key={index} className="font-medium text-ink tabular-nums">
            {segment.text}
          </strong>
        ) : (
          segment.text
        ),
      )}
    </p>
  );
}

// Grid spans for the metric band. A band with an empty cell reads as a layout
// bug, so the five metrics tile every row they land in: three narrow items and
// two wide ones fill the six-column grid at md exactly, and the last item takes
// both columns of the two-column band at sm. The literals stay whole strings so
// Tailwind emits them.
const METRIC_SPANS = [
  'sm:col-span-1 md:col-span-2 lg:col-span-1',
  'sm:col-span-1 md:col-span-3 lg:col-span-1',
  'sm:col-span-2 md:col-span-3 lg:col-span-1',
] as const;

function metricSpan(index: number, count: number): string {
  if (index === count - 1) {
    return METRIC_SPANS[2];
  }

  return index >= count - 2 ? METRIC_SPANS[1] : METRIC_SPANS[0];
}

type HighlightFigureProps = {
  highlight: HighlightEntry;
  index: number;
};

function HighlightFigure({ highlight, index }: HighlightFigureProps) {
  const layout = FIGURE_LAYOUT[highlight.id];
  const ordinal = String(index + 1).padStart(2, '0');
  // The mount is the figures' own #ffffff paper, so `object-contain` leaves no
  // visible letterbox in either theme; cropping these composites would cut the
  // error maps and the chart axis labels, so they are fitted, never cropped.
  const plate = `relative ${layout.frame} overflow-hidden rounded-panel border border-line bg-white shadow-card`;

  if (layout.variant === 'band') {
    return (
      <figure className="reveal min-w-0 lg:col-span-12" style={revealDelay(index * 80)}>
        {/* The centring wrapper is the only lever on the chart's size: the
            ScrollFrame keeps its own full width, so the phone layout scrolls
            exactly as before and only lg caps the chart. */}
        <div className="mx-auto w-full lg:max-w-[1040px]">
          <ScrollFrame
            label="Poses per second as poses are batched"
            hint="Scroll sideways to see the whole chart."
            hintClassName="mt-2 text-small text-ink-muted"
            className="w-full overflow-x-auto overscroll-x-contain rounded-panel border border-line bg-white shadow-card"
          >
            {/* Below md the chart keeps a 40rem floor and scrolls sideways instead
                of shrinking its labels out of legibility. */}
            <div className={`relative ${layout.frame} min-w-[40rem] md:min-w-0`}>
              <Image
                src={withBasePath(highlight.media.src)}
                alt={highlight.media.alt}
                fill
                className="object-contain"
              />
            </div>
          </ScrollFrame>
        </div>
        <figcaption className="mt-4 lg:mt-5">
          <p
            aria-hidden="true"
            className="flex items-center gap-2.5 text-caption uppercase text-ink-muted"
          >
            <span className="h-px w-6 bg-accent" />
            <span className="tabular-nums">{ordinal}</span>
          </p>
          <div className="mt-3 grid gap-y-5 md:grid-cols-12 md:items-start md:gap-x-6 lg:gap-x-8">
            <h3 className="text-h3 text-ink md:col-span-5 lg:col-span-6">{highlight.title}</h3>
            <CardBody
              segments={highlight.body}
              captionBlock
              className="max-w-[52ch] text-body text-ink-muted md:col-span-7 md:max-w-none lg:col-span-6"
            />
            {highlight.metrics.length > 0 ? (
              <dl className="grid grid-cols-1 gap-4 border-t border-line pt-4 sm:grid-cols-2 sm:gap-x-5 md:col-span-12 md:grid-cols-6 md:gap-x-6 lg:grid-cols-5 lg:gap-x-8 lg:pt-5">
                {highlight.metrics.map((metric, metricIndex) => (
                  // The label pins to the top and the value to the bottom of the
                  // shared grid row, so the values sit on one baseline even when
                  // the labels wrap to different line counts.
                  <div
                    key={metric.label}
                    className={`flex min-w-0 flex-col justify-between ${metricSpan(
                      metricIndex,
                      highlight.metrics.length,
                    )}`}
                  >
                    <dt className="text-small text-ink-muted">{metric.label}</dt>
                    <dd className="mt-1 text-h3 tabular-nums text-ink">{metric.value}</dd>
                  </div>
                ))}
              </dl>
            ) : null}
          </div>
        </figcaption>
      </figure>
    );
  }

  return (
    <figure className="reveal min-w-0 lg:col-span-6" style={revealDelay(index * 80)}>
      <div className={`${plate} w-full max-w-[26rem] sm:max-w-[30rem] md:max-w-none`}>
        <Image
          src={withBasePath(highlight.media.src)}
          alt={highlight.media.alt}
          fill
          className="object-contain"
        />
      </div>
      <figcaption className="mt-4 lg:mt-5">
        <p
          aria-hidden="true"
          className="flex items-center gap-2.5 text-caption uppercase text-ink-muted"
        >
          <span className="h-px w-6 bg-accent" />
          <span className="tabular-nums">{ordinal}</span>
        </p>
        <div className="md:grid md:grid-cols-12 md:items-baseline md:gap-x-6 lg:block">
          <h3 className="mt-3 text-h3 text-ink md:col-span-4 md:mt-0 lg:mt-3">
            {highlight.title}
          </h3>
          <CardBody
            segments={highlight.body}
            className="mt-2 max-w-[44ch] text-body text-ink-muted md:col-span-8 md:mt-0 md:max-w-none lg:mt-2 lg:max-w-[44ch]"
          />
        </div>
      </figcaption>
    </figure>
  );
}

// Three figure-backed highlights: two portrait plates side by side, then one
// centred chart with its title, body and metric band, each with a numbered
// caption under its plate.
export function HighlightsSection() {
  return (
    <SectionShell id="highlights" className="pt-4 pb-12 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16">
      <SectionHeading id="highlights" title="Highlights" />
      <div className="mt-8 grid grid-cols-1 gap-y-10 sm:mt-10 sm:gap-y-12 lg:mt-12 lg:grid-cols-12 lg:gap-x-8 lg:gap-y-12 xl:gap-y-14">
        {highlights.map((highlight, index) => (
          <HighlightFigure key={highlight.id} highlight={highlight} index={index} />
        ))}
      </div>
    </SectionShell>
  );
}
