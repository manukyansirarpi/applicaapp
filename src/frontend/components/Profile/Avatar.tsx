import { useState, useEffect } from "react";
import Image from "next/image";

import AvatarIcon from "./AvatarIcon";
import { useProfile } from "../../providers/ProfileProvider";

export default function Avatar() {
  const { profile, setProfile } = useProfile();
  const [image, setImage] = useState<File>();

  const url = image ? URL.createObjectURL(image) : profile.photo;

  // Cleanup object URL when component unmounts or image changes
  // useEffect(() => {
  //   return () => {
  //     if (image) {
  //       URL.revokeObjectURL(URL.createObjectURL(image));
  //     }
  //   };
  // }, [image]);

  return (
    <div className="flex items-center gap-6">
      <label
        htmlFor="avatar"
        className="group cursor-pointer transition-all duration-200 hover:scale-105 rounded-full"
      >
        <div className="relative">
          {url ? (
            <Image
              src={url}
              alt="Profile preview"
              width={96}
              height={96}
              className="size-20 sm:size-24 rounded-full object-cover"
            />
          ) : (
            <AvatarIcon />
          )}
        </div>
        <input
          id="avatar"
          type="file"
          name="file-upload"
          accept="image/*"
          onChange={async (e) => {
            const file = e.target.files?.[0];
            if (file) {
              setImage(file);
              const reader = new FileReader();
              reader.onload = (event) => {
                const base64 = event.target?.result as string;
                setProfile((prev) => ({ ...prev, photo: base64 }));
              };
              reader.readAsDataURL(file);
            } else {
              setImage(undefined);
              setProfile((prev) => ({ ...prev, photo: "" }));
            }
          }}
          className="sr-only"
          aria-label="Upload profile photo"
        />
      </label>
      <div className="space-y-1">
        <div className="text-label font-medium text-gray-900">
          Profile Photo
        </div>
        <div className="text-meta text-gray-600">
          Upload a professional photo (optional)
        </div>
        <div className="text-caption text-gray-500">
          Recommended: 400x400px, JPG or PNG
        </div>
      </div>
    </div>
  );
}
