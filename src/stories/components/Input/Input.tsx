import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";
import { ComponentProps, useState } from "react";

type OwnInputProps = {
  id: string;
  label: string;
  helperText?: string;
  placeholder?: string;
  error?: string;
  disabled: boolean;
  className?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

type InputProps = ComponentProps<"input"> & OwnInputProps;

const inputCls = [
  "w-full rounded-sm transition-all duration-300 ease-in-out",
  "px-3 py-2.5 text-sm",
  "bg-transparent",
  "text-gray-900",
  "placeholder-gray-300",
  "ring-1 ring-gray-200",
  "focus:ring-gray-500",
  "focus:outline-none",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100",
];

export const Input = ({
  id,
  label,
  helperText,
  placeholder,
  error,
  disabled,
  className,
  leftIcon,
  rightIcon,
  type,
  ...props
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPassword ? "text" : type;

  const labelCls = clsx(
    "block text-sm text-gray-700",
    error && "text-danger-600"
  );

  const errorCls = error && ["ring-danger-400", "focus:ring-red-500"];
  const isPassword = type === "password";
  const iconSpacing = {
    left: leftIcon ? "pl-10" : "",
    right: rightIcon || isPassword ? "pr-10" : "",
  };

  return (
    <div className="space-y-2 w-full">
      <label className={labelCls} htmlFor={id}>
        {label}
        {props.required && (
          <span className="text-danger-400 ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <div className="relative">
        {leftIcon && (
          <div className="absolute left-3 top-1/2 -translate-y-1/2 text-gray-400">
            {leftIcon}
          </div>
        )}
        <input
          id={id}
          disabled={disabled}
          placeholder={placeholder}
          type={inputType}
          className={clsx(
            className,
            inputCls,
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
          <div className="absolute right-3 top-1/2 -translate-y-1/2 text-gray-400">
            {rightIcon}
          </div>
        )}

        {isPassword && (
          <button
            type="button"
            onClick={() => setShowPassword(!showPassword)}
            className={clsx(
              "absolute right-3 top-1/2 -translate-y-1/2",
              "text-gray-400",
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
        <p id={`${id}-helper`} className="text-sm text-gray-500">
          {helperText}
        </p>
      )}

      {error && (
        <p id={`${id}-error`} className="text-sm text-danger-400">
          {error}
        </p>
      )}
    </div>
  );
};
