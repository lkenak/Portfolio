"use client";

import { useEffect, useRef } from "react";

interface ParallaxProps {
  children: React.ReactNode;
  /** Amplitude du décalage vertical en px (négatif = monte au scroll). */
  amount?: number;
  className?: string;
}

/**
 * Décalage parallax lié au scroll, désactivé sous prefers-reduced-motion.
 * Le scroll est simplement échantillonné : une seule écriture de transform
 * par frame, jamais deux calculs pour le même repaint.
 */
export default function Parallax({ children, amount = 40, className }: ParallaxProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    let queued = false;
    let rafId = 0;

    const update = () => {
      queued = false;
      const rect = el.getBoundingClientRect();
      const travel = window.innerHeight + rect.height;
      // 0 quand le haut de l'élément touche le bas du viewport, 1 quand son
      // bas touche le haut — soit l'intervalle ["start end", "end start"].
      const progress = Math.min(1, Math.max(0, (window.innerHeight - rect.top) / travel));
      el.style.transform = `translate3d(0, ${amount - progress * amount * 2}px, 0)`;
    };

    const schedule = () => {
      if (queued) return;
      queued = true;
      rafId = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", schedule, { passive: true });

    return () => {
      cancelAnimationFrame(rafId);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", schedule);
      el.style.transform = "";
    };
  }, [amount]);

  return (
    <div ref={ref} className={className} style={{ willChange: "transform" }}>
      {children}
    </div>
  );
}
