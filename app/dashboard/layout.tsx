"use client";
import Sidebar from "@libs/components/Sidebar/Sidebar";
// import useProtectPage from "@libs/core/hooks/useProtectPage";
import React from "react";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // useProtectPage();
  return (
    <div className="flex justify-between items-start">
      <Sidebar />
      {children}
    </div>
  );
}
