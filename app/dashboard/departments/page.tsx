"use client";
import Department from "@libs/Antoanvesinhlaodong/pages/departments/Departments";
import useProtectPage from "@libs/core/hooks/useProtectPage";
import React from "react";

const DepartmentsPage = () => {
  useProtectPage();
  return <Department />;
};

export default DepartmentsPage;
