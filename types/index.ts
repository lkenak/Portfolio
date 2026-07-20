import { Language } from "@/lib/i18n";

export interface ProjectMetric {
  value: string;
  label: string;
}

export type ProjectVisualVariant = "waves" | "grid" | "nodes";

export interface CaseStudySection {
  id: string;
  heading: string;
  body: string;
  bullets?: string[];
}

export interface ProjectContent {
  title: string;
  description: string;
  role: string;
  metrics: ProjectMetric[];
  sections: CaseStudySection[];
}

export interface Project {
  slug: string;
  year: number;
  tags: string[];
  /** Teinte (0-360) utilisée par le visuel génératif du projet. */
  accentHue: number;
  visual: ProjectVisualVariant;
  liveUrl?: string;
  githubUrl?: string;
  content: Record<Language, ProjectContent>;
}

export interface LabItemContent {
  title: string;
  description: string;
}

export interface LabItem {
  slug: string;
  year: number;
  tags: string[];
  /** Nom du composant React monté par LabComponentRenderer. */
  component: string;
  accentHue: number;
  content: Record<Language, LabItemContent>;
}
