/**
 * Canonical site origin (no trailing slash) used by metadataBase, canonical
 * URLs, Open Graph tags, the sitemap and robots.txt.
 *
 * Resolution order:
 *   1. NEXT_PUBLIC_SITE_URL (explicit, recommended in production)
 *   2. VERCEL_PROJECT_PRODUCTION_URL (set automatically on Vercel)
 *   3. http://localhost:3000 (local development fallback)
 */
function resolveSiteUrl(): string {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  if (explicit) return explicit.replace(/\/+$/, "");

  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  if (vercel) return `https://${vercel.replace(/^https?:\/\//, "").replace(/\/+$/, "")}`;

  return "http://localhost:3000";
}

export const SITE_URL = resolveSiteUrl();
