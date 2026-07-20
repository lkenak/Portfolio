"use client";

import { useEffect, useRef, useState } from "react";
import { Dices, Download, Pause, Play } from "lucide-react";
import { createFlowField, FlowFieldHandle, FlowFieldOptions } from "@/lib/generative/flowField";

const PALETTES: Record<string, string[]> = {
  Nebula: ["rgba(140,120,255,0.5)", "rgba(100,180,255,0.4)", "rgba(190,150,255,0.35)", "rgba(255,255,255,0.14)"],
  Ember: ["rgba(255,120,80,0.5)", "rgba(255,180,60,0.4)", "rgba(255,90,140,0.3)", "rgba(255,235,200,0.12)"],
  Reef: ["rgba(60,220,190,0.5)", "rgba(80,160,255,0.4)", "rgba(140,255,220,0.3)", "rgba(240,255,250,0.12)"],
  Mono: ["rgba(255,255,255,0.4)", "rgba(200,200,220,0.3)", "rgba(160,160,190,0.22)"],
};

interface Controls {
  particleCount: number;
  noiseScale: number;
  speed: number;
  trailAlpha: number;
  palette: keyof typeof PALETTES;
  seed: number;
}

const DEFAULTS: Controls = {
  particleCount: 400,
  noiseScale: 0.0022,
  speed: 1.4,
  trailAlpha: 0.05,
  palette: "Nebula",
  seed: 7,
};

/**
 * Le moteur flow-field qui anime le fond de ce site, exposé en outil :
 * réglages en direct, seed rejouable, export PNG.
 */
