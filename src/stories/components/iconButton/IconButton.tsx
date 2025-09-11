import { ComponentProps } from "react";
import { Moon, Pencil, Sun, Trash } from "lucide-react";
import clsx from "clsx";

type IconButtonProps = ComponentProps<"button"> & {
  ariaLabel?: string;
  variant: "edit" | "delete" | "sun" | "moon";
  className?: string;
};

export const IconButton = ({
  variant = "edit",
  ariaLabel,
  className,
  ...props
}: IconButtonProps) => {
  return (
    <button
      className={clsx(
        "w-8 h-8 flex items-center justify-center rounded-md transition-colors",
        "bg-gray-100 hover:bg-gray-200",
        className
      )}
      aria-label={ariaLabel ?? "Icon button"}
      {...props}
    >
      {variant == "delete" && <Trash className="w-4 h-4" />}
      {variant == "edit" && <Pencil className="w-4 h-4" />}
      {variant == "sun" && <Sun className="w-4 h-4" />}
      {variant == "moon" && <Moon className="w-4 h-4" />}
    </button>
  );
};
