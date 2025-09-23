import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { ProfileType } from "../types/ProfileTypes";
import { getProfile, saveProfile } from "../idb/idb";

export type ProfileContextType = {
  profile: ProfileType;
  setProfile: React.Dispatch<React.SetStateAction<ProfileType>>;
  resetProfile: () => void;
};

export const initialState = {
  photo: "",
  firstName: "",
  lastName: "",
  job: "",
  email: "",
  phone: "",
  location: "",
  linkedin: "",
  website: "",
  github: "",
};

const ProfileContext = createContext<ProfileContextType | undefined>(undefined);

export default function ProfileProvider({ children }: { children: ReactNode }) {
  const [profile, setProfile] = useState<ProfileType>(initialState);

  useEffect(() => {
    const getData = async () => {
      const profileData = await getProfile();
      if (profileData) setProfile(profileData);
    };

    getData();
  }, []);

  useEffect(() => {
    if (profile !== initialState) {
      saveProfile(profile);
    }
  }, [profile]);

  const resetProfile = () => {
    setProfile(initialState);
  };

  return (
    <ProfileContext.Provider value={{ profile, setProfile, resetProfile }}>
      {children}
    </ProfileContext.Provider>
  );
}

export function useProfile() {
  const ctx = useContext(ProfileContext);
  if (!ctx) throw new Error("useProfile must be used inside ProfileProvider");
  return ctx;
}
