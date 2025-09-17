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
            "text-section font-semibold border-b border-gray-200 pb-3",
            placeholder ? "text-gray-300" : "text-primary-700"
          )}
        >
          {title}
        </h2>
      )}
      {variant == "entry" && (
        <h3
          className={clsx(
            "text-label font-semibold",
            placeholder ? "text-gray-300" : "text-gray-900"
          )}
        >
          {title}
        </h3>
      )}
      {variant == "company" && (
        <div
          className={clsx(
            "text-body font-medium",
            placeholder ? "text-gray-300" : "text-primary-600"
          )}
        >
          {title}
        </div>
      )}
      {variant == "date" && (
        <p
          className={clsx(
            "text-meta",
            placeholder ? "text-gray-300" : "text-gray-600"
          )}
        >
          {title}
        </p>
      )}
    </>
  );
}
