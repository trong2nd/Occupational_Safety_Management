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

  useEffect(() => {}, [year]);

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
