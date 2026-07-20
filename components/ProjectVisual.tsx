import { ProjectVisualVariant } from "@/types";

interface ProjectVisualProps {
  slug: string;
  variant: ProjectVisualVariant;
  hue: number;
  className?: string;
}

const W = 800;
const H = 450;

function hashString(value: string): number {
  let h = 2166136261;
  for (let i = 0; i < value.length; i++) {
    h = Math.imul(h ^ value.charCodeAt(i), 16777619);
  }
  return h >>> 0;
}

function mulberry32(seed: number) {
  let a = seed;
  return () => {
    a |= 0;
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function waves(rand: () => number, hue: number) {
  const paths: React.ReactElement[] = [];
  for (let i = 0; i < 6; i++) {
    const baseY = H * (0.25 + (i / 6) * 0.6);
    const amp = 18 + rand() * 45;
    const freq = 0.004 + rand() * 0.006;
    const phase = rand() * Math.PI * 2;
    const points = [];
    for (let x = 0; x <= W; x += 20) {
      const y = baseY + Math.sin(x * freq + phase) * amp + Math.sin(x * freq * 2.7 + phase * 2) * amp * 0.3;
      points.push(`${x},${y.toFixed(1)}`);
    }
    paths.push(
      <polyline
        key={i}
        points={points.join(" ")}
        fill="none"
        stroke={`hsla(${hue + i * 6}, 80%, ${62 + i * 3}%, ${0.5 - i * 0.06})`}
        strokeWidth={1.2}
      />
    );
  }
  return paths;
}

function grid(rand: () => number, hue: number) {
  const cols = 16;
  const rows = 9;
  const cellW = W / cols;
  const cellH = H / rows;
  const items: React.ReactElement[] = [];
  for (let c = 0; c <= cols; c++) {
    for (let r = 0; r <= rows; r++) {
      const alpha = rand();
      if (alpha < 0.25) continue;
      items.push(
        <circle
          key={`d${c}-${r}`}
          cx={c * cellW}
          cy={r * cellH}
          r={alpha > 0.92 ? 2.5 : 1.2}
          fill={`hsla(${hue}, 80%, ${alpha > 0.92 ? 75 : 65}%, ${alpha > 0.92 ? 0.9 : alpha * 0.35})`}
        />
      );
    }
  }
  // Quelques segments horizontaux/verticaux accentués, façon plan d'interface
  for (let i = 0; i < 7; i++) {
    const horizontal = rand() > 0.5;
    const c = Math.floor(rand() * cols);
    const r = Math.floor(rand() * rows);
    const len = (1 + Math.floor(rand() * 4)) * (horizontal ? cellW : cellH);
    items.push(
      <line
        key={`l${i}`}
        x1={c * cellW}
        y1={r * cellH}
        x2={c * cellW + (horizontal ? len : 0)}
        y2={r * cellH + (horizontal ? 0 : len)}
        stroke={`hsla(${hue + 20}, 85%, 70%, 0.45)`}
        strokeWidth={1.4}
      />
    );
  }
  return items;
}

function nodes(rand: () => number, hue: number) {
  const points = Array.from({ length: 22 }, () => ({
    x: 40 + rand() * (W - 80),
    y: 40 + rand() * (H - 80),
    r: 1.5 + rand() * 3.5,
  }));
  const items: React.ReactElement[] = [];
  // Chaque nœud relié à ses deux plus proches voisins
  points.forEach((p, i) => {
    const neighbours = points
      .map((q, j) => ({ j, d: Math.hypot(p.x - q.x, p.y - q.y) }))
      .filter(({ j, d }) => j !== i && d > 0)
      .sort((a, b) => a.d - b.d)
      .slice(0, 2);
    for (const { j } of neighbours) {
      if (j < i) continue; // évite les doublons
      const q = points[j];
      items.push(
        <line
          key={`e${i}-${j}`}
          x1={p.x}
          y1={p.y}
          x2={q.x}
          y2={q.y}
          stroke={`hsla(${hue}, 70%, 70%, 0.22)`}
          strokeWidth={1}
        />
      );
    }
  });
  points.forEach((p, i) => {
    items.push(
      <circle key={`n${i}`} cx={p.x} cy={p.y} r={p.r} fill={`hsla(${hue + (i % 3) * 15}, 85%, 70%, ${0.35 + (p.r / 5) * 0.5})`} />
    );
  });
  return items;
}

/**
 * Visuel de couverture généré de façon déterministe à partir du slug —
 * zéro asset binaire, cohérent avec l'identité générative du site.
 */
export default function ProjectVisual({ slug, variant, hue, className = "" }: ProjectVisualProps) {
  const rand = mulberry32(hashString(slug));
  const gradientId = `pv-${slug}`;

  return (
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      role="img"
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <defs>
        <radialGradient id={gradientId} cx="30%" cy="20%" r="90%">
          <stop offset="0%" stopColor={`hsla(${hue}, 60%, 22%, 0.9)`} />
          <stop offset="60%" stopColor={`hsla(${hue}, 50%, 12%, 0.9)`} />
          <stop offset="100%" stopColor="#0a0a0f" />
        </radialGradient>
      </defs>
      <rect width={W} height={H} fill={`url(#${gradientId})`} />
      {variant === "waves" && waves(rand, hue)}
      {variant === "grid" && grid(rand, hue)}
      {variant === "nodes" && nodes(rand, hue)}
    </svg>
  );
}
