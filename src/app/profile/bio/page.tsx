import Bio from "@/frontend/components/Bio/Bio";
import HeadingGroup from "@/frontend/components/HeadingGroup/HeadingGroup";

export default function BioPage() {
  return (
    <div>
      <HeadingGroup
        title="Professional Summary"
        subtitle="Tell employers who you are and what you bring to the table"
      />
      <Bio />
    </div>
  );
}
