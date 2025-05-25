"use client";

import React from "react";
import Image from "next/image";
import LogoCNXH from "@images/logo_CHXHCNVN.png";

import { Drawer, Typography, Box, Divider } from "@mui/material";
import { Menu } from "@mui/icons-material";
import Departmentbar from "@libs/components/Sidebar/Departmentbar";

export default function Topbar() {
  return (
    <Drawer
      variant="permanent"
      anchor="left"
      sx={{
        width: 283,
        flexShrink: 0,
        "& .MuiDrawer-paper": {
          boxSizing: "border-box",
          backgroundColor: "var(--secondary)",
          color: "white",
        },
      }}
    >
      <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
        <Image src={LogoCNXH} alt="Logo" width={40} />
        <Typography
          fontSize={14}
          fontWeight="bold"
          sx={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
          }}
        >
          <span className="text-white flex items-center">
            Ủy ban nhân dân thành phố
          </span>

          <span>Hồ Chí Minh</span>
        </Typography>
        <Menu sx={{ width: "24px", height: "24px" }} />
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

      <Departmentbar />
    </Drawer>
  );
}
