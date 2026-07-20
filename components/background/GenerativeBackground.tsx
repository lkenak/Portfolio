"use client";

import { useEffect, useRef } from "react";
import { usePathname } from "next/navigation";
import { createFlowField, FlowFieldHandle } from "@/lib/generative/flowField";

const GRAIN_TEXTURE_SVG =
  "data:image/svg+xml;base64,PHN2ZyB4bWxucz0iaHR0cDovL3d3dy53My5vcmcvMjAwMC9zdmciIHdpZHRoPSIzMDAiIGhlaWdodD0iMzAwIj48ZmlsdGVyIGlkPSJhIj48ZmVUdXJidWxlbmNlIHR5cGU9ImZyYWN0YWxOb2lzZSIgYmFzZUZyZXF1ZW5jeT0iLjc1IiBzdGl0Y2hUaWxlcz0ic3RpdGNoIi8+PC9maWx0ZXI+PHJlY3Qgd2lkdGg9IjEwMCUiIGhlaWdodD0iMTAwJSIgZmlsdGVyPSJ1cmwoI2EpIiBvcGFjaXR5PSIxIi8+PC9zdmc+";

// Palette dérivée des variables --accent (140,120,255) et --accent-alt (100,180,255)
const PALETTE = [
  "rgba(140,120,255,0.5)",
  "rgba(100,180,255,0.4)",
  "rgba(190,150,255,0.35)",
  "rgba(255,255,255,0.14)",
];

/**
 * Fond génératif du site : flow-field de particules réagissant au pointeur.
 * Intensité forte sur la home, discrète ailleurs. Rendu statique si
 * prefers-reduced-motion.
 */
export default function GenerativeBackground() {
  const pathname = usePathname();
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const isHome = /^\/(fr|en)$/.test(pathname);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;

    const field: FlowFieldHandle = createFlowField(canvas, {
      particleCount: isHome ? 220 : 90,
      noiseScale: 0.0016,
      speed: isHome ? 1.1 : 0.7,
      trailAlpha: 0.055,
      palette: PALETTE,
      pointerRadius: isHome ? 260 : 160,
      pointerForce: isHome ? 2.4 : 1.2,
      seed: 7,
    });

    const mql = window.matchMedia("(prefers-reduced-motion: reduce)");

    const onPointerMove = (e: PointerEvent) => field.setPointer(e.clientX, e.clientY, true);
    const onPointerLeave = () => field.setPointer(0, 0, false);
    const onResize = () => {
      field.resize();
      if (mql.matches) field.renderStaticFrame();
    };
    const onVisibility = () => {
      if (mql.matches) return;
      if (document.hidden) field.stop();
      else field.start();
    };

    const animate = () => {
      field.start();
      window.addEventListener("pointermove", onPointerMove, { passive: true });
      document.documentElement.addEventListener("pointerleave", onPointerLeave);
    };
    const still = () => {
      field.stop();
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      field.renderStaticFrame();
    };

    // Bascule à chaud si l'utilisateur change sa préférence de mouvement
    const onMqlChange = (e: MediaQueryListEvent) => (e.matches ? still() : animate());

    if (mql.matches) still();
    else animate();

    mql.addEventListener("change", onMqlChange);
    window.addEventListener("resize", onResize);
    document.addEventListener("visibilitychange", onVisibility);

    // Fondu d'apparition une fois le moteur prêt (sans re-render React)
    canvas.classList.remove("opacity-0", "opacity-100", "opacity-40");
    canvas.classList.add(isHome ? "opacity-100" : "opacity-40");

    return () => {
      mql.removeEventListener("change", onMqlChange);
      window.removeEventListener("resize", onResize);
      document.removeEventListener("visibilitychange", onVisibility);
      window.removeEventListener("pointermove", onPointerMove);
      document.documentElement.removeEventListener("pointerleave", onPointerLeave);
      field.destroy();
    };
  }, [isHome]);

  return (
    <div className="fixed inset-0 -z-10 overflow-hidden bg-[#0a0a0f]" aria-hidden="true">
      <canvas
        ref={canvasRef}
        className="absolute inset-0 w-full h-full transition-opacity duration-[1500ms] ease-out opacity-0"
      />

      {/* Léger vignettage pour garder le texte lisible */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse at 50% 40%, rgba(10,10,15,0) 0%, rgba(10,10,15,0.55) 100%)",
        }}
      />

      {/* Grain cinématique */}
      <div
        className="absolute inset-0 opacity-[0.03] mix-blend-overlay bg-repeat"
        style={{ backgroundImage: `url('${GRAIN_TEXTURE_SVG}')` }}
      />
    </div>
  );
}
