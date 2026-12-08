interface SectionHeadingProps {
  number: string;
  title: string;
  /** Texto maior, opcional, abaixo do rótulo. */
  lead?: string;
  id?: string;
}

export function SectionHeading({ number, title, lead, id }: SectionHeadingProps) {
  return (
    <div className="mb-12 sm:mb-16">
      <div className="flex items-center gap-4">
        <span className="font-mono-label text-accent">{number}</span>
        <span className="bg-border h-px w-10" aria-hidden />
        <h2 id={id} className="font-mono-label text-muted">
          {title}
        </h2>
      </div>
      {lead && (
        <p className="font-display text-balance mt-5 max-w-3xl text-3xl font-medium leading-[1.1] sm:text-5xl">
          {lead}
        </p>
      )}
    </div>
  );
}
