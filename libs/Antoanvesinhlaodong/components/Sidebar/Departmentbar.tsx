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
const Departmentbar = () => {
  const [open, setOpen] = React.useState(true);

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
          <ListItemButton
            sx={{ backgroundColor: "var(--color-primary)", pl: 4 }}
          >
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
  );
};

export default Departmentbar;
