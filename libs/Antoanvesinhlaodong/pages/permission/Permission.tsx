"use client";
import Content from "@libs/Antoanvesinhlaodong/components/Permission/content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/Permission/Header/Header";
import { Box } from "@mui/material";

import React from "react";

const Permission = () => {
  const boxSx = {
    width: "100%",
    height: "100vh",
    overflow: "auto",
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  return (
    <Box sx={boxSx}>
      <Header />
      <Content />
    </Box>
  );
};

export default Permission;
