import { ArrowUpRightIcon } from "@/components/icons";
import { site, stats } from "@/lib/content";

export function Hero() {
  return (
    <section className="mesh relative overflow-hidden px-5 pb-16 pt-28 sm:px-8 sm:pb-24 sm:pt-36">
      <div className="mx-auto grid max-w-6xl gap-12 lg:grid-cols-[minmax(0,1.15fr)_minmax(0,0.85fr)] lg:items-end">
        <div>
          <p className="reveal font-mono text-xs uppercase tracking-[0.22em] text-accent">
            {site.location} · {site.availability}
          </p>
          <h1 className="reveal reveal-delay-1 mt-5 font-display text-[clamp(2.8rem,9vw,6.4rem)] leading-[0.92] tracking-tight">
            {site.name}
          </h1>
          <p className="reveal reveal-delay-2 mt-4 font-display text-2xl text-muted sm:text-3xl">
            {site.role}
          </p>
          <p className="reveal reveal-delay-3 mt-6 max-w-xl text-base leading-7 text-muted sm:text-lg">
            {site.tagline}
          </p>
          <div className="reveal reveal-delay-3 mt-8 flex flex-col gap-3 sm:flex-row">
            <a
              href="#work"
              className="inline-flex items-center justify-center gap-2 rounded-full bg-accent px-6 py-3 text-sm font-medium text-accent-ink transition hover:opacity-90"
            >
              View selected work
              <ArrowUpRightIcon className="h-4 w-4" />
            </a>
            <a
              href={site.cvPath}
              download
              className="inline-flex items-center justify-center rounded-full border border-line px-6 py-3 text-sm transition hover:border-accent hover:text-accent"
            >
              Download CV
            </a>
          </div>
        </div>
        <div className="reveal reveal-delay-2 grid gap-4 sm:grid-cols-3 lg:grid-cols-1">
          {stats.map((stat) => (
            <div
              key={stat.label}
              className="rounded-2xl border border-line bg-surface/70 px-5 py-5 backdrop-blur"
            >
              <p className="font-display text-4xl tracking-tight text-accent">{stat.value}</p>
              <p className="mt-1 text-sm text-muted">{stat.label}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
