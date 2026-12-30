import { ArrowUpRight } from 'lucide-react';

import { heroActionClassName } from '@/components/hero/heroActionStyles';
import { arxiv } from '@/content/site';

type HeroArxivButtonProps = {
  className?: string;
};

// The primary paper action; the default `--focus` ring applies on the graphite
// fill.
export function HeroArxivButton({ className }: HeroArxivButtonProps) {
  return (
    <a
      href={arxiv.url}
      target="_blank"
      rel="noopener noreferrer"
      className={`${heroActionClassName} ${className ?? ''}`}
    >
      {arxiv.label}
      <ArrowUpRight
        aria-hidden="true"
        className="size-4 transition-transform duration-200 ease-soft group-hover:-translate-y-0.5 group-hover:translate-x-0.5"
      />
      <span className="sr-only"> (opens in a new tab)</span>
    </a>
  );
}
