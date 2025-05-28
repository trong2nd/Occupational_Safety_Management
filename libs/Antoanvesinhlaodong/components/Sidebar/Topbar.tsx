"use client";

import React from "react";
import Image from "next/image";
import LogoCNXH from "@images/logo_CHXHCNVN.png";

import { Drawer, Typography, Box, Divider } from "@mui/material";
import { Menu } from "@mui/icons-material";
import Departmentbar from "@libs/components/Sidebar/Departmentbar";
import ArrowForwardIosIcon from "@mui/icons-material/ArrowForwardIos";

export default function Topbar() {
  // const [role, setRole] = React.useState("user");
  const boxInfoSx = {
    display: "flex",
    alignItems: "center",
    justifyContent: "space-around",
    gap: 1,
    borderTop: "1px solid #ccc",
    borderBottom: "1px solid #ccc",
    padding: "10px 0",
  };

  const drawerSx = {
    width: 290,
    flexShrink: 0,
    "& .MuiDrawer-paper": {
      boxSizing: "border-box",
      backgroundColor: "var(--secondary)",
      color: "white",
    },
  };

  const typographySx = {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
  };

  return (
    <Drawer variant="permanent" anchor="left" sx={drawerSx}>
      <Box sx={{ p: 2, display: "flex", alignItems: "center", gap: 1 }}>
        <Image src={LogoCNXH} alt="Logo" width={40} />
        <Typography fontSize={14} fontWeight="bold" sx={typographySx}>
          <span className="text-white flex items-center">
            Ủy ban nhân dân thành phố
          </span>

          <span>Hồ Chí Minh</span>
        </Typography>
        <Menu sx={{ width: "24px", height: "24px" }} />
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

      <Box sx={{ flexGrow: 1 }}>{<Departmentbar />}</Box>

      {/* Info */}
      <Box sx={boxInfoSx}>
        <Image src={LogoCNXH} alt="Logo" width={40} height={40} />
        <Typography fontSize={14} fontWeight="bold" sx={{ display: "flex" }}>
          Phan Thanh Tung
        </Typography>
        <ArrowForwardIosIcon />
      </Box>
    </Drawer>
  );
}
