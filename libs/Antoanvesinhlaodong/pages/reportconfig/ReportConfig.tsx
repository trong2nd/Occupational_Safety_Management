"use client";

import React, { useState } from "react";
import { boxSx } from "../role/Role";
import { Box } from "@mui/material";
import Header from "@libs/Antoanvesinhlaodong/components/ReportConfig/Header/Header";
import Content from "@libs/Antoanvesinhlaodong/components/ReportConfig/Content/Content";
// import { ReportModel } from "@libs/shared/core/models/fake/reportconfig/report.model";

const ReportConfig = () => {
  const [refreshFlag, setRefreshFlag] = useState(false);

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
