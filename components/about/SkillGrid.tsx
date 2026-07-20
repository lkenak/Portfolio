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
          <div className="bp-panel p-6 h-full">
            <span className="bp-label text-faint block mb-1">{String(index + 1).padStart(2, "0")}</span>
            <h3 className="text-base font-semibold text-paper/85 mb-4">{group.title}</h3>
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
