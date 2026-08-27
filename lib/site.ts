/**
 * The canonical origin, resolved at build time.
 *
 * Order matters. On Vercel the production URL is known during the build, so a
 * fresh deploy already emits correct canonicals, sitemap entries, and JSON-LD
 * against its `*.vercel.app` address — no placeholder domain to remember to
 * change. Set NEXT_PUBLIC_SITE_URL once a custom domain is attached and it
 * takes precedence everywhere.
 */
function resolve(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return "https://" + vercel.replace(/\/$/, "");

  return "http://localhost:3000";
}

export const SITE_URL = resolve();

/** Bare host, for display in copy where a full URL would be noise. */
export const SITE_HOST = SITE_URL.replace(/^https?:\/\//, "");
