"use client";
import { Box, Typography } from "@mui/material";
import React from "react";

const Header = () => {
  const boxHeaderSxOut = {
    width: "98%",
    overflow: "hidden",
    backgroundColor: "var(--text-primary)",
    borderRadius: "8px",
    boxShadow: "0px 4px 4px rgba(0, 0, 0, 0.25)",
    p: 2,
    display: "flex",
    justifyContent: "space-between",
    alignItems: "center",
    mb: 2,
    flexWrap: "wrap",
  };

  const typographyHeaderSx = {
    fontSize: "18px",
    fontWeight: "bold",
    lineHeight: "28px",
    color: "#212B36",
    whiteSpace: "nowrap",
    overflow: "hidden",
    textOverflow: "ellipsis",
    display: "flex",
    alignItems: "center",
    justifyContent: "center",
    mb: 2,
    marginLeft: 2,
  };
  return (
    <Box sx={boxHeaderSxOut}>
      <Typography sx={typographyHeaderSx}>Danh sách quyền</Typography>
    </Box>
  );
};

export default Header;
