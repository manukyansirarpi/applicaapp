import clsx from "clsx";
import { ComponentProps, useEffect, useRef } from "react";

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
  "w-full text-meta leading-relaxed text-gray-900 placeholder-gray-300 overflow-hidden resize-none transition-colors duration-200";

const normalTextAreaCls = [
  "px-4 py-3.5 rounded-md transition-all duration-200 ease-in-out",
  "ring-1 ring-gray-200 shadow-sm",
  "focus:ring-gray-400",
  "focus:outline-none",
  "min-h-28 md:min-h-32 lg:min-h-36",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100",
  "overflow-hidden resize-none",
];

const ghostTextAreaCls = [
  "p-1.5",
  "focus-within:bg-card-background",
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

  useEffect(() => {
    handleInput();
  }, []);

  const handleInput = () => {
    const el = textareaRef.current;
    if (el) {
      el.style.height = "auto";
      el.style.height = el.scrollHeight + "px";
    }
  };

  return (
    <div className="w-full space-y-3">
      {label && (
        <label
          className="block text-label font-medium text-gray-700"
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
          className="text-meta text-gray-600 leading-relaxed"
        >
          {helperText}
        </p>
      )}
      {error && (
        <p
          id={`${id}-error`}
          className="text-meta text-danger-500 leading-relaxed"
        >
          {error}
        </p>
      )}
    </div>
  );
};
