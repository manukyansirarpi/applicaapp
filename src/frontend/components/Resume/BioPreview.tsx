import { useBio } from "@/frontend/providers/BioProvider";
import Heading from "./Heading";
import clsx from "clsx";

export default function BioPreview() {
  const { bio } = useBio();
  return (
    <div className="space-y-4">
      <Heading title="Professional Summary" />
      <p
        className={clsx(
          "text-body leading-relaxed",
          !bio && "text-gray-300 italic"
        )}
      >
        {bio
          ? bio
          : `Example: Experienced software engineer with 8+ years of expertise in full-stack
        development, specializing in React, Node.js, and cloud technologies.
        Proven track record of delivering scalable solutions and leading
        development teams. Passionate about clean code, performance
        optimization, and mentoring junior developers.`}
      </p>
    </div>
  );
}
