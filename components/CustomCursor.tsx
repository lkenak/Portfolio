"use client";

import { useEffect, useRef, useSyncExternalStore } from "react";

function subscribeToPointerPreferences(onChange: () => void) {
  const finePointer = window.matchMedia("(pointer: fine)");
  const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
  finePointer.addEventListener("change", onChange);
  reducedMotion.addEventListener("change", onChange);
  return () => {
    finePointer.removeEventListener("change", onChange);
    reducedMotion.removeEventListener("change", onChange);
  };
}

function cursorPreferenceSnapshot() {
  return (
    window.matchMedia("(pointer: fine)").matches &&
    !window.matchMedia("(prefers-reduced-motion: reduce)").matches
  );
}

/**
 * Réticule de mesure : deux lignes de construction pleine largeur/hauteur,
 * un repère au pointeur et un relevé de coordonnées en mono.
 * Actif uniquement sur pointeur fin, sans prefers-reduced-motion.
 */
export default function CustomCursor() {
  const hRef = useRef<HTMLDivElement>(null);
  const vRef = useRef<HTMLDivElement>(null);
  const dotRef = useRef<HTMLDivElement>(null);
  const readoutRef = useRef<HTMLDivElement>(null);
  const enabled = useSyncExternalStore(subscribeToPointerPreferences, cursorPreferenceSnapshot, () => false);

  useEffect(() => {
    if (!enabled) return;

    const pos = { x: -100, y: -100 };
    let hovering = false;
    let visible = false;
    let rafId: number;
    /* Rien à réécrire tant que ni la position ni le survol n'ont changé :
       sans ce drapeau la boucle repeignait 4 transforms + un textContent à
       60 fps même pointeur immobile, sur toutes les pages. */
    let dirty = true;

    const setVisible = (value: boolean) => {
      visible = value;
      const opacity = value ? "1" : "0";
      for (const ref of [hRef, vRef, dotRef, readoutRef]) {
        if (ref.current) ref.current.style.opacity = opacity;
      }
    };

    const onMove = (e: PointerEvent) => {
      if (e.clientX === pos.x && e.clientY === pos.y) return;
      pos.x = e.clientX;
      pos.y = e.clientY;
      dirty = true;
      if (!visible) setVisible(true);
    };

    const onOver = (e: PointerEvent) => {
      const target = e.target as Element | null;
      const next = !!target?.closest("a, button, [role=button], input, textarea, select, [data-cursor]");
      if (next === hovering) return;
      hovering = next;
      dirty = true;
    };

    const onLeave = () => setVisible(false);

    const loop = () => {
      rafId = requestAnimationFrame(loop);
      if (!dirty) return;
      dirty = false;
      if (hRef.current) hRef.current.style.transform = `translate3d(0, ${pos.y}px, 0)`;
      if (vRef.current) vRef.current.style.transform = `translate3d(${pos.x}px, 0, 0)`;
      if (dotRef.current) {
        dotRef.current.style.transform = `translate3d(${pos.x}px, ${pos.y}px, 0) translate(-50%, -50%) scale(${hovering ? 1.8 : 1})`;
        dotRef.current.style.borderColor = hovering ? "var(--color-accent)" : "rgba(233,231,226,0.6)";
      }
      if (readoutRef.current) {
        // Relevé placé en bas-droite du pointeur, rabattu si près du bord
        const flipX = pos.x > window.innerWidth - 110;
        const flipY = pos.y > window.innerHeight - 50;
        readoutRef.current.style.transform = `translate3d(${pos.x + (flipX ? -86 : 14)}px, ${pos.y + (flipY ? -30 : 14)}px, 0)`;
        readoutRef.current.textContent = `${Math.round(pos.x)} × ${Math.round(pos.y)}`;
      }
    };

    window.addEventListener("pointermove", onMove, { passive: true });
    window.addEventListener("pointerover", onOver, { passive: true });
    document.documentElement.addEventListener("pointerleave", onLeave);
    rafId = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("pointermove", onMove);
      window.removeEventListener("pointerover", onOver);
      document.documentElement.removeEventListener("pointerleave", onLeave);
    };
  }, [enabled]);

  if (!enabled) return null;

  return (
    <>
      {/* Lignes de construction */}
      <div
        ref={hRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] h-px w-screen bg-paper/[0.09] opacity-0 transition-opacity duration-300"
      />
      <div
        ref={vRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[90] w-px h-screen bg-paper/[0.09] opacity-0 transition-opacity duration-300"
      />
      {/* Repère */}
      <div
        ref={dotRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[92] h-3 w-3 rounded-full border opacity-0 transition-opacity duration-300"
        style={{ borderColor: "rgba(233,231,226,0.6)" }}
      />
      {/* Relevé de coordonnées */}
      <div
        ref={readoutRef}
        aria-hidden="true"
        className="pointer-events-none fixed left-0 top-0 z-[92] font-mono text-[10px] tracking-[0.15em] text-faint opacity-0 transition-opacity duration-300 tabular-nums"
      />
    </>
  );
}
