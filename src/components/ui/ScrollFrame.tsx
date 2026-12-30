'use client';

import { useEffect, useId, useRef, useState, type ReactNode } from 'react';

type ScrollFrameProps = {
  label?: string;
  labelledBy?: string;
  hint: string;
  hintClassName: string;
  className: string;
  children: ReactNode;
};

// Only a frame that really overflows is a keyboard stop, and only it carries a
// hint. State starts false so the server markup stays stable, then a
// ResizeObserver on the frame and its content plus a window resize re-measure.
// A focused frame stays a keyboard stop when its overflow ends, so the focus
// ring and the visitor's place survive; the stop and the description both go
// when the focus does. The hint is a description, not part of the name:
// aria-describedby keeps the region named by its caption or label while still
// announcing the instruction to whoever lands on the frame, and a scroll
// container is natively keyboard focusable anyway, so the frame scrolls by
// keyboard before JS has run.
export function ScrollFrame({
  label,
  labelledBy,
  hint,
  hintClassName,
  className,
  children,
}: ScrollFrameProps) {
  const frameRef = useRef<HTMLDivElement>(null);
  const hintId = useId();
  const [scrollable, setScrollable] = useState(false);
  const [focused, setFocused] = useState(false);
  const interactive = scrollable || focused;
  // A frame is labelled once, never twice: a passed caption wins the naming.
  const naming =
    labelledBy === undefined ? { 'aria-label': label } : { 'aria-labelledby': labelledBy };

  useEffect(() => {
    const frame = frameRef.current;

    if (frame === null) {
      return;
    }

    const measure = () => setScrollable(frame.scrollWidth > frame.clientWidth + 1);
    const observer = new ResizeObserver(measure);

    measure();
    observer.observe(frame);

    if (frame.firstElementChild !== null) {
      observer.observe(frame.firstElementChild);
    }

    window.addEventListener('resize', measure);

    return () => {
      observer.disconnect();
      window.removeEventListener('resize', measure);
    };
  }, []);

  return (
    <>
      <div
        ref={frameRef}
        role="region"
        {...naming}
        aria-describedby={scrollable ? hintId : undefined}
        tabIndex={interactive ? 0 : undefined}
        onFocus={() => setFocused(true)}
        onBlur={() => setFocused(false)}
        className={className}
      >
        {children}
      </div>
      {scrollable ? (
        <p id={hintId} className={hintClassName}>
          {hint}
        </p>
      ) : null}
    </>
  );
}
