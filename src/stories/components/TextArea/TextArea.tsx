import clsx from "clsx";
import { ComponentProps } from "react";

type OwnTextAreaProps = {
  id: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
  maxlength?: number;
  error?: string;
  disabled?: boolean;
  className?: string;
};

type TextAreaProps = OwnTextAreaProps & ComponentProps<"textarea">;

const textAreaCls = [
  "w-full rounded-sm transition-all duration-300 ease-in-out",
  "px-3 py-2.5 text-base leading-6",
  "bg-transparent",
  "text-gray-900",
  "placeholder-gray-300",
  "ring-1 ring-gray-200",
  "focus:ring-gray-400",
  "focus:outline-none",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100",
  "overflow-hidden resize-none",
];

export const TextArea = ({
  id,
  label,
  helperText,
  placeholder,
  error,
  disabled,
  className,
  maxlength,
  required,
  value,
  ...props
}: TextAreaProps) => {
  const errorCls = error && ["ring-danger-400", "focus:ring-red-500"];

  const handleInput = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    e.target.style.height = "auto";
    e.target.style.height = `${e.target.scrollHeight}px`;
  };

  return (
    <div className="space-y-2 w-full text-gray-400">
      <label className="block text-sm text-gray-700" htmlFor={id}>
        {label}
        {required && (
          <span className="ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        disabled={disabled}
        placeholder={placeholder}
        className={clsx(className, textAreaCls, errorCls)}
        defaultValue={value}
        maxLength={maxlength}
        aria-invalid={!!error}
        aria-errormessage={error ? `${id}-error` : undefined}
        aria-describedby={
          [error && `${id}-error`, helperText && `${id}-helper`]
            .filter(Boolean)
            .join(" ") || undefined
        }
        onChange={(e) => handleInput(e)}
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
