"use client";

import { ReactNode } from "react";
import BioProvider from "./BioProvider";
import ProfileProvider from "./ProfileProvider";

interface ClientProvidersProps {
  children: ReactNode;
}

export default function ClientProviders({ children }: ClientProvidersProps) {
  return (
    <ProfileProvider>
      <BioProvider>{children}</BioProvider>
    </ProfileProvider>
  );
}
