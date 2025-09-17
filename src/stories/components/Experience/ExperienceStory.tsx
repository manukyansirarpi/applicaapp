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
          placeholder="Job Title (e.g., Senior Frontend Developer)"
          value={experience.title}
          onChange={(e) => {
            const updated = { ...experience, title: e.target.value };
            setExperience(updated);
            update(updated);
          }}
        />
        <Input
          id="experience-organization"
          name="experience-organization"
          size="md"
          variant="ghost"
          placeholder="Company/Organization (e.g., Google, Microsoft)"
          value={experience.organization}
          onChange={(e) => {
            const updated = { ...experience, organization: e.target.value };
            setExperience(updated);
            update(updated);
          }}
          className="text-primary-600 font-medium"
        />
        <TextArea
          id="experience-description"
          variant="ghost"
          placeholder="Job Description - Describe your key responsibilities, achievements, and impact..."
          value={experience.description}
          onChange={(e) => {
            const updated = { ...experience, description: e.target.value };
            setExperience(updated);
            update(updated);
          }}
          rows={3}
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
          className="text-gray-600"
        />
      </form>
    </div>
  );
};
