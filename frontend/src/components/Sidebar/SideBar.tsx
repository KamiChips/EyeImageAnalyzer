import {CssBaseline, Toolbar, IconButton, Typography, Divider } from "@mui/material";
import { AppBar, Drawer } from "./sidebarStyles";
import { SidebarHeader } from "./SidebarHeader";
import { SidebarMenu } from "./SidebarMenu";
import { SidebarFooter } from "./SidebarFooter";
import { menuConfig } from "../../config/menuConfig";
import { useState } from "react";
import { useAuth } from "../../hooks/useAuth";
import { useLocation, useNavigate } from "react-router-dom";
import logoDeepOptics from "../../assets/logoDeepOptics.png";

export const Sidebar = () => {
  const [open, setOpen] = useState(false);
  const { roles, logout } = useAuth(); // ← Cambiar de 'role' a 'roles'
  const navigate = useNavigate();
  const userRole = roles && roles.length > 0 ? roles[0] : null;
  const items = userRole ? menuConfig[userRole] || [] : [];
  
  const location = useLocation();
  const currentTitle = items.find(item => item.path === location.pathname);

  const handleLogout = () => {
    logout();
    navigate('/');
  }

  return (
    <>
      <CssBaseline />
      <AppBar position="fixed" open={open}>
        <Toolbar>
          <IconButton
            color="inherit"
            onClick={() => setOpen(true)}
            sx={{ml:-2.5, mr: 1, display: open ? "none" : "flex" }}
          >
            <img src={logoDeepOptics} alt="DeepOpticsLogo" style={{ width: 40, height: 40 }} />
          </IconButton>

          <Typography variant="h6">{currentTitle?.label || ""}</Typography>
        </Toolbar>
      </AppBar>

      <Drawer variant="permanent" open={open}>
        <SidebarHeader open={open} onClose={() => setOpen(false)} />
          <Divider />

        <SidebarMenu open={open} items={items} />

        <SidebarFooter open={open} onLogout={handleLogout} />
      </Drawer>
    </>
  );
};