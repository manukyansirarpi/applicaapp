"use client";
import { ExperienceStory } from "@/stories/components/Experience/ExperienceStory";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";

export default function Experience() {
  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Experience"
        subtitle="Review your experience history"
      />
      <form className="space-y-6">
        <ExperienceStory
          title="Senior Software Engineer"
          organization="The Washington Post USA"
          description={`Worked in a platform Enginiering team of 15, 
          responsible for feature deelopment, planning, testing, etc..
          Developed Left navigation component from scratech, released in 2 months.
          Code review, maintainenc etc.. `}
          date="09.2014-09.2018"
        />
        <ExperienceStory
          title="Senior Software Engineer"
          organization="The Washington Post USA"
          description={`Worked in a platform Enginiering team of 15, 
          responsible for feature deelopment, planning, testing, etc..
          Developed Left navigation component from scratech, released in 2 months.
          Code review, maintainenc etc.. `}
          date="09.2014-09.2018"
        />
        <ExperienceStory
          title="Senior Software Engineer"
          organization="The Washington Post USA"
          description={`Worked in a platform Enginiering team of 15, 
          responsible for feature deelopment, planning, testing, etc..
          Developed Left navigation component from scratech, released in 2 months.
          Code review, maintainenc etc.. `}
          date="09.2014-09.2018"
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
