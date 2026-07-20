import Reveal from "@/components/Reveal";
import { ProjectMetric } from "@/types";

interface MetricStripProps {
  metrics: ProjectMetric[];
  hue?: number;
}

/** Bandeau de faits marquants d'une étude de cas. */
export default function MetricStrip({ metrics, hue = 250 }: MetricStripProps) {
  return (
    <div className="grid sm:grid-cols-3 gap-5">
      {metrics.map((metric, index) => (
        <Reveal key={metric.label} delay={index * 0.08}>
          <div className="rounded-2xl glass-panel p-6 h-full">
            <p className="text-2xl font-bold tracking-tight" style={{ color: `hsla(${hue}, 85%, 75%, 0.95)` }}>
              {metric.value}
            </p>
            <p className="text-sm text-white/40 mt-2 leading-snug">{metric.label}</p>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
