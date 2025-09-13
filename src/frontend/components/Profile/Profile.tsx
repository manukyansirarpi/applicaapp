"use client";
import { Input } from "@/stories/components/Input/Input";
import HeadingGroup from "../HeadingGroup/HeadingGroup";
import Avatar from "./Avatar";
import { Briefcase, Globe, Mail, MapPin, Phone, User } from "lucide-react";
import { Button } from "@/stories/components/Button/Button";

import { useProfile } from "@/frontend/providers/profile/ProfileProvider";

export default function Profile() {
  const { profile, setProfile } = useProfile();

  return (
    <div className="space-y-6">
      <HeadingGroup
        title="Personal Information"
        subtitle="Tell employers about yourself and how to reach you"
      />
      <form className="grid grid-cols-1 lg:grid-cols-2 gap-x-6 gap-y-8">
        <div className="col-span-full">
          <Avatar />
        </div>
        <div className="col-span-full text-lg text-gray-900">
          Contact Information
        </div>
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
          placeholder="+1 (555) 123-4567"
          leftIcon={<Phone size={16} />}
          helperText="Include country code for international applications"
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
        <div className="col-span-full text-lg text-gray-900">
          Professional Details
        </div>
        <Input
          id="linkedin"
          label="LinkedIn Profile"
          placeholder="https://linkedin.com/in/yourprofile"
          leftIcon={<Globe size={16} />}
          helperText="Optional but highly recommended for professional networking"
          outerCls="col-span-full"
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
          outerCls="col-span-full"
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
          outerCls="col-span-full"
          value={profile.github}
          onChange={(e) =>
            setProfile((prev) => ({ ...prev, github: e.target.value }))
          }
        />
        <div className="col-span-full flex justify-between">
          <Button variant="secondary" className="w-30">
            Back
          </Button>

          <Button icon={true} className="w-30">
            Next Steps
          </Button>
        </div>
      </form>
    </div>
  );
}
