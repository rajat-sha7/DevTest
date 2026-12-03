"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import { BookOpen, Code2, Home, MoreHorizontal, Terminal, X } from "lucide-react";
import { BASE } from "@/lib/question-routes";

const TABS = [
  { href: "/", label: "Home", Icon: Home, match: (p: string) => p === "/" },
  {
    href: "/questions-answers",
    label: "Questions",
    Icon: BookOpen,
    match: (p: string) => p.startsWith("/questions-answers") || p.startsWith(BASE),
  },
  { href: "/coding-round", label: "Coding", Icon: Code2, match: (p: string) => p.startsWith("/coding-round") },
  { href: "/playground", label: "Playground", Icon: Terminal, match: (p: string) => p.startsWith("/playground") },
];

const MORE = [
  { href: "/ai-agents", label: "AI Agents & LLMs learning path" },
  { href: BASE, label: "All interview questions" },
  { href: "/docbar", label: "Docs" },
  { href: "/about", label: "About DevQnA" },
  { href: "/privacy", label: "Privacy Policy" },
  { href: "/terms", label: "Terms of Use" },
];

/**
 * App-style bottom navigation for phones (hidden from md up). Its height is the CSS
 * variable --tabbar (globals.css), which full-height screens subtract from 100dvh.
 */
export function MobileTabBar() {
  const pathname = usePathname() || "/";
  const [more, setMore] = useState(false);

  // close the sheet whenever the route changes
  useEffect(() => setMore(false), [pathname]);

  const moreActive = MORE.some((m) => m.href !== BASE && pathname.startsWith(m.href));

  return (
    <>
      {more && (
        <div className="md:hidden fixed inset-0 z-[46] print:hidden" role="dialog" aria-modal="true" aria-label="More pages">
          <button aria-label="Close" className="absolute inset-0 bg-[#0b1020]/40 backdrop-blur-[2px]" onClick={() => setMore(false)} />
          <div
            className="absolute inset-x-0 bottom-0 rounded-t-3xl bg-white border-t-2 border-[#0b1020] px-4 pt-3"
            style={{ paddingBottom: "calc(var(--tabbar) + 12px)" }}
          >
            <div className="mx-auto h-1.5 w-10 rounded-full bg-slate-200" aria-hidden />
            <div className="mt-3 flex items-center justify-between">
              <span className="font-headline font-bold text-lg">More</span>
              <button onClick={() => setMore(false)} aria-label="Close" className="w-10 h-10 -mr-2 rounded-full flex items-center justify-center hover:bg-slate-100">
                <X className="w-5 h-5" />
              </button>
            </div>
            <ul className="mt-1 divide-y divide-slate-100">
              {MORE.map((m) => (
                <li key={m.href}>
                  <Link href={m.href} className="flex items-center justify-between py-3.5 text-[15px] font-semibold text-[#0b1020]">
                    {m.label}
                    <span className="text-slate-400" aria-hidden>
                      →
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
        </div>
      )}

      <nav
        aria-label="Main"
        className="md:hidden fixed inset-x-0 bottom-0 z-[44] bg-white/90 backdrop-blur-md border-t border-[#0b1020]/10 shadow-[0_-4px_16px_rgb(11_16_32/.06)] print:hidden"
        style={{ height: "var(--tabbar)", paddingBottom: "env(safe-area-inset-bottom)" }}
      >
        <ul className="h-[54px] grid grid-cols-5">
          {TABS.map(({ href, label, Icon, match }) => {
            const active = !more && match(pathname);
            return (
              <li key={href}>
                <Link
                  href={href}
                  aria-current={active ? "page" : undefined}
                  className={`h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold tracking-tight transition-colors ${
                    active ? "text-[#0b1020]" : "text-slate-400"
                  }`}
                >
                  <span
                    className={`w-11 h-6 rounded-full flex items-center justify-center transition-colors ${
                      active ? "bg-yellow-300" : ""
                    }`}
                  >
                    <Icon className="w-5 h-5" strokeWidth={active ? 2.4 : 1.9} />
                  </span>
                  {label}
                </Link>
              </li>
            );
          })}
          <li>
            <button
              onClick={() => setMore((v) => !v)}
              aria-expanded={more}
              className={`w-full h-full flex flex-col items-center justify-center gap-0.5 text-[10px] font-semibold tracking-tight ${
                more || moreActive ? "text-[#0b1020]" : "text-slate-400"
              }`}
            >
              <span
                className={`w-11 h-6 rounded-full flex items-center justify-center ${
                  more || moreActive ? "bg-yellow-300" : ""
                }`}
              >
                <MoreHorizontal className="w-5 h-5" strokeWidth={1.9} />
              </span>
              More
            </button>
          </li>
        </ul>
      </nav>
    </>
  );
}
