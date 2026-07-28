"use client";

import dynamic from "next/dynamic";

/**
 * Chaque experiment est chargé dans son propre chunk : une page du Lab ne
 * télécharge que le code de son experiment, pas celui des huit autres.
 * SSR conservé — le markup initial reste dans le HTML prérendu.
 */
const COMPONENT_MAP: Record<string, React.ComponentType> = {
  ColorPaletteGenerator: dynamic(() => import("./ColorPaletteGenerator")),
  CssAnimationPlayground: dynamic(() => import("./CssAnimationPlayground")),
  TypographyTester: dynamic(() => import("./TypographyTester")),
  PomodoroTimer: dynamic(() => import("./PomodoroTimer")),
  MarkdownPreviewer: dynamic(() => import("./MarkdownPreviewer")),
  KanbanBoard: dynamic(() => import("./KanbanBoard")),
  AsciiImageStudio: dynamic(() => import("./AsciiImageStudio")),
  EasingCurveEditor: dynamic(() => import("./EasingCurveEditor")),
  FlowFieldStudio: dynamic(() => import("./FlowFieldStudio")),
};

interface Props {
  name: string;
}

export default function LabComponentRenderer({ name }: Props) {
  const Component = COMPONENT_MAP[name];
  if (!Component) return null;
  return <Component />;
}
