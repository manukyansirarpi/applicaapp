import clsx from "clsx";
import { ComponentProps, useRef } from "react";

type OwnTextAreaProps = {
  id: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
  maxlength?: number;
  error?: string;
  variant?: "ghost" | "normal";
  disabled?: boolean;
  className?: string;
};

type TextAreaProps = OwnTextAreaProps & ComponentProps<"textarea">;

const globalCls =
  "w-full text-base leading-6 text-gray-900 placeholder-gray-400  overflow-hidden resize-none transition-colors duration-200";

const normalTextAreaCls = [
  "px-3.5 py-3 rounded-md transition-all duration-200 ease-in-out",
  "bg-white",
  "ring-1 ring-gray-200",
  "focus:ring-2",
  "focus:outline-none",
  "shadow-xs",
  "min-h-24 md:min-h-28",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100 dark:disabled:bg-slate-800",
  "overflow-hidden resize-none",
];

const ghostTextAreaCls = [
  "p-3 rounded-md",
  "bg-transparent focus-within:bg-card-background",
  "focus:outline-0",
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
  variant = "normal",
  ...props
}: TextAreaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);
  const errorCls = error && ["ring-danger-400", "focus:ring-red-500"];

  const handleInput = () => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
  };

  return (
    <div className="w-full space-y-2.5 ">
      <label className="block text-sm font-medium text-gray-700" htmlFor={id}>
        {label}
        {required && (
          <span className="ml-1" aria-hidden="true">
            *
          </span>
        )}
      </label>
      <textarea
        id={id}
        ref={textareaRef}
        disabled={disabled}
        placeholder={placeholder}
        className={clsx(
          className,
          globalCls,
          variant == "normal" && normalTextAreaCls,
          variant == "ghost" && ghostTextAreaCls,
          errorCls
        )}
        defaultValue={value}
        maxLength={maxlength}
        aria-invalid={!!error}
        aria-errormessage={error ? `${id}-error` : undefined}
        aria-describedby={
          [error && `${id}-error`, helperText && `${id}-helper`]
            .filter(Boolean)
            .join(" ") || undefined
        }
        onInput={() => handleInput()}
        {...props}
      />
      {helperText && !error && (
        <p
          id={`${id}-helper`}
          className="text-sm text-gray-500 dark:text-slate-400"
        >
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
