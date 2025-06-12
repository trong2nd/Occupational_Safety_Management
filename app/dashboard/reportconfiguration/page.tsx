"use client";

import ReportConfig from "@libs/Antoanvesinhlaodong/pages/reportconfig/ReportConfig";
import useProtectPage from "@libs/core/hooks/useProtectPage";
import React from "react";

const ReportConfigPage = () => {
  useProtectPage();
  return <ReportConfig />;
};

export default ReportConfigPage;
