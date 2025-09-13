"use client";

import clsx from "clsx";
import { useProfile } from "@/frontend/providers/profile/ProfileProvider";
import { EmailIcon, LocationIcon, PhoneIcon, GlobeIcon } from "../../Icons";

interface ContactItemProps {
  icon: React.ReactNode;
  value: string;
  placeholder: string;
}

const ContactItem = ({ icon, value, placeholder }: ContactItemProps) => (
  <div className="flex items-center gap-2">
    {icon}
    <span className={clsx(!value && "text-gray-200")}>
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
    <div className="border-b-2 border-primary-500 pb-4 space-y-2">
      <h1
        className={clsx(
          "text-2xl font-bold",
          hasName ? "text-primary-700" : "text-gray-200"
        )}
      >
        {fullName}
      </h1>

      <p
        className={clsx("text-lg", job ? "text-primary-700" : "text-gray-200")}
      >
        {job || "Job Title"}
      </p>

      <div className="grid grid-cols-2 gap-2">
        <ContactItem icon={<EmailIcon />} value={email} placeholder="Email" />

        <ContactItem
          icon={<LocationIcon />}
          value={location}
          placeholder="Location"
        />

        <ContactItem icon={<PhoneIcon />} value={phone} placeholder="Phone" />

        <div className="col-start-1 col-span-full">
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
