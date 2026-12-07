type SectionHeadingProps = {
  index: string;
  title: string;
  kicker?: string;
};

export function SectionHeading({ index, title, kicker }: SectionHeadingProps) {
  return (
    <div className="mb-10 flex flex-col gap-3 sm:mb-14 sm:flex-row sm:items-end sm:justify-between">
      <div>
        <p className="font-mono text-xs uppercase tracking-[0.22em] text-accent">{index}</p>
        <h2 className="mt-2 font-display text-3xl tracking-tight sm:text-5xl">{title}</h2>
      </div>
      {kicker ? <p className="max-w-sm text-sm leading-6 text-muted sm:text-right">{kicker}</p> : null}
    </div>
  );
}
