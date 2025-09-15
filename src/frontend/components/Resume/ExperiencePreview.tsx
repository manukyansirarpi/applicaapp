import { useExperience } from "@/frontend/providers/ExperienceProvider";
import Heading from "./Heading";
import clsx from "clsx";

const placeholderData = [
  {
    id: "id",
    title: "Add your experience ..",
    organization: "Add organization .. ",
    description: "Add description .. ",
    date: "Add date .. ",
  },
];

export default function ExperiencePreview() {
  const { experiencedata } = useExperience();
  const placeholder = experiencedata.length == 0;
  const experience =
    experiencedata.length > 0 ? experiencedata : placeholderData;
  return (
    <div className="space-y-4">
      <Heading title="Professional Experience" variant="section" />
      {experience.map((exp) => {
        return (
          <div className="space-y-2" key={exp.id}>
            <Heading
              variant="entry"
              title={exp.title}
              placeholder={placeholder}
            />
            <Heading
              variant="date"
              title={exp.date}
              placeholder={placeholder}
            />
            <Heading
              variant="company"
              title={exp.organization}
              placeholder={placeholder}
            />
            <div className={clsx(placeholder && "text-gray-200")}>
              {exp.description}
            </div>
          </div>
        );
      })}
    </div>
  );
}
