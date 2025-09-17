import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";
import { ComponentProps, useState } from "react";

type OwnInputProps = {
  id: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
  error?: string;
  disabled?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "normal";
  outerCls?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

type InputProps = Omit<ComponentProps<"input">, "size"> & OwnInputProps;

const globalCls = "text-body text-gray-900 w-full placeholder-gray-300";

const normalInputCls = [
  "px-3 py-2.5 rounded-sm transition-all duration-300 ease-in-out",
  "ring-1 ring-gray-200",
  "focus:ring-gray-400",
  "focus:outline-none",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100",
];

const ghostInputCls = ["p-1.5 focus-within:bg-card-background focus:outline-0"];

const fontSizes = {
  sm: "text-meta text-gray-300",
  md: "text-body text-gray-700",
  lg: "text-label text-gray-900",
};

export const Input = ({
  id,
  label,
  helperText,
  placeholder,
  error,
  disabled,
  className,
  outerCls,
  leftIcon,
  rightIcon,
  type,
  required,
  size = "sm",
  variant = "normal",
  value,
  ...props
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPassword ? "text" : type;

  const errorCls = error && ["ring-danger-400", "focus:ring-red-500"];
  const isPassword = type === "password";
  const iconSpacing = {
    left: leftIcon ? "pl-10" : "",
    right: rightIcon || isPassword ? "pr-10" : "",
  };

  return (
    <div className={clsx("space-y-2 w-full text-gray-400", outerCls)}>
      {label && (
        <label
          className={clsx("block text-gray-700 font-medium", fontSizes[size])}
          htmlFor={id}
        >
          {label}
          {required && (
            <span className="ml-1" aria-hidden="true">
              *
            </span>
          )}
        </label>
      )}
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2">
            {leftIcon}
          </div>
        )}
        <input
          id={id}
          disabled={disabled}
          placeholder={placeholder}
          type={inputType}
          defaultValue={value}
          className={clsx(
            className,
            fontSizes[size],
            globalCls,
            variant == "ghost" && ghostInputCls,
            variant == "normal" && normalInputCls,
            errorCls,
            iconSpacing.left,
            iconSpacing.right
          )}
          aria-invalid={!!error}
          aria-errormessage={error ? `${id}-error` : undefined}
          aria-describedby={
            [error && `${id}-error`, helperText && `${id}-helper`]
              .filter(Boolean)
              .join(" ") || undefined
          }
          {...props}
        />
        {rightIcon && !isPassword && (
          <div className="absolute right-3 top-1/2 -translate-y-1/2">
            {rightIcon}
          </div>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={clsx(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "hover:text-gray-600",
              "transition-colors duration-200",
              "focus:outline-none focus:ring-2 focus:ring-primary-500/20 focus:ring-offset-2"
            )}
            aria-label={showPassword ? "Hide password" : "Show password"}
          >
            {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
          </button>
        )}
      </div>
      {helperText && !error && (
        <p id={`${id}-helper`} className="text-caption text-gray-500">
          {helperText}
        </p>
      )}

      {error && (
        <p id={`${id}-error`} className="text-caption text-danger-400">
          {error}
        </p>
      )}
    </div>
  );
};
