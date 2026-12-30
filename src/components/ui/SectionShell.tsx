import type { ReactNode } from 'react';

type SectionShellProps = {
  id: string;
  className?: string;
  children: ReactNode;
};

export function SectionShell({ id, className, children }: SectionShellProps) {
  return (
    <section
      id={id}
      aria-labelledby={`${id}-heading`}
      className={`scroll-mt-[calc(var(--header-h)+1.25rem)] py-section ${className ?? ''}`}
    >
      <div className="mx-auto w-full max-w-page px-gutter">{children}</div>
    </section>
  );
}
