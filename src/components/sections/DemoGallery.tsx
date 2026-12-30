import { DemoVideoCard } from '@/components/media/DemoVideoCard';
import { SectionHeading } from '@/components/ui/SectionHeading';
import { SectionShell } from '@/components/ui/SectionShell';
import { demoVideos } from '@/content/videos';

// One column on phones, two large 16:9 players from md. Each card reserves its
// frame, so nothing shifts once posters and videos load. The heading stands
// alone: the clips say what they show, and the grid follows it directly.
export function DemoGallery() {
  return (
    <SectionShell id="videos" className="pt-6 pb-12 sm:pt-8 sm:pb-14 lg:pt-10 lg:pb-16">
      <SectionHeading id="videos" title="Demos" />
      <ul className="mt-10 grid grid-cols-1 gap-y-10 sm:mt-12 md:grid-cols-2 md:gap-x-6 md:gap-y-12 lg:mt-14 lg:gap-x-8 xl:gap-y-14">
        {demoVideos.map((video, index) => (
          <li key={video.id} className="min-w-0">
            <DemoVideoCard video={video} index={index} />
          </li>
        ))}
      </ul>
    </SectionShell>
  );
}
