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
    <div className="max-w-4xl mx-auto">
      <HeadingGroup
        title="Education"
        subtitle="Highlight your academic qualifications and achievements"
      />

      <div className="space-y-8">
        {/* Education List Section */}
        <section className="space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-section font-semibold text-gray-900">
              Qualifications
            </h2>
            <p className="text-meta text-gray-600 mt-2">
              Include degrees, certifications, and relevant training
            </p>
          </div>

          {educations.length === 0 ? (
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
                      d="M12 14l9-5-9-5-9 5 9 5z"
                    />
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      strokeWidth={1.5}
                      d="M12 14l6.16-3.422a12.083 12.083 0 01.665 6.479A11.952 11.952 0 0012 20.055a11.952 11.952 0 00-6.824-2.998 12.083 12.083 0 01.665-6.479L12 14z"
                    />
                  </svg>
                </div>
                <h3 className="text-label font-semibold text-gray-900 mb-2">
                  No education added yet
                </h3>
                <p className="text-meta text-gray-600 mb-6">
                  Start building your academic profile by adding your
                  educational qualifications
                </p>
                <Button
                  onClick={() => addEducation()}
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
                  Add Your First Education
                </Button>
              </div>
            </div>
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
          <section className="flex justify-center">
            <Button
              variant="outline"
              onClick={() => addEducation()}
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
              Add Another Education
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
