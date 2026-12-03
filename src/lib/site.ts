import type { Metadata } from "next";

/**
 * Single source of truth for brand + SEO values.
 * Set NEXT_PUBLIC_SITE_URL in production (defaults to https://www.devqna.online)
 * so canonical URLs, the sitemap and social cards point at the real site.
 */
export const SITE = {
  name: "DevQnA",
  tagline: "Frontend interview prep",
  title: "DevQnA | Frontend interview prep",
  description:
    "Practice Next.js, React, JavaScript and HTML/CSS interview questions with clear answers and runnable code, plus timed coding tasks and a live JavaScript, TypeScript and HTML playground. Free, no account needed.",
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://www.devqna.online").replace(/\/+$/, ""),
  locale: "en_US",
  contactEmail: "hello@devqna.online",
  /**
   * Official DevQnA profiles (GitHub, LinkedIn, X...). Emitted as Organization `sameAs` so Google
   * can tie the brand name to the site. Add only real, live profile URLs.
   */
  sameAs: [] as string[],
  themeColor: "#2b4bff",
  keywords: [
    "frontend interview questions",
    "react interview questions",
    "next.js interview questions",
    "javascript interview questions",
    "html css interview questions",
    "react hooks",
    "coding interview practice",
    "javascript playground",
    "typescript playground",
  ],
} as const;

/** "Last updated" date shown on the Privacy Policy and Terms pages. Bump it when either changes. */
export const LEGAL_UPDATED = "29 November 2026";

/** Bare host for display, e.g. "www.devqna.online". */
export const SITE_HOST = new URL(SITE.url).host;

/**
 * Absolute URL on the canonical (www) origin, with no trailing slash anywhere, the homepage
 * included (`https://www.devqna.online`). That is exactly what Next.js emits for the
 * `canonical: "/"` and `og:url` tags, so those, structured data and the sitemap are byte-identical.
 */
export const abs = (path = "/") => {
  if (path === "/") return SITE.url;
  const normalized = path.startsWith("/") ? path : `/${path}`;
  const clean = normalized.length > 1 ? normalized.replace(/\/+$/, "") : normalized;
  return `${SITE.url}${clean}`;
};

/**
 * Page-level `openGraph` / `twitter` replace the root ones instead of merging,
 * so every page builds its social tags (and share image) through this helper.
 * Pass `image: null` on routes that provide their own `opengraph-image.tsx` / `twitter-image.tsx`
 * so Next.js emits the route-specific image URL automatically.
 */
export function socialMeta(
  title: string,
  description: string,
  path: string,
  type: "website" | "article" = "website",
  image: string | null = "/opengraph-image"
): Pick<Metadata, "openGraph" | "twitter"> {
  return {
    openGraph: {
      type,
      title,
      description,
      url: abs(path),
      siteName: SITE.name,
      locale: SITE.locale,
      ...(image ? { images: [{ url: image, width: 1200, height: 630, alt: title }] } : {}),
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      ...(image ? { images: [image === "/opengraph-image" ? "/twitter-image" : image] } : {}),
    },
  };
}
