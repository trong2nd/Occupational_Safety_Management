"use client";

import React from "react";
import Image from "next/image";
import LogoCNXH from "@images/logo_CHXHCNVN.png";

import {
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Collapse,
  Typography,
  Box,
  Divider,
} from "@mui/material";
import {
  ExpandLess,
  ExpandMore,
  Settings,
  Business,
  Security,
  People,
  AccountCircle,
  Report,
  Menu,
} from "@mui/icons-material";

export default function Sidebar() {
  const [open, setOpen] = React.useState(true);

  const toggleSubMenu = () => {
    setOpen(!open);
  };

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
        <Image
          src={LogoCNXH}
          alt="Logo"
          width={40}
        />
        <Typography fontSize={14} fontWeight="bold" sx ={{display: "flex", flexDirection: "column", alignItems: "center"}}>
        <span  className="text-white flex items-center">
            Ủy ban nhân dân thành phố
        </span>

        <span>
            Hồ Chí Minh
        </span>
        </Typography>
        <Menu sx={{width: "24px", height: "24px"} }/>
      </Box>

      <Divider sx={{ bgcolor: "rgba(255,255,255,0.2)" }} />

      <List component="nav">
        <ListItemButton onClick={toggleSubMenu}>
          <ListItemIcon sx={{ color: "white" }}>
            <Settings />
          </ListItemIcon>
          <ListItemText primary="Hệ thống" />
          {open ? <ExpandLess /> : <ExpandMore />}
        </ListItemButton>

        <Collapse in={open} timeout="auto" unmountOnExit>
          <List component="div" disablePadding>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon sx={{ color: "white" }}>
                <Business />
              </ListItemIcon>
              <ListItemText primary="Quản lý Doanh nghiệp" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon sx={{ color: "white" }}>
                <Security />
              </ListItemIcon>
              <ListItemText primary="Phân quyền" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon sx={{ color: "white" }}>
                <People />
              </ListItemIcon>
              <ListItemText primary="Vai trò" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon sx={{ color: "white" }}>
                <AccountCircle />
              </ListItemIcon>
              <ListItemText primary="Tài khoản" />
            </ListItemButton>
            <ListItemButton sx={{ pl: 4 }}>
              <ListItemIcon sx={{ color: "white" }}>
                <Report />
              </ListItemIcon>
              <ListItemText primary="Báo cáo ATVSLĐ" />
            </ListItemButton>
          </List>
        </Collapse>
      </List>
    </Drawer>
  );
}
