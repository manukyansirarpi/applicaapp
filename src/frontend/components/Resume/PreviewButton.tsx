import { Button } from "@/stories/components/Button/Button";
import ResetButton from "./ResetButton";

export default function PreviewButton() {
  return (
    <div className="flex mb-8  gap-3 justify-end items-center lg:hidden">
      <ResetButton />

      <Button variant="primary" size="sm" className="sm:w-40 w-full">
        Preview
      </Button>
    </div>
  );
}
