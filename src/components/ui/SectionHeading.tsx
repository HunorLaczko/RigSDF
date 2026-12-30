type SectionHeadingProps = {
  id: string;
  title: string;
  lead?: string;
  className?: string;
  /**
   * Spans the masthead across the full content width: the heading keeps a left
   * rail while the lead takes the wider column beside it. Use it above a visual
   * that itself spans the content width, so the lead does not sit in a narrower
   * block with an empty right half.
   */
  split?: boolean;
};

export function SectionHeading({ id, title, lead, className, split = false }: SectionHeadingProps) {
  const head = (
    <h2 id={`${id}-heading`} className="text-h2 text-ink">
      {title}
    </h2>
  );

  if (!split) {
    return (
      <div className={`max-w-2xl ${className ?? ''}`}>
        {head}
        {lead ? <p className="mt-4 max-w-[62ch] text-lead text-ink-muted">{lead}</p> : null}
      </div>
    );
  }

  return (
    <div className={`w-full ${className ?? ''}`}>
      <div className="lg:grid lg:grid-cols-12 lg:gap-x-6 xl:gap-x-8">
        <div className="lg:col-span-5">{head}</div>
        {lead ? (
          // The split lead widens into the 7-column rail at lg; below it the cap
          // stays the same 62ch measure the unsplit branch keeps, so a phone or
          // tablet reader sees no narrower line than before. At lg the lead starts
          // on the heading's cap line, so it takes no top margin there.
          <p className="mt-4 max-w-[62ch] text-lead text-ink-muted md:text-balance lg:col-span-7 lg:mt-0 lg:max-w-none">
            {lead}
          </p>
        ) : null}
      </div>
    </div>
  );
}
