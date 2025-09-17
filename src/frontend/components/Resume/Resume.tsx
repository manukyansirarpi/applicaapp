import BioPreview from "./BioPreview";
import ExperiencePreview from "./ExperiencePreview";
import EducationPreview from "./EducationPreview";
import SkillsPreview from "../Skills/SkillsPreview";
import ProfilePreview from "./ProfilePreview";

export default function Resume() {
  return (
    <div className="h-full p-8 bg-background text-gray-900 space-y-8">
      <ProfilePreview />
      <BioPreview />
      <ExperiencePreview />
      <EducationPreview />
      <SkillsPreview />
    </div>
  );
}
