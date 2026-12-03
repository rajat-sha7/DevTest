"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useRef, useState } from "react";
import { createPortal } from "react-dom";
import { BookOpen, Bot, Code2, FileText, Home, Info, ListChecks, Menu, Terminal, X } from "lucide-react";
import { LogoMark } from "@/components/Logo";
import { BASE, TOPIC_IDS, TOPIC_INFO, topicPath } from "@/lib/question-routes";

const LINKS = [
  { href: "/", label: "Home", Icon: Home },
  { href: "/questions-answers", label: "Study app", Icon: BookOpen },
  { href: BASE, label: "All questions", Icon: ListChecks },
  { href: "/coding-round", label: "Coding round", Icon: Code2 },
  { href: "/ai-agents", label: "AI learning path", Icon: Bot },
  { href: "/playground", label: "Playground", Icon: Terminal },
  { href: "/docbar", label: "Docs", Icon: FileText },
  { href: "/about", label: "About", Icon: Info },
];

const DOT: Record<string, string> = {
  nextjs: "bg-[#0b1020]",
  react: "bg-sky-400",
  javascript: "bg-yellow-400",
  "html-css": "bg-pink-400",
  "react-hooks": "bg-violet-400",
  "ai-agents": "bg-emerald-400",
};

/**
 * Hamburger button (phones only) that slides a navigation drawer in from the left.
 * `tone` matches the button to the header it sits in.
 */
export function MobileMenu({ tone = "light" }: { tone?: "light" | "dark" }) {
  const pathname = usePathname() || "/";
  const [open, setOpen] = useState(false);
  // the drawer is portalled to <body>: headers use backdrop-blur, which would otherwise
  // become the containing block for `position: fixed` and squash the drawer into the header
  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);
  const closeRef = useRef<HTMLButtonElement>(null);

  useEffect(() => setOpen(false), [pathname]);

  useEffect(() => {
    if (!open) return;
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    window.addEventListener("keydown", onKey);
    return () => {
      document.body.style.overflow = prev;
      window.removeEventListener("keydown", onKey);
    };
  }, [open]);

  const isActive = (href: string) => (href === "/" ? pathname === "/" : pathname.startsWith(href));

  return (
    <>
      <button
        type="button"
        onClick={() => setOpen(true)}
        aria-label="Open menu"
        aria-expanded={open}
        className={`md:hidden -ml-1.5 w-10 h-10 rounded-xl flex items-center justify-center shrink-0 transition-colors ${
          tone === "dark" ? "text-white hover:bg-white/15" : "text-[#0b1020] hover:bg-[#0b1020]/5"
        }`}
      >
        <Menu className="w-6 h-6" />
      </button>

      {mounted && createPortal(
      <div className={`md:hidden fixed inset-0 z-[60] print:hidden ${open ? "" : "pointer-events-none"}`} aria-hidden={!open}>
        {/* backdrop */}
        <div
          onClick={() => setOpen(false)}
          className={`absolute inset-0 bg-[#0b1020]/45 backdrop-blur-[2px] transition-opacity duration-300 ${open ? "opacity-100" : "opacity-0"}`}
        />

        {/* drawer */}
        <aside
          role="dialog"
          aria-modal="true"
          aria-label="Menu"
          inert={!open}
          className={`absolute inset-y-0 left-0 w-[82%] max-w-[320px] bg-[#fff8ec] text-[#0b1020] border-r-2 border-[#0b1020] flex flex-col shadow-[6px_0_0_#0b1020] transition-transform duration-300 ease-[cubic-bezier(.22,1,.36,1)] ${
            open ? "translate-x-0" : "-translate-x-[calc(100%+8px)]"
          }`}
          style={{ paddingTop: "env(safe-area-inset-top)", paddingBottom: "env(safe-area-inset-bottom)" }}
        >
          <div className="h-16 px-4 flex items-center justify-between border-b-2 border-[#0b1020] shrink-0">
            <Link href="/" className="font-extrabold text-lg tracking-tight flex items-center gap-2">
              <LogoMark />
              DevQnA
            </Link>
            <button
              ref={closeRef}
              type="button"
              onClick={() => setOpen(false)}
              aria-label="Close menu"
              className="w-10 h-10 -mr-1.5 rounded-xl flex items-center justify-center hover:bg-[#0b1020]/5"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <nav className="flex-1 overflow-y-auto px-3 py-4">
            <ul className="space-y-1">
              {LINKS.map(({ href, label, Icon }) => {
                const active = isActive(href);
                return (
                  <li key={href}>
                    <Link
                      href={href}
                      aria-current={active ? "page" : undefined}
                      className={`flex items-center gap-3 rounded-xl px-3 py-2.5 text-[15px] font-semibold transition-colors ${
                        active ? "bg-yellow-300 border-2 border-[#0b1020]" : "border-2 border-transparent hover:bg-white"
                      }`}
                    >
                      <Icon className="w-[18px] h-[18px]" strokeWidth={active ? 2.5 : 2} />
                      {label}
                    </Link>
                  </li>
                );
              })}
            </ul>

            <div className="mt-6 px-3 text-[11px] font-bold uppercase tracking-[0.12em] text-slate-500">Topics</div>
            <ul className="mt-2 space-y-0.5">
              {TOPIC_IDS.map((t) => (
                <li key={t}>
                  <Link href={topicPath(t)} className="flex items-center gap-3 rounded-xl px-3 py-2 text-[15px] font-medium hover:bg-white">
                    <span className={`w-2 h-2 rounded-full ${DOT[t] ?? "bg-slate-400"}`} aria-hidden />
                    {TOPIC_INFO[t].label}
                  </Link>
                </li>
              ))}
            </ul>
          </nav>

          <div className="shrink-0 border-t-2 border-[#0b1020] p-4 space-y-3">
            <Link
              href="/questions-answers"
              className="block w-full rounded-xl bg-[#0b1020] text-white text-center font-bold py-3 hover:bg-[#2b4bff] transition-colors"
            >
              Start practising
            </Link>
            <div className="flex justify-center gap-5 text-xs text-slate-500">
              <Link href="/privacy" className="hover:text-[#0b1020]">Privacy</Link>
              <Link href="/terms" className="hover:text-[#0b1020]">Terms</Link>
            </div>
          </div>
        </aside>
      </div>,
      document.body
      )}
    </>
  );
}
