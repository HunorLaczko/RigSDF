import { ResultsTable } from '@/components/ui/ResultsTable';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';
import { resultsIntro, resultsTables } from '@/content/results';

// Two stacked tables: field quality, then efficiency. Each
// table owns its caption and its own horizontal scroll frame.
export function ResultsSection() {
  return (
    <SectionShell id="results" className="pt-4 pb-12 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16">
      <SectionHeading id="results" title="Results" lead={resultsIntro} split />
      {/* One shared key for both tables, in the section's caption voice: the two
          tables sit in the same section, so the sentence is stated once, above the
          first of them, instead of closing each table's measurement note. */}
      <p data-results-legend="" className="mt-6 text-small text-ink-muted sm:mt-7 lg:mt-8">
        In both tables, bold marks the best value in a column and underline marks the second best.
      </p>
      <div className="mt-8 space-y-14 sm:mt-10 sm:space-y-16 lg:mt-12 lg:space-y-20">
        {resultsTables.map((table) => (
          <ResultsTable key={table.id} data={table} />
        ))}
      </div>
    </SectionShell>
  );
}
