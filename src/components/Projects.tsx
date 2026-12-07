import { ProjectCard } from "@/components/ProjectCard";
import { Reveal } from "@/components/Reveal";
import { SectionHeading } from "@/components/SectionHeading";
import { projects } from "@/lib/content";

export function Projects() {
  const [featured, ...rest] = projects;

  return (
    <section id="work" className="scroll-mt-24 px-5 py-20 sm:px-8 sm:py-28">
      <div className="mx-auto max-w-6xl">
        <Reveal>
          <SectionHeading
            index="01 / Work"
            title="Selected projects"
            kicker="Personal builds and selected professional work across finance, iGaming, reporting and data infrastructure."
          />
        </Reveal>
        <Reveal>
          <ProjectCard project={featured} featured />
        </Reveal>
        <div className="mt-6 grid gap-6 lg:grid-cols-2">
          {rest.map((project, index) => (
            <Reveal key={project.slug} delay={index === 0 ? 1 : 2}>
              <ProjectCard project={project} />
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
}
