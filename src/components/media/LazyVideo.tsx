'use client';

import { Pause, Play } from 'lucide-react';
import { useCallback, useEffect, useRef, useState } from 'react';

import { withBasePath } from '@/lib/basePath';

const REDUCED_MOTION_QUERY = '(prefers-reduced-motion: reduce)';
const IN_VIEW_THRESHOLD = 0.25;

type LazyVideoProps = {
  title: string;
  webm: string;
  mp4: string;
  poster: string;
  width: number;
  height: number;
};

// Muted autoplay only while the clip is on screen, and no autoplay attribute in
// the export: the bundle starts a muted in-view clip after mount, so reduced
// motion is checked before any play and again on every preference change, and a
// browser that refuses the play leaves the poster and the button in place. The
// observer pauses a clip as soon as it leaves the viewport, and a manual pause is
// respected until the visitor presses play again.
export function LazyVideo({ title, webm, mp4, poster, width, height }: LazyVideoProps) {
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const userPausedRef = useRef(false);
  const reducedMotionRef = useRef(false);
  const [isPlaying, setIsPlaying] = useState(false);

  useEffect(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    const mediaQuery = window.matchMedia(REDUCED_MOTION_QUERY);
    let inView = false;

    const applyMotionPreference = () => {
      reducedMotionRef.current = mediaQuery.matches;

      if (mediaQuery.matches) {
        video.removeAttribute('autoplay');
        video.pause();
      } else if (inView && !userPausedRef.current && video.paused) {
        void video.play().catch(() => {});
      }
    };

    const handlePlay = () => setIsPlaying(true);
    const handlePause = () => setIsPlaying(false);

    applyMotionPreference();
    video.addEventListener('play', handlePlay);
    video.addEventListener('pause', handlePause);
    mediaQuery.addEventListener('change', applyMotionPreference);
    setIsPlaying(!video.paused);

    const observer = new IntersectionObserver(
      (entries) => {
        for (const entry of entries) {
          inView = entry.isIntersecting;

          if (inView) {
            if (!reducedMotionRef.current && !userPausedRef.current && video.paused) {
              void video.play().catch(() => {
                // Autoplay refused: the poster and play button stay usable.
              });
            }
          } else {
            video.pause();
          }
        }
      },
      { threshold: IN_VIEW_THRESHOLD },
    );

    observer.observe(video);

    return () => {
      observer.disconnect();
      mediaQuery.removeEventListener('change', applyMotionPreference);
      video.removeEventListener('play', handlePlay);
      video.removeEventListener('pause', handlePause);
      video.pause();
    };
  }, []);

  const toggle = useCallback(() => {
    const video = videoRef.current;

    if (!video) {
      return;
    }

    if (video.paused) {
      userPausedRef.current = false;
      void video.play().catch(() => {});
    } else {
      userPausedRef.current = true;
      video.pause();
    }
  }, []);

  const stateLabel = isPlaying ? 'Pause' : 'Play';

  return (
    <div className="relative aspect-video overflow-hidden rounded-panel border border-line bg-frame shadow-card">
      <video
        ref={videoRef}
        muted
        loop
        playsInline
        preload="metadata"
        poster={withBasePath(poster)}
        width={width}
        height={height}
        aria-hidden="true"
        tabIndex={-1}
        disablePictureInPicture
        className="h-full w-full object-cover"
      >
        <source src={withBasePath(webm)} type="video/webm" />
        <source src={withBasePath(mp4)} type="video/mp4" />
      </video>
      <button
        type="button"
        onClick={toggle}
        aria-label={`${stateLabel} ${title} demo`}
        className="absolute bottom-3 right-3 inline-flex size-11 items-center justify-center rounded-full bg-frame/75 text-white ring-1 ring-white/25 shadow-card backdrop-blur-[2px] transition-colors hover:bg-frame/90 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-focus motion-reduce:transition-none lg:bottom-4 lg:right-4 lg:size-12"
      >
        {isPlaying ? (
          <Pause aria-hidden="true" className="h-4 w-4 lg:h-5 lg:w-5" strokeWidth={2.25} />
        ) : (
          <Play aria-hidden="true" className="ml-0.5 h-4 w-4 lg:h-5 lg:w-5" strokeWidth={2.25} />
        )}
      </button>
    </div>
  );
}
