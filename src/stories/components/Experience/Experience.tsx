import clsx from "clsx";
import { ComponentProps, useState } from "react";

type OwnExperienceProps = {
  title: string;
  organization: string;
  description: string;
  date: string;
};

type ExperienceProps = ComponentProps<"div"> & OwnExperienceProps;

type ExperienceState = OwnExperienceProps & {
  mode: "edit" | "preview";
};

export const Experience = ({
  title,
  organization,
  description,
  date,
}: ExperienceProps) => {
  const [experienceState, setExperienceState] = useState<ExperienceState>({
    title: title,
    organization: organization,
    description: description,
    date: date,
    mode: "preview",
  });

  const edit = experienceState.mode == "edit";
  return (
    <div
      className={clsx(
        "grid gap-1 group w-full p-6",
        "bg-card-background",
        "border border-card-border rounded-xl",
        "transition-all duration-300 ease-out",
        "hover:-translate-y-0.5"
      )}
      onClick={() =>
        setExperienceState((prev) => {
          return {
            ...prev,
            mode: "edit",
          };
        })
      }
    >
      {!edit && (
        <>
          <div className="text-lg font-semibold">{title}</div>
          <div className="text-sm text-primary-500 font-medium">
            {organization}
          </div>
          <div className="mt-1 mb-1 text-gray-800 text-sm">{description}</div>
          <div className="text-xs text-gray-500">{date}</div>
        </>
      )}

      {edit && (
        <>
          <input defaultValue={title} />
          <input defaultValue={organization} />
          <textarea defaultValue={description} />
          <input defaultValue={date} />
        </>
      )}
    </div>
  );
};
