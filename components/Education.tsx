import { Award } from "lucide-react";
import { certifications, education } from "@/lib/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Education() {
  return (
    <section
      id="education"
      aria-labelledby="education-title"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            index="04"
            eyebrow="Education"
            titleId="education-title"
            title={
              <>
                Foundations & <em className="italic text-accent">certifications.</em>
              </>
            }
            description="Academic background in computer applications, supported by focused certifications in Python, databases, and prompt engineering."
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-16">
          <Reveal>
            <ol className="mt-1">
              {education.map((item, index) => (
                <li
                  key={item.degree}
                  className="relative pb-8 pl-7 last:pb-0"
                >
                  <span
                    aria-hidden="true"
                    className="absolute left-0 top-1.5 size-2.5 rounded-full border-2 border-accent bg-paper"
                  />
                  {index < education.length - 1 ? (
                    <span
                      aria-hidden="true"
                      className="absolute bottom-1 left-[4.5px] top-5 w-px bg-line"
                    />
                  ) : null}

                  <div className="flex flex-wrap items-center gap-x-3 gap-y-1.5">
                    <h3 className="text-base font-semibold text-ink sm:text-lg">
                      {item.degree}
                    </h3>
                    {item.year ? (
                      <span className="rounded-full bg-accent-soft px-2.5 py-0.5 font-mono text-[11px] font-medium text-accent">
                        {item.year}
                      </span>
                    ) : null}
                  </div>
                  <p className="mt-1 text-sm text-muted sm:text-base">
                    {item.institute}
                  </p>
                  <p className="mt-2 font-mono text-xs uppercase tracking-[0.18em] text-muted">
                    {item.score}
                  </p>
                </li>
              ))}
            </ol>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-surface p-7 shadow-card sm:p-8">
              <div className="flex items-center gap-3">
                <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                  <Award className="size-5" aria-hidden="true" />
                </span>
                <h3 className="font-display text-2xl text-ink">Certifications</h3>
              </div>
              <ul className="mt-6 divide-y divide-line">
                {certifications.map((certification) => (
                  <li
                    key={certification.title}
                    className="flex items-center justify-between gap-4 py-3.5 first:pt-0 last:pb-0"
                  >
                    <span className="text-sm font-medium text-ink sm:text-base">
                      {certification.title}
                    </span>
                    <span className="shrink-0 text-right font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
                      {certification.issuer}
                    </span>
                  </li>
                ))}
              </ul>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
