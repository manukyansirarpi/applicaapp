"use client";

import Image from "next/image";
import { ComponentProps, memo } from "react";

type AvatarPreviewProps = {
  photo: string;
  fullName: string;
};

const AvatarPreview = memo(function AvatarPreview({
  photo,
  fullName,
}: AvatarPreviewProps & ComponentProps<"div">) {
  return (
    <div className="flex-shrink-0">
      <Image
        src={photo}
        alt={`${fullName} profile photo`}
        width={100}
        height={100}
        className="rounded-full object-cover w-30 h-30"
      />
    </div>
  );
});

export default AvatarPreview;
