import { SectionsMenu } from '@/components/layout/SectionsMenu';
import { RigMark } from '@/components/ui/RigMark';
import { ThemeToggle } from '@/components/ui/ThemeToggle';
import { sections } from '@/content/nav';

export function SiteHeader() {
  return (
    <header className="sticky top-0 z-50 h-header border-b border-line bg-header backdrop-blur-header">
      <div className="mx-auto flex h-full w-full max-w-page items-center gap-3 px-gutter">
        <a href="#top" className="inline-flex h-11 shrink-0 items-center gap-2.5 rounded-input">
          <RigMark className="size-[18px] text-accent" />
          <span className="font-display text-[1.0625rem] font-semibold tracking-[-0.01em] text-ink">
            RigSDF
          </span>
        </a>
        <div className="ml-auto flex items-center gap-0.5">
          {/* One nav at every breakpoint: inline links from 1024, the disclosure below it. */}
          <nav aria-label="Sections" className="flex items-center gap-0.5">
            <div className="hidden items-center gap-0.5 lg:flex">
              {sections.map((section) => (
                <a
                  key={section.id}
                  href={`#${section.id}`}
                  className="inline-flex h-11 items-center rounded-input px-2.5 text-small font-medium text-ink-muted transition-colors duration-150 hover:bg-amber-wash hover:text-ink"
                >
                  {section.label}
                </a>
              ))}
            </div>
            <SectionsMenu />
          </nav>
          <div className="ml-2 flex items-center">
            <ThemeToggle />
          </div>
        </div>
      </div>
    </header>
  );
}
