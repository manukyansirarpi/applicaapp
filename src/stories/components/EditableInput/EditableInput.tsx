import clsx from "clsx";
import { ComponentProps, KeyboardEvent, useRef, useState } from "react";
import useClickOutside from "../Experience/hooks";

type OwnEditableInputProps = {
  id: string;
  size?: "sm" | "md" | "lg";
  value?: string;
  className?: string;
};

const fontSizes = {
  sm: "text-sm text-gray-500",
  md: "text-base text-gray-700",
  lg: "text-lg text-gray-900",
};

type EditableInputProps = Omit<ComponentProps<"input">, "size"> &
  OwnEditableInputProps;

export const EditableInput = ({
  id,
  size = "md",
  value = "",
  className = "",
  ...props
}: EditableInputProps) => {
  const [edit, setEdit] = useState<boolean>(false);
  const target = useRef<HTMLDivElement>(null);
  useClickOutside(target, () => {
    if (edit) setEdit(false);
  });

  const handleKeyDown = (event: KeyboardEvent<HTMLDivElement>) => {
    if (event.key === "Escape" && edit) {
      event.preventDefault();
      setEdit(false);
    }
    if (!edit && (event.key === "Enter" || event.key === " ")) {
      event.preventDefault();
      setEdit(true);
    }
  };

  return (
    <div
      className={clsx("text-gray-900 w-full p-1", edit && "bg-card-background")}
      onClick={() => setEdit(true)}
      ref={target}
      onKeyDown={handleKeyDown}
    >
      {edit && (
        <input
          id={id}
          defaultValue={value}
          className={clsx(className, fontSizes[size], "focus:outline-0 w-full")}
          {...props}
        />
      )}
      {!edit && (
        <span className={clsx(className, fontSizes[size], "w-full")}>
          {value}
        </span>
      )}
    </div>
  );
};
