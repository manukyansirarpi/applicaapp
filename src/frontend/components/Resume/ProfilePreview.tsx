"use client";

import clsx from "clsx";
import { useProfile } from "@/frontend/providers/ProfileProvider";
import { EmailIcon, LocationIcon, PhoneIcon, GlobeIcon } from "../../Icons";

interface ContactItemProps {
  icon: React.ReactNode;
  value: string;
  placeholder: string;
}

const ContactItem = ({ icon, value, placeholder }: ContactItemProps) => (
  <div className="flex items-center gap-2">
    <div className="text-primary-600 flex-shrink-0">{icon}</div>
    <span
      className={clsx("text-body", !value ? "text-gray-300" : "text-gray-700")}
    >
      {value || placeholder}
    </span>
  </div>
);

export default function ProfilePreview() {
  const { profile } = useProfile();
  const {
    firstName,
    lastName,
    job,
    email,
    location,
    phone,
    linkedin,
    website,
    github,
  } = profile;

  const fullName =
    firstName || lastName ? `${firstName} ${lastName}` : "Full name";
  const hasName = firstName || lastName;

  return (
    <div className="border-b-2 border-primary-500 pb-6 space-y-4">
      <div className="space-y-2">
        <h1
          className={clsx(
            "text-title font-bold tracking-tight",
            hasName ? "text-primary-700" : "text-gray-300"
          )}
        >
          {fullName}
        </h1>

        <p
          className={clsx(
            "text-subheading font-medium",
            job ? "text-primary-600" : "text-gray-300"
          )}
        >
          {job || "Job Title"}
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
        <ContactItem icon={<EmailIcon />} value={email} placeholder="Email" />
        <ContactItem
          icon={<LocationIcon />}
          value={location}
          placeholder="Location"
        />
        <ContactItem icon={<PhoneIcon />} value={phone} placeholder="Phone" />
        <div className="sm:col-span-2 space-y-2">
          <ContactItem
            icon={<GlobeIcon />}
            value={linkedin}
            placeholder="www.linkedin.com/.."
          />
          <ContactItem
            icon={<GlobeIcon />}
            value={website}
            placeholder="www.website.com/.."
          />
          <ContactItem
            icon={<GlobeIcon />}
            value={github}
            placeholder="www.github.com/.."
          />
        </div>
      </div>
    </div>
  );
}
