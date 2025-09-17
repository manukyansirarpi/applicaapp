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
    <div className="w-full space-y-4 mb-10">
      <h1 className="text-heading font-semibold text-gray-950 tracking-tight">
        {title}
      </h1>
      {subtitle && (
        <p className="text-body text-gray-600 leading-relaxed max-w-2xl">
          {subtitle}
        </p>
      )}
    </div>
  );
}
