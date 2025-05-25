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
import React from "react";

const AdminBar = () => {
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
        <ListItemText primary="System " />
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
            <ListItemText primary="Cơ quan đơn vị" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 4 }}>
            <ListItemIcon sx={{ color: "white" }}>
              <Security />
            </ListItemIcon>
            <ListItemText primary="Permission" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 4 }}>
            <ListItemIcon sx={{ color: "white" }}>
              <People />
            </ListItemIcon>
            <ListItemText primary="Role" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 4 }}>
            <ListItemIcon sx={{ color: "white" }}>
              <AccountCircle />
            </ListItemIcon>
            <ListItemText primary="User" />
          </ListItemButton>
          <ListItemButton sx={{ pl: 4 }}>
            <ListItemIcon sx={{ color: "white" }}>
              <Report />
            </ListItemIcon>
            <ListItemText primary="Report configuration" />
          </ListItemButton>
        </List>
      </Collapse>
    </List>
  );
};

export default AdminBar;
