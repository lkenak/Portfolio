import Reveal from "@/components/Reveal";
import Tag from "@/components/Tag";
import { SkillGroup } from "@/data/about";

interface SkillGridProps {
  groups: SkillGroup[];
}

export default function SkillGrid({ groups }: SkillGridProps) {
  return (
    <div className="grid sm:grid-cols-3 gap-5">
      {groups.map((group, index) => (
        <Reveal key={group.title} delay={index * 0.08}>
          <div className="rounded-2xl glass-panel p-6 h-full">
            <h3 className="text-sm font-semibold uppercase tracking-widest text-white/70 mb-4">{group.title}</h3>
            <div className="flex flex-wrap gap-2">
              {group.skills.map((skill) => (
                <Tag key={skill} label={skill} />
              ))}
            </div>
          </div>
        </Reveal>
      ))}
    </div>
  );
}
