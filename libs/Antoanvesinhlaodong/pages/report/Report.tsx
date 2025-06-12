"use client";
import Content from "@libs/Antoanvesinhlaodong/components/Report/Content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/Report/Header/Header";
import { Box } from "@mui/material";
import React from "react";
import { boxSx } from "../role/Role";

const Report = () => {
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
