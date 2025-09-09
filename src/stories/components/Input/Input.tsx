import clsx from "clsx";
import { ComponentProps } from "react";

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
  ...props
}: InputProps) => {
  const labelCls = clsx(
    "block text-sm text-gray-700",
    error && "text-danger-600"
  );

  const errorCls = error && ["ring-danger-400", "focus:ring-red-500"];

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
      <input
        id={id}
        disabled={disabled}
        placeholder={placeholder}
        className={clsx(className, inputCls, errorCls)}
        {...props}
      />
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
