import { ComponentProps } from "react";

type HeadingGroupProps = {
  title: string;
  subtitle?: string;
};

export default function HeadingGroup({
  title,
  subtitle = "",
}: HeadingGroupProps & ComponentProps<"div">) {
  return (
    <div className="w-full space-y-2 mb-10">
      <h1 className="text-section sm:text-subheading text-gray-950 tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-meta text-gray-600 leading-relaxed">{subtitle}</p>
      )}
    </div>
  );
}
