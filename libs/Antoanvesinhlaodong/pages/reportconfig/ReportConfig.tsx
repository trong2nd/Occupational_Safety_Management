"use client";

import React, { useState } from "react";
import { boxSx } from "../role/Role";
import { Box } from "@mui/material";
import Header from "@libs/Antoanvesinhlaodong/components/ReportConfig/Header/Header";
import Content from "@libs/Antoanvesinhlaodong/components/ReportConfig/Content/Content";
import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import LoadingScreen from "@libs/Antoanvesinhlaodong/components/Dialog/LoadingScreen";
const ReportConfig = () => {
  const [refreshFlag, setRefreshFlag] = useState(false);

  const { isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen isLoading={isLoading} />;
  }

  return (
    <>
      <Box sx={boxSx}>
        <Header
          onCreateSuccess={() => {
            setRefreshFlag((f) => !f);
          }}
        />
        <Content refreshFlag={refreshFlag} setRefreshFlag={setRefreshFlag} />
      </Box>
    </>
  );
};

export default ReportConfig;
