"use client";

import Link from "next/link";
import { X } from "lucide-react";
import { AI_PATH } from "@/lib/ai-path";
import { ANNOUNCE_ID, ANNOUNCE_KEY } from "@/lib/announce";

/** Site announcement: the AI Agents & LLM track is live, linking to its learning path. Dismissible. */
export function AnnouncementBar() {
  const dismiss = () => {
    document.documentElement.setAttribute("data-announce-dismissed", "");
    try {
      localStorage.setItem(ANNOUNCE_KEY, ANNOUNCE_ID);
    } catch {}
  };

  return (
    <div role="region" aria-label="Announcement" className="announce-bar relative overflow-hidden bg-[#0b1020] text-white border-b-2 border-[#0b1020]">
      <div className="relative max-w-6xl mx-auto pl-3 pr-11 sm:px-12 py-2 sm:py-2.5 flex items-center justify-start sm:justify-center gap-2 sm:gap-3 text-sm">
        <span className="shrink-0 inline-flex items-center rounded-full bg-yellow-300 text-[#0b1020] px-2 py-0.5 text-[10px] sm:text-[11px] font-black uppercase tracking-wider">
          New
        </span>
        <p className="min-w-0 font-semibold truncate">
          <span aria-hidden>🤖 </span>
          <Link href={AI_PATH} className="underline decoration-yellow-300 decoration-2 underline-offset-4 hover:text-yellow-300">
            <span className="sm:hidden">AI Agents &amp; LLM questions are live</span>
            <span className="hidden sm:inline">AI Agents &amp; LLM interview questions are live</span>
          </Link>
          <span aria-hidden className="sm:hidden text-yellow-300"> →</span>
          <span className="hidden sm:inline text-slate-300 font-normal">: 50 questions on RAG, tool calling, MCP, evals and more, with a step-by-step learning path.</span>
        </p>
      </div>
      <button
        type="button"
        onClick={dismiss}
        aria-label="Dismiss announcement"
        className="absolute right-1.5 sm:right-3 top-1/2 -translate-y-1/2 w-8 h-8 rounded-lg flex items-center justify-center text-slate-300 hover:text-white hover:bg-white/10 focus-visible:outline focus-visible:outline-2 focus-visible:outline-yellow-300"
      >
        <X className="w-4 h-4" />
      </button>
    </div>
  );
}
