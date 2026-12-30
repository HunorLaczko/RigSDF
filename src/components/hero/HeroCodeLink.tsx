import { ArrowUpRight, Github } from 'lucide-react';

import { heroActionClassName } from '@/components/hero/heroActionStyles';
import { code } from '@/content/site';

type HeroCodeLinkProps = {
  className?: string;
};

// Placeholder action beside the arXiv button until the code is released; the
// GitHub mark and the label name the destination without adding a visible
// repository URL.
export function HeroCodeLink({ className }: HeroCodeLinkProps) {
  return (
    <a
      href={code.url}
      target="_blank"
      rel="noopener noreferrer"
      data-hero-code-link=""
      className={`${heroActionClassName} ${className ?? ''}`}
    >
      <Github aria-hidden="true" className="size-4" />
      <span className="sr-only">GitHub: </span>
      {code.label}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
