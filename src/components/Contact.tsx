import { CopyButton } from "@/components/CopyButton";
import { ArrowUpRightIcon, GithubIcon } from "@/components/icons";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { site } from "@/lib/content";

export function Contact() {
  return (
    <section id="contact" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="05 / Contact"
            title="A quiet inbox is fine. A real brief is better."
            kicker="I am not hunting volume. If the problem is interesting, write."
          />
        </Reveal>
        <Reveal>
          <div className="overflow-hidden rounded-3xl border border-line bg-surface">
            <div className="mesh px-6 py-10 sm:px-10 sm:py-14">
              <p className="font-display text-[clamp(1.7rem,5vw,3.4rem)] leading-tight tracking-tight">
                {site.email}
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                <a
                  href={`mailto:${site.email}`}
                  className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-5 py-3 text-sm font-medium text-accent-ink hover:opacity-90"
                >
                  Email me
                  <ArrowUpRightIcon className="h-4 w-4" />
                </a>
                <CopyButton value={site.email} label="Copy email" />
                <a
                  href={site.phoneHref}
                  className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
                >
                  {site.phone}
                </a>
                <a
                  href={site.cvPath}
                  download
                  className="inline-flex items-center justify-center rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
                >
                  Download CV
                </a>
                <a
                  href={site.github}
                  target="_blank"
                  rel="noreferrer"
                  className="inline-flex items-center justify-center gap-2 rounded-full border border-line px-5 py-3 text-sm hover:border-accent"
                >
                  <GithubIcon className="h-4 w-4" />
                  GitHub
                </a>
              </div>
            </div>
          </div>
        </Reveal>
      </div>
    </section>
  );
}
