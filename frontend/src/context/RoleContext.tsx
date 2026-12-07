import React, { createContext, useContext, useState } from "react";

export type UserRole = "farmer" | "buyer";

interface RoleContextValue {
  role: UserRole;
  setRole: (role: UserRole) => void;
  toggleRole: () => void;
}

const RoleContext = createContext<RoleContextValue | undefined>(undefined);

/**
 * Shared frontend role provider so Farmer and Buyer navigation bars
 * stay synchronized across all Agro screens.
 */
export function RoleProvider({
  initialRole = "farmer",
  children,
}: {
  initialRole?: UserRole;
  children: React.ReactNode;
}) {
  const [role, setRole] = useState<UserRole>(initialRole);

  const toggleRole = () => {
    setRole((prev) => (prev === "farmer" ? "buyer" : "farmer"));
  };

  return (
    <RoleContext.Provider value={{ role, setRole, toggleRole }}>
      {children}
    </RoleContext.Provider>
  );
}

/**
 * Reads the active UserRole ("farmer" | "buyer") and role setters.
 */
export function useUserRole(): RoleContextValue {
  const ctx = useContext(RoleContext);
  if (!ctx) {
    return {
      role: "farmer",
      setRole: () => {},
      toggleRole: () => {},
    };
  }
  return ctx;
}
