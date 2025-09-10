import clsx from "clsx";
import { ComponentProps, useState, MouseEvent } from "react";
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

export const Experience = ({
  title,
  organization,
  description,
  date,
  className,
}: ExperienceProps) => {
  const [experienceState, setExperienceState] = useState<ExperienceProps>({
    title: title,
    organization: organization,
    description: description,
    date: date,
  });

  return (
    <div
      className={clsx(
        "group w-full p-6",
        "rounded-xl",
        "transition-all duration-300 ease-in-out",
        "hover:-translate-y-0.5 outline-0 hover:outline-1 outline-gray-50 hover:shadow-sm",
        className
      )}
    >
      <div className="text-base font-semibold flex items-start justify-between">
        <div className="w-full pr-3 text-gray-800">
          <EditableInput
            id="title"
            size="lg"
            value={experienceState.title}
            onChange={(e) =>
              setExperienceState((prev) => ({
                ...prev,
                title: e.target.value,
              }))
            }
          />
        </div>
        <div
          className="opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto"
          onClick={(e: MouseEvent) => e.stopPropagation()}
        >
          <IconButton variant="delete" />
        </div>
      </div>
      <div className="text-xs text-primary-600 font-medium">
        <EditableInput
          id="experience-title"
          size="md"
          value={experienceState.organization}
          onChange={(e) =>
            setExperienceState((prev) => ({
              ...prev,
              organization: e.target.value,
            }))
          }
          className="text-primary-500"
        />
        <EditableTextArea
          id="experience--description"
          value={experienceState.description}
        />
        <EditableInput
          id="experience-title"
          size="sm"
          value={experienceState.date}
          onChange={(e) =>
            setExperienceState((prev) => ({
              ...prev,
              date: e.target.value,
            }))
          }
        />
      </div>
    </div>
  );
};
