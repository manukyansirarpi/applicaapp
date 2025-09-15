"use client";
import { v4 as uuidv4 } from "uuid";
import { ExperienceStory } from "@/stories/components/Experience/ExperienceStory";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import {
  ExperienceActionTypes,
  useExperience,
} from "@/frontend/providers/ExperienceProvider";
import { ExperienceType } from "@/frontend/types/ProfileTypes";

export default function Experience() {
  const { experiencedata, dispatch } = useExperience();

  const updateExperience = (experience: ExperienceType) => {
    dispatch({
      type: ExperienceActionTypes.Update,
      experience,
    });
  };

  const addExperience = () => {
    dispatch({
      type: ExperienceActionTypes.Add,
      experience: {
        id: uuidv4(),
        title: "",
        organization: "",
        description: "",
        date: "",
      },
    });
  };

  const deleteExperience = (id: string) => {
    dispatch({ type: ExperienceActionTypes.Remove, id: id });
  };

  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Experience"
        subtitle="Review your experience history"
      />
      <div className="space-y-6">
        {experiencedata.map((exp) => (
          <ExperienceStory
            id={exp.id}
            key={exp.id}
            title={exp.title}
            organization={exp.organization}
            description={exp.description}
            date={exp.date}
            update={updateExperience}
            remove={deleteExperience}
          />
        ))}

        <Button variant="ghost" onClick={() => addExperience()}>
          Add experience
        </Button>
        <div className="col-span-full flex justify-between">
          <Button variant="secondary" className="w-30">
            Back
          </Button>

          <Button icon={true} className="w-30">
            Next Steps
          </Button>
        </div>
      </div>
    </div>
  );
}
