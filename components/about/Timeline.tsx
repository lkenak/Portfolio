import Reveal from "@/components/Reveal";
import { TimelineEntry } from "@/data/about";

interface TimelineProps {
  entries: TimelineEntry[];
}

export default function Timeline({ entries }: TimelineProps) {
  return (
    <ol className="relative space-y-10 border-l border-line pl-8">
      {entries.map((entry, index) => (
        <li key={`${entry.org}-${entry.period}`} className="relative">
          {/* Repère carré sur la ligne de construction */}
          <span
            aria-hidden="true"
            className="absolute -left-[37px] top-1 h-2.5 w-2.5 border border-accent bg-ink"
          />
          <Reveal delay={index * 0.08}>
            <p className="bp-label text-accent/80 mb-2">{entry.period}</p>
            <h3 className="text-lg font-semibold text-paper/90 leading-snug">{entry.title}</h3>
            <p className="font-mono text-xs text-muted mt-1 mb-3">{entry.org}</p>
            <p className="text-sm leading-relaxed text-muted max-w-xl">{entry.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
