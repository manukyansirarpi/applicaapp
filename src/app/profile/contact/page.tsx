import Contact from "@/frontend/components/Contact/Contact";
import HeadingGroup from "@/frontend/components/HeadingGroup/HeadingGroup";

export default function ContactPage() {
  return (
    <div>
      <HeadingGroup
        title="Professional Details"
        subtitle="  Your online professional presence"
      />
      <Contact />
    </div>
  );
}
