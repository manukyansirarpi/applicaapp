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
    <div className="w-full space-y-2">
      <h2 className="text-2xl text-gray-950">{title}</h2>
      {subtitle && <div className="text-sm text-gray-600">{subtitle}</div>}
    </div>
  );
}
