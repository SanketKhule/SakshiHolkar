import { Download, Mail } from "lucide-react";
import { profile } from "@/lib/resume";
import { LinkedInIcon } from "./icons";
import { Reveal } from "./Reveal";

export function Contact() {
  return (
    <section
      id="contact"
      aria-labelledby="contact-title"
      className="border-t border-line"
    >
      <div className="mx-auto w-full max-w-6xl px-5 py-20 sm:px-8 lg:py-28">
        <Reveal>
          <div className="on-accent relative overflow-hidden rounded-[2.5rem] bg-accent px-7 py-12 text-on-accent sm:px-12 sm:py-16 lg:px-16">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-24 -right-24 size-72 rounded-full border border-on-accent/15"
            />
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -top-10 -right-10 size-72 rounded-full border border-on-accent/10"
            />

            <p className="font-mono text-xs font-medium uppercase tracking-[0.22em] text-on-accent/85">
              05 — Contact
            </p>
            <h2
              id="contact-title"
              className="mt-4 max-w-2xl font-display text-4xl leading-[1.02] tracking-tight sm:text-5xl lg:text-6xl"
            >
              Let&apos;s build something <em className="italic">useful</em> together.
            </h2>
            <p className="mt-5 max-w-xl text-base leading-relaxed text-on-accent/85 sm:text-lg">
              I&apos;m looking for an entry-level software developer role where I
              can contribute, keep learning, and grow. Have a project or
              opportunity in mind? I&apos;d love to hear from you.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <a
                href={`mailto:${profile.email}`}
                className="inline-flex h-12 items-center gap-2 rounded-full bg-on-accent px-6 text-sm font-semibold text-accent transition-opacity hover:opacity-90"
              >
                <Mail className="size-4" aria-hidden="true" />
                Email me
              </a>
              <a
                href={profile.linkedinUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex h-12 items-center gap-2 rounded-full border border-on-accent/40 px-6 text-sm font-semibold text-on-accent transition-colors hover:bg-on-accent/10"
              >
                <LinkedInIcon className="size-4" />
                Connect on LinkedIn
              </a>
              <a
                href={profile.resumeUrl}
                download
                className="inline-flex h-12 items-center gap-2 rounded-full border border-on-accent/40 px-6 text-sm font-semibold text-on-accent transition-colors hover:bg-on-accent/10"
              >
                <Download className="size-4" aria-hidden="true" />
                Download CV
              </a>
            </div>

            <dl className="mt-12 grid gap-6 border-t border-on-accent/20 pt-8 sm:grid-cols-3">
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-on-accent/80">
                  Email
                </dt>
                <dd className="mt-1.5 text-sm font-medium sm:text-base">
                  <a
                    href={`mailto:${profile.email}`}
                    className="underline-offset-4 hover:underline"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-on-accent/80">
                  Phone
                </dt>
                <dd className="mt-1.5 text-sm font-medium sm:text-base">
                  <a
                    href={profile.phoneHref}
                    className="underline-offset-4 hover:underline"
                  >
                    {profile.phoneDisplay}
                  </a>
                </dd>
              </div>
              <div>
                <dt className="font-mono text-[11px] uppercase tracking-[0.2em] text-on-accent/80">
                  Location
                </dt>
                <dd className="mt-1.5 text-sm font-medium sm:text-base">
                  {profile.location}
                </dd>
              </div>
            </dl>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
