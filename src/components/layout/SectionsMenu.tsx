'use client';

import { Menu } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

import { sections } from '@/content/nav';

export function SectionsMenu() {
  const [open, setOpen] = useState(false);
  const rootRef = useRef<HTMLDivElement>(null);
  const buttonRef = useRef<HTMLButtonElement>(null);
  const panelRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (!open) {
      return;
    }

    panelRef.current?.querySelector('a')?.focus();

    const handlePointerDown = (event: PointerEvent) => {
      if (event.target instanceof Node && rootRef.current?.contains(event.target)) {
        return;
      }

      setOpen(false);
    };

    document.addEventListener('pointerdown', handlePointerDown);

    return () => {
      document.removeEventListener('pointerdown', handlePointerDown);
    };
  }, [open]);

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key !== 'Escape' || !open) {
      return;
    }

    setOpen(false);
    buttonRef.current?.focus();
  };

  return (
    <div ref={rootRef} onKeyDown={handleKeyDown} className="lg:hidden">
      <button
        ref={buttonRef}
        type="button"
        aria-expanded={open}
        aria-controls={open ? 'sections-panel' : undefined}
        onClick={() => setOpen((value) => !value)}
        className="inline-flex h-10 items-center gap-2 rounded-full border border-line bg-surface px-3.5 text-small font-medium text-ink-muted hover:border-line-strong hover:text-ink"
      >
        <Menu className="size-4" aria-hidden="true" />
        Sections
      </button>
      {open ? (
        <div
          ref={panelRef}
          id="sections-panel"
          className="absolute inset-x-0 top-full border-b border-line bg-raised p-3 shadow-lift sm:p-4"
        >
          <div className="grid grid-cols-2 gap-1 sm:grid-cols-3">
            {sections.map((section) => (
              <a
                key={section.id}
                href={`#${section.id}`}
                onClick={() => setOpen(false)}
                className="flex h-11 items-center rounded-input px-3 text-small text-ink-muted hover:bg-amber-wash hover:text-ink"
              >
                {section.label}
              </a>
            ))}
          </div>
        </div>
      ) : null}
    </div>
  );
}