export default function FlowFieldStudio() {
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const fieldRef = useRef<FlowFieldHandle | null>(null);
  const optionsRef = useRef<FlowFieldOptions | null>(null);
  const [controls, setControls] = useState<Controls>(DEFAULTS);
  const [paused, setPaused] = useState(false);
  const [reducedMotion, setReducedMotion] = useState(false);

  // (Re)création du moteur quand les paramètres structurels changent
  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const options: FlowFieldOptions = {
      particleCount: controls.particleCount,
      noiseScale: controls.noiseScale,
      speed: controls.speed,
      trailAlpha: controls.trailAlpha,
      palette: PALETTES[controls.palette],
      pointerRadius: 200,
      pointerForce: 2.8,
      seed: controls.seed,
      lineWidth: 1.1,
    };
    optionsRef.current = options;
    const field = createFlowField(canvas, options);
    fieldRef.current = field;

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");
    setReducedMotion(mql.matches);

    if (mql.matches || paused) {
      field.renderStaticFrame();
    } else {
      field.start();
    }

    const onMqlChange = (e: MediaQueryListEvent) => {
      setReducedMotion(e.matches);
      if (e.matches) {
        field.stop();
        field.renderStaticFrame();
      } else if (!paused) {
        field.start();
      }
    };
    const onResize = () => field.resize();
    mql.addEventListener("change", onMqlChange);
    window.addEventListener("resize", onResize);

    return () => {
      mql.removeEventListener("change", onMqlChange);
      window.removeEventListener("resize", onResize);
      field.destroy();
      fieldRef.current = null;
    };
    // paused est géré séparément pour ne pas recréer le champ à chaque pause
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [controls.particleCount, controls.seed, controls.palette]);

  // Paramètres "chauds" : mutés sans recréer le moteur
  useEffect(() => {
    const options = optionsRef.current;
    if (!options) return;
    options.noiseScale = controls.noiseScale;
    options.speed = controls.speed;
    options.trailAlpha = controls.trailAlpha;
  }, [controls.noiseScale, controls.speed, controls.trailAlpha]);

  function togglePause() {
    const field = fieldRef.current;
    if (!field || reducedMotion) return;
    if (paused) field.start();
    else field.stop();
    setPaused(!paused);
  }

  function exportPng() {
    fieldRef.current?.toBlob((blob) => {
      if (!blob) return;
      const url = URL.createObjectURL(blob);
      const link = document.createElement("a");
      link.href = url;
      link.download = `flow-field-seed-${controls.seed}.png`;
      link.click();
      URL.revokeObjectURL(url);
    });
  }

  function onPointerMove(e: React.PointerEvent<HTMLCanvasElement>) {
    const rect = e.currentTarget.getBoundingClientRect();
    fieldRef.current?.setPointer(e.clientX - rect.left, e.clientY - rect.top, true);
  }

  const sliders = [
    { key: "particleCount" as const, label: "Particules", min: 50, max: 1200, step: 10 },
    { key: "noiseScale" as const, label: "Échelle du bruit", min: 0.0005, max: 0.008, step: 0.0001 },
    { key: "speed" as const, label: "Vitesse", min: 0.3, max: 4, step: 0.1 },
    { key: "trailAlpha" as const, label: "Fondu des traînées", min: 0.01, max: 0.2, step: 0.005 },
  ];

  return (
    <div className="grid lg:grid-cols-[260px_1fr] gap-8">
      {/* ── Contrôles ── */}
      <div className="space-y-5">
        {sliders.map((slider) => (
          <label key={slider.key} className="block">
            <span className="flex justify-between text-xs text-white/45 mb-1.5">
              {slider.label}
              <span className="text-white/70 tabular-nums">
                {slider.key === "noiseScale" ? controls[slider.key].toFixed(4) : controls[slider.key]}
              </span>
            </span>
            <input
              type="range"
              min={slider.min}
              max={slider.max}
              step={slider.step}
              value={controls[slider.key]}
              onChange={(e) => setControls((c) => ({ ...c, [slider.key]: Number(e.target.value) }))}
              className="w-full accent-indigo-400"
            />
          </label>
        ))}

        <label className="block">
          <span className="block text-xs text-white/45 mb-1.5">Palette</span>
          <div className="flex flex-wrap gap-2">
            {(Object.keys(PALETTES) as (keyof typeof PALETTES)[]).map((name) => (
              <button
                key={name}
                type="button"
                onClick={() => setControls((c) => ({ ...c, palette: name }))}
                className={`rounded-full border px-3 py-1 text-[11px] font-medium transition-colors duration-300 ${
                  controls.palette === name
                    ? "border-indigo-400/60 bg-indigo-500/15 text-white/90"
                    : "border-white/10 bg-white/[0.03] text-white/45 hover:text-white/80"
                }`}
              >
                {name}
              </button>
            ))}
          </div>
        </label>

        <div className="flex items-center gap-2 pt-1">
          <button
            type="button"
            onClick={() => setControls((c) => ({ ...c, seed: Math.floor(Math.random() * 10000) }))}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/60 hover:text-white/90 hover:border-white/25 transition-colors duration-300"
          >
            <Dices className="h-3.5 w-3.5" aria-hidden="true" />
            Seed {controls.seed}
          </button>
          <button
            type="button"
            onClick={togglePause}
            disabled={reducedMotion}
            className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-2 text-xs font-medium text-white/60 hover:text-white/90 hover:border-white/25 transition-colors duration-300 disabled:opacity-40"
          >
            {paused ? <Play className="h-3.5 w-3.5" /> : <Pause className="h-3.5 w-3.5" />}
          </button>
          <button
            type="button"
            onClick={exportPng}
            className="inline-flex items-center gap-2 rounded-lg bg-indigo-500 hover:bg-indigo-400 px-3 py-2 text-xs font-medium text-white transition-colors duration-300"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            PNG
          </button>
        </div>

        <p className="text-[11px] leading-relaxed text-white/25">
          {reducedMotion
            ? "prefers-reduced-motion actif : rendu statique."
            : "C'est le moteur qui anime le fond de ce site. Déplacez le pointeur sur le canvas pour perturber le champ."}
        </p>
      </div>

      {/* ── Canvas ── */}
      <canvas
        ref={canvasRef}
        onPointerMove={onPointerMove}
        onPointerLeave={() => fieldRef.current?.setPointer(0, 0, false)}
        className="w-full h-[420px] lg:h-[520px] rounded-xl border border-white/10 bg-[#0a0a0f] touch-none"
      />
    </div>
  );
}
