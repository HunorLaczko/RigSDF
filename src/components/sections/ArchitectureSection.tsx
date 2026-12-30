import Image from 'next/image';

import { ScrollFrame } from '@/components/ui/ScrollFrame';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';
import { architecture } from '@/content/site';
import { withBasePath } from '@/lib/basePath';

// The pipeline plate gets its own section and the full content width, because it
// is the page's only 2.95:1 figure: a single plate reads better than a card.
// The three notes below it explain the same pipeline in words, in columns that
// line up with the plate's edges instead of trailing off after one paragraph.
export function ArchitectureSection() {
  return (
    <SectionShell id="architecture" className="pt-4 pb-12 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16">
      <SectionHeading
        id="architecture"
        title={architecture.title}
        lead={architecture.lead}
        split
      />
      <figure className="reveal mt-8 sm:mt-10 lg:mt-12">
        {/* The scroll frame below md only: 40rem is the readable floor for the diagram. */}
        <ScrollFrame
          label="RigSDF pipeline diagram"
          hint="Scroll sideways to see the whole diagram."
          hintClassName="mt-2 text-small text-ink-muted"
          className="w-full overflow-x-auto overscroll-x-contain rounded-panel border border-line bg-white shadow-card"
        >
          {/* The plate keeps the figure's own #ffffff paper, so `object-contain`
              leaves no visible matte in either theme. */}
          <div className="relative aspect-[2000/678] min-w-[40rem] md:min-w-0">
            <Image
              src={withBasePath(architecture.media.src)}
              alt={architecture.media.alt}
              fill
              className="object-contain"
            />
          </div>
        </ScrollFrame>
        <figcaption className="mt-6 border-t border-line pt-5 lg:mt-8 lg:pt-6">
          <ul role="list" className="grid gap-y-6 md:gap-y-7 lg:grid-cols-2 lg:gap-x-8 lg:gap-y-8 xl:grid-cols-3">
            {architecture.blocks.map((block) => (
              <li
                key={block.label}
                className="min-w-0 md:grid md:grid-cols-[12rem_minmax(0,1fr)] md:gap-x-6 lg:block"
              >
                <p className="text-caption uppercase text-ink-muted">{block.label}</p>
                <p
                  data-caption-block=""
                  className="mt-2 max-w-[52ch] text-small text-ink-muted md:mt-0 md:max-w-none lg:mt-2 lg:max-w-[58ch]"
                >
                  {block.body}
                </p>
              </li>
            ))}
          </ul>
        </figcaption>
      </figure>
    </SectionShell>
  );
}
