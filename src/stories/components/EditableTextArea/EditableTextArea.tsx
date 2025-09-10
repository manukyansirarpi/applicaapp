import clsx from "clsx";
import { ComponentProps, useRef, useState, KeyboardEvent } from "react";
import useClickOutside from "../Experience/hooks";

type OwnEditableTextAreaProps = {
  id: string;
  value?: string;
  className?: string;
};

type EditableTextAreaProps = ComponentProps<"div"> & OwnEditableTextAreaProps;

export const EditableTextArea = ({
  value = "",
  className = "",
  ...props
}: EditableTextAreaProps) => {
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
      className={clsx("text-gray-700 w-full p-2", edit && "bg-card-background")}
      ref={target}
    >
      <div
        role="textbox"
        contentEditable={edit}
        {...props}
        className={clsx(className, "focus:outline-0 w-full text-base")}
        onClick={() => setEdit(true)}
        onKeyDown={handleKeyDown}
      >
        {value}
      </div>
    </div>
  );
};
