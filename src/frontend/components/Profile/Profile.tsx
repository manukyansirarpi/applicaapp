"use client";
import { Input } from "@/stories/components/Input/Input";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import Avatar from "./Avatar";
import { Briefcase, Globe, Mail, MapPin, Phone, User } from "lucide-react";
import { Button } from "@/stories/components/Button/Button";
import { useEffect } from "react";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";
import { ProfileSchema, type ProfileValidationType } from "@/frontend/validation/schemas";
import { useProfile } from "@/frontend/providers/ProfileProvider";

export default function Profile() {
  const { profile, setProfile } = useProfile();
  
  const {
    register,
    handleSubmit,
    formState: { errors },
    reset
  } = useForm<ProfileValidationType>({
    resolver: zodResolver(ProfileSchema),
    defaultValues: profile,
    mode: "onChange"  // Show errors as soon as the user types
  });

  // Update form when profile changes (e.g., from storage)
  useEffect(() => {
    reset(profile);
  }, [profile, reset]);

  const onSubmit = (data: ProfileValidationType) => {
    // Ensure all optional fields have empty string as default value
    const formattedData = {
      ...data,
      photo: profile.photo,
      phone: data.phone || "",
      linkedin: data.linkedin || "",
      website: data.website || "",
      github: data.github || ""
    };
    setProfile(formattedData);
  };

  return (
    <div className="max-w-4xl mx-auto">
      <HeadingGroup
        title="Personal Information"
        subtitle="Your basic details and contact information"
      />

      <form className="space-y-12" onSubmit={handleSubmit(onSubmit)}>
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
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2">
            <Input
              {...register("firstName")}
              id="first-name"
              label="First Name"
              placeholder="Enter your first name"
              required
              leftIcon={<User size={16} />}
              error={errors.firstName?.message}
            />
            <Input
              {...register("lastName")}
              id="last-name"
              label="Last Name"
              placeholder="Enter your last name"
              required
              leftIcon={<User size={16} />}
              error={errors.lastName?.message}
            />
            <Input
              {...register("job")}
              id="job-title"
              label="Job Title"
              placeholder="e.g., Senior Frontend Developer"
              required
              leftIcon={<Briefcase size={16} />}
              error={errors.job?.message}
            />
            <Input
              {...register("email")}
              id="email"
              type="email"
              label="Email Address"
              placeholder="your.email@example.com"
              required
              leftIcon={<Mail size={16} />}
              error={errors.email?.message}
            />
            <Input
              {...register("phone")}
              id="phone"
              label="Phone Number"
              type="tel"
              placeholder="+1 (555) 123-4567 or +44 20 7946 0958"
              leftIcon={<Phone size={16} />}
              helperText="Include country code for international applications +1 (555) 123-4567 or +44 20 7946 0958 "
              error={errors.phone?.message}
            />
            <Input
              {...register("location")}
              id="location"
              label="Location"
              placeholder="City, State, Country"
              leftIcon={<MapPin size={16} />}
              helperText="City and country are usually sufficient"
              error={errors.location?.message}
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
          <div className="space-y-2">
            <Input
              {...register("linkedin")}
              id="linkedin"
              label="LinkedIn Profile"
              placeholder="https://linkedin.com/in/yourprofile"
              leftIcon={<Globe size={16} />}
              helperText="Optional but highly recommended for professional networking"
              error={errors.linkedin?.message}
            />
            <Input
              {...register("website")}
              id="portfolio"
              label="Portfolio Website"
              placeholder="https://yourportfolio.com"
              leftIcon={<Globe size={16} />}
              helperText="Showcase your work and projects"
              error={errors.website?.message}
            />
            <Input
              {...register("github")}
              id="github"
              label="GitHub Profile"
              placeholder="https://github.com/username"
              leftIcon={<Globe size={16} />}
              helperText="Great for developers to showcase code"
              error={errors.github?.message}
            />
          </div>
        </section>

        {/* Form Actions */}
        <section className="pt-8 border-t border-gray-200">
          <div className="flex flex-col sm:flex-row gap-4 justify-between items-center">
            <Button
              type="button"
              variant="secondary"
              className="w-full sm:w-auto min-w-[120px]"
            >
              Back
            </Button>
            <Button 
              type="submit"
              icon={true} 
              className="w-full sm:w-auto min-w-[140px]"
            >
              Next Steps
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
