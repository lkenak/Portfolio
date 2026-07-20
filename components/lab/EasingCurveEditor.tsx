"use client";

import { useCallback, useRef, useState } from "react";
import { Copy, Play, Check } from "lucide-react";

interface ControlPoint {
  x: number;
  y: number;
}

const PRESETS: { name: string; p1: ControlPoint; p2: ControlPoint }[] = [
  { name: "ease", p1: { x: 0.25, y: 0.1 }, p2: { x: 0.25, y: 1 } },
  { name: "ease-in-out", p1: { x: 0.42, y: 0 }, p2: { x: 0.58, y: 1 } },
  { name: "ease-out-quint", p1: { x: 0.22, y: 1 }, p2: { x: 0.36, y: 1 } },
  { name: "ease-in-quint", p1: { x: 0.64, y: 0 }, p2: { x: 0.78, y: 0 } },
  { name: "overshoot", p1: { x: 0.34, y: 1.56 }, p2: { x: 0.64, y: 1 } },
  { name: "anticipate", p1: { x: 0.68, y: -0.55 }, p2: { x: 0.27, y: 1.55 } },
];

// Zone de dessin : x ∈ [0,1] → [40, 260], y ∈ [-0.6, 1.6] visibles
const PAD = 40;
const SIZE = 220;

function toSvgX(x: number) {
  return PAD + x * SIZE;
}
function toSvgY(y: number) {
  return PAD + (1 - y) * SIZE;
}

