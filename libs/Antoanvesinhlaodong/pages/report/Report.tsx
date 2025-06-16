"use client";
import Content from "@libs/Antoanvesinhlaodong/components/Report/Content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/Report/Header/Header";
import { Box } from "@mui/material";
import React, { useEffect, useState } from "react";
import { boxSx } from "../role/Role";

const Report = () => {
  const [year, setYear] = useState<Date>(new Date());

  useEffect(() => {}, [year]);
  return (
    <>
      <Box sx={boxSx}>
        <Header year={year} setYear={setYear} />
        <Content year={year} />
      </Box>
    </>
  );
};

export default Report;
