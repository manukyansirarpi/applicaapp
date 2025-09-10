import clsx from "clsx";
import { X } from "lucide-react";
import { ComponentProps } from "react";

type SkillBadgeProps = {
  label: string;
  onRemove?: (e: React.MouseEvent) => void;
} & ComponentProps<"div">;

export const SkillBadge = ({ label, onRemove }: SkillBadgeProps) => {
  return (
    <div className="px-3 py-1.5 text-sm bg-primary-100 text-primary-800 rounded-full inline-flex items-center">
      {label}
      {onRemove && (
        <button
          type="button"
          onClick={onRemove}
          className={clsx(
            "ml-1 rounded-full p-0.5 transition-colors duration-200",
            "hover:bg-primary-200 dark:hover:bg-gray-700",
            "focus:outline-none  focus:ring-primary-500"
          )}
          aria-label={`Remove item`}
        >
          <X className={clsx("text-current", "w-4 h-4")} />
        </button>
      )}
    </div>
  );
};
