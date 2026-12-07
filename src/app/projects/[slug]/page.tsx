import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Footer } from "@/components/Footer";
import { ArrowUpRightIcon, GithubIcon } from "@/components/icons";
import { ProjectGallery } from "@/components/ProjectCover";
import { codeLabels, getProject, projects, statusLabels } from "@/lib/content";

type ProjectPageProps = {
  params: Promise<{ slug: string }>;
};

export const dynamicParams = false;

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export async function generateMetadata({ params }: ProjectPageProps): Promise<Metadata> {
  const { slug } = await params;
  const project = getProject(slug);
  if (!project) {
    return { title: "Project" };
  }
  return {
    title: project.title,
    description: project.summary,
    alternates: { canonical: `/projects/${project.slug}` },
    openGraph: {
      type: "article",
      title: project.title,
      description: project.summary,
      url: `/projects/${project.slug}`,
    },
  };
}

export default async function ProjectPage({ params }: ProjectPageProps) {
  const { slug } = await params;
  const project = getProject(slug);

  if (!project) {
    notFound();
  }

  const facts = [
    { label: "Role", value: project.role },
    { label: "Year", value: project.year },
    { label: "Status", value: statusLabels[project.status] },
    { label: "Code", value: codeLabels[project.code.visibility] },
  ];

  return (
    <main className="pt-24">
      <article className="mx-auto max-w-6xl px-5 pb-20 sm:px-8 sm:pb-28">
        <Link href="/#work" className="text-sm text-muted transition hover:text-fg">
          ← Back to work
        </Link>
        <p className="mt-8 font-mono text-xs uppercase tracking-[0.22em] text-accent">
          {project.eyebrow} · {project.year} · {project.role}
        </p>
        <h1 className="mt-3 font-display text-[clamp(2.2rem,6vw,4.6rem)] leading-[0.95] tracking-tight">
          {project.title}
        </h1>
        <p className="mt-5 max-w-2xl text-lg leading-7 text-muted">{project.summary}</p>
        <div className="mt-6 flex flex-wrap gap-3">
          <span className="rounded-full border border-line px-3 py-1 text-xs uppercase tracking-wide text-muted">
            {statusLabels[project.status]}
          </span>
          {project.liveUrl ? (
            <a
              href={project.liveUrl}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full bg-accent px-4 py-2 text-sm font-medium text-accent-ink"
            >
              Live demo
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
          ) : null}
          {project.code.visibility === "public" ? (
            <a
              href={project.code.url}
              target="_blank"
              rel="noreferrer"
              className="inline-flex items-center gap-2 rounded-full border border-line px-4 py-2 text-sm"
            >
              <GithubIcon className="h-4 w-4" />
              Repository
            </a>
          ) : null}
        </div>
        <ProjectGallery project={project} />
        <div className="mt-12 grid gap-10 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,0.7fr)]">
          <div>
            <h2 className="font-display text-2xl tracking-tight">The work</h2>
            <p className="mt-4 text-base leading-7 text-muted">{project.description}</p>
            <ul className="mt-6 space-y-3">
              {project.highlights.map((item) => (
                <li key={item} className="grid grid-cols-[10px_1fr] gap-3 text-sm leading-6 text-muted sm:text-base">
                  <span className="mt-2 h-1.5 w-1.5 rounded-full bg-accent" />
                  <span>{item}</span>
                </li>
              ))}
            </ul>
          </div>
          <aside className="h-fit rounded-3xl border border-line bg-surface p-6">
            <p className="font-mono text-xs uppercase tracking-[0.18em] text-accent">Stack</p>
            <ul className="mt-4 flex flex-wrap gap-2">
              {project.stack.map((item) => (
                <li key={item} className="rounded-full bg-chip px-3 py-1 text-sm text-muted">
                  {item}
                </li>
              ))}
            </ul>
            <dl className="mt-6 space-y-3 border-t border-line pt-5 text-sm">
              {facts.map((fact) => (
                <div key={fact.label} className="grid grid-cols-[4.5rem_1fr] gap-3">
                  <dt className="font-mono text-xs uppercase tracking-[0.14em] text-muted">{fact.label}</dt>
                  <dd className="text-fg">{fact.value}</dd>
                </div>
              ))}
            </dl>
          </aside>
        </div>
      </article>
      <Footer />
    </main>
  );
}
