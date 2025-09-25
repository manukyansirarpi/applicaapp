"use client";
import { Button } from "@/stories/components/Button/Button";
import { BriefcaseBusiness, Plus } from "lucide-react";

interface ExperienceEmptyStateProps {
  onAddExperience: () => void;
}

export default function ExperiexnceEmptyState({
  onAddExperience,
}: ExperienceEmptyStateProps) {
  return (
    <div className="text-center p-4 sm:py-12 sm:px-6 bg-card-background rounded-xl border-2 border-dashed border-gray-200">
      <div className="mx-auto">
        <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
          <BriefcaseBusiness />
        </div>
        <h3 className="text-label font-semibold text-gray-900 mb-2">
          No experience added yet
        </h3>
        <p className="text-meta text-gray-600 mb-6">
          Start building your professional profile by adding your work
          experience
        </p>
        <Button
          onClick={onAddExperience}
          className="inline-flex items-center gap-2"
          leftIcon={<Plus />}
        >
          Add Your First Experience
        </Button>
      </div>
    </div>
  );
}
