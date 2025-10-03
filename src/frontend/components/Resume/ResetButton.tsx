import { Button } from "@/stories/components/Button/Button";
import { useProfile } from "@/frontend/providers/ProfileProvider";
import { useExperience } from "@/frontend/providers/ExperienceProvider";
import { useEducation } from "@/frontend/providers/EducationProvider";
import { useBio } from "@/frontend/providers/BioProvider";
import { useSkills } from "@/frontend/providers/SkillsProvider";
import { resetDatabase } from "@/frontend/idb/idb";
import { useState } from "react";
import { useAvatar } from "@/frontend/providers/AvatarProvider";

export default function ResetButton() {
  const { resetProfile } = useProfile();
  const { resetExperiences } = useExperience();
  const { resetEducations } = useEducation();
  const { resetBio } = useBio();
  const { resetSkills } = useSkills();
  const { resetPhoto } = useAvatar();
  const [isLoading, setIsLoading] = useState(false);

  const handleReset = async () => {
    const confirmed = window.confirm(
      "Are you sure you want to reset all data? This action cannot be undone."
    );

    if (!confirmed) return;

    setIsLoading(true);

    try {
      resetProfile();
      resetExperiences();
      resetEducations();
      resetBio();
      resetSkills();
      resetPhoto();
      await resetDatabase();

      alert("All data has been reset successfully!");
    } catch (error) {
      console.error("Error resetting data:", error);
      alert("An error occurred while resetting data. Please try again.");
    } finally {
      setIsLoading(false);
    }
  };

  return (
    <Button
      variant="outline"
      size="sm"
      className="sm:w-40 w-full"
      onClick={handleReset}
      loading={isLoading}
      disabled={isLoading}
    >
      Reset
    </Button>
  );
}
