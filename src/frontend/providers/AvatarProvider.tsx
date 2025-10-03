import {
  createContext,
  Dispatch,
  SetStateAction,
  useContext,
  useEffect,
  useState,
  type ReactNode,
} from "react";
import { getProfile, saveAvatar } from "../idb/idb";

export type AvatarContextType = {
  photo: string;
  setPhoto: Dispatch<SetStateAction<string>>;
  resetPhoto: () => void;
};

const AvatarContext = createContext<AvatarContextType | undefined>(undefined);

export default function AvatarProvider({ children }: { children: ReactNode }) {
  const [photo, setPhoto] = useState<string>("");

  useEffect(() => {
    const getData = async () => {
      const avatarData = await getProfile();
      if (avatarData) setPhoto(avatarData.photo);
    };

    getData();
  }, []);

  useEffect(() => {
    if (photo) {
      saveAvatar(photo);
    }
  }, [photo]);

  const resetPhoto = () => {
    setPhoto("");
  };

  return (
    <AvatarContext.Provider value={{ photo, setPhoto, resetPhoto }}>
      {children}
    </AvatarContext.Provider>
  );
}

export function useAvatar() {
  const ctx = useContext(AvatarContext);
  if (!ctx) throw new Error("useAvatar must be used inside AvatarProvider");
  return ctx;
}
