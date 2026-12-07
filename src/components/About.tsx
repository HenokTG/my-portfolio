import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { education, leadership, practices, site } from "@/lib/content";

export function About() {
  return (
    <section id="about" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading index="04 / About" title="How I got here" />
        </Reveal>
        <div className="grid gap-6 lg:grid-cols-[minmax(0,1.2fr)_minmax(0,0.8fr)]">
          <Reveal>
            <div className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
              <p className="text-base leading-7 text-muted sm:text-lg">{site.summary}</p>
              <p className="mt-5 text-base leading-7 text-muted sm:text-lg">{education.note}</p>
            </div>
          </Reveal>
          <Reveal delay={2}>
            <div className="flex h-full flex-col gap-4">
              <div className="rounded-3xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Education</p>
                <p className="mt-3 font-display text-xl tracking-tight">{education.school}</p>
                <p className="mt-1 text-sm text-muted">
                  {education.degree} · {education.year}
                </p>
              </div>
              <div className="rounded-3xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                  Leadership
                </p>
                <ul className="mt-3 space-y-2 text-sm text-muted">
                  {leadership.map((item) => (
                    <li key={item}>{item}</li>
                  ))}
                </ul>
              </div>
              <div className="rounded-3xl border border-line bg-surface p-6">
                <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Practice</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {practices.map((item) => (
                    <li
                      key={item}
                      className="rounded-full bg-chip px-3 py-1 text-xs uppercase tracking-wide text-muted"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}
