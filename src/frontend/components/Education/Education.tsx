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
import Link from "next/link";
import EducationEmptyState from "./EducationEmptyState";

export default function Education() {
  const { educations, dispatch } = useEducation();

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
    <>
      <HeadingGroup
        title="Education"
        subtitle="Highlight your academic qualifications and achievements"
      />

      <div className="space-y-8">
        {/* Education List Section */}
        <section className="space-y-6">
          {educations.length === 0 ? (
            <EducationEmptyState onAddEducation={addEducation} />
          ) : (
            <div className="space-y-6">
              {educations.map((ed) => (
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
            </div>
          )}
        </section>

        {/* Add Education Button */}
        {educations.length > 0 && (
          <Button variant="ghost" onClick={() => addEducation()}>
            Add Education
          </Button>
        )}

        {/* Form Actions */}
        <section className="pt-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button variant="secondary" className="sm:w-40 w-full">
              <Link href="/profile/experience">Back</Link>
            </Button>
            <Button rightArrowIcon={true} className="sm:w-40 w-full">
              <Link href="/profile/skills">Next Steps</Link>
            </Button>
          </div>
        </section>
      </div>
    </>
  );
}
