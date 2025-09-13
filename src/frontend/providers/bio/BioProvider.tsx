import { createContext, ReactNode, useContext, useState } from "react";

type BioContextTypes = {
  bio: string;
  setBio: React.Dispatch<React.SetStateAction<string>>;
};

const BioContext = createContext<BioContextTypes | undefined>(undefined);

export default function BioProvider({ children }: { children: ReactNode }) {
  const [bio, setBio] = useState<string>("");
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
