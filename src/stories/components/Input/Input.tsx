import clsx from "clsx";
import { Eye, EyeOff } from "lucide-react";
import { ComponentProps, useState } from "react";
import {
  FieldError,
  FieldErrorsImpl,
  Merge,
  FieldValues,
} from "react-hook-form";

type OwnInputProps = {
  id: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
  error?: string | FieldError | Merge<FieldError, FieldErrorsImpl> | undefined;
  disabled?: boolean;
  validatable?: boolean;
  className?: string;
  size?: "sm" | "md" | "lg";
  variant?: "ghost" | "normal";
  outerCls?: string;
  leftIcon?: React.ReactNode;
  rightIcon?: React.ReactNode;
};

type InputProps = Omit<ComponentProps<"input">, "size"> & OwnInputProps;

const globalCls =
  "text-body text-gray-900 w-full placeholder-gray-300 rounded-md px-3 py-2.5";

const normalInputCls = [
  "transition-all duration-300 ease-in-out",
  "ring-1 focus:ring-1",
  "focus:outline-none",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100",
];

const ghostInputCls = [
  "focus-within:bg-card-background focus:outline-0 dark:focus-within:bg-transparent dark:focus:ring-1 dark:focus:ring-gray-50",
];

const fontSizes = {
  sm: "text-meta text-gray-300",
  md: "text-body text-gray-700",
  lg: "text-label text-gray-900",
};

const getErrorMessage = (
  error:
    | string
    | FieldError
    | Merge<FieldError, FieldErrorsImpl<FieldValues>>
    | undefined
): string => {
  if (!error) return "";
  if (typeof error === "string") return error;
  if ("message" in error) return String(error.message);
  return "";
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
  validatable = true,
  value,
  ...props
}: InputProps) => {
  const [showPassword, setShowPassword] = useState(false);
  const inputType = showPassword ? "text" : type;

  const isPassword = type === "password";
  const iconSpacing = {
    left: leftIcon ? "pl-10" : "",
    right: rightIcon || isPassword ? "pr-10" : "",
  };

  const errorCls = clsx(
    error && "ring-danger-300 focus:ring-danger-500",
    !error && "ring-gray-200 focus:ring-gray-400"
  );

  return (
    <div className={clsx("group space-y-2 w-full text-gray-400", outerCls)}>
      {label && (
        <label
          className={clsx(
            "block text-gray-700 font-medium",
            required &&
              "after:ml-0.5 after:text-danger-500 after:content-['*']",
            fontSizes[size]
          )}
          htmlFor={id}
        >
          {label}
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
          value={value}
          className={clsx(
            className,
            fontSizes[size],
            globalCls,
            errorCls,
            variant == "ghost" && ghostInputCls,
            variant == "normal" && normalInputCls,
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
      {validatable && (
        <div className="min-h-[20px]">
          {helperText && !error && (
            <p
              id={`${id}-helper`}
              className="text-caption text-gray-400 transition-colors duration-200 group-focus-within:text-gray-700"
            >
              {helperText}
            </p>
          )}

          {error && (
            <p id={`${id}-error`} className="text-caption text-danger-400">
              {getErrorMessage(error)}
            </p>
          )}
        </div>
      )}
    </div>
  );
};
