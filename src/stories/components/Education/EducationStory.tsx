import clsx from "clsx";
import { ComponentProps } from "react";
import { IconButton } from "../iconButton/IconButton";
import { Input } from "../Input/Input";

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
        <Input id="experience-title" size="lg" value={title} variant="ghost" />
        <Input
          id="experience-organization"
          size="md"
          value={university}
          variant="ghost"
          className="text-primary-500"
        />
        <Input id="experience-date" size="sm" value={date} variant="ghost" />
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
        <IconButton variant="delete" />
      </div>
    </div>
  );
};
