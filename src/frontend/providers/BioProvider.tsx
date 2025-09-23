import {
  createContext,
  ReactNode,
  useContext,
  useEffect,
  useState,
} from "react";
import { getBio, saveBio } from "../idb/idb";

type BioContextTypes = {
  bio: string;
  setBio: React.Dispatch<React.SetStateAction<string>>;
  resetBio: () => void;
};

const BioContext = createContext<BioContextTypes | undefined>(undefined);

export default function BioProvider({ children }: { children: ReactNode }) {
  const [bio, setBio] = useState<string>("");

  useEffect(() => {
    const getData = async () => {
      const bioData = await getBio();
      if (bioData) setBio(bioData);
    };

    getData();
  }, []);

  useEffect(() => {
    if (bio) {
      saveBio(bio);
    }
  }, [bio]);

  const resetBio = () => {
    setBio("");
  };

  return (
    <BioContext.Provider value={{ bio, setBio, resetBio }}>
      {children}
    </BioContext.Provider>
  );
}

export function useBio() {
  const ctx = useContext(BioContext);
  if (!ctx) throw new Error("useBio must be used inside BioProvider");
  return ctx;
}
