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
              <div className="min-h-[calc(100vh-4rem)] mx-auto grid grid-cols-1 lg:grid-cols-2 bg-card-background dark:bg-background">
                <div className="mt-0 m-4">
                  <ProfileBreadcrumb />
                  <PreviewButton />
                  <div className="bg-foreground p-8 rounded-md">{children}</div>
                </div>

                <div className="hidden lg:block m-4 ">
                  <div className="mb-4">
                    <ResetButton />
                  </div>
                  <div className="bg-foreground p-8 rounded-md">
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
