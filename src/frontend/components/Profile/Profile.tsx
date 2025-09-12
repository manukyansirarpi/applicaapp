"use client";

import ProfileProvider from "@/frontend/context/ProfileProvider";
import ProfileUpdate from "./ProfileUpdate";
import ProfilePreview from "./ProfilePreview";

export default function Profile({ mode }: { mode: "preview" | "edit" }) {
  return (
    <ProfileProvider>
      {mode == "edit" && <ProfileUpdate />}
      {mode == "preview" && <ProfilePreview />}
    </ProfileProvider>
  );
}
