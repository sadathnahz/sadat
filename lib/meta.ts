import type { Metadata } from "next";
import { person, seo } from "@/content/site";

const https = (host?: string) => (host ? (/^https?:\/\//.test(host) ? host : `https://${host}`).replace(/\/$/, "") : undefined);

/**
 * The public origin this build is served from, read from the host's build-time env, so share
 * previews point at a URL that actually serves the image.
 * Netlify: `URL` (the site's primary domain) in production, `DEPLOY_PRIME_URL` for previews.
 * Vercel: `VERCEL_PROJECT_PRODUCTION_URL` in production, the branch/deploy URL for previews.
 * Anywhere else (local builds): `person.siteUrl`.
 */
export function siteOrigin(): string {
  const e = process.env;
  const host =
    e.NETLIFY === "true"
      ? e.CONTEXT === "production"
        ? e.URL
        : (e.DEPLOY_PRIME_URL ?? e.URL)
      : e.VERCEL
        ? e.VERCEL_ENV === "production"
          ? e.VERCEL_PROJECT_PRODUCTION_URL
          : (e.VERCEL_BRANCH_URL ?? e.VERCEL_URL)
        : undefined;
  return https(host) ?? person.siteUrl;
}

/**
 * Share image: public/og.jpg (1200×630 baseline JPEG, ~100 KB). A plain, stable URL with no query
 * string. To replace it, export a new 1200×630 JPEG as public/og<OG_VERSION>.jpg (bump OG_VERSION, e.g. "-2", so
 * X and Telegram fetch the new one).
 */
const OG_VERSION = "";
const OG_ALT = `${person.name}, Founding designer for startups. I help early-stage teams shape what to build and ship 0→1 products that scale. sadath.xyz`;

export function shareImage() {
  const url = `${siteOrigin()}/og${OG_VERSION}.jpg`;
  return { url, secureUrl: url, width: 1200, height: 630, type: "image/jpeg", alt: OG_ALT };
}

/**
 * Metadata for a page. Next merges `openGraph` and `twitter` shallowly (a page's object replaces the
 * layout's), so every page sets all of them here: its own og:url and title, the share image, and
 * a canonical link pinned to the production domain (person.siteUrl) so previews never compete with it.
 */
export function pageMetadata({ title, description, path }: { title?: string; description: string; path: string }): Metadata {
  const fullTitle = title ? `${title} · ${person.name}` : seo.title;
  const image = shareImage();
  return {
    ...(title ? { title } : {}),
    description,
    alternates: { canonical: new URL(path, person.siteUrl).toString() },
    openGraph: { type: "website", siteName: person.name, url: path, title: fullTitle, description, images: [image] },
    twitter: { card: "summary_large_image", creator: "@Sadathn_", title: fullTitle, description, images: [image] },
  };
}
