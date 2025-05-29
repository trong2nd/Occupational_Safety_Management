"use client";
import Permission from "@libs/Antoanvesinhlaodong/pages/permission/Permission";
import useProtectPage from "@libs/core/hooks/useProtectPage";
import React from "react";

const PermissionPage = () => {
  useProtectPage();
  return <Permission />;
};

export default PermissionPage;
