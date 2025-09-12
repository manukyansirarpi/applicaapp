import { SkillBadge } from "@/stories/components/SkillBadge/SkillBadge";
import Heading from "../Resume/Heading";

export default function SkillsPreview() {
  return (
    <div className="space-y-2">
      <Heading title="Technical Skills" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 sm:gap-6 print:grid-cols-2 print:gap-4">
        <div>
          <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 sm:mb-3 ">
            Programming Languages
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="JavaScript" />
            <SkillBadge label="TypeScript" />
            <SkillBadge label="Python" />
            <SkillBadge label="Java" />
          </div>
        </div>

        <div>
          <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 sm:mb-3 ">
            Frameworks & Libraries
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="React" />
            <SkillBadge label="Node.js" />
            <SkillBadge label="Express" />
            <SkillBadge label="  Next.js" />
          </div>
        </div>

        <div>
          <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 sm:mb-3 ">
            Databases & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="MongoDB" />
            <SkillBadge label="PostgreSQL" />
            <SkillBadge label="Redis" />
            <SkillBadge label="Docker" />
          </div>
        </div>

        <div>
          <h4 className="text-sm sm:text-base font-semibold text-gray-800 mb-2 sm:mb-3 ">
            Cloud & DevOps
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="AWS" />
            <SkillBadge label="Kubernetes" />
            <SkillBadge label="Jenkins" />
            <SkillBadge label="Terraform" />
          </div>
        </div>
      </div>
    </div>
  );
}