export default function EasingCurveEditor() {
  const [p1, setP1] = useState<ControlPoint>({ x: 0.22, y: 1 });
  const [p2, setP2] = useState<ControlPoint>({ x: 0.36, y: 1 });
  const [duration, setDuration] = useState(0.8);
  const [playKey, setPlayKey] = useState(0);
  const [copied, setCopied] = useState<"css" | "motion" | null>(null);
  const svgRef = useRef<SVGSVGElement>(null);
  const dragging = useRef<"p1" | "p2" | null>(null);

  const bezierValue = `cubic-bezier(${p1.x.toFixed(2)}, ${p1.y.toFixed(2)}, ${p2.x.toFixed(2)}, ${p2.y.toFixed(2)})`;
  const motionValue = `ease: [${p1.x.toFixed(2)}, ${p1.y.toFixed(2)}, ${p2.x.toFixed(2)}, ${p2.y.toFixed(2)}]`;

  const updateFromPointer = useCallback((e: React.PointerEvent<SVGSVGElement>) => {
    if (!dragging.current || !svgRef.current) return;
    const rect = svgRef.current.getBoundingClientRect();
    const scale = (PAD * 2 + SIZE) / rect.width;
    const x = Math.min(1, Math.max(0, ((e.clientX - rect.left) * scale - PAD) / SIZE));
    const y = Math.min(1.6, Math.max(-0.6, 1 - ((e.clientY - rect.top) * scale - PAD) / SIZE));
    const point = { x: Math.round(x * 100) / 100, y: Math.round(y * 100) / 100 };
    if (dragging.current === "p1") setP1(point);
    else setP2(point);
  }, []);

  function copyValue(kind: "css" | "motion") {
    navigator.clipboard.writeText(kind === "css" ? bezierValue : motionValue).then(() => {
      setCopied(kind);
      setTimeout(() => setCopied(null), 1500);
    });
  }

  const viewBox = `0 0 ${PAD * 2 + SIZE} ${PAD * 2 + SIZE}`;

  return (
    <div className="grid lg:grid-cols-[minmax(0,340px)_1fr] gap-8">
      {/* ── Éditeur de courbe ── */}
      <div>
        <svg
          ref={svgRef}
          viewBox={viewBox}
          className="w-full max-w-[340px] rounded-xl border border-white/10 bg-white/[0.02] touch-none select-none"
          onPointerMove={updateFromPointer}
          onPointerUp={() => (dragging.current = null)}
          onPointerLeave={() => (dragging.current = null)}
        >
          {/* Grille du carré unité */}
          <rect x={PAD} y={PAD} width={SIZE} height={SIZE} fill="none" stroke="rgba(255,255,255,0.08)" />
          {[0.25, 0.5, 0.75].map((t) => (
            <g key={t} stroke="rgba(255,255,255,0.04)">
              <line x1={toSvgX(t)} y1={PAD} x2={toSvgX(t)} y2={PAD + SIZE} />
              <line x1={PAD} y1={toSvgY(t)} x2={PAD + SIZE} y2={toSvgY(t)} />
            </g>
          ))}

          {/* Diagonale linear en repère */}
          <line
            x1={toSvgX(0)}
            y1={toSvgY(0)}
            x2={toSvgX(1)}
            y2={toSvgY(1)}
            stroke="rgba(255,255,255,0.1)"
            strokeDasharray="4 4"
          />

          {/* Poignées */}
          <line x1={toSvgX(0)} y1={toSvgY(0)} x2={toSvgX(p1.x)} y2={toSvgY(p1.y)} stroke="rgba(140,120,255,0.5)" />
          <line x1={toSvgX(1)} y1={toSvgY(1)} x2={toSvgX(p2.x)} y2={toSvgY(p2.y)} stroke="rgba(100,180,255,0.5)" />

          {/* Courbe */}
          <path
            d={`M ${toSvgX(0)} ${toSvgY(0)} C ${toSvgX(p1.x)} ${toSvgY(p1.y)}, ${toSvgX(p2.x)} ${toSvgY(p2.y)}, ${toSvgX(1)} ${toSvgY(1)}`}
            fill="none"
            stroke="white"
            strokeWidth={2}
          />

          {/* Points de contrôle draggables */}
          <circle
            cx={toSvgX(p1.x)}
            cy={toSvgY(p1.y)}
            r={9}
            fill="rgba(140,120,255,0.95)"
            className="cursor-grab"
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              dragging.current = "p1";
            }}
          />
          <circle
            cx={toSvgX(p2.x)}
            cy={toSvgY(p2.y)}
            r={9}
            fill="rgba(100,180,255,0.95)"
            className="cursor-grab"
            onPointerDown={(e) => {
              (e.target as Element).setPointerCapture?.(e.pointerId);
              dragging.current = "p2";
            }}
          />
        </svg>

        {/* Presets */}
        <div className="flex flex-wrap gap-2 mt-5">
          {PRESETS.map((preset) => (
            <button
              key={preset.name}
              type="button"
              onClick={() => {
                setP1(preset.p1);
                setP2(preset.p2);
                setPlayKey((k) => k + 1);
              }}
              className="rounded-full border border-white/10 bg-white/[0.03] px-3 py-1 text-[11px] font-medium text-white/45 hover:text-white/85 hover:border-white/25 transition-colors duration-300"
            >
              {preset.name}
            </button>
          ))}
        </div>
      </div>

      {/* ── Preview + sorties ── */}
      <div className="min-w-0">
        <div className="flex items-center gap-4 mb-4">
          <button
            type="button"
            onClick={() => setPlayKey((k) => k + 1)}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 px-4 py-2 text-sm font-medium text-white transition-colors duration-300"
          >
            <Play className="h-4 w-4" aria-hidden="true" />
            Replay
          </button>
          <label className="flex items-center gap-3 text-xs text-white/45">
            {duration.toFixed(1)}s
            <input
              type="range"
              min={0.2}
              max={3}
              step={0.1}
              value={duration}
              onChange={(e) => setDuration(Number(e.target.value))}
              className="accent-indigo-400"
            />
          </label>
        </div>

        {/* Pistes de démonstration */}
        <div key={playKey} className="space-y-4 rounded-xl border border-white/10 bg-white/[0.02] p-6">
          {[
            { label: "translate", style: { animationName: "easing-demo-x" } },
            { label: "scale", style: { animationName: "easing-demo-scale" } },
            { label: "opacity", style: { animationName: "easing-demo-opacity" } },
          ].map((track) => (
            <div key={track.label}>
              <p className="text-[11px] uppercase tracking-widest text-white/30 mb-2">{track.label}</p>
              <div className="relative h-8 rounded-lg bg-white/[0.03] overflow-hidden">
                <div
                  className="absolute left-1 top-1 h-6 w-6 rounded-md bg-gradient-to-br from-[rgb(140,120,255)] to-[rgb(100,180,255)]"
                  style={{
                    ...track.style,
                    animationDuration: `${duration}s`,
                    animationTimingFunction: bezierValue,
                    animationFillMode: "forwards",
                  }}
                />
              </div>
            </div>
          ))}
        </div>

        <style>{`
          @keyframes easing-demo-x { to { left: calc(100% - 1.75rem); } }
          @keyframes easing-demo-scale { to { transform: scale(0.35); } }
          @keyframes easing-demo-opacity { to { opacity: 0.15; } }
        `}</style>

        {/* Sorties copiables */}
        <div className="space-y-3 mt-6">
          {(
            [
              { kind: "css" as const, label: "CSS", value: bezierValue },
              { kind: "motion" as const, label: "Motion / Framer", value: motionValue },
            ]
          ).map((output) => (
            <div
              key={output.kind}
              className="flex items-center justify-between gap-4 rounded-lg border border-white/10 bg-white/[0.02] px-4 py-3"
            >
              <div className="min-w-0">
                <p className="text-[10px] uppercase tracking-widest text-white/30 mb-1">{output.label}</p>
                <code className="text-xs sm:text-sm text-white/75 break-all">{output.value}</code>
              </div>
              <button
                type="button"
                onClick={() => copyValue(output.kind)}
                aria-label={`Copy ${output.label}`}
                className="shrink-0 rounded-md border border-white/10 p-2 text-white/40 hover:text-white/85 hover:border-white/25 transition-colors duration-300"
              >
                {copied === output.kind ? <Check className="h-4 w-4" /> : <Copy className="h-4 w-4" />}
              </button>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
