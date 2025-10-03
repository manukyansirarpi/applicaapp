"use client";
import ProfileBreadcrumb from "@/frontend/components/Breadcrumb/Breadcrumb";
import ActionButtons from "@/frontend/components/Resume/ActionButtons";
import Resume from "@/frontend/components/Resume/Resume";
import AvatarProvider from "@/frontend/providers/AvatarProvider";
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
      <AvatarProvider>
        <BioProvider>
          <ExperienceProvider>
            <EducationProvider>
              <SkillsProvider>
                <div className="min-h-[calc(100vh-4rem)] mx-auto bg-card-background dark:bg-background  p-4 lg:px-8 ">
                  <div className="flex lg:items-center flex-col lg:flex-row lg:justify-between mb-4">
                    <ProfileBreadcrumb />
                    <ActionButtons />
                  </div>
                  <div className="grid grid-cols-1 lg:grid-cols-2 gap-4">
                    <div className="bg-foreground p-4 sm:p-8 rounded-md @container">
                      {children}
                    </div>

                    <div className="hidden lg:block">
                      <div
                        className="bg-foreground p-8 rounded-md min-h-[calc(100vh-10rem)] @container"
                        id="resume_preview"
                      >
                        <Resume />
                      </div>
                    </div>
                  </div>
                </div>
              </SkillsProvider>
            </EducationProvider>
          </ExperienceProvider>
        </BioProvider>
      </AvatarProvider>
    </ProfileProvider>
  );
}
