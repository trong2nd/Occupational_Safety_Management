"use client";

import React, { useState } from "react";
import { boxSx } from "../role/Role";
import { Box } from "@mui/material";
import Header from "@libs/Antoanvesinhlaodong/components/Report/Header/Header";
import Content from "@libs/Antoanvesinhlaodong/components/Report/Content/Content";
import { ReportModel } from "@libs/shared/core/models/fake/report/report.model";

const Report = () => {
  const [reports, setReports] = useState<ReportModel[]>([]);
  const [page, setPage] = useState<number>(0);
  const [refreshFlag, setRefreshFlag] = useState(false);

  console.log(reports, setReports);
  console.log(page, setPage);
  console.log(refreshFlag, setRefreshFlag);

  return (
    <>
      <Box sx={boxSx}>
        <Header onCreateSuccess={() => {}} />
        <Content />
      </Box>
    </>
  );
};

export default Report;
