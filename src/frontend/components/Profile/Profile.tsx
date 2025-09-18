"use client";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Briefcase, Globe, Mail, MapPin, Phone, User } from "lucide-react";
import Link from "next/link";

import HeadingGroup from "../HeadingGroup/HeadingGroup";
import Avatar from "./Avatar";
import { Input } from "@/stories/components/Input/Input";
import { Button } from "@/stories/components/Button/Button";

import { useProfile } from "@/frontend/providers/ProfileProvider";
import { ProfileSchema, ProfileValidationType } from "@/frontend/validation";

export default function Profile() {
  const { profile, setProfile } = useProfile();
  const {
    register,
    handleSubmit,
    formState: { errors, isValid },
    reset,
    setValue,
    getValues,
    trigger,
  } = useForm<ProfileValidationType>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: profile,
    mode: "onChange",
    reValidateMode: "onChange",
  });

  useEffect(() => {
    reset(profile);
  }, [profile, reset]);

  const onSubmit = () => {};

  const handleFieldChange = async (
    field: keyof ProfileValidationType,
    value: string
  ) => {
    // Set value and trigger validation for this specific field
    setValue(field, value, { shouldValidate: true });

    // Validate just this field
    const fieldValid = await trigger(field);

    if (fieldValid) {
      const currentValues = getValues();
      const formattedData = {
        ...currentValues,
        photo: profile.photo,
        phone: currentValues.phone || "",
        linkedin: currentValues.linkedin || "",
        website: currentValues.website || "",
        github: currentValues.github || "",
      };
      setProfile(formattedData);
    }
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
        {/* Profile Photo Section */}
        <section className="space-y-6">
          <Avatar />
        </section>

        {/* Contact Information Section */}
        <section className="space-y-6">
          <div className="border-b border-gray-200 pb-4">
            <h2 className="text-section text-gray-900">Contact Information</h2>
            <p className="text-meta text-gray-600 mt-2">
              How employers can get in touch with you
            </p>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              id="firstName"
              label="First Name"
              placeholder="Enter your first name"
              {...register("firstName", { required: "First Name is required" })}
              onChange={(e) => handleFieldChange("firstName", e.target.value)}
              leftIcon={<User size={16} />}
              error={errors.firstName?.message}
              aria-invalid={errors.firstName ? "true" : "false"}
            />
            <Input
              id="lastName"
              label="Last Name"
              placeholder="Enter your last name"
              {...register("lastName", { required: true })}
              onChange={(e) => handleFieldChange("lastName", e.target.value)}
              leftIcon={<User size={16} />}
              error={errors.lastName?.message}
              aria-invalid={errors.lastName ? "true" : "false"}
            />
            <Input
              id="job"
              label="Job Title"
              placeholder="e.g., Senior Frontend Developer"
              {...register("job", { required: true })}
              onChange={(e) => handleFieldChange("job", e.target.value)}
              leftIcon={<Briefcase size={16} />}
              error={errors.job?.message}
              aria-invalid={errors.job ? "true" : "false"}
            />
            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="your.email@example.com"
              {...register("email", { required: true })}
              onChange={(e) => handleFieldChange("email", e.target.value)}
              leftIcon={<Mail size={16} />}
              error={errors.email?.message}
              aria-invalid={errors.email ? "true" : "false"}
            />
            <Input
              id="phone"
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567 or +44 20 7946 0958"
              {...register("phone")}
              onChange={(e) => handleFieldChange("phone", e.target.value)}
              leftIcon={<Phone size={16} />}
              helperText="Include country code for international applications +1 (555) 123-4567 or +44 20 7946 0958 "
              error={errors.phone?.message}
              aria-invalid={errors.phone ? "true" : "false"}
            />
            <Input
              id="location"
              label="Location"
              placeholder="City, State, Country"
              {...register("location")}
              onChange={(e) => handleFieldChange("location", e.target.value)}
              leftIcon={<MapPin size={16} />}
              helperText="City and country are usually sufficient"
              error={errors.location?.message}
              aria-invalid={errors.location ? "true" : "false"}
            />
          </div>
        </section>

        {/* Professional Details Section */}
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
              {...register("linkedin")}
              error={errors.linkedin?.message}
              onChange={(e) => handleFieldChange("linkedin", e.target.value)}
              aria-invalid={errors.linkedin ? "true" : "false"}
            />
            <Input
              id="website"
              label="Portfolio Website"
              placeholder="https://yourportfolio.com"
              leftIcon={<Globe size={16} />}
              helperText="Showcase your work and projects"
              {...register("website")}
              error={errors.website?.message}
              onChange={(e) => handleFieldChange("website", e.target.value)}
              aria-invalid={errors.website ? "true" : "false"}
            />
            <Input
              id="github"
              label="GitHub Profile"
              placeholder="https://github.com/username"
              leftIcon={<Globe size={16} />}
              helperText="Great for developers to showcase code"
              {...register("github")}
              error={errors.github?.message}
              onChange={(e) => handleFieldChange("github", e.target.value)}
              aria-invalid={errors.github ? "true" : "false"}
            />
          </div>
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
            <Button
              icon={true}
              className="w-full sm:w-auto min-w-[140px]"
              disabled={!isValid}
            >
              <Link href="/profile/bio"> Next Steps</Link>{" "}
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
