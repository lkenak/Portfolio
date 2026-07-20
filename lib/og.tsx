/**
 * Carte OpenGraph commune (1200×630) — fond sombre, glow accent, marque "Hd.".
 * Utilisée par tous les opengraph-image.tsx via ImageResponse (next/og).
 */

export const OG_SIZE = { width: 1200, height: 630 };

interface OgCardProps {
  title: string;
  subtitle?: string;
  tag?: string;
  hue?: number;
}

export function OgCard({ title, subtitle, tag, hue = 250 }: OgCardProps) {
  return (
    <div
      style={{
        width: "100%",
        height: "100%",
        display: "flex",
        flexDirection: "column",
        justifyContent: "flex-end",
        padding: 72,
        background: "#0a0a0f",
        position: "relative",
        fontFamily: "system-ui, sans-serif",
      }}
    >
      {/* Glows d'ambiance */}
      <div
        style={{
          position: "absolute",
          top: -180,
          right: -120,
          width: 620,
          height: 620,
          borderRadius: 9999,
          background: `radial-gradient(circle, hsla(${hue}, 80%, 60%, 0.28) 0%, transparent 65%)`,
        }}
      />
      <div
        style={{
          position: "absolute",
          bottom: -220,
          left: -100,
          width: 560,
          height: 560,
          borderRadius: 9999,
          background: "radial-gradient(circle, hsla(210, 85%, 65%, 0.18) 0%, transparent 65%)",
        }}
      />

      {/* Marque */}
      <div
        style={{
          position: "absolute",
          top: 64,
          left: 72,
          fontSize: 40,
          fontWeight: 700,
          color: "#818cf8",
          letterSpacing: -1,
        }}
      >
        Hd.
      </div>

      {tag ? (
        <div
          style={{
            fontSize: 22,
            letterSpacing: 8,
            textTransform: "uppercase",
            color: `hsla(${hue}, 80%, 72%, 0.85)`,
            marginBottom: 22,
          }}
        >
          {tag}
        </div>
      ) : null}

      <div
        style={{
          fontSize: title.length > 42 ? 56 : 72,
          fontWeight: 700,
          color: "rgba(255,255,255,0.95)",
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
            fontSize: 28,
            color: "rgba(255,255,255,0.55)",
            marginTop: 24,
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
