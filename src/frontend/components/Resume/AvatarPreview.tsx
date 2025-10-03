"use client";

import { useAvatar } from "@/frontend/providers/AvatarProvider";
import Image from "next/image";

export default function AvatarPreview() {
  const { photo } = useAvatar();

  return (
    <div className="flex-shrink-0">
      {photo && (
        <Image
          src={photo}
          alt={`profile photo`}
          width={100}
          height={100}
          className="rounded-full object-cover w-30 h-30"
        />
      )}
    </div>
  );
}
