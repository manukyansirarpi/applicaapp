import clsx from "clsx";
import { ComponentProps } from "react";
import { IconButton } from "../iconButton/IconButton";
import { EditableInput } from "../EditableInput/EditableInput";

type OwnEducationProps = {
  title: string;
  university: string;
  date: string;
  className?: string;
};

type EducationProps = ComponentProps<"div"> & OwnEducationProps;

export const EducationStory = ({
  title,
  university,
  date,
  className = "",
}: EducationProps) => {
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
      <div className="flex-1">
        <EditableInput id="experience-title" size="lg" value={title} />
        <EditableInput
          id="experience-organization"
          size="md"
          value={university}
          className="text-primary-500"
        />
        <EditableInput id="experience-date" size="sm" value={date} />
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
        <IconButton variant="delete" />
      </div>
    </div>
  );
};
