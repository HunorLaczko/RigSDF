import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';
import { abstract } from '@/content/site';

// Two-column read: the heading keeps the narrow left rail, while the
// author-approved abstract takes the wider column beside a hairline rule, so the
// text block and the figures below it carry comparable weight.
export function AbstractSection() {
  return (
    <SectionShell id="abstract" className="pt-6 pb-10 sm:pt-8 sm:pb-12 lg:pt-10 lg:pb-14">
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-6 xl:gap-x-8">
        <div className="lg:col-span-4">
          <SectionHeading id="abstract" title="Abstract" />
        </div>
        <div className="mt-6 lg:col-span-8 lg:col-start-5 lg:mt-0 lg:border-l lg:border-line lg:pl-6 xl:pl-8">
          <div className="max-w-[58ch] space-y-5 text-lead text-ink">
            {abstract.paragraphs.map((paragraph, index) => (
              <p key={index}>{paragraph}</p>
            ))}
          </div>
        </div>
      </div>
    </SectionShell>
  );
}
