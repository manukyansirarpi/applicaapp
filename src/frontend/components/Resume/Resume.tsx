import BioPreview from "../Bio/BioPreview";
import ExperiencePreview from "../Experience/ExperiencePreview";
import EducationPreview from "../Education/EducationPreview";
import SkillsPreview from "../Skills/SkillsPreview";
import ProfilePreview from "../Profile/ProfilePreview";

export default function Resume() {
  return (
    <div className="h-full p-8 bg-background text-gray-700 space-y-6">
      <ProfilePreview />
      <BioPreview />
      <ExperiencePreview />
      <EducationPreview />
      <SkillsPreview />
    </div>
  );
}
