"use client";
import { TextArea } from "@/stories/components/TextArea/TextArea";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import { Button } from "@/stories/components/Button/Button";
import { useBio } from "@/frontend/providers/BioProvider";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { BioSchema } from "@/frontend/validation";
import { useState } from "react";

export default function Bio() {
  const router = useRouter();
  const { bio, setBio } = useBio();
  const [error, setError] = useState<string>("");

  const handleBioChange = (e: React.ChangeEvent<HTMLTextAreaElement>) => {
    const value = e.target.value;
    setBio(value);
    const result = BioSchema.safeParse({ bio: value });
    if (!result.success) {
      setError(result.error.issues[0]?.message || "Invalid input");
    } else {
      setError("");
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const result = BioSchema.safeParse({ bio });

    if (result.success) {
      router.push("/profile/experience");
    } else {
      setError(result.error.issues[0]?.message || "Invalid input");
    }
  };

  return (
    <>
      <HeadingGroup
        title="Professional Summary"
        subtitle="Tell employers who you are and what you bring to the table"
      />
      <form className="space-y-8" onSubmit={handleSubmit}>
        <TextArea
          id="bio"
          maxLength={1000}
          placeholder="e.g., Experienced frontend developer with 5+ years building responsive web applications using React, TypeScript, and modern CSS. Passionate about creating intuitive user experiences and clean, maintainable code. Seeking opportunities to lead development teams and contribute to innovative projects."
          helperText="Maximum 500 characters. Write 2-3 sentences that highlight your key strengths and career focus."
          value={bio}
          onChange={handleBioChange}
          error={error}
        />

        {/* Form Actions */}
        <section className="pt-8">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button variant="secondary" className="sm:w-40 w-full">
              <Link href="/profile">Back</Link>
            </Button>
            <Button
              rightArrowIcon={true}
              className="sm:w-40 w-full"
              disabled={error !== ""}
            >
              Next Steps
            </Button>
          </div>
        </section>
      </form>
    </>
  );
}
