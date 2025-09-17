import { SkillBadge } from "@/stories/components/SkillBadge/SkillBadge";
import Heading from "../Resume/Heading";

export default function SkillsPreview() {
  return (
    <div className="space-y-6">
      <Heading title="Technical Skills" />
      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div className="space-y-3">
          <h4 className="text-label font-semibold text-gray-900">
            Programming Languages
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="JavaScript" />
            <SkillBadge label="TypeScript" />
            <SkillBadge label="Python" />
            <SkillBadge label="Java" />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-label font-semibold text-gray-900">
            Frameworks & Libraries
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="React" />
            <SkillBadge label="Node.js" />
            <SkillBadge label="Express" />
            <SkillBadge label="Next.js" />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-label font-semibold text-gray-900">
            Databases & Tools
          </h4>
          <div className="flex flex-wrap gap-2">
            <SkillBadge label="MongoDB" />
            <SkillBadge label="PostgreSQL" />
            <SkillBadge label="Redis" />
            <SkillBadge label="Docker" />
          </div>
        </div>

        <div className="space-y-3">
          <h4 className="text-label font-semibold text-gray-900">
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
