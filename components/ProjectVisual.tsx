import { ProjectVisualVariant } from "@/types";

interface ProjectVisualProps {
  slug: string;
  variant: ProjectVisualVariant;
  className?: string;
}

const W = 800;
const H = 450;

const INK = "rgba(233,231,226,0.3)";
const INK_FAINT = "rgba(233,231,226,0.14)";
const ACCENT = "#ff6a2b";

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

/** Flèche de cote horizontale avec libellé mono. */
function dimension(x1: number, x2: number, y: number, label: string, key: string) {
  return (
    <g key={key} stroke={INK} strokeWidth={1}>
      <line x1={x1} y1={y - 5} x2={x1} y2={y + 5} />
      <line x1={x2} y1={y - 5} x2={x2} y2={y + 5} />
      <line x1={x1} y1={y} x2={x2} y2={y} />
      <text
        x={(x1 + x2) / 2}
        y={y - 8}
        textAnchor="middle"
        fill={INK}
        stroke="none"
        style={{ font: "10px monospace", letterSpacing: "0.1em" }}
      >
        {label}
      </text>
    </g>
  );
}

/* Wireframe d'interface : blocs cotés, un élément accentué */
function wireframe(rand: () => number) {
  const items: React.ReactElement[] = [];
  const pad = 90;
  const top = 70;
  const frameW = W - pad * 2;
  const frameH = H - top - 90;

  // Cadre principal + barre de titre
  items.push(
    <rect key="frame" x={pad} y={top} width={frameW} height={frameH} fill="none" stroke={INK} strokeWidth={1} />,
    <line key="bar" x1={pad} y1={top + 34} x2={pad + frameW} y2={top + 34} stroke={INK} strokeWidth={1} />,
    <circle key="c1" cx={pad + 16} cy={top + 17} r={3.5} fill="none" stroke={INK} />,
    <circle key="c2" cx={pad + 32} cy={top + 17} r={3.5} fill="none" stroke={INK} />
  );

  // Colonne latérale
  const sideW = 90 + Math.floor(rand() * 50);
  items.push(
    <line key="side" x1={pad + sideW} y1={top + 34} x2={pad + sideW} y2={top + frameH} stroke={INK} strokeWidth={1} />
  );
  for (let i = 0; i < 4; i++) {
    items.push(
      <line
        key={`s${i}`}
        x1={pad + 14}
        y1={top + 58 + i * 26}
        x2={pad + sideW - 14 - rand() * 20}
        y2={top + 58 + i * 26}
        stroke={INK_FAINT}
        strokeWidth={4}
        strokeLinecap="round"
      />
    );
  }

  // Blocs de contenu, un accentué
  const accentIndex = Math.floor(rand() * 4);
  const contentX = pad + sideW + 18;
  const contentW = frameW - sideW - 36;
  for (let i = 0; i < 4; i++) {
    const bw = (contentW - 18) / 2;
    const bx = contentX + (i % 2) * (bw + 18);
    const by = top + 54 + Math.floor(i / 2) * 86;
    const isAccent = i === accentIndex;
    items.push(
      <rect
        key={`b${i}`}
        x={bx}
        y={by}
        width={bw}
        height={70}
        fill={isAccent ? "rgba(255,106,43,0.08)" : "none"}
        stroke={isAccent ? ACCENT : INK_FAINT}
        strokeWidth={1}
        strokeDasharray={isAccent ? undefined : "4 4"}
      />
    );
  }

  items.push(dimension(pad, pad + frameW, H - 46, `${frameW}px`, "dimW"));
  return items;
}

/* Courbes mesurées : axes, courbes lisses, points relevés */
function curves(rand: () => number) {
  const items: React.ReactElement[] = [];
  const pad = 90;
  const top = 80;
  const bottom = H - 90;

  // Axes + graduations
  items.push(
    <line key="ax" x1={pad} y1={bottom} x2={W - pad} y2={bottom} stroke={INK} strokeWidth={1} />,
    <line key="ay" x1={pad} y1={top} x2={pad} y2={bottom} stroke={INK} strokeWidth={1} />
  );
  for (let x = pad; x <= W - pad; x += 62) {
    items.push(<line key={`tx${x}`} x1={x} y1={bottom} x2={x} y2={bottom + 6} stroke={INK} strokeWidth={1} />);
  }
  for (let y = bottom; y >= top; y -= 52) {
    items.push(<line key={`ty${y}`} x1={pad - 6} y1={y} x2={pad} y2={y} stroke={INK_FAINT} strokeWidth={1} />);
  }

  // Deux courbes : une encre, une accent
  for (let c = 0; c < 2; c++) {
    const points: [number, number][] = [];
    const amp = 40 + rand() * 60;
    const freq = 0.008 + rand() * 0.008;
    const phase = rand() * Math.PI * 2;
    const base = top + 70 + c * 90 + rand() * 40;
    for (let x = pad; x <= W - pad; x += 16) {
      const y = base + Math.sin(x * freq + phase) * amp * Math.min(1, (x - pad) / 200);
      points.push([x, Math.max(top + 10, Math.min(bottom - 6, y))]);
    }
    const d = points.map(([x, y], i) => `${i === 0 ? "M" : "L"} ${x} ${y.toFixed(1)}`).join(" ");
    items.push(
      <path
        key={`curve${c}`}
        d={d}
        fill="none"
        stroke={c === 0 ? ACCENT : INK}
        strokeWidth={c === 0 ? 1.5 : 1}
        strokeDasharray={c === 0 ? undefined : "5 5"}
      />
    );
    // Points relevés en ×
    for (let i = 4; i < points.length; i += 9) {
      const [x, y] = points[i];
      items.push(
        <g key={`m${c}-${i}`} stroke={c === 0 ? ACCENT : INK} strokeWidth={1}>
          <line x1={x - 4} y1={y - 4} x2={x + 4} y2={y + 4} />
          <line x1={x - 4} y1={y + 4} x2={x + 4} y2={y - 4} />
        </g>
      );
    }
  }

  items.push(dimension(pad, W - pad, H - 46, `${W - pad * 2}px`, "dimW"));
  return items;
}

