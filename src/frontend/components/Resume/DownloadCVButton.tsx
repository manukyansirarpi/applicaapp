import { Button } from "@/stories/components/Button/Button";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";

export default function DownloadCVButton() {
  const handleDownload = () => {
    const resume = document.getElementById("resume_preview");
    if (resume) {
      html2canvas(resume).then((canvas) => {
        const imgData = canvas.toDataURL("image/png");

        const pdf = new jsPDF();
        const pdfWidth = pdf.internal.pageSize.getWidth();
        pdf.addImage(imgData, 0, 0, pdfWidth, 0);
        pdf.save(`Resume.pdf`);
      });
    }
  };
  return (
    <Button
      rightArrowIcon={true}
      className="sm:w-40 w-full"
      onClick={handleDownload}
    >
      Download CV
    </Button>
  );
}
