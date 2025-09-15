import clsx from "clsx";
import { ComponentProps, useState } from "react";
import { IconButton } from "../iconButton/IconButton";
import { Input } from "../Input/Input";
import { TextArea } from "../TextArea/TextArea";
import { ExperienceType } from "@/frontend/types/ProfileTypes";

type OwnExperienceProps = ExperienceType & {
  update: (experience: ExperienceType) => void;
  remove: (id: string) => void;
};

type ExperienceProps = ComponentProps<"div"> & OwnExperienceProps;

export const ExperienceStory = ({
  id,
  title,
  organization,
  description,
  date,
  className,
  update,
  remove,
}: ExperienceProps) => {
  const [experience, setExperience] = useState<ExperienceType>({
    id,
    title,
    organization,
    description,
    date,
  });
  return (
    <div
      className={clsx(
        "group w-full p-6 relative",
        "flex items-start justify-between gap-6",
        "rounded-lg shadow-sm",
        "bg-white ring-1 ring-gray-200 ",
        "transition-all duration-300 ease-in-out",
        "hover:-translate-y-0.5 hover:shadow-md hover:ring-gray-300",
        "focus-within:ring-2 focus-within:ring-primary-300",
        className
      )}
    >
      <form className="flex-1 space-y-4">
        <Input
          id="title"
          name="title"
          size="lg"
          variant="ghost"
          placeholder="Add title.."
          value={experience.title}
          onChange={(e) => {
            setExperience((prev) => {
              return {
                ...prev,
                title: e.target.value,
              };
            });
            update(experience);
          }}
        />
        <Input
          id="experience-organization"
          name="experience-organization"
          size="md"
          variant="ghost"
          placeholder="Add organization.."
          value={experience.organization}
          onChange={(e) => {
            setExperience((prev) => {
              return {
                ...prev,
                organization: e.target.value,
              };
            });
            update(experience);
          }}
          className="text-primary-500"
        />
        <TextArea
          id="experience-description"
          variant="ghost"
          placeholder="Add description.."
          value={experience.description}
          onChange={(e) => {
            setExperience((prev) => {
              return {
                ...prev,
                description: e.target.value,
              };
            });
            update(experience);
          }}
        />
        <Input
          id="experience-date"
          size="sm"
          variant="ghost"
          placeholder="Add date.."
          value={experience.date}
          onChange={(e) => {
            setExperience((prev) => {
              return {
                ...prev,
                date: e.target.value,
              };
            });
            update(experience);
          }}
        />
      </form>
      <div className="absolute top-3 right-3 opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none group-hover:pointer-events-auto">
        <IconButton variant="delete" onClick={() => remove(id)} />
      </div>
    </div>
  );
};
