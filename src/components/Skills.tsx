import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { skillGroups } from "@/lib/content";

export function Skills() {
  return (
    <section id="skills" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="03 / Stack"
            title="Tools I reach for"
            kicker="Production languages and platforms from Django services to ClickHouse reporting and Next.js dashboards."
          />
        </Reveal>
        <div className="grid gap-4 md:grid-cols-2">
          {skillGroups.map((group, index) => (
            <Reveal key={group.title} delay={(index % 3) as 0 | 1 | 2 | 3}>
              <div className="rounded-3xl border border-line bg-surface p-6 transition hover:border-accent/40">
                <h3 className="font-display text-xl tracking-tight">{group.title}</h3>
                <ul className="mt-4 flex flex-wrap gap-2">
                  {group.items.map((item) => (
                    <li
                      key={item}
                      className="rounded-full border border-line bg-chip px-3 py-1.5 text-sm text-muted transition hover:border-accent hover:text-fg"
                    >
                      {item}
                    </li>
                  ))}
                </ul>
              </div>
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
