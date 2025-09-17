import clsx from "clsx";
import { X } from "lucide-react";
import { ComponentProps } from "react";

type SkillBadgeProps = {
  label: string;
  removable?: boolean;
} & ComponentProps<"div">;

export const SkillBadge = ({ label, removable }: SkillBadgeProps) => {
  return (
    <div className="px-3 py-1.5 text-meta bg-primary-50 text-primary-700 rounded-lg inline-flex items-center border border-primary-100">
      {label}
      {removable && (
        <button
          type="button"
          className={clsx(
            "ml-1 rounded-full p-0.5 transition-colors duration-200",
            "hover:bg-primary-100",
            "focus:outline-none focus:ring-2 focus:ring-primary-500/20"
          )}
          aria-label={`Remove item`}
        >
          <X className="w-3 h-3" />
        </button>
      )}
    </div>
  );
};
