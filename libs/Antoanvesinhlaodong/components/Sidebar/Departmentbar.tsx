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
import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";

type MenuItem = {
  label: string;
  icon: React.ReactNode;
  path: string;
  permissions: RoleType[];
};

const allMenuItems: MenuItem[] = [
  {
    label: "Quản lý Doanh nghiệp",
    icon: <Business />,
    path: "/dashboard/departments",
    permissions: [
      RoleType.ADMIN_G_DEPARTMENT_VIEW,
      RoleType.ADMIN_G_DEPARTMENT_CREATE,
      RoleType.ADMIN_G_DEPARTMENT_UPDATE,
      RoleType.ADMIN_G_DEPARTMENT_DELETE,
    ],
  },
  {
    label: "Phân quyền",
    icon: <Security />,
    path: "/dashboard/permission",
    permissions: [], // Không giới hạn quyền
  },
  {
    label: "Vai trò",
    icon: <People />,
    path: "/dashboard/roles",
    permissions: [
      RoleType.ADMIN_C_ROLE_VIEW,
      RoleType.ADMIN_C_ROLE_CREATE,
      RoleType.ADMIN_C_ROLE_UPDATE,
      RoleType.ADMIN_C_ROLE_DELETE,
    ],
  },
  {
    label: "Tài khoản",
    icon: <AccountCircle />,
    path: "/dashboard/users",
    permissions: [
      RoleType.ADMIN_G_USER_VIEW,
      RoleType.ADMIN_G_USER_CREATE,
      RoleType.ADMIN_G_USER_UPDATE,
      RoleType.ADMIN_G_USER_DELETE,
    ],
  },
  {
    label: "Cấu hình báo cáo",
    icon: <PermDataSettingIcon />,
    path: "/dashboard/reportconfiguration",
    permissions: [
      RoleType.ADMIN_G_REPORT_VIEW,
      RoleType.ADMIN_G_REPORT_CREATE,
      RoleType.ADMIN_G_REPORT_UPDATE,
    ],
  },
  {
    label: "Báo cáo ATVSLĐ",
    icon: <Report />,
    path: "/dashboard/reports",
    permissions: [RoleType.ADMIN_G_REPORT_VIEW],
  },
];

// Hàm kiểm tra xem user có bất kỳ quyền nào phù hợp không
const hasPermission = (required: RoleType[], userPerms: string[]): boolean => {
  if (required.length === 0) return true;
  return required.some((r) => userPerms.includes(r));
};

const Departmentbar = () => {
  const [open, setOpen] = React.useState(true);
  const router = useRouter();
  const pathname = usePathname();
  const { user } = useAuth();

  const userPermissions: string[] =
    user?.role?.subPermissions?.map((p) => p.code) ?? [];

  const visibleMenuItems = allMenuItems.filter((item) =>
    hasPermission(item.permissions, userPermissions)
  );

  const toggleSubMenu = () => setOpen(!open);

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
          {visibleMenuItems.map((item) => {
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
