"use client";
import React from "react";

import useProtectPage from "@libs/core/hooks/useProtectPage";
import Role from "@libs/Antoanvesinhlaodong/pages/role/Role";

const RolePage = () => {
  useProtectPage();
  return <Role />;
};

export default RolePage;
