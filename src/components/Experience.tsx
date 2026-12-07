import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { experience } from "@/lib/content";

export function Experience() {
  return (
    <section id="experience" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="02 / Experience"
            title="Where the work happened"
            kicker="Sports betting, online casino, finance and enterprise delivery, from team leadership to on-call."
          />
        </Reveal>
        <ol className="space-y-6">
          {experience.map((job, index) => (
            <Reveal key={`${job.company}-${job.role}`} delay={index === 0 ? 1 : 2}>
              <li className="rounded-3xl border border-line bg-surface p-6 sm:p-8">
                <div className="flex flex-col gap-2 border-b border-line pb-5 sm:flex-row sm:items-end sm:justify-between">
                  <div>
                    <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">
                      {job.period}
                    </p>
                    <h3 className="mt-2 font-display text-2xl tracking-tight">{job.role}</h3>
                    <p className="mt-1 text-muted">
                      {job.company} · {job.location}
                    </p>
                  </div>
                </div>
                <ul className="mt-5 space-y-3 text-sm leading-6 text-muted sm:text-base">
                  {job.bullets.map((bullet) => (
                    <li key={bullet} className="grid grid-cols-[10px_1fr] gap-3">
                      <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                      <span>{bullet}</span>
                    </li>
                  ))}
                </ul>
              </li>
            </Reveal>
          ))}
        </ol>
      </div>
    </section>
  );
}
