"use client";
import Sidebar from "@libs/components/Sidebar/Sidebar";

import React from "react";
import { NotificationDialogProvider } from "@libs/Antoanvesinhlaodong/Context/ReportDialogContext";
export default function DashboardLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  // useProtectPage();
  return (
    <NotificationDialogProvider>
      <div className="flex justify-between items-start">
        <Sidebar />
        {children}
      </div>
    </NotificationDialogProvider>
  );
}
