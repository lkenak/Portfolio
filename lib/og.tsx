/**
 * Carte OpenGraph commune (1200×630) — style blueprint : encre, trame de
 * plan, croix de repère, accent orange signal, marque "Hd.".
 */

export const OG_SIZE = { width: 1200, height: 630 };

const INK = "#0b0c10";
const PAPER = "rgba(233,231,226,0.95)";
const MUTED = "rgba(233,231,226,0.55)";
const LINE = "rgba(233,231,226,0.16)";
const ACCENT = "#ff6a2b";

interface OgCardProps {
  title: string;
  subtitle?: string;
  tag?: string;
}

function CornerMark({ position }: { position: React.CSSProperties }) {
  return (
    <div style={{ position: "absolute", width: 18, height: 18, display: "flex", ...position }}>
      <div style={{ position: "absolute", left: 8, top: 0, width: 2, height: 18, background: LINE }} />
      <div style={{ position: "absolute", left: 0, top: 8, width: 18, height: 2, background: LINE }} />
    </div>
  );
}

export function OgCard({ title, subtitle, tag }: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 80,
        background: INK,
        backgroundImage: `linear-gradient(${LINE} 1px, transparent 1px), linear-gradient(90deg, ${LINE} 1px, transparent 1px)`,
        backgroundSize: "120px 120px",
        position: "relative",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      <CornerMark position={{ top: 32, left: 32 }} />
      <CornerMark position={{ top: 32, right: 32 }} />
      <CornerMark position={{ bottom: 32, left: 32 }} />
      <CornerMark position={{ bottom: 32, right: 32 }} />

      {/* Marque */}
      <div
        style={{
          position: "absolute",
          top: 68,
          left: 80,
          fontSize: 36,
          fontWeight: 700,
          color: PAPER,
          letterSpacing: -1,
        }}
      >
        Hd.
      </div>

      {tag ? (
        <div
          style={{
            display: "flex",
            alignItems: "center",
            gap: 18,
            marginBottom: 26,
          }}
        >
          <div style={{ width: 44, height: 2, background: ACCENT }} />
          <div style={{ fontSize: 21, letterSpacing: 8, textTransform: "uppercase", color: ACCENT }}>{tag}</div>
        </div>
      ) : null}

      <div
        style={{
          fontSize: title.length > 42 ? 54 : 70,
          fontWeight: 700,
          color: PAPER,
          lineHeight: 1.08,
          letterSpacing: -2,
          maxWidth: 1000,
        }}
      >
        {title}
      </div>

      {subtitle ? (
        <div
          style={{
            fontSize: 27,
            color: MUTED,
            marginTop: 22,
            maxWidth: 900,
            lineHeight: 1.4,
          }}
        >
          {subtitle}
        </div>
      ) : null}
    </div>
  );
}
