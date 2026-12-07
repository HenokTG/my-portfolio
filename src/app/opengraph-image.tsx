import { site } from "@/lib/content";
import { ogSize, renderOgCard } from "@/lib/og-card";

export const alt = `${site.name}, ${site.role}`;
export const size = ogSize;
export const contentType = "image/png";

export default function OpengraphImage() {
  return renderOgCard({
    eyebrow: site.role,
    title: site.name,
    subtitle: site.tagline,
    chips: ["Django", ".NET", "Kafka", "gRPC", "ClickHouse", "PostgreSQL"],
    footer: site.location,
  });
}
