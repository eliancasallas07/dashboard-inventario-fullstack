import React from "react";
import {
  Box,
  CssBaseline,
  Drawer,
  List,
  ListItemButton,
  ListItemText,
  Toolbar,
  AppBar,
  Typography,
  Button,
} from "@mui/material";
import { Link, useNavigate } from "react-router-dom";

const drawerWidth = 220;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const navigate = useNavigate();

  // Cierra sesion de la pestaña actual y redirige al login.
  const handleLogout = () => {
    sessionStorage.removeItem("token");
    sessionStorage.removeItem("user");
    navigate("/login");
  };

  // Determina si el menu debe mostrar opciones exclusivas para ADMIN.
  let isAdmin = false;
  try {
    const userRaw = sessionStorage.getItem("user");
    const user = userRaw ? JSON.parse(userRaw) : null;
    isAdmin = user?.role === "ADMIN";
  } catch {
    isAdmin = false;
  }

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar position="fixed" sx={{ zIndex: 1201 }}>
        <Toolbar>
          <Typography variant="h6" noWrap component="div">
            Dashboard Inventario
          </Typography>
          <Button color="inherit" onClick={handleLogout} sx={{ ml: "auto" }}>
            Logout
          </Button>
        </Toolbar>
      </AppBar>
      <Drawer
        variant="permanent"
        sx={{
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
          },
        }}
      >
        <Toolbar />
        <Box sx={{ overflow: "auto" }}>
          <List>
            <ListItemButton component={Link} to="/dashboard">
              <ListItemText primary="Dashboard" />
            </ListItemButton>
            <ListItemButton component={Link} to="/productos">
              <ListItemText primary="Productos" />
            </ListItemButton>
            {isAdmin && (
              <ListItemButton component={Link} to="/usuarios">
                <ListItemText primary="Usuarios" />
              </ListItemButton>
            )}
          </List>
        </Box>
      </Drawer>
      <Box component="main" sx={{ flexGrow: 1, p: 3, ml: `${drawerWidth}px` }}>
        <Toolbar />
        {children}
      </Box>
    </Box>
  );
};

export default Layout;
