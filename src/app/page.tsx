import { Hero } from '@/components/hero/Hero';
import { AbstractSection } from '@/components/sections/AbstractSection';
import { ArchitectureSection } from '@/components/sections/ArchitectureSection';
import { Citation } from '@/components/sections/Citation';
import { DemoGallery } from '@/components/sections/DemoGallery';
import { HighlightsSection } from '@/components/sections/HighlightsSection';
import { Presentation } from '@/components/sections/Presentation';
import { ResultsSection } from '@/components/sections/ResultsSection';

export default function Home() {
  return (
    <>
      <Hero />
      <AbstractSection />
      <DemoGallery />
      <ArchitectureSection />
      <HighlightsSection />
      <ResultsSection />
      <Presentation />
      <Citation />
    </>
  );
}
