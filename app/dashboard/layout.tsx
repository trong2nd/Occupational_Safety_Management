"use client";
import Sidebar from "@libs/components/Sidebar/Sidebar";
import useProtectPage from "@libs/core/hooks/useProtectPage";
import React from "react";
import { AuthProvider } from "@libs/Antoanvesinhlaodong/Context/AuthContext";

export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  useProtectPage();
  return (
    <div className="flex justify-between items-start">
      <AuthProvider>
        <Sidebar />
        {children}
      </AuthProvider>
    </div>
  );
}
