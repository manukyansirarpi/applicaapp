import { useEducation } from "@/frontend/providers/EducationProvider";
import Heading from "./Heading";
import { EducationType } from "@/frontend/types/ProfileTypes";
import clsx from "clsx";

const placeholderData: EducationType = {
  id: "id",
  title: "Add your education ..",
  university: "Add university .. ",
  date: "Add date .. ",
};

export default function EducationPreview() {
  const { educations } = useEducation();
  return (
    <div className="space-y-6">
      <Heading title="Education" />
      {educations.map((ed) => (
        <div
          className="space-y-3 pb-6 border-b border-gray-100 last:border-none last:pb-0"
          key={ed.id}
        >
          <div className="space-y-1">
            <Heading
              variant="entry"
              title={ed.title ? ed.title : placeholderData.title}
              placeholder={!ed.title}
            />
            <Heading
              variant="date"
              title={ed.date ? ed.date : placeholderData.date}
              placeholder={!ed.date}
            />
          </div>
          <p
            className={clsx(
              "text-body leading-relaxed",
              !ed.university ? "text-gray-300 italic" : "text-gray-700"
            )}
          >
            {ed.university || placeholderData.university}
          </p>
        </div>
      ))}
    </div>
  );
}
