import { ArrowUp } from 'lucide-react';

import { RigMark } from '@/components/ui/RigMark';
import { title } from '@/content/site';

export function SiteFooter() {
  return (
    <footer className="border-t border-line bg-surface">
      <div className="mx-auto flex w-full max-w-page flex-col gap-6 px-gutter py-10 sm:flex-row sm:items-start sm:justify-between">
        <div>
          <div className="flex items-center gap-2.5">
            <RigMark className="size-4 text-accent" />
            <span className="font-display text-base font-semibold text-ink">RigSDF</span>
          </div>
          <p className="mt-2 max-w-sm text-small text-ink-muted">{title.rest}</p>
        </div>
        <a
          href="#top"
          className="group inline-flex h-11 items-center gap-2 self-start rounded-full border border-line px-4 text-small text-ink-muted hover:border-line-strong hover:text-ink"
        >
          Back to top
          <ArrowUp
            className="size-4 transition-transform duration-200 group-hover:-translate-y-0.5"
            aria-hidden="true"
          />
        </a>
      </div>
    </footer>
  );
}
