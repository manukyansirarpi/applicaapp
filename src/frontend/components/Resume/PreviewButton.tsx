import { Button } from "@/stories/components/Button/Button";
import ResetButton from "./ResetButton";

export default function PreviewButton() {
  return (
    <div className="flex gap-3 justify-end items-center lg:hidden">
      <ResetButton />

      <Button variant="primary" size="sm" className="min-w-40">
        Preview
      </Button>
    </div>
  );
}
