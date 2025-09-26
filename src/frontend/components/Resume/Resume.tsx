import BioPreview from "./BioPreview";
import ExperiencePreview from "./ExperiencePreview";
import EducationPreview from "./EducationPreview";
import SkillsPreview from "./SkillsPreview";
import ProfilePreview from "./ProfilePreview";

export default function Resume() {
  return (
    <div className="text-gray-900 space-y-8 @container">
      <ProfilePreview />
      <BioPreview />
      <ExperiencePreview />
      <EducationPreview />
      <SkillsPreview />
    </div>
  );
}
