"use client";
import { useRouter } from "next/navigation";
import { useForm } from "react-hook-form";
import { zodResolver } from "@hookform/resolvers/zod";

import { Briefcase, Mail, MapPin, Phone, User } from "lucide-react";

import { Input } from "@/stories/components/Input/Input";

import { useProfile } from "@/frontend/providers/ProfileProvider";
import { ProfileSchema, ProfileValidationType } from "@/frontend/validation";
import { saveProfile } from "@/frontend/idb/idb";
import { useEffect, useRef } from "react";
import { Button } from "@/stories/components/Button/Button";
import clsx from "clsx";

export default function ProfileForm() {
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
    if (isValid) router.push("/profile/contact");
  };

  return (
    <form
      className="space-y-12"
      onSubmit={handleSubmit(onSubmit)}
      action={"POST"}
    >
      <section className="space-y-6">
        <div className="border-b border-gray-200 pb-4">
          <h2 className="text-section text-gray-900">Contact Information</h2>
          <p className="text-meta text-gray-600 mt-2">
            How employers can get in touch with you
          </p>
        </div>
        <div className="grid grid-cols-1 @xl:grid-cols-2 gap-2">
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
