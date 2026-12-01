"use client";

import { useEffect, useRef, useState, type ReactNode } from "react";
import { Pause, Play } from "lucide-react";

export function useInView<T extends Element>(threshold = 0.2) {
  const ref = useRef<T>(null);
  const [seen, setSeen] = useState(false);
  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    const io = new IntersectionObserver(
      ([e]) => {
        if (e.isIntersecting) {
          setSeen(true);
          io.disconnect();
        }
      },
      { threshold }
    );
    io.observe(el);
    return () => io.disconnect();
  }, [threshold]);
  return [ref, seen] as const;
}

/** Fades and lifts children in when scrolled into view. */
export function Reveal({
  children,
  delay = 0,
  className = "",
}: {
  children: ReactNode;
  delay?: number;
  className?: string;
}) {
  const [ref, seen] = useInView<HTMLDivElement>(0.12);
  return (
    <div
      ref={ref}
      style={{ transitionDelay: `${delay}ms` }}
      className={`reveal transition-all duration-700 ease-out ${
        seen ? "opacity-100 translate-y-0" : "opacity-0 translate-y-6"
      } ${className}`}
    >
      {children}
    </div>
  );
}

/** Counts from 0 to `to` once visible. */
export function CountUp({ to, duration = 1400 }: { to: number; duration?: number }) {
  const [ref, seen] = useInView<HTMLSpanElement>(0.5);
  // server HTML (and no-JS visitors / crawlers) get the real number; the count-up runs after hydration
  const [n, setN] = useState(to);
  useEffect(() => {
    if (!seen) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setN(to);
      return;
    }
    let raf = 0;
    const start = performance.now();
    const tick = (t: number) => {
      const p = Math.min((t - start) / duration, 1);
      setN(Math.round(to * (1 - Math.pow(1 - p, 3))));
      if (p < 1) raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
  }, [seen, to, duration]);
  return (
    <span ref={ref} className="tabular-nums">
      {n}
    </span>
  );
}

/** A bar that fills to `percent` once visible. */
export function FillBar({ percent, className = "", track = "bg-slate-100" }: { percent: number; className?: string; track?: string }) {
  const [ref, seen] = useInView<HTMLDivElement>(0.5);
  return (
    <div ref={ref} className={`h-3 rounded-full overflow-hidden ${track}`}>
      <div
        className={`h-full rounded-full transition-[width] duration-1000 ease-out ${className}`}
        style={{ width: seen ? `${percent}%` : "0%" }}
      />
    </div>
  );
}

const WORDS: { text: string; bg: string; fg: string }[] = [
  { text: "frontend", bg: "#6ee7b7", fg: "#0b1020" },
  { text: "React", bg: "#7dd3fc", fg: "#0b1020" },
  { text: "Next.js", bg: "#0b1020", fg: "#ffffff" },
  { text: "JavaScript", bg: "#fde047", fg: "#0b1020" },
  { text: "CSS", bg: "#f9a8d4", fg: "#0b1020" },
];

/**
 * A sticker in the headline that flips through the topics. All words share one grid
 * cell, so the sticker keeps the width of the longest word and the line never jumps.
 * Reduced-motion users see the first word only.
 */
export function RotatingWord({ interval = 2200 }: { interval?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const id = window.setInterval(() => setI((n) => (n + 1) % WORDS.length), interval);
    return () => window.clearInterval(id);
  }, [interval]);
  const w = WORDS[i];
  return (
    <span
      className="inline-grid whitespace-nowrap -rotate-2 mx-0.5 px-2.5 sm:px-3 rounded-xl border-[3px] border-[#0b1020] shadow-[4px_4px_0_#0b1020] transition-colors duration-500 [perspective:600px]"
      style={{ backgroundColor: w.bg, color: w.fg }}
    >
      <span className="sr-only">{WORDS.map((x) => x.text).join(", ")}</span>
      {WORDS.map((x, n) => {
        const state = n === i ? "in" : n === (i - 1 + WORDS.length) % WORDS.length ? "out" : "wait";
        return (
          <span
            key={x.text}
            aria-hidden
            className="[grid-area:1/1] text-center transition-all duration-500 ease-[cubic-bezier(.2,.8,.2,1)]"
            style={{
              opacity: state === "in" ? 1 : 0,
              transform:
                state === "in" ? "translateY(0) rotateX(0)" : state === "out" ? "translateY(-45%) rotateX(80deg)" : "translateY(45%) rotateX(-80deg)",
            }}
          >
            {x.text}
          </span>
        );
      })}
    </span>
  );
}

