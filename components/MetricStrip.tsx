import Reveal from "@/components/Reveal";
import { ProjectMetric } from "@/types";

interface MetricStripProps {
  metrics: ProjectMetric[];
}

/** Bandeau de faits marquants d'une étude de cas. */
export default function MetricStrip({ metrics }: MetricStripProps) {
  return (
    <div className="grid sm:grid-cols-3 gap-5">
      {/* Pas de numérotation ici : ce sont des faits juxtaposés, pas une
          séquence — et le compteur entrait en concurrence avec celui des
          sections de l'étude de cas. */}
      {metrics.map((metric, index) => (
        <Reveal key={metric.label} delay={index * 0.08} className="h-full">
          <div className="bp-panel p-6 h-full">
            <p className="text-2xl font-semibold tracking-tight text-accent">{metric.value}</p>
            <p className="text-sm text-muted mt-2 leading-snug">{metric.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
