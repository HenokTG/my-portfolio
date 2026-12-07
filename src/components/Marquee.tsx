const items = [
  "Django",
  ".NET",
  "Kafka",
  "gRPC",
  "ClickHouse",
  "PostgreSQL",
  "Redis",
  "GraphQL",
  "Go",
  "React",
  "Next.js",
  "Docker",
];

export function Marquee() {
  const row = [...items, ...items];

  return (
    <div className="relative overflow-hidden border-y border-line py-4">
      <div className="pointer-events-none absolute inset-y-0 left-0 z-10 w-16 bg-linear-to-r from-bg to-transparent sm:w-28" />
      <div className="pointer-events-none absolute inset-y-0 right-0 z-10 w-16 bg-linear-to-l from-bg to-transparent sm:w-28" />
      <div className="marquee-track flex w-max gap-10 pr-10">
        {row.map((item, index) => (
          <span key={`${item}-${index}`} className="font-display text-xl tracking-tight text-muted sm:text-2xl">
            {item}
            <span className="ml-10 text-accent/70">/</span>
          </span>
        ))}
      </div>
    </div>
  );
}
