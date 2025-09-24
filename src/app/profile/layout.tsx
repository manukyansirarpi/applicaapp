"use client";
import ProfileBreadcrumb from "@/frontend/components/Breadcrumb/Breadcrumb";
import PreviewButton from "@/frontend/components/Resume/PreviewButton";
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
              <div className="min-h-[calc(100vh-4rem)] mx-auto grid grid-cols-1 lg:grid-cols-2  bg-card-background dark:bg-background ">
                <div className="pt-8 pb-8 pl-4 sm:pl-10 bg-foreground m-4 rounded-md ">
                  <div className="pr-2 pl-2 sm:pr-8 sm:pl-8 space-y-4 ">
                    <ProfileBreadcrumb />
                    <PreviewButton />
                    {children}
                  </div>
                </div>
                <div className="hidden lg:block bg-card-background dark:bg-background pr-4 sm:pr-10 pt-6">
                  <div className="mb-6">
                    <ResetButton />
                  </div>
                  <Resume />
                </div>
              </div>
            </SkillsProvider>
          </EducationProvider>
        </ExperienceProvider>
      </BioProvider>
    </ProfileProvider>
  );
}
