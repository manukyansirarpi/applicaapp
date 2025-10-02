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
      // Create PDF with A4 dimensions (210 x 297 mm)
      const pdf = new jsPDF({
        orientation: "portrait",
        unit: "mm",
        format: "a4",
      });

      const pdfWidth = pdf.internal.pageSize.getWidth();
      const pdfHeight = pdf.internal.pageSize.getHeight();
      const margin = 10; // 10mm margin on all sides
      const maxWidth = pdfWidth - 2 * margin;

      // Get the actual content dimensions
      const contentHeight = resume.scrollHeight;
      const contentWidth = resume.offsetWidth;

      console.log("Content dimensions:", {
        contentHeight,
        contentWidth,
        offsetHeight: resume.offsetHeight,
        scrollHeight: resume.scrollHeight,
        scrollWidth: resume.scrollWidth,
      });

      // Simple approach: Use a fixed page height in pixels that works well
      // A4 page height is about 1123px at 96 DPI, but we'll use a smaller value for better fit
      const pageHeightPixels = 1000; // Fixed page height in pixels
      const pagesNeeded = Math.ceil(contentHeight / pageHeightPixels);

      console.log("Simple multi-page calculation:", {
        contentHeight,
        pageHeightPixels,
        pagesNeeded,
      });

      for (let page = 0; page < pagesNeeded; page++) {
        if (page > 0) {
          pdf.addPage();
        }

        const startY = page * pageHeightPixels;
        const endY = Math.min(startY + pageHeightPixels, contentHeight);
        const currentPageHeight = endY - startY;

        console.log(`Generating page ${page + 1}/${pagesNeeded}:`, {
          startY,
          endY,
          currentPageHeight,
        });

        // Create a clone of the resume element
        const clonedResume = resume.cloneNode(true) as HTMLElement;

        // Force light mode styling for PDF generation
        const forceLightMode = (element: HTMLElement) => {
          // Remove dark mode classes and add light mode equivalents
          const currentClassName = String(element.className || "");
          element.className = currentClassName
            .replace(/bg-background/g, "bg-white")
            .replace(/bg-foreground/g, "bg-white")
            .replace(/bg-card-background/g, "bg-gray-50")
            .replace(/text-gray-950/g, "text-gray-900")
            .replace(/text-gray-900/g, "text-gray-900")
            .replace(/text-gray-300/g, "text-gray-500")
            .replace(/border-gray-100/g, "border-gray-200");

          // Force white background
          element.style.backgroundColor = "#ffffff";
          element.style.color = "#111827"; // gray-900

          // Recursively apply to all child elements
          const allElements = element.querySelectorAll("*");
          allElements.forEach((child) => {
            // Only process HTMLElements that have a writable className
            if (child instanceof HTMLElement && "className" in child) {
              const childElement = child as HTMLElement;
              // Ensure className is a string
              const currentClassName = String(childElement.className || "");
              childElement.className = currentClassName
                .replace(/bg-background/g, "bg-white")
                .replace(/bg-foreground/g, "bg-white")
                .replace(/bg-card-background/g, "bg-gray-50")
                .replace(/text-gray-950/g, "text-gray-900")
                .replace(/text-gray-300/g, "text-gray-500")
                .replace(/border-gray-100/g, "border-gray-200");

              // Force light colors for specific elements
              if (childElement.classList.contains("text-gray-900")) {
                childElement.style.color = "#111827";
              }
              if (childElement.classList.contains("text-gray-500")) {
                childElement.style.color = "#6b7280";
              }
              if (childElement.classList.contains("text-gray-300")) {
                childElement.style.color = "#6b7280";
              }
              if (childElement.classList.contains("bg-foreground")) {
                childElement.style.backgroundColor = "#ffffff";
              }
              if (childElement.classList.contains("bg-card-background")) {
                childElement.style.backgroundColor = "#f9fafb";
              }
            }
          });
        };

        // Apply light mode styling to the cloned resume
        forceLightMode(clonedResume);

        // Create a temporary container for the clone
        const tempContainer = document.createElement("div");
        tempContainer.style.position = "absolute";
        tempContainer.style.left = "-9999px";
        tempContainer.style.top = "0";
        tempContainer.style.width = `${contentWidth}px`;
        tempContainer.style.height = `${currentPageHeight}px`;
        tempContainer.style.overflow = "hidden";
        tempContainer.style.backgroundColor = "#ffffff";
        tempContainer.style.zIndex = "-1";

        // Style the cloned resume for this page
        clonedResume.style.position = "relative";
        clonedResume.style.top = `-${startY}px`;
        clonedResume.style.width = `${contentWidth}px`;
        clonedResume.style.margin = "0";
        clonedResume.style.padding = "0";
        clonedResume.style.height = "auto";
        clonedResume.style.border = "none";
        clonedResume.style.outline = "none";

        // Add the clone to the temporary container
        tempContainer.appendChild(clonedResume);
        document.body.appendChild(tempContainer);

        try {
          // Wait a bit for the DOM to update
          await new Promise((resolve) => setTimeout(resolve, 300));

          const canvas = await html2canvas(tempContainer, {
            scale: 1.5,
            useCORS: true,
            allowTaint: true,
            backgroundColor: "#ffffff",
            width: contentWidth,
            height: currentPageHeight,
            scrollX: 0,
            scrollY: 0,
            windowWidth: contentWidth,
            windowHeight: currentPageHeight,
          });

          console.log(`Canvas for page ${page + 1}:`, {
            width: canvas.width,
            height: canvas.height,
          });

          if (canvas.width === 0 || canvas.height === 0) {
            console.warn(`Canvas is empty for page ${page + 1}, skipping...`);
            continue;
          }

          const imgData = canvas.toDataURL("image/png");
          const aspectRatio = canvas.width / canvas.height;

          let finalWidth = maxWidth;
          let finalHeight = maxWidth / aspectRatio;

          // Allow content to use full page height (minus only top margin)
          const availableHeight = pdfHeight - (page === 0 ? 5 : margin);
          if (finalHeight > availableHeight) {
            finalHeight = availableHeight;
            finalWidth = availableHeight * aspectRatio;
          }

          const x = margin + (maxWidth - finalWidth) / 2;
          // Use smaller top margin for first page, normal margin for subsequent pages
          const topMargin = page === 0 ? 5 : margin;
          const y = topMargin;

          console.log(`Adding image to page ${page + 1}:`, {
            x,
            y,
            finalWidth,
            finalHeight,
          });

          pdf.addImage(imgData, "PNG", x, y, finalWidth, finalHeight);
        } finally {
          // Clean up the temporary container
          if (document.body.contains(tempContainer)) {
            document.body.removeChild(tempContainer);
          }
        }
      }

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
      alert(
        "Failed to generate PDF. Please try again or contact support if the issue persists."
      );
    }
  };

  return (
    <Button className="sm:w-40 w-full" onClick={handleDownload} size={size}>
      Download
    </Button>
  );
}
