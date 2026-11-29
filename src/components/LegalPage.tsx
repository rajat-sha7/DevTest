import Link from "next/link";
import type { ReactNode } from "react";
import { JsonLd } from "@/components/JsonLd";
import { Breadcrumbs, SiteFooter, SiteHeader } from "@/components/SiteChrome";
import { breadcrumb, graph, webPage } from "@/lib/schema";

/** Shared shell for the Privacy Policy and Terms pages: plain, readable, one column. */
export function LegalPage({
  path,
  title,
  description,
  updated,
  children,
}: {
  path: string;
  title: string;
  description: string;
  /** Human-readable "last updated" date, e.g. "29 November 2026". */
  updated: string;
  children: ReactNode;
}) {
  const schema = graph(webPage({ path, name: title, description }), breadcrumb(path, [{ name: title, path }]));

  return (
    <div className="min-h-screen flex flex-col bg-white text-slate-900">
      <JsonLd data={schema} />
      <SiteHeader />
      <main className="flex-1 w-full max-w-3xl mx-auto px-4 sm:px-5 pt-10 sm:pt-14 pb-16">
        <Breadcrumbs trail={[{ name: title }]} />
        <h1 className="mt-6 text-3xl sm:text-4xl font-bold tracking-tight">{title}</h1>
        <p className="mt-2 text-sm text-slate-500">Last updated: {updated}</p>
        <div
          className="mt-8 text-slate-700 leading-relaxed space-y-4
            [&_h2]:mt-10 [&_h2]:mb-3 [&_h2]:text-xl [&_h2]:font-bold [&_h2]:text-slate-900 [&_h2]:tracking-tight
            [&_h3]:mt-6 [&_h3]:font-semibold [&_h3]:text-slate-900
            [&_ul]:list-disc [&_ul]:pl-6 [&_ul]:space-y-1.5
            [&_a]:text-[#2b4bff] [&_a]:underline [&_a]:underline-offset-2
            [&_strong]:text-slate-900"
        >
          {children}
        </div>
        <p className="mt-12 pt-6 border-t border-slate-200 text-sm text-slate-500">
          See also: <Link href="/privacy" className="text-[#2b4bff] hover:underline">Privacy Policy</Link> ·{" "}
          <Link href="/terms" className="text-[#2b4bff] hover:underline">Terms of Use</Link>
        </p>
      </main>
      <SiteFooter />
    </div>
  );
}
