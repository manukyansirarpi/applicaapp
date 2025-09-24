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
        {bio}
      </p>
    </div>
  );
}
