/**
 * Minimal sliding row of keywords on a white band. Each keyword has a small looping line icon that
 * hints at the concept (event loop spins, promise resolves, flex items shift...). Pure SVG + CSS
 * (see globals.css "concept pills"), so it renders on the server with no JavaScript.
 * Decorative: hidden from assistive tech.
 */
import type { ReactElement, ReactNode } from "react";

const INK = "#0b1020";
const BLUE = "#2b4bff";
const FAINT = "rgb(11 16 32 / .15)";

const Svg = ({ children }: { children: ReactNode }) => (
  <svg viewBox="0 0 20 20" className="w-5 h-5 shrink-0 overflow-visible">
    {children}
  </svg>
);

const ICONS: Record<string, () => ReactElement> = {
  loop: () => (
    <Svg>
      <circle cx="10" cy="10" r="7" fill="none" stroke={FAINT} strokeWidth="2" />
      <g className="pi-spin">
        <circle cx="10" cy="3" r="2.6" fill={BLUE} />
      </g>
    </Svg>
  ),
  promise: () => (
    <Svg>
      <circle className="pi-resolve" cx="10" cy="10" r="8" stroke={INK} strokeWidth="1.5" />
      <path className="pi-tick" d="M6 10.3l2.6 2.6L14 7.5" fill="none" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
    </Svg>
  ),
  flex: () => (
    <Svg>
      <rect className="pi-f1" x="1" y="6" width="5" height="8" rx="1.2" fill={INK} />
      <rect x="7.5" y="6" width="5" height="8" rx="1.2" fill={INK} opacity=".6" />
      <rect className="pi-f3" x="14" y="6" width="5" height="8" rx="1.2" fill={BLUE} />
    </Svg>
  ),
  grid: () => (
    <Svg>
      {[0, 1, 2, 3].map((i) => (
        <rect
          key={i}
          className="pi-cell"
          style={{ animationDelay: `${i * 0.35}s` }}
          x={2 + (i % 2) * 9}
          y={2 + Math.floor(i / 2) * 9}
          width="7"
          height="7"
          rx="1.5"
        />
      ))}
    </Svg>
  ),
  effect: () => (
    <Svg>
      <circle className="pi-ripple" cx="10" cy="10" r="8" fill="none" stroke={BLUE} strokeWidth="1.5" />
      <circle cx="10" cy="10" r="3.5" fill={INK} />
    </Svg>
  ),
  hydrate: () => (
    <Svg>
      <rect x="1.5" y="3" width="17" height="14" rx="2.5" fill="#fff" stroke={INK} strokeWidth="1.5" />
      <rect x="4.5" y="7.5" width="11" height="2.2" rx="1.1" fill={FAINT} />
      <rect className="pi-fill" x="4.5" y="7.5" width="11" height="2.2" rx="1.1" fill={BLUE} />
      <rect x="4.5" y="11.5" width="7" height="2.2" rx="1.1" fill={FAINT} />
      <rect className="pi-fill" style={{ animationDelay: ".4s" }} x="4.5" y="11.5" width="7" height="2.2" rx="1.1" fill={BLUE} />
    </Svg>
  ),
  cache: () => (
    <Svg>
      <path className="pi-bolt" d="M11.5 1.5L4.5 11h5l-1 7.5 7-9.5h-5z" fill="#fff" stroke={INK} strokeWidth="1.4" strokeLinejoin="round" />
    </Svg>
  ),
  suspense: () => (
    <Svg>
      {[0, 1, 2].map((i) => (
        <circle key={i} className="pi-dot" style={{ animationDelay: `${i * 0.15}s` }} cx={4 + i * 6} cy="10" r="2.2" fill={i === 1 ? BLUE : INK} />
      ))}
    </Svg>
  ),
  closure: () => (
    <Svg>
      <rect x="1.5" y="1.5" width="17" height="17" rx="3" fill="none" stroke={INK} strokeWidth="1.5" />
      <rect className="pi-pulse" x="6" y="6" width="8" height="8" rx="2" fill={BLUE} />
    </Svg>
  ),
  server: () => (
    <Svg>
      <path d="M10 17V5" stroke={FAINT} strokeWidth="2" strokeLinecap="round" />
      <g className="pi-rise">
        <path d="M6 8l4-4 4 4" fill="none" stroke={BLUE} strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" />
      </g>
      <rect x="3" y="15" width="14" height="3" rx="1.5" fill={INK} />
    </Svg>
  ),
};

const PILLS: [string, keyof typeof ICONS, string][] = [
  ["Event loop", "loop", "JS"],
  ["Promises", "promise", "JS"],
  ["Flexbox", "flex", "CSS"],
  ["CSS Grid", "grid", "CSS"],
  ["useEffect", "effect", "Hooks"],
  ["Hydration", "hydrate", "React"],
  ["Caching", "cache", "Next.js"],
  ["Suspense", "suspense", "React"],
  ["Closures", "closure", "JS"],
  ["Server Actions", "server", "Next.js"],
];

export function ConceptTicker() {
  const set = (
    <ul className="flex shrink-0 items-center">
      {PILLS.map(([label, icon, topic]) => {
        const Icon = ICONS[icon];
        return (
          <li key={label} className="flex items-center gap-3 px-7 sm:px-9 whitespace-nowrap">
            <Icon />
            <span className="flex items-baseline gap-2">
              <span className="font-headline text-[15px] font-bold tracking-[-0.015em] text-[#0b1020]">{label}</span>
              <span className="font-code text-[10px] font-semibold uppercase tracking-[0.12em] text-[#0b1020]/50">{topic}</span>
            </span>
          </li>
        );
      })}
    </ul>
  );
  return (
    <div className="marquee bg-yellow-200 border-b-2 border-[#0b1020]" aria-hidden>
      <div
        className="overflow-hidden py-5"
        style={{
          maskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
          WebkitMaskImage: "linear-gradient(90deg, transparent, #000 12%, #000 88%, transparent)",
        }}
      >
        <div className="anim-marquee flex w-max">
          {set}
          {set}
        </div>
      </div>
    </div>
  );
}
