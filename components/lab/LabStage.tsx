"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { Maximize2, Minimize2 } from "lucide-react";
import LabComponentRenderer from "./LabComponentRenderer";

interface LabStageProps {
  name: string;
  labels: {
    enter: string;
    exit: string;
  };
}

/**
 * Conteneur des experiments du Lab avec bascule plein écran :
 * Fullscreen API quand elle est disponible, sinon overlay plein viewport.
 */
export default function LabStage({ name, labels }: LabStageProps) {
  const containerRef = useRef<HTMLDivElement>(null);
  const [isFullscreen, setIsFullscreen] = useState(false);
  const [usesOverlay, setUsesOverlay] = useState(false);

  const exit = useCallback(() => {
    if (document.fullscreenElement) {
      document.exitFullscreen();
    } else {
      setIsFullscreen(false);
      setUsesOverlay(false);
    }
  }, []);

  const toggle = useCallback(() => {
    if (isFullscreen) {
      exit();
      return;
    }
    const el = containerRef.current;
    if (el?.requestFullscreen) {
      el.requestFullscreen().catch(() => {
        // Refus du navigateur → repli sur l'overlay
        setUsesOverlay(true);
        setIsFullscreen(true);
      });
    } else {
      setUsesOverlay(true);
      setIsFullscreen(true);
    }
  }, [isFullscreen, exit]);

  // Synchronise l'état avec la Fullscreen API (Escape natif inclus)
  useEffect(() => {
    const onChange = () => {
      const active = document.fullscreenElement === containerRef.current;
      setIsFullscreen(active || usesOverlay);
      if (active) setUsesOverlay(false);
    };
    document.addEventListener("fullscreenchange", onChange);
    return () => document.removeEventListener("fullscreenchange", onChange);
  }, [usesOverlay]);

  // Escape pour le mode overlay
  useEffect(() => {
    if (!usesOverlay) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === "Escape") exit();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [usesOverlay, exit]);

  const overlayClasses = usesOverlay && isFullscreen ? "fixed inset-0 z-[60] rounded-none overflow-auto" : "relative";

  return (
    <div
      ref={containerRef}
      className={`${overlayClasses} rounded-2xl glass-panel bg-[#0a0a0f] p-6 sm:p-8 ${
        isFullscreen ? "bg-[#0a0a0f]" : ""
      }`}
    >
      <div className="flex justify-end mb-4">
        <button
          type="button"
          onClick={toggle}
          className="inline-flex items-center gap-2 rounded-lg border border-white/10 bg-white/[0.04] px-3 py-1.5 text-xs font-medium text-white/50 hover:text-white/85 hover:border-white/25 transition-colors duration-300"
        >
          {isFullscreen ? (
            <>
              <Minimize2 className="h-3.5 w-3.5" aria-hidden="true" />
              {labels.exit}
            </>
          ) : (
            <>
              <Maximize2 className="h-3.5 w-3.5" aria-hidden="true" />
              {labels.enter}
            </>
          )}
        </button>
      </div>
      <LabComponentRenderer name={name} />
    </div>
  );
}
