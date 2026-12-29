import { ArrowRight, Download, Mail, MapPin } from "lucide-react";
import { profile } from "@/lib/resume";
import { LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";

const toolbox = ["Python", "Power BI", "SQL", "Excel"];

export function Hero() {
  return (
    <section
      id="top"
      aria-label="Introduction"
      className="relative isolate overflow-hidden"
    >
      <div aria-hidden="true" className="pointer-events-none absolute inset-0 -z-10">
        <div className="absolute -top-32 right-[-8%] size-[26rem] rounded-full bg-accent-soft opacity-80 blur-3xl" />
        <div className="absolute inset-0 bg-[linear-gradient(to_right,var(--line)_1px,transparent_1px),linear-gradient(to_bottom,var(--line)_1px,transparent_1px)] bg-[size:56px_56px] opacity-35 [mask-image:radial-gradient(ellipse_at_top_right,black,transparent_72%)]" />
      </div>

      <div className="mx-auto grid w-full max-w-6xl gap-14 px-5 pt-16 pb-20 sm:px-8 lg:grid-cols-[1.15fr_0.85fr] lg:items-center lg:gap-12 lg:pt-24 lg:pb-28">
        <div>
          <Reveal>
            <p className="inline-flex items-center gap-2.5 rounded-full border border-line bg-surface px-3.5 py-1.5 font-mono text-[11px] uppercase tracking-[0.16em] text-muted">
              <span className="relative flex size-2">
                <span className="absolute inline-flex size-full animate-ping rounded-full bg-accent opacity-60 motion-reduce:hidden" />
                <span className="relative inline-flex size-2 rounded-full bg-accent" />
              </span>
              Open to entry-level opportunities
            </p>
          </Reveal>

          <Reveal delay={0.08}>
            <h1 className="mt-6 font-display text-[3.4rem] leading-[0.95] tracking-tight text-ink sm:text-7xl lg:text-[5.25rem]">
              Sakshi <em className="italic text-accent">Holkar</em>
            </h1>
            <p className="mt-5 font-mono text-xs uppercase tracking-[0.22em] text-muted sm:text-sm">
              Software Developer · BCA Graduate 2026
            </p>
          </Reveal>

          <Reveal delay={0.16}>
            <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">
              I build practical software and turn raw data into clear, useful
              dashboards — from Python desktop tools to Power BI reports that
              support real decisions.
            </p>
          </Reveal>

          <Reveal delay={0.24}>
            <div className="mt-8 flex flex-wrap items-center gap-3">
              <a
                href="#projects"
                className="group inline-flex h-12 items-center gap-2 rounded-full bg-accent px-6 text-sm font-semibold text-on-accent transition-colors hover:bg-accent-strong"
              >
                View my work
                <ArrowRight
                  className="size-4 transition-transform group-hover:translate-x-0.5 motion-reduce:transform-none"
                  aria-hidden="true"
                />
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-line bg-surface px-6 text-sm font-semibold text-ink transition-colors hover:border-accent hover:text-accent"
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-x-6 gap-y-3 text-sm text-muted">
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <LinkedInIcon className="size-4" />
                LinkedIn
              </a>
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex items-center gap-2 transition-colors hover:text-ink"
              >
                <Mail className="size-4" aria-hidden="true" />
                {profile.email}
              </a>
              <span className="inline-flex items-center gap-2">
                <MapPin className="size-4" aria-hidden="true" />
                {profile.location}
              </span>
            </div>
          </Reveal>
        </div>

        <Reveal delay={0.2}>
          <div className="relative mx-auto w-full max-w-sm lg:max-w-md">
            <div
              aria-hidden="true"
              className="absolute inset-0 translate-x-3 translate-y-3 rounded-[2rem] border border-accent/30 bg-accent-soft"
            />
            <div className="relative rounded-[2rem] border border-line bg-surface p-7 shadow-card sm:p-8">
              <div className="flex items-center gap-4">
                <div
                  aria-hidden="true"
                  className="flex size-16 shrink-0 items-center justify-center rounded-2xl bg-accent font-display text-3xl text-on-accent"
                >
                  SH
                </div>
                <div>
                  <p className="font-display text-[1.65rem] leading-tight text-ink">
                    {profile.shortName}
                  </p>
                  <p className="mt-0.5 text-sm text-muted">{profile.role}</p>
                </div>
              </div>

              <div className="my-6 h-px bg-line" aria-hidden="true" />

              <dl className="grid grid-cols-2 gap-x-4 gap-y-6">
                {profile.stats.map((stat) => (
                  <div key={stat.label}>
                    <dt className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                      {stat.label}
                    </dt>
                    <dd className="mt-1.5 font-display text-3xl leading-none text-ink">
                      {stat.value}
                    </dd>
                  </div>
                ))}
              </dl>

              <div className="my-6 h-px bg-line" aria-hidden="true" />

              <p className="font-mono text-[11px] uppercase tracking-[0.18em] text-muted">
                Toolbox
              </p>
              <ul className="mt-3 flex flex-wrap gap-2">
                {toolbox.map((tool) => (
                  <li
                    key={tool}
                    className="rounded-full border border-line bg-paper px-3 py-1 text-xs font-medium text-ink"
                  >
                    {tool}
                  </li>
                ))}
              </ul>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
