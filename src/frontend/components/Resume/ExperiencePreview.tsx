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
  const { experiences } = useExperience();

  return (
    <div className="space-y-6">
      <Heading title="Professional Experience" variant="section" />
      {experiences.map((exp) => {
        return (
          <div
            className="space-y-3 pb-6 border-b border-gray-100 last:border-none last:pb-0"
            key={exp.id}
          >
            <div className="space-y-1">
              <Heading
                variant="entry"
                title={exp.title ? exp.title : placeholderData.title}
                placeholder={!exp.title}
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
              <Heading
                variant="date"
                title={exp.date ? exp.date : placeholderData.date}
                placeholder={!exp.date}
              />
            </div>
            <div
              className={clsx(
                "text-body leading-relaxed",
                !exp.description ? "text-gray-300 italic" : "text-gray-700"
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
