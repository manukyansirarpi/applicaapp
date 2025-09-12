"use client";
import { EducationStory } from "@/stories/components/Education/EducationStory";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";

export default function Education() {
  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Education"
        subtitle="Review your education history"
      />
      <form className="space-y-6">
        <EducationStory
          title="Master of Computer science"
          university="Yerevan State University"
          date="12.05.2009-01.09-2011"
        />
        <EducationStory
          title="Bachelor of Computer science"
          university="Yerevan State University"
          date="12.05.2005-01.09-2009"
        />

        <div className="col-span-full flex justify-between">
          <Button variant="secondary" className="w-30">
            Back
          </Button>

          <Button icon={true} className="w-30">
            Next Steps
          </Button>
        </div>
      </form>
    </div>
  );
}
