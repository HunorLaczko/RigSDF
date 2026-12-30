'use client';

import { useRef } from 'react';

import { PresentationCaptions } from '@/components/media/PresentationCaptions';
import { demoPosterSize, presentationVideo } from '@/content/videos';
import { withBasePath } from '@/lib/basePath';

// Native controls and a default captions track: the visitor starts playback, so
// there is no autoplay, no muted loop, and no overlay button of our own. The
// player speaks for itself, so nothing follows it: no duration, no badge, no
// instruction to turn captions on or off. The track stays a functional default.
// Only the cue itself is ours: PresentationCaptions paints the active cue above
// the control bar, where the native cue cannot sit unclipped, and under the frame
// instead from sm down, where the native bar would cover it. The positioning
// wrapper below is exactly the frame's box, so the overlay is placed against the
// video and not against the card's padding.
export function PresentationPlayer() {
  const videoRef = useRef<HTMLVideoElement>(null);

  return (
    <div className="mt-10 w-full sm:mt-12 lg:mt-14">
      <div
        data-presentation-card=""
        className="rounded-panel border border-line bg-canvas p-2 shadow-lift sm:p-3"
      >
        <div className="relative">
          <div className="relative aspect-video overflow-hidden rounded-card bg-black/80 ring-1 ring-line">
            <video
              ref={videoRef}
              className="presentation-video absolute inset-0 h-full w-full object-contain focus-visible:outline-2 focus-visible:outline-offset-[-3px] focus-visible:outline-focus"
              controls
              preload="none"
              playsInline
              poster={withBasePath(presentationVideo.poster)}
              width={demoPosterSize.width}
              height={demoPosterSize.height}
              aria-label={presentationVideo.ariaLabel}
            >
              <source src={withBasePath(presentationVideo.webm)} type="video/webm" />
              <source src={withBasePath(presentationVideo.mp4)} type="video/mp4" />
              <track
                kind="captions"
                src={withBasePath(presentationVideo.captions)}
                srcLang="en"
                label="English"
                default
              />
            </video>
          </div>
          <PresentationCaptions videoRef={videoRef} />
        </div>
      </div>
    </div>
  );
}
