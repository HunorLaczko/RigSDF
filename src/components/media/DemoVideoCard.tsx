import { LazyVideo } from '@/components/media/LazyVideo';
import { demoPosterSize, type DemoVideo } from '@/content/videos';

type DemoVideoCardProps = {
  video: DemoVideo;
  index: number;
};

export function DemoVideoCard({ video, index }: DemoVideoCardProps) {
  return (
    // The data attributes are test hooks for tests/site.spec.ts only.
    <figure data-demo-card data-demo-id={video.id} className="flex h-full min-w-0 flex-col">
      <LazyVideo
        title={video.title}
        webm={video.webm}
        mp4={video.mp4}
        poster={video.poster}
        width={demoPosterSize.width}
        height={demoPosterSize.height}
      />
      <figcaption className="mt-3 flex flex-1 flex-col md:mt-4">
        <p
          aria-hidden="true"
          className="flex items-center gap-2.5 text-caption uppercase text-ink-muted"
        >
          <span aria-hidden="true" className="h-px w-6 bg-accent" />
          <span className="tabular-nums">{String(index + 1).padStart(2, '0')}</span>
        </p>
        <h3 className="mt-2 text-h3 text-ink md:min-h-[2lh] lg:min-h-0">{video.title}</h3>
        <p className="mt-2 max-w-[46ch] text-small text-ink-muted md:max-w-[52ch] md:text-body">
          {video.caption}
        </p>
      </figcaption>
    </figure>
  );
}
