import { useEducation } from "@/frontend/providers/EducationProvider";
import Heading from "./Heading";
import { EducationType } from "@/frontend/types/ProfileTypes";
import clsx from "clsx";

const placeholderData: EducationType = {
  id: "id",
  title: "Add your ederience ..",
  university: "Add university .. ",
  date: "Add date .. ",
};

export default function EducationPreview() {
  const { educationData } = useEducation();
  return (
    <div className="space-y-4">
      <Heading title="Education" />
      {educationData.map((ed) => (
        <div className="space-y-2" key={ed.id}>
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
              !ed.university && "text-gray-200",
              ed.university && "text-gray-600",
              "font-medium text-sm"
            )}
          >
            {ed.university}
          </p>
        </div>
      ))}
    </div>
  );
}