/* Diagramme de nœuds : connexions orthogonales, un nœud accentué */
function diagram(rand: () => number) {
  const items: React.ReactElement[] = [];
  const cols = 5;
  const rows = 3;
  const padX = 120;
  const padY = 90;
  const cellW = (W - padX * 2) / (cols - 1);
  const cellH = (H - padY * 2) / (rows - 1);

  const nodes: { x: number; y: number; active: boolean }[] = [];
  for (let c = 0; c < cols; c++) {
    for (let r = 0; r < rows; r++) {
      if (rand() < 0.25) continue;
      nodes.push({
        x: padX + c * cellW + (rand() - 0.5) * 24,
        y: padY + r * cellH + (rand() - 0.5) * 24,
        active: false,
      });
    }
  }
  const accentIndex = Math.floor(rand() * nodes.length);
  nodes[accentIndex].active = true;

  // Connexions orthogonales vers le plus proche voisin
  nodes.forEach((n, i) => {
    let best = -1;
    let bestDist = Infinity;
    nodes.forEach((m, j) => {
      if (j === i) return;
      const d = Math.hypot(n.x - m.x, n.y - m.y);
      if (d < bestDist) {
        bestDist = d;
        best = j;
      }
    });
    if (best > i) {
      const m = nodes[best];
      items.push(
        <path
          key={`e${i}`}
          d={`M ${n.x} ${n.y} L ${m.x} ${n.y} L ${m.x} ${m.y}`}
          fill="none"
          stroke={INK_FAINT}
          strokeWidth={1}
        />
      );
    }
  });

  nodes.forEach((n, i) => {
    if (n.active) {
      items.push(
        <g key={`n${i}`}>
          <rect x={n.x - 7} y={n.y - 7} width={14} height={14} fill="rgba(255,106,43,0.12)" stroke={ACCENT} strokeWidth={1.2} />
          <circle cx={n.x} cy={n.y} r={2} fill={ACCENT} />
        </g>
      );
    } else {
      items.push(
        <rect key={`n${i}`} x={n.x - 6} y={n.y - 6} width={12} height={12} fill="none" stroke={INK} strokeWidth={1} />
      );
    }
  });

  items.push(dimension(padX, W - padX, H - 46, `${cols} × ${rows}`, "dim"));
  return items;
}

/** Croix de repère aux quatre coins du dessin. */
function cornerMarks() {
  const marks: React.ReactElement[] = [];
  const positions: [number, number][] = [
    [40, 40],
    [W - 40, 40],
    [40, H - 40],
    [W - 40, H - 40],
  ];
  positions.forEach(([x, y], i) => {
    marks.push(
      <g key={`cm${i}`} stroke={INK} strokeWidth={1}>
        <line x1={x - 7} y1={y} x2={x + 7} y2={y} />
        <line x1={x} y1={y - 7} x2={x} y2={y + 7} />
      </g>
    );
  });
  return marks;
}

/**
 * Visuel de couverture façon plan technique, généré de façon déterministe
 * à partir du slug — zéro asset binaire.
 */
export default function ProjectVisual({ slug, variant, className = "" }: ProjectVisualProps) {
  const rand = mulberry32(hashString(slug));

  return (
    // Purement décoratif : aria-hidden seul, sans role="img" qui le
    // contredirait en exposant une image sans nom accessible.
    <svg
      viewBox={`0 0 ${W} ${H}`}
      className={className}
      aria-hidden="true"
      preserveAspectRatio="xMidYMid slice"
    >
      <rect width={W} height={H} fill="#101218" />
      {cornerMarks()}
      {variant === "grid" && wireframe(rand)}
      {variant === "waves" && curves(rand)}
      {variant === "nodes" && diagram(rand)}
    </svg>
  );
}
