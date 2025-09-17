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
  const getVariantStyles = () => {
    switch (variant) {
      case "delete":
        return "text-red-600 hover:bg-red-50 hover:text-red-700 focus:ring-red-500/20";
      case "edit":
        return "text-gray-600 hover:bg-gray-100 hover:text-gray-700 focus:ring-gray-500/20";
      case "sun":
        return "text-amber-600 hover:bg-amber-50 hover:text-amber-700 focus:ring-amber-500/20";
      case "moon":
        return "text-slate-600 hover:bg-slate-100 hover:text-slate-700 focus:ring-slate-500/20";
      default:
        return "text-gray-600 hover:bg-gray-100 hover:text-gray-700 focus:ring-gray-500/20";
    }
  };

  return (
    <button
      className={clsx(
        "w-9 h-9 flex items-center justify-center rounded-lg transition-all duration-200",
        "focus:outline-none focus:ring-2 focus:ring-offset-1",
        getVariantStyles(),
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
