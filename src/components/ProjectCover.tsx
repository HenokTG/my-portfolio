import Image from "next/image";
import { YouTubePlayer } from "@/components/YouTubePlayer";
import { getVideo, type Project } from "@/lib/content";

type ProjectCoverProps = {
  project: Project;
  priority?: boolean;
  sizes?: string;
};

function WindowBar({ label }: { label: string }) {
  return (
    <div className="flex items-center gap-2 border-b border-line px-3 py-2">
      <span className="h-2 w-2 rounded-full bg-line" />
      <span className="h-2 w-2 rounded-full bg-line" />
      <span className="h-2 w-2 rounded-full bg-line" />
      <span className="ml-2 truncate font-mono text-[11px] text-muted">{label}</span>
    </div>
  );
}

function GeneratedCover({ project }: { project: Project }) {
  return (
    <>
      <div
        aria-hidden="true"
        className="absolute inset-0 opacity-70"
        style={{
          backgroundImage:
            "linear-gradient(135deg, color-mix(in srgb, var(--accent) 16%, transparent) 0%, transparent 42%), repeating-linear-gradient(-18deg, transparent, transparent 18px, color-mix(in srgb, var(--line) 70%, transparent) 18px, color-mix(in srgb, var(--line) 70%, transparent) 19px)",
        }}
      />
      <div className="absolute inset-0 flex flex-col justify-end gap-3 p-6 sm:p-8">
        <p className="font-mono text-[11px] uppercase tracking-[0.2em] text-accent">
          {project.eyebrow}
        </p>
        <p className="max-w-md font-display text-2xl leading-tight tracking-tight text-fg sm:text-3xl">
          {project.title}
        </p>
        <ul className="flex flex-wrap gap-2">
          {project.stack.slice(0, 4).map((item) => (
            <li
              key={item}
              className="rounded-full border border-line bg-surface/80 px-2.5 py-1 font-mono text-[10px] uppercase tracking-wide text-muted"
            >
              {item}
            </li>
          ))}
        </ul>
      </div>
    </>
  );
}

/** Card cover: the first screenshot if there is one, otherwise a generated title card. */
export function ProjectCover({
  project,
  priority = false,
  sizes = "(min-width: 1024px) 50vw, 100vw",
}: ProjectCoverProps) {
  const shot = project.screenshots[0];

  return (
    <div className="relative overflow-hidden rounded-2xl border border-line bg-surface-2">
      <WindowBar label={`${project.slug}.preview`} />
      <div className="relative aspect-[16/10] overflow-hidden">
        {shot ? (
          <Image
            src={shot.src}
            alt={shot.alt}
            fill
            sizes={sizes}
            priority={priority}
            className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
          />
        ) : (
          <GeneratedCover project={project} />
        )}
      </div>
    </div>
  );
}

/** Project page gallery: walkthrough video first (when it has a YouTube id), then every screenshot. */
export function ProjectGallery({ project }: { project: Project }) {
  const { screenshots } = project;
  const video = getVideo(project);
  if (!video && screenshots.length === 0) {
    return null;
  }

  return (
    <div className="mt-12 grid gap-5 lg:grid-cols-2">
      {video ? (
        <figure className="overflow-hidden rounded-2xl border border-line bg-surface-2 lg:col-span-2">
          <WindowBar label={`${project.slug} / walkthrough`} />
          <div className="relative aspect-video bg-bg">
            <YouTubePlayer youtubeId={video.youtubeId} title={video.title} poster={screenshots[0]} />
          </div>
          <figcaption className="border-t border-line px-4 py-3 text-sm text-muted">{video.title}</figcaption>
        </figure>
      ) : null}
      {screenshots.map((shot, index) => (
        <a
          key={shot.src}
          href={shot.src}
          target="_blank"
          rel="noreferrer"
          className="group overflow-hidden rounded-2xl border border-line bg-surface-2 transition hover:border-accent/50"
        >
          <WindowBar label={`${project.slug} / shot-${String(index + 1).padStart(2, "0")}`} />
          <div className="relative aspect-[16/10] overflow-hidden">
            <Image
              src={shot.src}
              alt={shot.alt}
              fill
              sizes="(min-width: 1024px) 50vw, 100vw"
              className="object-cover object-top transition duration-500 group-hover:scale-[1.02]"
            />
          </div>
          <p className="border-t border-line px-4 py-3 text-sm text-muted">{shot.alt}</p>
        </a>
      ))}
    </div>
  );
}
