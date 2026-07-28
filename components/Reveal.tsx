"use client";

import { useEffect, useRef } from "react";

interface RevealProps {
  children: React.ReactNode;
  /** Délai d'apparition en secondes. */
  delay?: number;
  className?: string;
}

/**
 * Apparition douce à l'entrée dans le viewport (une seule fois).
 * L'animation vit en CSS (.reveal / .reveal-in), le JS ne fait que basculer
 * la classe — et prefers-reduced-motion est géré côté feuille de style.
 */
export default function Reveal({ children, delay = 0, className }: RevealProps) {
  const ref = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const el = ref.current;
    if (!el) return;

    const observer = new IntersectionObserver(
      ([entry]) => {
        if (!entry.isIntersecting) return;
        el.classList.add("reveal-in");
        observer.disconnect();
      },
      // Équivalent du margin "-10% 0px" : on déclenche un peu avant le bord
      { rootMargin: "-10% 0px" }
    );
    observer.observe(el);

    return () => observer.disconnect();
  }, []);

  return (
    <div
      ref={ref}
      className={className ? `reveal ${className}` : "reveal"}
      style={delay ? ({ "--reveal-delay": `${delay * 1000}ms` } as React.CSSProperties) : undefined}
    >
      {children}
    </div>
  );
}
