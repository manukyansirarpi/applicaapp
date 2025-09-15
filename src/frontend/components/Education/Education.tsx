"use client";
import { v4 as uuidv4 } from "uuid";
import { EducationStory } from "@/stories/components/Education/EducationStory";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import {
  EducationActionTypes,
  useEducation,
} from "@/frontend/providers/EducationProvider";
import { EducationType } from "@/frontend/types/ProfileTypes";

export default function Education() {
  const { educationData, dispatch } = useEducation();

  const updateEducation = (education: EducationType) => {
    dispatch({
      type: EducationActionTypes.Update,
      education,
    });
  };

  const addEducation = () => {
    dispatch({
      type: EducationActionTypes.Add,
      education: {
        id: uuidv4(),
        title: "",
        university: "",
        date: "",
      },
    });
  };

  const deleteEducation = (id: string) => {
    dispatch({ type: EducationActionTypes.Remove, id: id });
  };

  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Education"
        subtitle="Review your education history"
      />
      <div className="space-y-6">
        {educationData.map((ed) => (
          <EducationStory
            id={ed.id}
            key={ed.id}
            title={ed.title}
            university={ed.university}
            date={ed.date}
            update={updateEducation}
            remove={deleteEducation}
          />
        ))}
        <Button variant="ghost" onClick={() => addEducation()}>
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
