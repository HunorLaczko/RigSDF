'use client';

import { useEffect, useRef, useState, type CSSProperties, type RefObject } from 'react';

// The native cue canvas paints full bleed at the video's edges, so a two line
// cue loses its first line off the right edge and its second one under the
// control bar. This layer paints the active cue instead, and globals.css keeps
// the native paint off with ::cue opacity. It reads the track and never sets its
// mode: the <track> stays the one default English captions track that a player
// menu can still toggle. The text is a visual duplicate of that track, so the
// layer is aria-hidden and never takes a pointer event away from the native
// controls.
//
// Where the chip sits answers the two things the engine paints over the frame:
// the native control bar covers the bottom of the video, and the slide's own
// lines run under it. Below sm the band therefore sits under the video, inside
// the card, where the chip can cover neither. From sm up it is an overlay 120 px
// above the video bottom, because the engine's panel and the scrim above it
// measure 95-105 px once they have faded in.
type PresentationCaptionsProps = {
  videoRef: RefObject<HTMLVideoElement | null>;
};

export function PresentationCaptions({ videoRef }: PresentationCaptionsProps) {
  const [text, setText] = useState('');
  // The band holds the tallest chip it has painted since captions came on, so a
  // one line cue and a two line cue never move the page under the reader. It is
  // a floor, not a fixed height: the chip's own box still grows past it.
  const [reserved, setReserved] = useState(0);
  const chipRef = useRef<HTMLSpanElement | null>(null);

  useEffect(() => {
    const chip = chipRef.current;

    if (chip === null) {
      return;
    }

    const height = chip.getBoundingClientRect().height;

    if (height > 0) {
      setReserved((current) => (height > current ? height : current));
    }
  }, [text]);

  useEffect(() => {
    const video = videoRef.current;

    if (video === null) {
      return;
    }

    // The first cue starts at 0.000, so the poster would carry a caption before
    // anyone played. The flag keeps the poster clean, and the playhead covers the
    // other way in: a scrub before the first play leaves the poster behind, so
    // the cue has to paint then as well.
    let started = false;

    const read = () => {
      const track = video.textTracks[0];

      if (track === undefined || track.mode !== 'showing') {
        // Captions that were turned off, or never on, drop the reservation with
        // the chip: the card goes back to the height it has without a band.
        setText('');
        setReserved(0);
        return;
      }

      if (!started && video.currentTime === 0) {
        setText('');
        return;
      }

      const cues = track.activeCues;

      if (cues === null || cues.length === 0) {
        // Between two cues the chip goes but the reservation stays: an inter-cue
        // gap must not move the page under a reader who is following the track.
        setText('');
        return;
      }

      const active = Array.from(cues, (cue) => (cue as VTTCue).text);

      setText(active.join('\n').trim());
    };

    const onPlay = () => {
      started = true;
      read();
    };

    // A media element that drops its source takes the cue and the reservation
    // with it, so the poster comes back at its idle height.
    const onEmptied = () => {
      setText('');
      setReserved(0);
    };

    const track = video.textTracks[0];
    // The track fires `cuechange` as the cue under the playhead changes, and the
    // track list fires `change` when the mode is switched, which is how a turn of
    // the captions off reaches this layer in Chromium. Both are read-only
    // subscriptions: the mode is never set here.
    const tracks = video.textTracks;

    // The marker is what lets globals.css stand the native cue down: it is set
    // here, so a bundle that never runs leaves the track's own rendering visible.
    video.classList.add('has-captions-layer');
    video.addEventListener('loadedmetadata', read);
    video.addEventListener('seeked', read);
    video.addEventListener('emptied', onEmptied);
    video.addEventListener('play', onPlay);
    track?.addEventListener('cuechange', read);
    track?.addEventListener('change', read);
    tracks.addEventListener('change', read);

    read();

    return () => {
      video.classList.remove('has-captions-layer');
      video.removeEventListener('loadedmetadata', read);
      video.removeEventListener('seeked', read);
      video.removeEventListener('emptied', onEmptied);
      video.removeEventListener('play', onPlay);
      track?.removeEventListener('cuechange', read);
      track?.removeEventListener('change', read);
      tracks.removeEventListener('change', read);
    };
  }, [videoRef]);

  // The band is always mounted, so the space a cue will need is claimed before
  // the cue arrives: below sm it is a block under the frame, from sm up an
  // overlay, and either way an empty band contributes nothing. The reservation is
  // a floor on the band, never a height on the chip: items-start keeps the chip at
  // its own height, so a one line cue after a three line one is a snug pill at the
  // top of the reserved band instead of a stretch of the tallest cue so far.
  return (
    <div
      data-presentation-captions=""
      aria-hidden="true"
      style={{ '--caption-band': `${reserved}px` } as CSSProperties}
      className="pointer-events-none mt-2 flex min-h-[var(--caption-band)] items-start justify-center px-3 empty:mt-0 sm:absolute sm:inset-x-0 sm:bottom-30 sm:mt-0 sm:min-h-0 sm:px-4"
    >
      {text === '' ? null : (
        <span
          ref={chipRef}
          data-presentation-caption-text=""
          className="block max-w-[min(100%,64ch)] rounded-md bg-[rgba(17,12,9,0.92)] px-2.5 py-1.5 text-center text-[0.6875rem] leading-[1.35] text-[#fdf6ec] ring-1 ring-white/15 sm:bg-[rgba(17,12,9,0.82)] sm:px-3 sm:py-2 sm:text-[0.8125rem] lg:text-[0.9375rem]"
        >
          {text}
        </span>
      )}
    </div>
  );
}
