import React, { createContext, useContext, useState } from "react";

export type UserRole = "farmer" | "buyer";

export interface ProfileMediaItem {
  uri?: string;
  presetColor?: string;
  presetLabel?: string;
}

interface RoleContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  toggleRole: () => void;
  profileMedia: ProfileMediaItem | null;
  setProfileMedia: (media: ProfileMediaItem | null) => void;
  backgroundMedia: ProfileMediaItem | null;
  setBackgroundMedia: (media: ProfileMediaItem | null) => void;
}

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

/**
 * Shared frontend role & profile media provider so Farmer/Buyer navigation
 * and profile/background images stay synchronized across screens.
 */
export function RoleProvider({
  initialRole = "farmer",
  children,
}: {
  initialRole?: UserRole;
  children: React.ReactNode;
}) {
  const [role, setRole] = useState<UserRole>(initialRole);
  const [profileMedia, setProfileMedia] = useState<ProfileMediaItem | null>(
    null
  );
  const [backgroundMedia, setBackgroundMedia] =
    useState<ProfileMediaItem | null>(null);

  const toggleRole = () => {
    setRole((prev) => (prev === "farmer" ? "buyer" : "farmer"));
  };

  return (
    <RoleContext.Provider
      value={{
        role,
        setRole,
        toggleRole,
        profileMedia,
        setProfileMedia,
        backgroundMedia,
        setBackgroundMedia,
      }}
    >
      {children}
    </RoleContext.Provider>
  );
}

/**
 * Reads the active UserRole ("farmer" | "buyer"), role setters, and profile media.
 */
export function useUserRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    return {
      role: "farmer",
      setRole: () => {},
      toggleRole: () => {},
      profileMedia: null,
      setProfileMedia: () => {},
      backgroundMedia: null,
      setBackgroundMedia: () => {},
    };
  }
  return ctx;
}
