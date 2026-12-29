import { projects } from "@/lib/resume";
import { DashboardVisual, RecordsVisual } from "./ProjectVisuals";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

export function Projects() {
  return (
    <section
      id="projects"
      aria-labelledby="projects-title"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            index="03"
            eyebrow="Projects"
            titleId="projects-title"
            title={
              <>
                Selected <em className="italic text-accent">work.</em>
              </>
            }
            description="Two projects built around real-world problems — one for reviewing business performance, one for managing emergency patient records."
          />
        </Reveal>

        <div className="mt-12 space-y-8">
          {projects.map((project, index) => {
            const reverse = index % 2 === 1;

            return (
              <Reveal key={project.title} delay={index * 0.08}>
                <article className="overflow-hidden rounded-[2rem] border border-line bg-surface shadow-card">
                  <div className="grid lg:grid-cols-12">
                    <div
                      className={`flex flex-col justify-center p-7 sm:p-10 lg:col-span-7 lg:p-12 ${
                        reverse ? "lg:order-2" : ""
                      }`}
                    >
                      <div className="flex items-center gap-4">
                        <span className="font-mono text-xs font-medium tracking-[0.2em] text-accent">
                          {project.index}
                        </span>
                        <span aria-hidden="true" className="h-px w-8 bg-line" />
                        <span className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                          {project.tagline}
                        </span>
                      </div>

                      <h3 className="mt-4 font-display text-3xl leading-tight text-ink sm:text-4xl">
                        {project.title}
                      </h3>

                      <p className="mt-4 text-base leading-relaxed text-muted">
                        {project.summary}
                      </p>

                      <ul className="mt-5 space-y-2.5">
                        {project.highlights.map((highlight) => (
                          <li
                            key={highlight}
                            className="flex items-start gap-3 text-sm leading-relaxed text-ink sm:text-[0.95rem]"
                          >
                            <span
                              aria-hidden="true"
                              className="mt-2 size-1.5 shrink-0 rounded-full bg-accent"
                            />
                            {highlight}
                          </li>
                        ))}
                      </ul>

                      <ul
                        aria-label={`Technologies used in ${project.title}`}
                        className="mt-7 flex flex-wrap gap-2"
                      >
                        {project.stack.map((tech) => (
                          <li
                            key={tech}
                            className="rounded-full border border-accent/25 bg-accent-soft px-3 py-1 text-xs font-semibold tracking-wide text-accent"
                          >
                            {tech}
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div
                      className={`flex items-center justify-center border-t border-line bg-paper p-6 sm:p-10 lg:col-span-5 lg:border-t-0 ${
                        reverse
                          ? "lg:order-1 lg:border-r lg:border-l-0"
                          : "lg:border-l"
                      }`}
                    >
                      {project.visual === "dashboard" ? (
                        <DashboardVisual />
                      ) : (
                        <RecordsVisual />
                      )}
                    </div>
                  </div>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
