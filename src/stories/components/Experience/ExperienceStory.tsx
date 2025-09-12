import clsx from "clsx";
import { ComponentProps } from "react";
import { IconButton } from "../iconButton/IconButton";
import { EditableInput } from "../EditableInput/EditableInput";
import { EditableTextArea } from "../EditableTextArea/EditableTextArea";

type OwnExperienceProps = {
  title: string;
  organization: string;
  description: string;
  date: string;
};

type ExperienceProps = ComponentProps<"div"> & OwnExperienceProps;

export const ExperienceStory = ({
  title,
  organization,
  description,
  date,
  className,
}: ExperienceProps) => {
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
          value={organization}
          className="text-primary-500"
        />
        <EditableTextArea id="experience-description" value={description} />
        <EditableInput id="experience-date" size="sm" value={date} />
      </div>
      <div className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
        <IconButton variant="delete" />
      </div>
    </div>
  );
};
