"use client";
import clsx from "clsx";
import { useEffect, useRef } from "react";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Briefcase, Globe, Mail, MapPin, Phone, User } from "lucide-react";

import HeadingGroup from "../HeadingGroup/HeadingGroup";
import Avatar from "./Avatar";
import { Input } from "@/stories/components/Input/Input";
import { Button } from "@/stories/components/Button/Button";

import { useProfile } from "@/frontend/providers/ProfileProvider";
import { ProfileSchema, ProfileValidationType } from "@/frontend/validation";
import { saveProfile } from "@/frontend/idb/idb";

export default function Profile() {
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
    <div className="max-w-4xl mx-auto">
      <HeadingGroup
        title="Personal Information"
        subtitle="Your basic details and contact information"
      />

      <form
        className="space-y-12"
        onSubmit={handleSubmit(onSubmit)}
        action={"POST"}
      >
        <section className="space-y-6">
          <Avatar />
        </section>

        <section className="space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-section text-gray-900">Contact Information</h2>
            <p className="text-meta text-gray-600 mt-2">
              How employers can get in touch with you
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Input
              id="firstName"
              label="First Name"
              placeholder="Enter your first name"
              {...register("firstName", {
                onChange: (e) => {
                  const newValue = e.target.value;
                  const previousValue = previousValues.current.firstName;
                  const isDeleting = newValue.length < previousValue.length;
                  if (isDeleting || !errors.firstName) {
                    setProfile((prev) => ({
                      ...prev,
                      firstName: newValue,
                    }));
                  }
                  previousValues.current.firstName = newValue;
                },
              })}
              onBlur={() => saveProfile(profile)}
              required
              maxLength={40}
              leftIcon={<User size={16} />}
              error={errors.firstName?.message}
              aria-invalid={errors.firstName ? "true" : "false"}
            />
            <Input
              id="lastName"
              label="Last Name"
              placeholder="Enter your last name"
              {...register("lastName", {
                onChange: (e) => {
                  const newValue = e.target.value;
                  const previousValue = previousValues.current.lastName;
                  const isDeleting = newValue.length < previousValue.length;
                  if (isDeleting || !errors.lastName) {
                    setProfile((prev) => ({
                      ...prev,
                      lastName: newValue,
                    }));
                  }
                  previousValues.current.lastName = newValue;
                },
              })}
              onBlur={() => saveProfile(profile)}
              required
              maxLength={40}
              leftIcon={<User size={16} />}
              error={errors.lastName?.message}
              aria-invalid={errors.lastName ? "true" : "false"}
            />
            <Input
              id="job"
              label="Job Title"
              placeholder="e.g., Senior Frontend Developer"
              {...register("job", {
                onChange: (e) => {
                  const newValue = e.target.value;
                  const previousValue = previousValues.current.job;
                  const isDeleting = newValue.length < previousValue.length;
                  if (isDeleting || !errors.job) {
                    setProfile((prev) => ({
                      ...prev,
                      job: newValue,
                    }));
                  }
                  previousValues.current.job = newValue;
                },
              })}
              onBlur={() => saveProfile(profile)}
              required
              leftIcon={<Briefcase size={16} />}
              error={errors.job?.message}
              aria-invalid={errors.job ? "true" : "false"}
            />
            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="your.email@example.com"
              {...register("email", {
                onChange: (e) => {
                  const newValue = e.target.value;
                  const previousValue = previousValues.current.email;
                  const isDeleting = newValue.length < previousValue.length;
                  if (isDeleting || !errors.email) {
                    setProfile((prev) => ({
                      ...prev,
                      email: newValue,
                    }));
                  }
                  previousValues.current.email = newValue;
                },
              })}
              onBlur={() => saveProfile(profile)}
              required
              leftIcon={<Mail size={16} />}
              error={errors.email?.message}
              aria-invalid={errors.email ? "true" : "false"}
            />
            <Input
              id="phone"
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567 or +44 20 7946 0958"
              {...register("phone", {
                onChange: (e) => {
                  const newValue = e.target.value;
                  const previousValue = previousValues.current.phone || "";
                  const isDeleting = newValue.length < previousValue.length;
                  if (isDeleting || !errors.phone) {
                    setProfile((prev) => ({
                      ...prev,
                      phone: newValue,
                    }));
                  }
                  previousValues.current.phone = newValue;
                },
              })}
              onBlur={() => saveProfile(profile)}
              leftIcon={<Phone size={16} />}
              helperText="Include country code for international applications +1 (555) 123-4567 or +44 20 7946 0958 "
              error={errors.phone?.message}
              aria-invalid={errors.phone ? "true" : "false"}
            />
            <Input
              id="location"
              label="Location"
              placeholder="City, State, Country"
              {...register("location", {
                onChange: (e) => {
                  const newValue = e.target.value;
                  const previousValue = previousValues.current.location || "";
                  const isDeleting = newValue.length < previousValue.length;
                  if (isDeleting || !errors.location) {
                    setProfile((prev) => ({
                      ...prev,
                      location: newValue,
                    }));
                  }
                  previousValues.current.location = newValue;
                },
              })}
              onBlur={() => saveProfile(profile)}
              leftIcon={<MapPin size={16} />}
              helperText="City and country are usually sufficient"
              error={errors.location?.message}
              aria-invalid={errors.location ? "true" : "false"}
            />
          </div>
        </section>

        <section className="space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-section text-gray-900">Professional Details</h2>
            <p className="text-meta text-gray-600 mt-2">
              Your online professional presence
            </p>
          </div>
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

        <section className="pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-end items-center">
            <Button
              rightArrowIcon={true}
              className={clsx(
                "w-full sm:w-auto min-w-[140px]",
                !isValid && "cursor-not-allowed opacity-50 pointer-events-none"
              )}
            >
              Next Steps
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
