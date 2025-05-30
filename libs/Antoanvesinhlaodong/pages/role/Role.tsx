"use client";
import Content from "@libs/Antoanvesinhlaodong/components/Roles/content/Content";
import Header from "@libs/Antoanvesinhlaodong/components/Roles/Header/Header";
import { Box } from "@mui/material";
import React from "react";

const Role = () => {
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

export default Role;
