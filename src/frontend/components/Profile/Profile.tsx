"use client";

import Avatar from "./Avatar";
import ProfileForm from "./ProfileForm";

export default function Profile() {
  return (
    <div className="space-y-6">
      <Avatar />
      <ProfileForm />
    </div>
  );
}
