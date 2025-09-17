import clsx from "clsx";
import { ComponentProps, useState } from "react";
import { IconButton } from "../iconButton/IconButton";
import { Input } from "../Input/Input";
import { EducationType } from "@/frontend/types/ProfileTypes";

type OwnEducationProps = EducationType & {
  update: (experience: EducationType) => void;
  remove: (id: string) => void;
};
type EducationProps = ComponentProps<"div"> & OwnEducationProps;

export const EducationStory = ({
  id,
  title,
  university,
  date,
  className = "",
  update,
  remove,
}: EducationProps) => {
  const [education, seteducation] = useState<EducationType>({
    id,
    title,
    university,
    date,
  });
  return (
    <div
      className={clsx(
        "group w-full p-6 relative",
        "rounded-xl shadow-sm border border-gray-200",
        "bg-background transition-all duration-300 ease-in-out",
        "hover:shadow-md hover:border-gray-300",
        "focus-within:ring-2 focus-within:ring-primary-500/20 focus-within:border-primary-300",
        className
      )}
    >
      <form>
        {/* Delete button positioned absolutely */}
        <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity duration-200">
          <IconButton variant="delete" onClick={() => remove(id)} />
        </div>

        <Input
          id="title"
          name="title"
          size="lg"
          variant="ghost"
          placeholder="Degree/Qualification (e.g., Bachelor of Computer Science)"
          value={education.title}
          onChange={(e) => {
            const updated = { ...education, title: e.target.value };
            seteducation(updated);
            update(updated);
          }}
        />
        <Input
          id="university"
          name="university"
          size="md"
          variant="ghost"
          placeholder="University/Institution (e.g., Stanford University)"
          value={education.university}
          onChange={(e) => {
            const updated = { ...education, university: e.target.value };
            seteducation(updated);
            update(updated);
          }}
          className="text-primary-600 font-medium"
        />
        <Input
          id="date"
          name="date"
          size="sm"
          variant="ghost"
          placeholder="Graduation Period (e.g., 2018 - 2022)"
          value={education.date}
          onChange={(e) => {
            const updated = { ...education, date: e.target.value };
            seteducation(updated);
            update(updated);
          }}
          className="text-gray-600"
        />
      </form>
    </div>
  );
};
