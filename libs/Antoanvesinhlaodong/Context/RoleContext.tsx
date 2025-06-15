"use client";
import { createContext, useState, Dispatch, SetStateAction } from "react";

import { RoleModel } from "@libs/shared/core/models/role/role.model";

const RoleContext = createContext<{
  role: RoleModel;
  setRole: Dispatch<SetStateAction<RoleModel>>;
} | null>(null);

export default RoleContext;

export const RoleProvider: React.FC<{ children: React.ReactNode }> = ({
  children,
}) => {
  const [role, setRole] = useState<RoleModel>({} as RoleModel);

  return (
    <RoleContext.Provider value={{ role, setRole }}>
      {children}
    </RoleContext.Provider>
  );
};
