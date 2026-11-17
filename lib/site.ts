const FALLBACK_SITE_URL = "http://localhost:3005";

export function getSiteUrl(): URL {
  const explicit = process.env.NEXT_PUBLIC_SITE_URL?.trim();
  const vercel = process.env.VERCEL_PROJECT_PRODUCTION_URL?.trim();
  const candidate =
    explicit || (vercel ? `https://${vercel}` : FALLBACK_SITE_URL);

  try {
    return new URL(candidate);
  } catch {
    return new URL(FALLBACK_SITE_URL);
  }
}
