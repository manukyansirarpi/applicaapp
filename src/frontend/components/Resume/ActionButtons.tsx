import ResetButton from "./ResetButton";
import PreviewButton from "./PreviewButton";

export default function ActionButtons() {
  return (
    <div className="flex mb-8 gap-3 justify-end items-center lg:hidden">
      <PreviewButton />
      <ResetButton />
    </div>
  );
}
