"use client";
import ProfileBreadcrumb from "@/frontend/components/Breadcrumb/Breadcrumb";
import ActionButtons from "@/frontend/components/Resume/ActionButtons";
import ResetButton from "@/frontend/components/Resume/ResetButton";
import Resume from "@/frontend/components/Resume/Resume";
import BioProvider from "@/frontend/providers/BioProvider";
import EducationProvider from "@/frontend/providers/EducationProvider";
import ExperienceProvider from "@/frontend/providers/ExperienceProvider";
import ProfileProvider from "@/frontend/providers/ProfileProvider";
import SkillsProvider from "@/frontend/providers/SkillsProvider";

export default function ProfileLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProfileProvider>
      <BioProvider>
        <ExperienceProvider>
          <EducationProvider>
            <SkillsProvider>
              <div className="min-h-[calc(100vh-4rem)] mx-auto grid grid-cols-1 lg:grid-cols-2 bg-card-background dark:bg-background">
                <div className="mt-4 mx-4 grid grid-rows-[auto_auto_1fr] lg:grid-rows-[auto_1fr]">
                  <ProfileBreadcrumb />
                  <ActionButtons />
                  <div className="bg-foreground p-4 sm:p-8 rounded-md @container">
                    {children}
                  </div>
                </div>

                <div className="hidden lg:block mt-4 mx-4">
                  <div className="mb-8 flex justify-end">
                    <div className="w-40">
                      <ResetButton />
                    </div>
                  </div>
                  <div
                    className="bg-foreground p-8 rounded-md min-h-[calc(100vh-10rem)] @container"
                    id="resume_preview"
                  >
                    <Resume />
                  </div>
                </div>
              </div>
            </SkillsProvider>
          </EducationProvider>
        </ExperienceProvider>
      </BioProvider>
    </ProfileProvider>
  );
}
