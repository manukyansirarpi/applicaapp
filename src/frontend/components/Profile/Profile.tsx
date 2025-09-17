"use client";
import { Input } from "@/stories/components/Input/Input";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import Avatar from "./Avatar";
import { Briefcase, Globe, Mail, MapPin, Phone, User } from "lucide-react";
import { Button } from "@/stories/components/Button/Button";

import { useProfile } from "@/frontend/providers/ProfileProvider";

export default function Profile() {
  const { profile, setProfile } = useProfile();

  return (
    <div className="max-w-4xl mx-auto">
      <HeadingGroup
        title="Personal Information"
        subtitle="Your basic details and contact information"
      />

      <form className="space-y-12">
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
              id="first-name"
              label="First Name"
              placeholder="Enter your first name"
              required
              leftIcon={<User size={16} />}
              value={profile.firstName}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, firstName: e.target.value }))
              }
            />
            <Input
              id="last-name"
              label="Last Name"
              placeholder="Enter your last name"
              required
              leftIcon={<User size={16} />}
              value={profile.lastName}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, lastName: e.target.value }))
              }
            />
            <Input
              id="job-title"
              label="Job Title"
              placeholder="e.g., Senior Frontend Developer"
              required
              leftIcon={<Briefcase size={16} />}
              value={profile.job}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, job: e.target.value }))
              }
            />
            <Input
              id="email"
              type="email"
              label="Email Address"
              placeholder="your.email@example.com"
              required
              leftIcon={<Mail size={16} />}
              value={profile.email}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, email: e.target.value }))
              }
            />
            <Input
              id="phone"
              label="Phone Number"
              type="tel"
              pattern="^[\+]?[1-9][\d]{0,15}$"
              placeholder="+1 (555) 123-4567 or +44 20 7946 0958"
              leftIcon={<Phone size={16} />}
              helperText="Include country code for international applications +1 (555) 123-4567 or +44 20 7946 0958 "
              value={profile.phone}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, phone: e.target.value }))
              }
            />
            <Input
              id="location"
              label="Location"
              placeholder="City, State, Country"
              leftIcon={<MapPin size={16} />}
              helperText="City and country are usually sufficient"
              value={profile.location}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, location: e.target.value }))
              }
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
              value={profile.linkedin}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, linkedin: e.target.value }))
              }
            />
            <Input
              id="portfolio"
              label="Portfolio Website"
              placeholder="https://yourportfolio.com"
              leftIcon={<Globe size={16} />}
              helperText="Showcase your work and projects"
              value={profile.website}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, website: e.target.value }))
              }
            />
            <Input
              id="github"
              label="GitHub Profile"
              placeholder="https://github.com/username"
              leftIcon={<Globe size={16} />}
              helperText="Great for developers to showcase code"
              value={profile.github}
              onChange={(e) =>
                setProfile((prev) => ({ ...prev, github: e.target.value }))
              }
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
            <Button icon={true} className="w-full sm:w-auto min-w-[140px]">
              Next Steps
            </Button>
          </div>
        </section>
      </form>
    </div>
  );
}
