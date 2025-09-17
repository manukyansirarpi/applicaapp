"use client";
import ProfileBreadcrumb from "@/frontend/components/Breadcrumb/Breadcrumb";
import Preview from "@/frontend/components/Resume/PreviewButton";
import Resume from "@/frontend/components/Resume/Resume";
import BioProvider from "@/frontend/providers/BioProvider";
import EducationProvider from "@/frontend/providers/EducationProvider";
import ExperienceProvider from "@/frontend/providers/ExperienceProvider";
import ProfileProvider from "@/frontend/providers/ProfileProvider";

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
            <div className="min-h-[calc(100vh-4rem)] mx-auto grid grid-cols-1 lg:grid-cols-2">
              <div className="pt-8 pb-8 pl-[max(0px,_calc((100vw-1800px)/2))]">
                <div className="pr-2 pl-2 sm:pr-8 sm:pl-8 space-y-4">
                  <ProfileBreadcrumb />
                  <Preview />
                  {children}
                </div>
              </div>
              <div className="hidden lg:block bg-card-background pr-[max(0px,_calc((100vw-1800px)/2))]  p-12 ">
                <Resume />
              </div>
            </div>
          </EducationProvider>
        </ExperienceProvider>
      </BioProvider>
    </ProfileProvider>
  );
}
