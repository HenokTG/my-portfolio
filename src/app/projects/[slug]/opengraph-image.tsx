import { getProject, projects, site } from "@/lib/content";
import { ogSize, renderOgCard } from "@/lib/og-card";

export const alt = "Project case study";
export const size = ogSize;
export const contentType = "image/png";

export function generateStaticParams() {
  return projects.map((project) => ({ slug: project.slug }));
}

export default async function ProjectOpengraphImage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const project = getProject(slug);

  return renderOgCard({
    eyebrow: project ? `${project.eyebrow} · ${project.year}` : "Case study",
    title: project?.title ?? site.name,
    subtitle: project?.summary ?? site.tagline,
    chips: project?.stack ?? [],
    footer: site.name,
  });
}
