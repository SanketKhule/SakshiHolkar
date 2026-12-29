import { Check } from "lucide-react";
import { areasOfInterest, profile } from "@/lib/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function About() {
  return (
    <section id="about" aria-labelledby="about-title" className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            index="01"
            eyebrow="About"
            titleId="about-title"
            title={
              <>
                Turning curiosity into{" "}
                <em className="italic text-accent">practical work.</em>
              </>
            }
          />
        </Reveal>

        <div className="mt-12 grid gap-10 lg:grid-cols-[1.25fr_0.75fr] lg:gap-16">
          <Reveal className="space-y-6">
            {profile.summary.map((paragraph) => (
              <p
                key={paragraph}
                className="text-base leading-relaxed text-muted sm:text-lg"
              >
                {paragraph}
              </p>
            ))}

            <dl className="mt-10 grid gap-6 border-t border-line pt-8 sm:grid-cols-2">
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Languages
                </dt>
                <dd className="mt-2 text-base font-medium text-ink">
                  {profile.languages.join(" · ")}
                </dd>
              </div>
              <div>
                <dt className="font-mono text-xs uppercase tracking-[0.2em] text-muted">
                  Interests
                </dt>
                <dd className="mt-2 text-base font-medium text-ink">
                  {profile.interests.join(" · ")}
                </dd>
              </div>
            </dl>
          </Reveal>

          <Reveal delay={0.1}>
            <div className="rounded-3xl border border-line bg-surface p-7 shadow-card">
              <h3 className="font-display text-2xl text-ink">Areas of interest</h3>
              <ul className="mt-5 space-y-3.5">
                {areasOfInterest.map((item) => (
                  <li
                    key={item}
                    className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-base"
                  >
                    <Check className="mt-1 size-4 shrink-0 text-accent" aria-hidden="true" />
                    {item}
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
