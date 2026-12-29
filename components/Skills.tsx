import {
  BarChart3,
  Boxes,
  Code2,
  Cpu,
  Database,
  FileSpreadsheet,
  TrendingUp,
  type LucideIcon,
} from "lucide-react";
import { skillGroups, type SkillGroup } from "@/lib/resume";
import { Reveal } from "./Reveal";
import { SectionHeading } from "./SectionHeading";

const iconMap: Record<SkillGroup["icon"], LucideIcon> = {
  code: Code2,
  chart: BarChart3,
  analytics: TrendingUp,
  database: Database,
  libraries: Boxes,
  tools: FileSpreadsheet,
  core: Cpu,
};

export function Skills() {
  return (
    <section id="skills" aria-labelledby="skills-title" className="border-t border-line">
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <SectionHeading
            index="02"
            eyebrow="Skills"
            titleId="skills-title"
            title={
              <>
                A toolkit for <em className="italic text-accent">software & data.</em>
              </>
            }
            description="The languages, tools, and computer science fundamentals I work with to build applications and make sense of data."
          />
        </Reveal>

        <div className="mt-12 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {skillGroups.map((group, index) => {
            const Icon = iconMap[group.icon];

            return (
              <Reveal
                key={group.title}
                delay={index * 0.05}
                className={group.wide ? "sm:col-span-2 lg:col-span-3" : undefined}
              >
                <article className="h-full rounded-3xl border border-line bg-surface p-6 shadow-card transition-colors hover:border-accent/50">
                  <div className="flex items-center gap-3">
                    <span className="flex size-10 shrink-0 items-center justify-center rounded-xl bg-accent-soft text-accent">
                      <Icon className="size-5" aria-hidden="true" />
                    </span>
                    <h3 className="font-display text-2xl text-ink">{group.title}</h3>
                  </div>
                  <ul className="mt-5 flex flex-wrap gap-2">
                    {group.skills.map((skill) => (
                      <li
                        key={skill}
                        className="rounded-full border border-line bg-paper px-3.5 py-1.5 text-sm font-medium text-ink"
                      >
                        {skill}
                      </li>
                    ))}
                  </ul>
                </article>
              </Reveal>
            );
          })}
        </div>
      </div>
    </section>
  );
}
