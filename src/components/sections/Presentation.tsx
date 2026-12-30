import { PresentationPlayer } from '@/components/media/PresentationPlayer';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';

// The walkthrough is the one player that waits for the visitor; it carries a
// default English captions track, needs no instructions around it, and follows
// its heading directly.
export function Presentation() {
  return (
    <SectionShell id="presentation" className="pt-4 pb-12 sm:pt-6 sm:pb-14 lg:pt-8 lg:pb-16">
      <SectionHeading id="presentation" title="Presentation" />
      <PresentationPlayer />
    </SectionShell>
  );
}
