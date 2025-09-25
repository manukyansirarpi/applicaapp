import clsx from "clsx";
import { ComponentProps, useEffect, useMemo, useRef } from "react";
import { getLength, isTooLong } from "./utilst";

type OwnTextAreaProps = {
  id: string;
  label?: string;
  helperText?: string;
  placeholder?: string;
  maxLength?: number;
  error?: string;
  variant?: "ghost" | "normal";
  disabled?: boolean;
  className?: string;
};

type TextAreaProps = OwnTextAreaProps & ComponentProps<"textarea">;

const globalCls = [
  "w-full text-meta px-3 py-2.5 leading-relaxed rounded-md",
  "text-gray-900 placeholder-gray-300 overflow-hidden",
  "resize-none transition-colors duration-200",
];

const normalTextAreaCls = [
  "transition-all duration-200 ease-in-out",
  "ring-1 shadow-sm",
  "invalid:ring-danger-100",
  "focus:outline-none",
  "disabled:opacity-50 disabled:cursor-not-allowed",
  "disabled:bg-gray-100",
  "overflow-hidden resize-none",
];

const ghostTextAreaCls = [
  "focus-within:bg-card-background",
  "focus:outline-0",
  "dark:focus-within:bg-transparent dark:focus:ring-1 dark:focus:ring-gray-50",
];

export const TextArea = ({
  id,
  label,
  helperText,
  placeholder,
  error,
  disabled,
  className,
  maxLength,
  required,
  value,
  variant = "normal",
  ...props
}: TextAreaProps) => {
  const textareaRef = useRef<HTMLTextAreaElement>(null);

  const tooLong = useMemo(
    () => isTooLong(value, maxLength),
    [value, maxLength]
  );
  const length = useMemo(() => getLength(value), [value]);

  const errorCls = clsx(
    (tooLong || error) && ["ring-danger-400", "focus:ring-danger-400  "],
    !tooLong && !error && "ring-gray-200 focus:ring-gray-400"
  );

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
    <div className="w-full">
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
        value={value}
        onChange={props.onChange}
        maxLength={maxLength}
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
      <div className="flex justify-between">
        {helperText && !error && (
          <p
            id={`${id}-helper`}
            className="text-caption text-gray-600 leading-relaxed"
          >
            {helperText}
          </p>
        )}
        {error && (
          <p
            id={`${id}-error`}
            className="text-caption text-danger-400 leading-relaxed"
          >
            {error}
          </p>
        )}
        {maxLength && (
          <p
            className={clsx(
              tooLong ? "text-danger-400" : "text-gray-600",
              "text-caption w-16 text-right"
            )}
          >
            <span data-testid="length">{length}</span>/{maxLength}
          </p>
        )}
      </div>
    </div>
  );
};
