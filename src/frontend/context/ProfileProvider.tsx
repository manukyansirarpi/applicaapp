import { createContext, useContext, useState, type ReactNode } from "react";
import { ProfileType } from "../types/ProfileTypes";

export type ProfileContextType = {
  profile: ProfileType;
  setProfile: React.Dispatch<React.SetStateAction<ProfileType>>;
};

export const initialState = {
  photo: "",
  firstName: "Sirarpi",
  lastName: "Manukyan",
  job: "Senior Software Engineer",
  email: "manukyansirarpi@gmail.com",
  phone: "_374 95 448174 ",
  location: "Yerevan, Armenia",
  linkedin: "https://www.linkedin.com/in/sirarpi-manukyan/",
  website: "https://www.applicaapp.com/",
  github: "https://github.com/manukyansirarpi",
};

export const ProfileContext = createContext<ProfileContextType | undefined>(
  undefined
);

export default function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileType>(initialState);
  return (
    <ProfileContext.Provider value={{ profile, setProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used inside ProfileProvider");
  return ctx;
}
