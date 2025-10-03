import Experience from "@/frontend/components/Experience/Experience";
import HeadingGroup from "@/frontend/components/HeadingGroup/HeadingGroup";

export default function ExperiencePage() {
  return (
    <div>
      <HeadingGroup
        title="Work Experience"
        subtitle="Build your professional story with your work history"
      />
      <Experience />
    </div>
  );
}
