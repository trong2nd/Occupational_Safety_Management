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
  Visibility,
} from "@mui/icons-material";
import PermDataSettingIcon from "@mui/icons-material/PermDataSetting";
import { useRouter, usePathname } from "next/navigation";
import { RoleType } from "@libs/shared/core/enums/role-type.enum";
import { UserType } from "@libs/shared/core/enums/user-type.enum";

import { useAuth } from "@libs/Antoanvesinhlaodong/Context/AuthContext";
import LoadingScreen from "../Dialog/LoadingScreen";

type MenuItem = {
  label: string;
  icon: React.ReactNode;
  path: string;
  permissions: RoleType[];
  typeVisible?: UserType[];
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
    typeVisible: [UserType.ADMIN],
  },
  {
    label: "Phân quyền",
    icon: <Security />,
    path: "/dashboard/permission",
    permissions: [],
    typeVisible: [UserType.ADMIN],
  },
  {
    label: "Vai trò",
    icon: <People />,
    path: "/dashboard/roles",
    permissions: [
      RoleType.ADMIN_G_ROLE_VIEW,
      RoleType.ADMIN_G_ROLE_CREATE,
      RoleType.ADMIN_G_ROLE_UPDATE,
      RoleType.ADMIN_G_ROLE_DELETE,
    ],
    typeVisible: [UserType.ADMIN],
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
    typeVisible: [UserType.ADMIN],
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
    typeVisible: [UserType.ADMIN],
  },
  {
    label: "Báo cáo ATVSLĐ",
    icon: <Report />,
    path: "/dashboard/reports",
    permissions: [],
    typeVisible: [UserType.BUSINESS],
  },
  {
    label: "Danh sách báo cáo ",
    icon: <Visibility />,
    path: "/dashboard/reviewreport",
    permissions: [RoleType.ADMIN_G_REPORT_UPDATE],
    typeVisible: [UserType.ADMIN],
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

  const { user, isLoading } = useAuth();

  if (isLoading) {
    return <LoadingScreen isLoading={isLoading} />;
  }

  const userPermissions: string[] =
    user?.role?.subPermissions?.map((p) => p.code) ?? [];

  const visibleMenuItems = allMenuItems.filter((item) => {
    const hasRolePermission = hasPermission(item.permissions, userPermissions);

    const typeAllowed = item.typeVisible
      ? item.typeVisible.includes(user?.type as UserType)
      : true;

    return hasRolePermission && typeAllowed;
  });

  const toggleSubMenu = () => setOpen(!open);

  if (!user && !isLoading) {
    return null;
  }

  return (
    <LoadingScreen isLoading={isLoading}>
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
              const isActive =
                pathname === item.path || pathname.startsWith(`${item.path}/`);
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
                  <ListItemIcon sx={{ color: "white" }}>
                    {item.icon}
                  </ListItemIcon>
                  <ListItemText primary={item.label} />
                </ListItemButton>
              );
            })}
          </List>
        </Collapse>
      </List>
    </LoadingScreen>
  );
};

export default Departmentbar;
