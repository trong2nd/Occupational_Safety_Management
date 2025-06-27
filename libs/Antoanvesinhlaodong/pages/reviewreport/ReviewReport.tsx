"use client";
import NotificationDialog from "@libs/Antoanvesinhlaodong/components/Dialog/NotificationDialog";
import Content from "@libs/Antoanvesinhlaodong/components/ReviewReport/Content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/ReviewReport/Header/Header";

import { useNotificationDialog } from "@libs/Antoanvesinhlaodong/Context/ReportDialogContext";
import { Box } from "@mui/material";
import { NextPage } from "next";
import React, { useEffect, useState } from "react";

export const boxSx = {
  borderRadius: 2, // Fixed typo: borderradius -> borderRadius
  width: "100%", // Use full viewport width
  maxWidth: "100vw", // Prevent exceeding viewport
  margin: "0 auto", // Center the container
  height: "100vh",
  display: "flex",
  flexDirection: "column",
  justifyContent: "space-between",
  overflowX: "hidden", // Prevent horizontal overflow
  boxSizing: "border-box", // Include padding/border in width
  padding: "0 16px", // Add padding for better spacing
};

const ReviewReport: NextPage = () => {
  const [year, setYear] = useState<Date>(new Date());
  const { notiProps } = useNotificationDialog();

  const notiPropsWithDefaultType = {
    onClose: () => notiProps.onClose(),
    type: notiProps.type ?? "success",
    caseType: notiProps.caseType ?? "Create_Success",
    message: notiProps.message ?? "Có lỗi xảy ra ",
    open: notiProps.open,
  };

  useEffect(() => {
    localStorage.removeItem("reportData");
    const yearFromStorage = localStorage.getItem("year");

    if (yearFromStorage && yearFromStorage !== "null") {
      const parsedYear = JSON.parse(yearFromStorage);
      setYear(new Date(`${parsedYear}-01-01T00:00:00`));
    }
  }, []);

  useEffect(() => {
    // localStorage.setItem("year", JSON.stringify(year));
  }, [year]);
  return (
    <>
      <Box sx={boxSx}>
        <Header year={year} setYear={setYear} />
        <Content year={year} />
      </Box>
      <NotificationDialog {...notiPropsWithDefaultType} />
    </>
  );
};

export default ReviewReport;
