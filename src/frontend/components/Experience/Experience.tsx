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
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-section font-semibold text-gray-900">
              Experience
            </h2>
            <p className="text-meta text-gray-600 mt-2">
              List your roles starting with the most recent
            </p>
          </div>

          {experiences.length === 0 ? (
            <div className="text-center py-12 px-6 bg-card-background rounded-xl border-2 border-dashed border-gray-200">
              <div className="max-w-md mx-auto">
                <div className="w-16 h-16 mx-auto mb-4 bg-gray-200 rounded-full flex items-center justify-center">
                  <svg
                    className="w-8 h-8 text-gray-400"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 6v6m0 0v6m0-6h6m-6 0H6"
                    />
                  </svg>
                </div>
                <h3 className="text-label font-semibold text-gray-900 mb-2">
                  No experience added yet
                </h3>
                <p className="text-meta text-gray-600 mb-6">
                  Start building your professional profile by adding your work
                  experience
                </p>
                <Button
                  onClick={() => addExperience()}
                  className="inline-flex items-center gap-2"
                >
                  <svg
                    className="w-4 h-4"
                    fill="none"
                    stroke="currentColor"
                    viewBox="0 0 24 24"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={2}
                      d="M12 4v16m8-8H4"
                    />
                  </svg>
                  Add Your First Experience
                </Button>
              </div>
            </div>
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
          <section className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => addExperience()}
              className="inline-flex items-center gap-2"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M12 4v16m8-8H4"
                />
              </svg>
              Add Another Experience
            </Button>
          </section>
        )}

        {/* Form Actions */}
        <section className="pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button
              variant="secondary"
              className="w-full sm:w-auto min-w-[120px]"
            >
              Back
            </Button>
            <Button icon={true} className="w-full sm:w-auto min-w-[140px]">
              Next Steps
            </Button>
          </div>
        </section>
      </div>
    </div>
  );
}
