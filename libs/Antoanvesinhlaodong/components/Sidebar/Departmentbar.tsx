"use client";

import React from "react";
import {
  List,
  ListItemButton,
  ListItemText,
  ListItemIcon,
  Collapse,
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
} from "@mui/icons-material";
import PermDataSettingIcon from "@mui/icons-material/PermDataSetting";
import { useRouter, usePathname } from "next/navigation";

const menuItems = [
  {
    label: "Quản lý Doanh nghiệp",
    icon: <Business />,
    path: "/dashboard/department",
  },
  {
    label: "Quản lý Doanh nghiệp",
    icon: <Business />,
    path: "/dashboard/departments",
  },
  {
    label: "Phân quyền",
    icon: <Security />,
    path: "/dashboard/permission",
  },
  {
    label: "Vai trò",
    icon: <People />,
    path: "/dashboard/roles",
  },
  {
    label: "Tài khoản",
    icon: <AccountCircle />,
    path: "/dashboard/users",
  },
  {
    label: "Cấu hình báo cáo",
    icon: <PermDataSettingIcon />,
    path: "/dashboard/reportconfiguration",
  },
  {
    label: "Báo cáo ATVSLĐ",
    icon: <Report />,
    path: "/dashboard/reports",
  },
];

const Departmentbar = () => {
  const [open, setOpen] = React.useState(true);
  const router = useRouter();
  const pathname = usePathname();

  const toggleSubMenu = () => {
    setOpen(!open);
  };

  return (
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
          {menuItems.map((item) => {
            const isActive = pathname === item.path;

            return (
              <ListItemButton
                key={item.path}
                sx={{
                  pl: 4,
                  bgcolor: isActive ? "rgba(255,255,255,0.2)" : "inherit",
                  color: "white",
                  "&:hover": { bgcolor: "rgba(255,255,255,0.1)" },
                }}
                onClick={() => router.push(item.path)}
              >
                <ListItemIcon sx={{ color: "white" }}>{item.icon}</ListItemIcon>
                <ListItemText primary={item.label} />
              </ListItemButton>
            );
          })}
        </List>
      </Collapse>
    </List>
  );
};

export default Departmentbar;
