import BioPreview from "../Bio/BioPreview";
import ExperiencePreview from "../Experience/ExperiencePreview";
import EducationPreview from "../Education/EducationPreview";
import SkillsPreview from "../Skills/SkillsPreview";
import Profile from "../Profile/Profile";

export default function Resume() {
  return (
    <div className="h-full p-8 bg-background text-gray-700 space-y-6">
      <Profile mode="preview" />
      <BioPreview />
      <ExperiencePreview />
      <EducationPreview />
      <SkillsPreview />
    </div>
  );
}
