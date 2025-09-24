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
import Link from "next/link";
import ExperienceEmptyState from "./ExperienceEmptyState";

export default function Experience() {
  const { experiences, dispatch } = useExperience();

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
    <div className="max-w-4xl mx-auto">
      <HeadingGroup
        title="Work Experience"
        subtitle="Build your professional story with your work history"
      />

      <div className="space-y-8">
        {/* Experience List Section */}
        <section className="space-y-6">
          {experiences.length === 0 ? (
            <ExperienceEmptyState onAddExperience={addExperience} />
          ) : (
            <div className="space-y-6">
              {experiences.map((exp) => (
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
            </div>
          )}
        </section>

        {/* Add Experience Button */}
        {experiences.length > 0 && (
          <Button variant="ghost" onClick={() => addExperience()}>
            Add experience
          </Button>
        )}

        {/* Form Actions */}
        <section className="pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Link href="/profile/bio">
              <Button
                variant="secondary"
                className="w-full sm:w-auto min-w-[120px]"
              >
                Back
              </Button>
            </Link>
            <Link href="/profile/education">
              <Button
                rightArrowIcon={true}
                className="w-full sm:w-auto min-w-[140px]"
              >
                Next Steps
              </Button>
            </Link>
          </div>
        </section>
      </div>
    </div>
  );
}
