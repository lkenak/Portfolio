import Reveal from "@/components/Reveal";
import { TimelineEntry } from "@/data/about";

interface TimelineProps {
  entries: TimelineEntry[];
}

export default function Timeline({ entries }: TimelineProps) {
  return (
    <ol className="relative space-y-10 border-l border-white/[0.08] pl-8">
      {entries.map((entry, index) => (
        <li key={`${entry.org}-${entry.period}`} className="relative">
          {/* Point sur la ligne */}
          <span
            aria-hidden="true"
            className="absolute -left-[37px] top-1.5 h-2.5 w-2.5 rounded-full border border-[rgba(var(--accent),0.6)] bg-[#0a0a0f]"
          />
          <Reveal delay={index * 0.08}>
            <p className="text-[11px] font-medium tracking-[0.3em] uppercase text-[rgba(var(--accent),0.6)] mb-2">
              {entry.period}
            </p>
            <h3 className="text-lg font-semibold text-white/90 leading-snug">{entry.title}</h3>
            <p className="text-sm text-white/45 mt-0.5 mb-3">{entry.org}</p>
            <p className="text-sm leading-relaxed text-white/55 max-w-xl">{entry.description}</p>
          </Reveal>
        </li>
      ))}
    </ol>
  );
}
