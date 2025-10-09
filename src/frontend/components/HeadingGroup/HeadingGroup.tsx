import { ComponentProps } from "react";

type HeadingGroupProps = {
  title: string;
  subtitle?: string;
};

export default function HeadingGroup({
  title,
  subtitle = "",
  className,
  ...divProps
}: HeadingGroupProps & ComponentProps<"div">) {
  return (
    <div
      className={`w-full space-y-2 mb-10 ${className ? className : ""}`}
      {...divProps}
    >
      <h1
        className="text-section sm:text-subheading text-gray-950 tracking-tight"
        data-testid="title"
      >
        {title}
      </h1>
      {subtitle && (
        <p
          className="text-meta text-gray-600 leading-relaxed"
          data-testid="subtitle"
        >
          {subtitle}
        </p>
      )}
    </div>
  );
}
