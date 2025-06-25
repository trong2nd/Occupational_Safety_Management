"use client";
import Content from "@libs/Antoanvesinhlaodong/components/Report/Content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/Report/Header/Header";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { boxSx } from "../role/Role";
import { NextPage } from "next";
import { useNotificationDialog } from "@libs/Antoanvesinhlaodong/Context/ReportDialogContext";
import NotificationDialog from "@libs/Antoanvesinhlaodong/components/Dialog/NotificationDialog";

const Report: NextPage = () => {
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

export default Report;
