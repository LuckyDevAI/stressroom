// Only the app's own addresses may be used as a destination after Stripe pages.
const PROJECT_ID = "18237685-b70b-499e-b5c8-bc11b38c2e2a";
const PRIMARY_ORIGIN = "https://stressroom.app";

const ALLOWED_ORIGINS = new Set([
  PRIMARY_ORIGIN,
  "https://www.stressroom.app",
  "https://stressroom.fun",
  "https://www.stressroom.fun",
  "https://stressroom.lovable.app",
]);

const PREVIEW_ORIGIN = new RegExp(
  `^https://([a-z0-9-]+--)?${PROJECT_ID}\\.(lovable\\.app|lovableproject\\.com)$`,
);

/** Returns the origin of `candidate` when it is one of the app's own, else the primary one. */
export function safeAppOrigin(candidate: unknown): string {
  if (typeof candidate !== "string" || candidate.length > 500) return PRIMARY_ORIGIN;
  try {
    const origin = new URL(candidate).origin;
    if (ALLOWED_ORIGINS.has(origin) || PREVIEW_ORIGIN.test(origin)) return origin;
  } catch { /* not a URL */ }
  return PRIMARY_ORIGIN;
}
