import Reveal from "@/components/Reveal";
import { ProjectMetric } from "@/types";

interface MetricStripProps {
  metrics: ProjectMetric[];
}

/** Bandeau de faits marquants d'une étude de cas. */
export default function MetricStrip({ metrics }: MetricStripProps) {
  return (
    <div className="grid sm:grid-cols-3 gap-5">
      {metrics.map((metric, index) => (
        <Reveal key={metric.label} delay={index * 0.08}>
          <div className="bp-panel p-6 h-full">
            <span className="bp-label text-faint block mb-3">{String(index + 1).padStart(2, "0")}</span>
            <p className="text-2xl font-semibold tracking-tight text-accent">{metric.value}</p>
            <p className="text-sm text-muted mt-2 leading-snug">{metric.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
