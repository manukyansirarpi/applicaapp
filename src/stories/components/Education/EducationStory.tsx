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
        "group w-full p-6",
        "flex items-start justify-between gap-2",
        "rounded-sm shadow-xs",
        "transition-all duration-300 ease-in-out",
        "hover:-translate-y-0.5 outline-0 hover:outline-1 outline-gray-50 hover:shadow-sm",
        className
      )}
    >
      <form className="flex-1">
        <Input
          id="title"
          name="title"
          size="lg"
          variant="ghost"
          placeholder="Add title.."
          value={education.title}
          onChange={(e) => {
            seteducation((prev) => {
              return {
                ...prev,
                title: e.target.value,
              };
            });
            update(education);
          }}
        />
        <Input
          id="organization"
          size="md"
          variant="ghost"
          placeholder="Add organization.."
          value={education.university}
          onChange={(e) => {
            seteducation((prev) => {
              return {
                ...prev,
                university: e.target.value,
              };
            });
            update(education);
          }}
          className="text-primary-500"
        />
        <Input
          id="date"
          size="sm"
          variant="ghost"
          placeholder="Add organization.."
          value={education.date}
          onChange={(e) => {
            seteducation((prev) => {
              return {
                ...prev,
                date: e.target.value,
              };
            });
            update(education);
          }}
        />
      </form>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
        <IconButton variant="delete" onClick={() => remove(id)} />
      </div>
    </div>
  );
};
