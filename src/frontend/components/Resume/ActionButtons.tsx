import ResetButton from "./ResetButton";
import PreviewButton from "./PreviewButton";
import DownloadCVButton from "./DownloadCVButton";

export default function ActionButtons() {
  return (
    <div className="flex gap-3">
      <PreviewButton />
      <DownloadCVButton size="sm" />
      <ResetButton />
    </div>
  );
}