/** Hand-drawn squiggle that draws itself under a word once on load. */
export function Squiggle({ children }: { children: ReactNode }) {
  return (
    <span className="relative inline-block whitespace-nowrap">
      <span className="relative z-10">{children}</span>
      <svg
        aria-hidden
        viewBox="0 0 200 24"
        preserveAspectRatio="none"
        className="absolute left-0 -bottom-[0.12em] w-full h-[0.32em] overflow-visible"
      >
        <path
          d="M3 15 C 30 5, 45 21, 72 12 S 115 4, 140 13 S 182 19, 197 8"
          fill="none"
          stroke="#fde047"
          strokeWidth="9"
          strokeLinecap="round"
          pathLength={1}
          className="anim-draw"
        />
      </svg>
    </span>
  );
}

export interface HeroItem {
  id: string;
  topicLabel: string;
  topicChip: string;
  difficulty: string;
  diffChip: string;
  question: string;
  summary: string;
  code: string;
}


const TOKEN = /(\/\/.*$)|("(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'|`(?:[^`\\]|\\.)*`)|\b(const|let|var|function|return|import|from|export|default|async|await|if|else|new|class|useState|useEffect|use)\b|\b(\d+)\b|([A-Za-z_$][\w$]*)(?=\()/g;

function Highlight({ line }: { line: string }) {
  const out: ReactNode[] = [];
  let last = 0;
  let k = 0;
  for (const m of line.matchAll(TOKEN)) {
    const i = m.index ?? 0;
    if (i > last) out.push(line.slice(last, i));
    const color = m[1] ? "#7c8aa5" : m[2] ? "#86efac" : m[3] ? "#ff7ab8" : m[4] ? "#ffd84d" : "#7dd3fc";
    out.push(
      <span key={k++} style={{ color }}>
        {m[0]}
      </span>
    );
    last = i + m[0].length;
  }
  if (last < line.length) out.push(line.slice(last));
  return <>{out.length ? out : " "}</>;
}

const DURATION = 8000;
// timeline inside one scene (ms)
const T_SUM = 700; // short answer fades in
const T_CODE = 1200; // code starts typing
const T_DONE = 5600; // code finished, "Mastered" stamp
const STEP = 33; // re-render at most ~30fps

type Phase = "read" | "type" | "done";
const PHASE_LABEL: Record<Phase, string> = { read: "Reading question", type: "Running example", done: "Mastered" };

function SceneView({ item, t, active }: { item: HeroItem; t: number; active: boolean }) {
  // inactive scenes render fully (but invisible) so the stack keeps a stable height
  const local = active ? t : DURATION;
  const words = item.question.split(" ");
  const shownWords = Math.min(words.length, Math.floor(local / 45) + 1);
  const lines = item.code.split("\n");
  const totalChars = item.code.length;
  const typed = Math.round(Math.max(0, Math.min(1, (local - T_CODE) / (T_DONE - T_CODE - 200))) * totalChars);
  const typing = active && local >= T_CODE && typed < totalChars;
  const done = local >= T_DONE;

  let left = typed;
  return (
    <div
      aria-hidden={!active}
      className={`[grid-area:1/1] p-4 sm:p-5 md:p-6 transition-opacity duration-500 ${active ? "opacity-100" : "opacity-0 pointer-events-none"}`}
    >
      <div className="flex items-center gap-2 text-xs sm:text-sm">
        <span className={`px-2 py-0.5 rounded font-bold ${item.topicChip}`}>{item.topicLabel}</span>
        <span className={`px-2 py-0.5 rounded font-bold ${item.diffChip}`}>{item.difficulty}</span>
      </div>
      <h2 className="mt-3 text-lg sm:text-xl md:text-2xl font-bold leading-snug">
        {words.map((w, k) => (
          <span key={k} className="transition-opacity duration-300" style={{ opacity: k < shownWords ? 1 : 0 }}>
            {w}{" "}
          </span>
        ))}
      </h2>
      <p
        className="mt-2 text-sm sm:text-base text-slate-300 leading-relaxed line-clamp-2 transition-all duration-500"
        style={{ opacity: local >= T_SUM ? 1 : 0, transform: local >= T_SUM ? "none" : "translateY(6px)" }}
      >
        {item.summary}
      </p>
      <div className="relative mt-4">
        <pre className="bg-black/50 border border-white/10 text-slate-100 rounded-lg p-3 sm:p-4 text-[12px] sm:text-[13px] leading-5 sm:leading-6 overflow-hidden font-code h-[11rem] sm:h-[13.5rem]">
          <code>
            {lines.map((l, k) => {
              const n = Math.max(0, Math.min(l.length, left));
              const caretHere = typing && left >= 0 && left <= l.length;
              left -= l.length + 1;
              return (
                <span key={k} className="block whitespace-pre">
                  <Highlight line={l.slice(0, n)} />
                  {caretHere && <span className="anim-caret inline-block w-[0.55em] h-[1.1em] -mb-[0.2em] bg-yellow-300" />}
                </span>
              );
            })}
          </code>
        </pre>
        {/* stamp */}
        {done && (
          <span className="anim-pop-in absolute right-3 bottom-3 inline-flex items-center gap-1.5 rounded-full bg-emerald-400 text-[#0b1020] border-2 border-[#0b1020] px-3 py-1 text-xs sm:text-sm font-extrabold">
            ✓ Mastered
          </span>
        )}
      </div>
    </div>
  );
}

/**
 * Mini editor that plays the study flow: each topic tab is a scene where the question
 * appears, the short answer follows, the code types itself out and the card is marked
 * mastered. Click the stage to play/pause, click a tab to jump to it.
 */
export function HeroCarousel({ items }: { items: HeroItem[] }) {
  const [scene, setScene] = useState(0);
  const [t, setT] = useState(0);
  const [playing, setPlaying] = useState(true);
  const [visible, setVisible] = useState(true);
  const root = useRef<HTMLDivElement>(null);
  const elapsed = useRef(0);
  const fills = useRef<(HTMLElement | null)[]>([]);
  const total = items.length * DURATION;

  const paint = (ms: number) => {
    const s = Math.max(0, Math.min(items.length - 1, Math.floor(ms / DURATION)));
    const local = ms - s * DURATION;
    setScene((p) => (p === s ? p : s));
    setT((p) => {
      const q = Math.floor(local / STEP) * STEP;
      return p === q ? p : q;
    });
    fills.current.forEach((f, n) => {
      if (!f) return;
      f.style.transform = `scaleX(${n < s ? 1 : n > s ? 0 : local / DURATION})`;
    });
  };

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
      setPlaying(false);
      // show the first scene complete instead of a blank editor
      elapsed.current = T_DONE;
      paint(T_DONE);
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  // do no work while the card is scrolled away or the tab is in the background
  useEffect(() => {
    const el = root.current;
    if (!el) return;
    let inView = true;
    const apply = () => setVisible(inView && document.visibilityState === "visible");
    const io = new IntersectionObserver(([e]) => {
      inView = e.isIntersecting;
      apply();
    });
    io.observe(el);
    document.addEventListener("visibilitychange", apply);
    return () => {
      io.disconnect();
      document.removeEventListener("visibilitychange", apply);
    };
  }, []);

  useEffect(() => {
    if (!playing || !visible) return;
    let raf = 0;
    let last = performance.now();
    const tick = (now: number) => {
      elapsed.current = (elapsed.current + Math.max(0, now - last)) % total;
      last = now;
      paint(elapsed.current);
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(raf);
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [playing, visible, total]);

  const seek = (n: number) => {
    elapsed.current = n * DURATION;
    paint(elapsed.current);
  };

  const phase: Phase = t >= T_DONE ? "done" : t >= T_CODE ? "type" : "read";
  const mastered = scene + (phase === "done" ? 1 : 0);

  return (
    <div ref={root} className="rounded-2xl overflow-hidden min-w-0 bg-[#0b1020] border-2 border-[#0b1020] text-white select-none">
      {/* window chrome + topic tabs */}
      <div className="flex items-stretch bg-[#161c33] border-b border-white/10">
        <div className="flex items-center gap-1.5 px-3 sm:px-4 shrink-0" aria-hidden>
          <span className="w-2.5 h-2.5 rounded-full bg-rose-400" />
          <span className="w-2.5 h-2.5 rounded-full bg-amber-300" />
          <span className="w-2.5 h-2.5 rounded-full bg-emerald-400" />
        </div>
        <div className="flex-1 flex min-w-0">
          {items.map((it, n) => (
            <button
              key={it.id}
              onClick={() => seek(n)}
              aria-label={`Go to ${it.topicLabel}`}
              aria-current={n === scene}
              className={`relative flex-1 min-w-0 px-2 py-2.5 text-[11px] sm:text-xs font-bold truncate transition-colors ${
                n === scene ? "bg-[#0b1020] text-white" : "text-slate-400 hover:text-white"
              }`}
            >
              {it.topicLabel}
              <span className="absolute left-0 right-0 bottom-0 h-0.5 bg-white/10 overflow-hidden">
                <span
                  ref={(el) => {
                    fills.current[n] = el;
                  }}
                  className="absolute inset-0 origin-left bg-yellow-300"
                  style={{ transform: "scaleX(0)" }}
                />
              </span>
            </button>
          ))}
        </div>
      </div>

      {/* stage */}
      <div
        role="button"
        tabIndex={0}
        aria-label={playing ? "Pause walkthrough" : "Play walkthrough"}
        onClick={() => setPlaying((p) => !p)}
        onKeyDown={(e) => {
          if (e.key === " " || e.key === "Enter") {
            e.preventDefault();
            setPlaying((p) => !p);
          }
        }}
        className="relative cursor-pointer outline-none focus-visible:ring-2 focus-visible:ring-blue-400"
      >
        <div className="grid grid-cols-[minmax(0,1fr)]">
          {items.map((item, n) => (
            <SceneView key={item.id} item={item} t={t} active={n === scene} />
          ))}
        </div>

        {/* paused overlay */}
        <div
          className={`absolute inset-0 flex items-center justify-center bg-slate-950/55 backdrop-blur-[2px] transition-opacity duration-300 ${
            playing ? "opacity-0 pointer-events-none" : "opacity-100"
          }`}
        >
          <span className="w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-yellow-300 text-[#0b1020] border-2 border-[#0b1020] flex items-center justify-center shadow-2xl">
            <Play className="w-7 h-7 ml-1 fill-current" />
          </span>
        </div>
      </div>

      {/* status bar */}
      <div className="flex items-center gap-2 sm:gap-3 px-3 sm:px-4 py-2 bg-[#161c33] border-t border-white/10 text-xs">
        <button
          onClick={() => setPlaying((p) => !p)}
          aria-label={playing ? "Pause" : "Play"}
          className="w-7 h-7 rounded-full flex items-center justify-center hover:bg-white/10 transition-colors shrink-0"
        >
          {playing ? <Pause className="w-3.5 h-3.5 fill-current" /> : <Play className="w-3.5 h-3.5 ml-0.5 fill-current" />}
        </button>
        <span className="flex items-center gap-2 font-semibold text-slate-300 min-w-0 truncate" aria-live="off">
          <span
            className={`w-2 h-2 rounded-full shrink-0 ${phase === "done" ? "bg-emerald-400" : phase === "type" ? "bg-yellow-300 anim-caret" : "bg-sky-300"}`}
          />
          {PHASE_LABEL[phase]}
        </span>
        <span className="ml-auto flex items-center gap-1.5 shrink-0" aria-label={`${mastered} of ${items.length} mastered`}>
          {items.map((it, n) => (
            <span
              key={it.id}
              className={`w-2 h-2 rounded-full transition-colors duration-300 ${n < mastered ? "bg-emerald-400" : "bg-white/20"}`}
            />
          ))}
          <span className="ml-1 tabular-nums text-slate-400">
            {mastered}/{items.length}
          </span>
        </span>
      </div>
    </div>
  );
}
