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
    <div>
      <div
        className={clsx(
          "group w-full p-4 relative space-y-2",
          "rounded-md",
          "transition-all duration-300 ease-in-out",
          "hover:bg-card-background",
          "focus-within:bg-card-background  ",
          className
        )}
      >
        <Input
          id="title"
          name="title"
          size="md"
          variant="ghost"
          placeholder="Your position (e.g., Senior Fullstack developer)"
          value={experience.title}
          validatable={false}
          onChange={(e) => {
            const updated = { ...experience, title: e.target.value };
            setExperience(updated);
            update(updated);
          }}
          className="font-bold"
        />

        <Input
          id="experience-organization"
          name="experience-organization"
          size="md"
          variant="ghost"
          placeholder="Your Company (e.g., Google, Microsoft)"
          value={experience.organization}
          validatable={false}
          onChange={(e) => {
            const updated = { ...experience, organization: e.target.value };
            setExperience(updated);
            update(updated);
          }}
          className="font-medium"
        />
        <TextArea
          id="experience-description"
          variant="ghost"
          placeholder="Your impressive achievements (e.g., Key responsibilities, achievements, and impact..."
          value={experience.description}
          onChange={(e) => {
            const updated = { ...experience, description: e.target.value };
            setExperience(updated);
            update(updated);
          }}
        />
        <Input
          id="experience-date"
          size="sm"
          variant="ghost"
          placeholder="Employment Period (e.g., Jan 2020 - Present)"
          value={experience.date}
          onChange={(e) => {
            const updated = { ...experience, date: e.target.value };
            setExperience(updated);
            update(updated);
          }}
          validatable={false}
        />
        <div className="absolute top-4 right-4 group-focus-within:opacity-100 opacity-0 group-hover:opacity-100 transition-opacity duration-200 ">
          <IconButton variant="delete" onClick={() => remove(id)} />
        </div>
      </div>
      <div className="border-b h-[1px] border-gray-200 mt-4"></div>
    </div>
  );
};
