"use client";
import { TextArea } from "@/stories/components/TextArea/TextArea";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import { useBio } from "@/frontend/providers/BioProvider";
import Link from "next/link";

export default function Bio() {
  const { bio, setBio } = useBio();
  return (
    <div className="max-w-4xl mx-auto">
      <HeadingGroup
        title="Professional Summary"
        subtitle="Tell employers who you are and what you bring to the table"
      />

      <form className="space-y-8">
        <section className="space-y-6">
          <TextArea
            id="bio"
            maxLength={500}
            placeholder="e.g., Experienced frontend developer with 5+ years building responsive web applications using React, TypeScript, and modern CSS. Passionate about creating intuitive user experiences and clean, maintainable code. Seeking opportunities to lead development teams and contribute to innovative projects."
            helperText="Maximum 500 characters. Write 2-3 sentences that highlight your key strengths and career focus."
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </section>

        {/* Form Actions */}
        <section className="pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Link href="/profile">
              <Button
                variant="secondary"
                className="w-full sm:w-auto min-w-[120px]"
              >
                Back
              </Button>
            </Link>
            <Link href="/profile/experience">
              <Button
                rightArrowIcon={true}
                className="w-full sm:w-auto min-w-[140px]"
              >
                Next Steps
              </Button>
            </Link>
          </div>
        </section>
      </form>
    </div>
  );
}
