import { CopyButton } from '@/components/ui/CopyButton';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';
import { citation, citationIntro } from '@/content/site';

// The copy control is the only client code here; the entry itself is static text,
// so it stays readable without JavaScript.
export function Citation() {
  return (
    <SectionShell id="citation" className="pt-4 pb-12 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16">
      <SectionHeading id="citation" title="Citation" lead={citationIntro} split />
      <div className="mt-6 rounded-panel border border-line bg-surface shadow-card md:mt-10">
        <div className="flex items-center justify-between gap-3 border-b border-line p-4 sm:p-6">
          <p className="text-caption uppercase text-ink-muted">BibTeX</p>
          <CopyButton text={citation.bibtex} />
        </div>
        <pre
          id="bibtex"
          data-bibtex={citation.bibtex}
          className="whitespace-pre-wrap break-words p-4 pl-[calc(1rem_+_2ch)] font-mono text-[0.75rem] leading-relaxed text-ink [text-indent:-2ch] sm:p-6 sm:pl-[calc(1.5rem_+_2ch)] sm:text-mono"
        >
          <code>{citation.bibtex}</code>
        </pre>
      </div>
    </SectionShell>
  );
}
