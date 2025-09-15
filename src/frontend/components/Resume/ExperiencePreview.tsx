import { useExperience } from "@/frontend/providers/ExperienceProvider";
import Heading from "./Heading";
import clsx from "clsx";
import { ExperienceType } from "@/frontend/types/ProfileTypes";

const placeholderData: ExperienceType = {
  id: "id",
  title: "Add your experience ..",
  organization: "Add organization .. ",
  description: "Add description .. ",
  date: "Add date .. ",
};
export default function ExperiencePreview() {
  const { experiencedata } = useExperience();

  return (
    <div className="space-y-5 md:space-y-6">
      <Heading title="Professional Experience" variant="section" />
      {experiencedata.map((exp) => {
        return (
          <div
            className="space-y-1.5 md:space-y-2 pb-4 md:pb-5 border-b border-gray-100 last:border-none last:pb-0"
            key={exp.id}
          >
            <Heading
              variant="entry"
              title={exp.title ? exp.title : placeholderData.title}
              placeholder={!exp.title}
            />
            <Heading
              variant="date"
              title={exp.date ? exp.date : placeholderData.date}
              placeholder={!exp.date}
            />
            <Heading
              variant="company"
              title={
                exp.organization
                  ? exp.organization
                  : placeholderData.organization
              }
              placeholder={!exp.organization}
            />
            <div
              className={clsx(
                "text-sm md:text-base leading-relaxed text-gray-700",
                !exp.description && "text-gray-300 italic"
              )}
            >
              {exp.description ? exp.description : placeholderData.description}
            </div>
          </div>
        );
      })}
    </div>
  );
}
