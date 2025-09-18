import { SkillBadge } from "@/stories/components/SkillBadge/SkillBadge";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import Link from "next/link";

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
      <section className="pt-8 border-t border-gray-200">
        <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
          <Link href="/profile/education">
            <Button
              variant="secondary"
              className="w-full sm:w-auto min-w-[120px]"
            >
              Back
            </Button>
          </Link>
          <Button icon={true} className="w-full sm:w-auto min-w-[140px]">
            Next Steps
          </Button>
        </div>
      </section>
    </div>
  );
}
