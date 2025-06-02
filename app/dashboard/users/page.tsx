"use client";
import React from "react";

import useProtectPage from "@libs/core/hooks/useProtectPage";
import User from "@libs/Antoanvesinhlaodong/pages/user/User";

const UserPage = () => {
  useProtectPage();
  return <User />;
};

export default UserPage;
