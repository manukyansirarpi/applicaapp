"use client";
import { TextArea } from "@/stories/components/TextArea/TextArea";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import { useBio } from "@/frontend/providers/BioProvider";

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
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-section font-semibold text-gray-900">
              Summary
            </h2>
            <p className="text-meta text-gray-600 mt-2">
              A brief overview of your professional background and key strengths
            </p>
          </div>

          <TextArea
            id="bio"
            label="Professional Summary"
            maxLength={500}
            placeholder="e.g., Experienced frontend developer with 5+ years building responsive web applications using React, TypeScript, and modern CSS. Passionate about creating intuitive user experiences and clean, maintainable code. Seeking opportunities to lead development teams and contribute to innovative projects."
            helperText="Maximum 500 characters. Write 2-3 sentences that highlight your key strengths and career focus."
            rows={6}
            value={bio}
            onChange={(e) => setBio(e.target.value)}
          />
        </section>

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
      </form>
    </div>
  );
}
