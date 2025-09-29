import { Button } from "@/stories/components/Button/Button";
import html2canvas from "html2canvas";
import jsPDF from "jspdf";
import { useProfile } from "@/frontend/providers/ProfileProvider";

type DownloadCVButtonTypes = {
  size?: "sm" | "md" | "lg";
};

export default function DownloadCVButton({
  size = "sm",
}: DownloadCVButtonTypes) {
  const { profile } = useProfile();

  // Generate filename from user's name
  const getFilename = () => {
    const firstName = profile.firstName?.trim() || "";
    const lastName = profile.lastName?.trim() || "";

    if (firstName && lastName) {
      return `${firstName}_${lastName}_Resume.pdf`;
    } else if (firstName) {
      return `${firstName}_Resume.pdf`;
    } else if (lastName) {
      return `${lastName}_Resume.pdf`;
    } else {
      return "Resume.pdf";
    }
  };

  const handleDownload = async () => {
    // Try multiple selectors to find the resume element
    let resume = document.getElementById("resume_preview");

    // If not found, try other common selectors
    if (!resume) {
      resume =
        document.querySelector('[data-testid="resume-preview"]') ||
        document.querySelector(".resume-preview") ||
        document.querySelector('[class*="resume"]') ||
        document.querySelector("main") ||
        document.body;
    }

    if (!resume) {
      alert("Resume preview not found. Please try again.");
      return;
    }

    console.log("Found resume element:", resume, "Dimensions:", {
      width: resume.offsetWidth,
      height: resume.offsetHeight,
      scrollWidth: resume.scrollWidth,
      scrollHeight: resume.scrollHeight,
    });

    try {
      // Configure html2canvas for better mobile support
      const canvas = await html2canvas(resume, {
        scale: 1, // Start with scale 1 for mobile compatibility
        useCORS: true,
        allowTaint: true,
        backgroundColor: "#ffffff",
        width: resume.scrollWidth || resume.offsetWidth || 800,
        height: resume.scrollHeight || resume.offsetHeight || 1000,
        // Mobile-specific options
        scrollX: 0,
        scrollY: 0,
        windowWidth: window.innerWidth,
        windowHeight: window.innerHeight,
        // Additional mobile options
        foreignObjectRendering: true,
        removeContainer: true,
      });

      // Check if canvas has valid dimensions
      if (canvas.width === 0 || canvas.height === 0) {
        throw new Error(
          `Canvas has invalid dimensions: ${canvas.width}x${canvas.height}`
        );
      }

      console.log("Canvas dimensions:", canvas.width, "x", canvas.height);

      // Convert to base64 for better mobile compatibility
      const imgData = canvas.toDataURL("image/png", 1.0);

      // Create PDF with proper dimensions
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();

      // Add margins
      const margin = 10; // 10mm margin
      const maxWidth = pdfWidth - 2 * margin;
      const maxHeight = pdfHeight - 2 * margin;

      // Calculate aspect ratio
      const aspectRatio = canvas.width / canvas.height;

      // Calculate dimensions to fit within page with margins
      let finalWidth, finalHeight;
      if (maxWidth / aspectRatio <= maxHeight) {
        // Fit to width
        finalWidth = maxWidth;
        finalHeight = maxWidth / aspectRatio;
      } else {
        // Fit to height
        finalHeight = maxHeight;
        finalWidth = maxHeight * aspectRatio;
      }

      // Center the image
      const x = margin + (maxWidth - finalWidth) / 2;
      const y = margin + (maxHeight - finalHeight) / 2;

      // Debug logging
      console.log("PDF Generation Debug:", {
        canvasWidth: canvas.width,
        canvasHeight: canvas.height,
        pdfWidth,
        pdfHeight,
        maxWidth,
        maxHeight,
        aspectRatio,
        finalWidth,
        finalHeight,
        x,
        y,
      });

      // Validate coordinates before adding image
      if (
        isNaN(x) ||
        isNaN(y) ||
        isNaN(finalWidth) ||
        isNaN(finalHeight) ||
        finalWidth <= 0 ||
        finalHeight <= 0 ||
        x < 0 ||
        y < 0
      ) {
        throw new Error(
          `Invalid PDF coordinates: x=${x}, y=${y}, width=${finalWidth}, height=${finalHeight}`
        );
      }

      // Add image to PDF
      pdf.addImage(imgData, "PNG", x, y, finalWidth, finalHeight);

      // Enhanced mobile download support
      const pdfBlob = pdf.output("blob");

      // Check if we're on mobile and use appropriate download method
      const isMobile =
        /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
          navigator.userAgent
        );

      if (isMobile) {
        // For mobile devices, create a blob URL and open in new tab
        const blobUrl = URL.createObjectURL(pdfBlob);
        const link = document.createElement("a");
        link.href = blobUrl;
        link.download = getFilename();
        link.target = "_blank";

        // Trigger download
        document.body.appendChild(link);
        link.click();
        document.body.removeChild(link);

        // Clean up blob URL after a delay
        setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
      } else {
        // For desktop, use standard save method
        pdf.save(getFilename());
      }
    } catch (error) {
      console.error("Error generating PDF:", error);

      // Fallback: try simpler approach
      try {
        console.log("Attempting fallback PDF generation...");

        // Try to capture the entire page if resume element failed
        const targetElement = resume || document.body;

        const canvas = await html2canvas(targetElement, {
          scale: 0.5, // Lower scale for mobile
          useCORS: true,
          allowTaint: true,
          backgroundColor: "#ffffff",
          width: targetElement.scrollWidth || window.innerWidth,
          height: targetElement.scrollHeight || window.innerHeight,
        });

        if (canvas.width === 0 || canvas.height === 0) {
          throw new Error("Fallback canvas also has invalid dimensions");
        }

        const imgData = canvas.toDataURL("image/png");
        const pdf = new jsPDF();

        // Simple approach: fit to page width
        const pdfWidth = pdf.internal.pageSize.getWidth();
        const pdfHeight = pdf.internal.pageSize.getHeight();

        // Use a fixed height that should work
        const fixedHeight = pdfHeight * 0.8; // 80% of page height
        const aspectRatio = canvas.width / canvas.height;
        const fixedWidth = fixedHeight * aspectRatio;

        // Center horizontally
        const x = (pdfWidth - fixedWidth) / 2;
        const y = 10; // 10mm from top

        pdf.addImage(imgData, "PNG", x, y, fixedWidth, fixedHeight);

        // Download
        const isMobile =
          /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
            navigator.userAgent
          );
        if (isMobile) {
          const pdfBlob = pdf.output("blob");
          const blobUrl = URL.createObjectURL(pdfBlob);
          const link = document.createElement("a");
          link.href = blobUrl;
          link.download = getFilename();
          link.target = "_blank";
          document.body.appendChild(link);
          link.click();
          document.body.removeChild(link);
          setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
        } else {
          pdf.save(getFilename());
        }

        console.log("Fallback PDF generation successful");
      } catch (fallbackError) {
        console.error("Fallback PDF generation also failed:", fallbackError);

        // Final fallback: create a simple text-based PDF
        try {
          console.log("Attempting final fallback with text PDF...");
          const pdf = new jsPDF();
          pdf.setFontSize(16);
          pdf.text("Resume", 20, 30);
          pdf.setFontSize(12);
          pdf.text("CV Download", 20, 50);
          pdf.text(
            "Please try again or contact support if this issue persists.",
            20,
            70
          );

          const isMobile =
            /Android|webOS|iPhone|iPad|iPod|BlackBerry|IEMobile|Opera Mini/i.test(
              navigator.userAgent
            );
          if (isMobile) {
            const pdfBlob = pdf.output("blob");
            const blobUrl = URL.createObjectURL(pdfBlob);
            const link = document.createElement("a");
            link.href = blobUrl;
            link.download = getFilename();
            link.target = "_blank";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            setTimeout(() => URL.revokeObjectURL(blobUrl), 1000);
          } else {
            pdf.save(getFilename());
          }

          console.log("Final fallback PDF created");
        } catch (finalError) {
          console.error("All PDF generation methods failed:", finalError);
          alert("Failed to download CV. Please try again or contact support.");
        }
      }
    }
  };
  return (
    <Button className="sm:w-40 w-full" onClick={handleDownload} size={size}>
      Download
    </Button>
  );
}
