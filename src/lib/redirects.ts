export type StaticRedirect = {
  source: string;
  destination: string;
  permanent: true;
};

/**
 * Permanent redirects shared between next.config.ts and the sitemap canonical/status filter.
 */
export const STATIC_REDIRECTS: StaticRedirect[] = [
  { source: "/dashboard", destination: "/questions-answers", permanent: true },
  { source: "/dashboard/:path*", destination: "/questions-answers/:path*", permanent: true },
  // Historical 404s discovered from code example relative imports in React answers
  {
    source: "/interview-questions/react/revenue-chart",
    destination: "/interview-questions/react/mini-dashboard-app",
    permanent: true,
  },
  {
    source: "/interview-questions/react/products-page",
    destination: "/interview-questions/react/unit-vs-integration-testing",
    permanent: true,
  },
  // Page 1 of any paginated topic hub lives at the topic root
  {
    source: "/interview-questions/:topic/page/1",
    destination: "/interview-questions/:topic",
    permanent: true,
  },
];

/**
 * Checks whether a relative path (e.g. "/dashboard" or "/interview-questions/react/page/1")
 * matches any configured redirect rule so the sitemap never emits redirecting URLs.
 */
export function isRedirectedPath(path: string): boolean {
  const clean = path.split("?")[0].split("#")[0];
  return STATIC_REDIRECTS.some((r) => {
    if (!r.source.includes(":")) return clean === r.source;
    const regexStr =
      "^" +
      r.source
        .replace(/[.+?^${}()|[\]\\]/g, "\\$&")
        .replace(/:[^/]+\*/g, ".*")
        .replace(/:[^/]+/g, "[^/]+") +
      "$";
    return new RegExp(regexStr).test(clean);
  });
}
