import Link from "next/link";
import { ArrowUpRightIcon, GithubIcon } from "@/components/icons";
import { ProjectCover } from "@/components/ProjectCover";
import { getVideo, statusLabels, type Project } from "@/lib/content";

type ProjectCardProps = {
  project: Project;
  featured?: boolean;
};

export function ProjectCard({ project, featured = false }: ProjectCardProps) {
  return (
    <article
      className={`group overflow-hidden rounded-3xl border border-line bg-surface transition duration-300 hover:-translate-y-1 hover:border-accent/50 ${
        featured ? "lg:grid lg:grid-cols-2" : ""
      }`}
    >
      <Link href={`/projects/${project.slug}`} aria-label={`${project.title} case study`}>
        <ProjectCover project={project} priority={featured} />
      </Link>
      <div className="flex flex-col justify-between p-6 sm:p-8">
        <div>
          <div className="flex flex-wrap items-center gap-3 text-xs uppercase tracking-[0.18em] text-muted">
            <span className="text-accent">{project.eyebrow}</span>
            <span>{project.year}</span>
            <span className="rounded-full border border-line px-2 py-0.5">
              {statusLabels[project.status]}
            </span>
          </div>
          <h3 className="mt-4 font-display text-2xl tracking-tight sm:text-3xl">{project.title}</h3>
          <p className="mt-3 text-sm leading-6 text-muted sm:text-base">{project.summary}</p>
          <ul className="mt-5 flex flex-wrap gap-2">
            {project.stack.map((item) => (
              <li
                key={item}
                className="rounded-full bg-chip px-3 py-1 font-mono text-[11px] uppercase tracking-wide text-muted"
              >
                {item}
              </li>
            ))}
          </ul>
        </div>
        <div className="mt-8 flex flex-wrap gap-3">
          <Link
            href={`/projects/${project.slug}`}
            className="inline-flex items-center gap-2 rounded-full bg-fg px-4 py-2 text-sm font-medium text-bg transition hover:opacity-90"
          >
            {getVideo(project) ? "Case study & demo" : "Case study"}
            <ArrowUpRightIcon className="h-4 w-4" />
          </Link>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center rounded-full border border-line px-4 py-2 text-sm hover:border-accent"
            >
              Live demo
            </a>
          ) : null}
          {project.code.visibility === "public" ? (
            <a
              href={project.code.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm hover:border-accent"
            >
              <GithubIcon className="h-4 w-4" />
              Code
            </a>
          ) : null}
        </div>
      </div>
    </article>
  );
}
