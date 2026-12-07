/**
 * Absolute origin of the deployed site, used for metadata, the sitemap and robots.txt.
 *
 * Order: NEXT_PUBLIC_SITE_URL (set this once you have a custom domain),
 * then Vercel's production domain (set automatically on Vercel), then localhost.
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL;
  if (explicit) {
    return explicit.replace(/\/+$/, "");
  }
  const vercelProduction = process.env.VERCEL_PROJECT_PRODUCTION_URL;
  if (vercelProduction) {
    return `https://${vercelProduction}`;
  }
  return "http://localhost:3000";
}

export const siteUrl = resolveSiteUrl();
