import type { ReactNode } from "react";

type SectionHeadingProps = {
  index: string;
  eyebrow: string;
  title: ReactNode;
  titleId: string;
  description?: string;
};

export function SectionHeading({
  index,
  eyebrow,
  title,
  titleId,
  description,
}: SectionHeadingProps) {
  return (
    <div className="max-w-2xl">
      <p className="flex items-center gap-3 font-mono text-xs font-medium uppercase tracking-[0.2em] text-accent">
        <span aria-hidden="true" className="h-px w-8 bg-accent" />
        {index} — {eyebrow}
      </p>
      <h2
        id={titleId}
        className="mt-4 font-display text-4xl leading-[1.05] tracking-tight text-ink sm:text-5xl"
      >
        {title}
      </h2>
      {description ? (
        <p className="mt-4 text-base leading-relaxed text-muted sm:text-lg">
          {description}
        </p>
      ) : null}
    </div>
  );
}
