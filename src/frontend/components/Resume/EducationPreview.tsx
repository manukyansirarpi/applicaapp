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
  const { educationData } = useEducation();
  return (
    <div className="space-y-5">
      <Heading title="Education" />
      {educationData.map((ed) => (
        <div
          className="space-y-1.5 pb-4 border-b border-gray-100 last:border-none"
          key={ed.id}
        >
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
          <p
            className={clsx(
              "text-base leading-relaxed text-gray-700",
              !ed.university && "text-gray-300 italic"
            )}
          >
            {ed.university || placeholderData.university}
          </p>
        </div>
      ))}
    </div>
  );
}
