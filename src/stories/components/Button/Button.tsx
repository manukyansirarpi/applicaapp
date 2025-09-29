import clsx from "clsx";
import { ArrowRight, ChevronRight, Loader2 } from "lucide-react";
import { ComponentProps, ReactElement } from "react";

type ButtonVariant = "primary" | "secondary" | "outline" | "ghost";
type ButtonSize = "sm" | "md" | "lg";

type OwnButtonProps = {
  variant?: ButtonVariant;
  size?: ButtonSize;
  fullWidth?: boolean;
  className?: string;
  rightArrowIcon?: boolean;
  leftIcon?: ReactElement;
  disabled?: boolean;
  loading?: boolean;
};

type ButtonProps = ComponentProps<"button"> & OwnButtonProps;

const variantsCls = {
  primary:
    "bg-primary-500 hover:bg-primary-600 active:bg-primary-700 text-white ring-1 ring-primary-500 hover:ring-primary-600 focus:ring-primary-600",
  secondary: "bg-gray-100 hover:bg-gray-200 active:bg-gray-300 text-gray-900",
  outline:
    "bg-transparent text-primary-700 hover:text-primary-800 ring-1 ring-primary-600 hover:ring-primary-700 focus:ring-primary-800",
  ghost:
    "text-primary-500 hover:text-primary-600 active:text-primary-700 hover:underline",
};

const baseClasses = [
  "inline-flex items-center justify-center gap-2 sm:gap-0",
  "font-medium rounded-md text-nowrap",
  "transition-all duration-300 ease-in-out",
  "disabled:opacity-50 disabled:cursor-not-allowed disabled:pointer-events-none",
  "active:scale-[0.98]",
  "group",
  "focus:outline-none focus-visible:outline-none ",
];

export const Button = ({
  variant = "primary",
  size = "md",
  rightArrowIcon = false,
  leftIcon = undefined,
  disabled = false,
  loading = false,
  fullWidth = false,
  className = "",
  children,
  ...props
}: ButtonProps) => {
  const sizeCls = {
    sm: clsx(
      variant !== "ghost" && "h-8 px-3 text-sm",
      variant == "ghost" && "h-8 text-sm"
    ),
    md: clsx(
      variant !== "ghost" && "h-10 px-4 text-sm",
      variant == "ghost" && "h-10 text-sm"
    ),
    lg: clsx(
      variant !== "ghost" && "h-12 px-6 text-base",
      variant == "ghost" && "h-12 text-base"
    ),
  };

  const classes = clsx(
    baseClasses,
    variantsCls[variant],
    sizeCls[size],
    fullWidth && "w-full",
    className
  );

  return (
    <button disabled={disabled || loading} className={classes} {...props}>
      <span className="relative inline-flex items-center justify-center">
        {!loading && leftIcon && (
          <span className="inline-flex items-center">{leftIcon}</span>
        )}
        <span className={loading ? "invisible" : ""}>{children}</span>

        {loading && (
          <Loader2
            className="absolute inset-0 m-auto animate-spin pointer-events-none"
            aria-hidden="true"
            size={size === "sm" ? 14 : size === "md" ? 16 : 18}
          />
        )}
      </span>
      {!loading && rightArrowIcon && (
        <span className="relative inline-flex items-center">
          <ChevronRight
            aria-hidden
            className="transition-opacity duration-500 group-hover:opacity-0 ease-out"
            size={size === "sm" ? 14 : size === "md" ? 16 : 18}
          />
          <ArrowRight
            aria-hidden
            className="absolute left-0 transition-opacity duration-500 opacity-0 group-hover:opacity-100 ease-out"
            size={size === "sm" ? 14 : size === "md" ? 16 : 18}
          />
        </span>
      )}
    </button>
  );
};
