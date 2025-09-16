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
    debugger;
    if (bio) {
      saveBio(bio);
    }
  }, [bio]);

  return (
    <BioContext.Provider value={{ bio, setBio }}>
      {children}
    </BioContext.Provider>
  );
}

export function useBio() {
  const ctx = useContext(BioContext);
  if (!ctx) throw new Error("useBio must be used inside BioProvider");
  return ctx;
}
