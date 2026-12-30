'use client';

import { Check, Copy } from 'lucide-react';
import type { MouseEvent } from 'react';
import { useEffect, useRef, useState } from 'react';

type CopyStatus = 'idle' | 'copied' | 'error';

type CopyButtonProps = {
  text: string;
  label?: string;
};

const RESET_MS = 2200;

const STATUS_MESSAGE: Record<CopyStatus, string> = {
  idle: '',
  copied: 'BibTeX copied to the clipboard.',
  error: 'Copy failed. Select the BibTeX text and copy it manually.',
};

// Legacy path for browsers without the async clipboard API, and for a rejected
// writeText call. Throws when the deprecated command reports failure.
function legacyCopy(text: string, trigger: HTMLElement): void {
  const textarea = document.createElement('textarea');
  textarea.value = text;
  textarea.setAttribute('readonly', '');
  textarea.setAttribute('aria-hidden', 'true');
  textarea.style.position = 'fixed';
  textarea.style.top = '0';
  textarea.style.left = '-9999px';
  textarea.style.opacity = '0';
  document.body.appendChild(textarea);

  try {
    textarea.select();

    if (!document.execCommand('copy')) {
      throw new Error('execCommand("copy") returned false');
    }
  } finally {
    textarea.remove();
    // select() moves focus into the scratch textarea, so hand it back to the
    // button once the node is gone and focus would otherwise drop to <body>.
    trigger.focus({ preventScroll: true });
  }
}

async function writeToClipboard(text: string, trigger: HTMLElement): Promise<void> {
  if (navigator.clipboard?.writeText) {
    try {
      await navigator.clipboard.writeText(text);
      return;
    } catch {
      // Permission or security error: fall through to the legacy path.
    }
  }

  legacyCopy(text, trigger);
}

export function CopyButton({ text, label = 'Copy BibTeX' }: CopyButtonProps) {
  const [status, setStatus] = useState<CopyStatus>('idle');
  const [announcement, setAnnouncement] = useState(0);
  const timeoutRef = useRef<ReturnType<typeof setTimeout> | null>(null);

  // Clears a pending reset when the button unmounts mid-countdown.
  useEffect(
    () => () => {
      if (timeoutRef.current !== null) {
        clearTimeout(timeoutRef.current);
        timeoutRef.current = null;
      }
    },
    [],
  );

  const handleClick = async (event: MouseEvent<HTMLButtonElement>) => {
    // React resets currentTarget after dispatch, so capture it before any await.
    const trigger = event.currentTarget;

    if (timeoutRef.current !== null) {
      clearTimeout(timeoutRef.current);
      timeoutRef.current = null;
    }

    let next: CopyStatus = 'copied';

    try {
      await writeToClipboard(text, trigger);
    } catch {
      next = 'error';
    }

    setStatus(next);
    // Bumps the status node's key so an unchanged message still re-announces.
    setAnnouncement((count) => count + 1);
    timeoutRef.current = setTimeout(() => {
      timeoutRef.current = null;
      setStatus('idle');
    }, RESET_MS);
  };

  const visibleLabel = status === 'copied' ? 'Copied' : status === 'error' ? 'Copy failed' : label;

  return (
    <div className="flex flex-col items-end">
      <button
        type="button"
        onClick={handleClick}
        className="inline-flex min-h-11 items-center gap-2 rounded-input bg-graphite px-4 text-small font-semibold text-graphite-contrast shadow-card transition-colors duration-200 ease-soft hover:bg-accent-strong hover:text-accent-contrast sm:min-h-9"
      >
        {status === 'copied' ? (
          <Check className="size-4" aria-hidden="true" />
        ) : (
          <Copy className="size-4" aria-hidden="true" />
        )}
        <span className="min-w-[5.5rem] text-left">{visibleLabel}</span>
      </button>
      {/* Sibling, not a child: the button's accessible name stays its visible label. */}
      <span
        key={announcement}
        role="status"
        aria-live="polite"
        aria-atomic="true"
        className="sr-only"
      >
        {STATUS_MESSAGE[status]}
      </span>
    </div>
  );
}
