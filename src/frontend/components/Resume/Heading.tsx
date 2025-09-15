import clsx from "clsx";

type HeadingProps = {
  variant?: "section" | "entry" | "company" | "date";
  placeholder?: boolean;
  title: string;
};

export default function Heading({
  title,
  placeholder = false,
  variant = "section",
}: HeadingProps) {
  return (
    <>
      {variant == "section" && (
        <h2
          className={clsx(
            placeholder && "text-gray-200",
            !placeholder && "text-primary-700",
            "text-lg font-semibold border-b border-gray-200 pb-4"
          )}
        >
          {title}
        </h2>
      )}
      {variant == "entry" && (
        <h3
          className={clsx(
            placeholder && "text-gray-200",
            !placeholder && "text-gray-800",
            "text-base font-semibold"
          )}
        >
          {title}
        </h3>
      )}
      {variant == "company" && (
        <div
          className={clsx(
            placeholder && "text-gray-200",
            !placeholder && "text-primary-600",
            "font-medium text-base"
          )}
        >
          {title}
        </div>
      )}
      {variant == "date" && (
        <p className={clsx(placeholder && "text-gray-200", "text-sm")}>
          {title}
        </p>
      )}
    </>
  );
}
