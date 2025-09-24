import { SkillBadge } from "@/stories/components/SkillBadge/SkillBadge";
import Heading from "./Heading";
import { useSkills } from "@/frontend/providers/SkillsProvider";

export default function SkillsPreview() {
  const { skills } = useSkills();

  return (
    <div className="space-y-6">
      <Heading title="Technical Skills" />
      <div className="flex gap-3 flex-wrap">
        {skills.map((skill) => (
          <SkillBadge key={skill.id} label={skill.name} />
        ))}
      </div>
    </div>
  );
}
