import { SkillBadge } from "@/stories/components/SkillBadge/SkillBadge";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";

export default function Skills() {
  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Skills & Expertise"
        subtitle="Showcase your technical skills and professional expertise to potential employers"
      />
      <div className="flex gap-3 flex-wrap">
        <SkillBadge removable={true} label="Javascript" />{" "}
        <SkillBadge removable={true} label="React.js" />
        <SkillBadge removable={true} label="Next.js" />{" "}
        <SkillBadge removable={true} label="Databases" />{" "}
        <SkillBadge removable={true} label="Postgress" />
        <SkillBadge removable={true} label="Typescript" />{" "}
        <SkillBadge removable={true} label="Node.js" />
      </div>
      <div className="col-span-full flex justify-between">
        <Button variant="secondary" className="w-30">
          Back
        </Button>

        <Button icon={true} className="w-30">
          Next Steps
        </Button>
      </div>
    </div>
  );
}
