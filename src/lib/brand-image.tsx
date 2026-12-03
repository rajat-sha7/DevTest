import type { CSSProperties } from "react";

const INK = "#0b1020";
const BLUE = "#2b4bff";
const YELLOW = "#fde047";

const mono = '"Courier New", Courier, monospace';

/** The `</>` tile, drawn with plain divs so next/og (satori) can render it. */
function Tile({ size }: { size: number }) {
  const style: CSSProperties = {
    width: size,
    height: size,
    background: YELLOW,
    border: `${Math.max(4, Math.round(size * 0.05))}px solid ${INK}`,
    borderRadius: Math.round(size * 0.24),
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    color: INK,
    fontFamily: mono,
    fontWeight: 700,
    fontSize: Math.round(size * 0.4),
    boxShadow: `${Math.round(size * 0.06)}px ${Math.round(size * 0.06)}px 0 ${INK}`,
  };
  return <div style={style}>{"</>"}</div>;
}

/** 180x180 touch icon. */
export function AppleIconImage() {
  return (
    <div style={{ width: "100%", height: "100%", background: BLUE, display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Tile size={128} />
    </div>
  );
}

/** Square favicon (e.g. 192x192) for Google Search: the tile alone on a transparent background. */
export function FaviconImage({ size }: { size: number }) {
  return (
    <div style={{ width: "100%", height: "100%", display: "flex", alignItems: "center", justifyContent: "center" }}>
      <Tile size={Math.round(size * 0.86)} />
    </div>
  );
}

const DIFF_BG: Record<string, string> = {
  Easy: "#6ee7b7",
  Medium: "#fcd34d",
  Hard: "#fb7185",
};

/** 1200x630 social share card. Scales title size cleanly for both short taglines and full question titles. */
export function ShareImage({
  title,
  subtitle = "Answers, runnable code, coding tasks and a live playground.",
  topic,
  difficulty,
}: {
  title: string;
  subtitle?: string;
  topic?: string;
  difficulty?: string;
}) {
  const chips: [string, string][] = [
    ["Next.js", "#ffffff"],
    ["React", "#7dd3fc"],
    ["JavaScript", "#fde047"],
    ["CSS", "#f9a8d4"],
  ];

  const len = title.length;
  const titleSize = len <= 32 ? 74 : len <= 56 ? 58 : len <= 88 ? 48 : 40;

  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        background: BLUE,
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        padding: "56px 72px",
        color: "#ffffff",
      }}
    >
      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
        <div style={{ display: "flex", alignItems: "center", gap: 24 }}>
          <Tile size={96} />
          <div style={{ display: "flex", fontSize: 64, fontWeight: 800, letterSpacing: -2 }}>DevQnA</div>
        </div>
        {(topic || difficulty) && (
          <div style={{ display: "flex", gap: 12 }}>
            {topic && (
              <div
                style={{
                  display: "flex",
                  background: "#ffffff",
                  color: INK,
                  border: `4px solid ${INK}`,
                  borderRadius: 999,
                  padding: "8px 24px",
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                {topic}
              </div>
            )}
            {difficulty && (
              <div
                style={{
                  display: "flex",
                  background: DIFF_BG[difficulty] ?? YELLOW,
                  color: INK,
                  border: `4px solid ${INK}`,
                  borderRadius: 999,
                  padding: "8px 24px",
                  fontSize: 26,
                  fontWeight: 800,
                }}
              >
                {difficulty}
              </div>
            )}
          </div>
        )}
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ display: "flex", fontSize: titleSize, fontWeight: 800, lineHeight: 1.1, letterSpacing: -1.5, maxWidth: 1056 }}>
          {title}
        </div>
        <div style={{ display: "flex", fontSize: 30, color: "#dbe4ff", lineHeight: 1.3, maxWidth: 1000 }}>{subtitle}</div>
      </div>

      <div style={{ display: "flex", gap: 16 }}>
        {chips.map(([label, bg]) => (
          <div
            key={label}
            style={{
              display: "flex",
              background: bg,
              color: INK,
              border: `4px solid ${INK}`,
              borderRadius: 999,
              padding: "8px 24px",
              fontSize: 26,
              fontWeight: 800,
            }}
          >
            {label}
          </div>
        ))}
      </div>
    </div>
  );
}
