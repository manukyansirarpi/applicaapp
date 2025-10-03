"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Globe } from "lucide-react";

import { Input } from "@/stories/components/Input/Input";

import { useProfile } from "@/frontend/providers/ProfileProvider";
import { ProfileSchema, ProfileValidationType } from "@/frontend/validation";
import { saveProfile } from "@/frontend/idb/idb";
import { useEffect, useRef } from "react";
import { Button } from "@/stories/components/Button/Button";
import clsx from "clsx";

export default function Contact() {
  const router = useRouter();
  const { profile, setProfile } = useProfile();
  const previousValues = useRef<ProfileValidationType>(profile);
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
  } = useForm<ProfileValidationType>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: profile,
    mode: "onChange",
  });

  useEffect(() => {
    reset(profile, {
      keepDefaultValues: false,
      keepValues: false,
      keepDirty: false,
      keepIsSubmitted: false,
      keepTouched: false,
      keepIsValid: false,
      keepSubmitCount: false,
    });
    previousValues.current = { ...profile };
  }, [profile, reset]);

  const onSubmit = async () => {
    if (isValid) router.push("/profile/bio");
  };

  return (
    <form
      className="space-y-12"
      onSubmit={handleSubmit(onSubmit)}
      action={"POST"}
    >
      <section className="space-y-6">
        <div className="space-y-6">
          <Input
            id="linkedin"
            label="LinkedIn Profile"
            placeholder="https://linkedin.com/in/yourprofile"
            leftIcon={<Globe size={16} />}
            helperText="Optional but highly recommended for professional networking"
            {...register("linkedin", {
              onChange: (e) => {
                const newValue = e.target.value;
                const previousValue = previousValues.current.linkedin || "";
                const isDeleting = newValue.length < previousValue.length;
                if (isDeleting || !errors.linkedin) {
                  setProfile((prev) => ({
                    ...prev,
                    linkedin: newValue,
                  }));
                }
                previousValues.current.linkedin = newValue;
              },
            })}
            onBlur={() => saveProfile(profile)}
            error={errors.linkedin?.message}
            aria-invalid={errors.linkedin ? "true" : "false"}
          />
          <Input
            id="website"
            label="Portfolio Website"
            placeholder="https://yourportfolio.com"
            leftIcon={<Globe size={16} />}
            helperText="Showcase your work and projects"
            {...register("website", {
              onChange: (e) => {
                const newValue = e.target.value;
                const previousValue = previousValues.current.website || "";
                const isDeleting = newValue.length < previousValue.length;
                if (isDeleting || !errors.website) {
                  setProfile((prev) => ({
                    ...prev,
                    website: newValue,
                  }));
                }
                previousValues.current.website = newValue;
              },
            })}
            onBlur={() => saveProfile(profile)}
            error={errors.website?.message}
            aria-invalid={errors.website ? "true" : "false"}
          />
          <Input
            id="github"
            label="GitHub Profile"
            placeholder="https://github.com/username"
            leftIcon={<Globe size={16} />}
            helperText="Great for developers to showcase code"
            {...register("github", {
              onChange: (e) => {
                const newValue = e.target.value;
                const previousValue = previousValues.current.github || "";
                const isDeleting = newValue.length < previousValue.length;
                if (isDeleting || !errors.github) {
                  setProfile((prev) => ({
                    ...prev,
                    github: newValue,
                  }));
                }
                previousValues.current.github = newValue;
              },
            })}
            onBlur={() => saveProfile(profile)}
            error={errors.github?.message}
            aria-invalid={errors.github ? "true" : "false"}
          />
        </div>
      </section>
      <section className="pt-8">
        <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
          <Button
            rightArrowIcon={true}
            className={clsx(
              "sm:w-40 w-full",
              !isValid && "cursor-not-allowed opacity-50 pointer-events-none"
            )}
          >
            Next Steps
          </Button>
        </div>
      </section>
    </form>
  );
}
