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
  IconButton,
  useMediaQuery,
  useTheme,
} from "@mui/material";
import MenuIcon from "@mui/icons-material/Menu";
import { Link, useLocation, useNavigate } from "react-router-dom";

const drawerWidth = 220;

const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const theme = useTheme();
  const isMobile = useMediaQuery(theme.breakpoints.down("md"));
  const location = useLocation();
  const navigate = useNavigate();
  const [mobileOpen, setMobileOpen] = React.useState(false);

  // Controla la apertura/cierre del menu lateral en pantallas moviles.
  const toggleMobileDrawer = () => {
    setMobileOpen((prev) => !prev);
  };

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

  // Contenido unico del menu para reutilizarlo en drawer movil y desktop.
  const drawerContent = (
    <>
      <Toolbar />
      <Box
        sx={{
          overflow: "auto",
          height: "100%",
          px: 1,
          py: 2,
          backgroundColor: "#eef1f5",
        }}
      >
        <Box
          sx={{
            display: "flex",
            alignItems: "center",
            gap: 1,
            px: 1,
            pb: 1.5,
            mb: 1,
            borderBottom: "1px solid #d7dde6",
          }}
        >
          <Box
            component="img"
            src="/favicon.svg"
            alt="Logo empresa"
            sx={{ width: 26, height: 26 }}
          />
          <Typography variant="subtitle2" sx={{ fontWeight: 700, color: "#2f6fb3" }}>
            Dashboard Inventario
          </Typography>
        </Box>
        <List>
          <ListItemButton
            component={Link}
            to="/dashboard"
            onClick={() => setMobileOpen(false)}
            selected={location.pathname === "/dashboard"}
            sx={{
              borderRadius: 2,
              mb: 1,
              color: "#1f2937",
              "&.Mui-selected": {
                backgroundColor: "#dbe4f0",
                fontWeight: 700,
              },
              "&.Mui-selected:hover": {
                backgroundColor: "#d1dceb",
              },
              "&:hover": {
                backgroundColor: "#e3e9f2",
              },
            }}
          >
            <ListItemText primary="Dashboard" />
          </ListItemButton>
          <ListItemButton
            component={Link}
            to="/productos"
            onClick={() => setMobileOpen(false)}
            selected={location.pathname === "/productos"}
            sx={{
              borderRadius: 2,
              mb: 1,
              color: "#1f2937",
              "&.Mui-selected": {
                backgroundColor: "#dbe4f0",
                fontWeight: 700,
              },
              "&.Mui-selected:hover": {
                backgroundColor: "#d1dceb",
              },
              "&:hover": {
                backgroundColor: "#e3e9f2",
              },
            }}
          >
            <ListItemText primary="Productos" />
          </ListItemButton>
          {isAdmin && (
            <ListItemButton
              component={Link}
              to="/usuarios"
              onClick={() => setMobileOpen(false)}
              selected={location.pathname === "/usuarios"}
              sx={{
                borderRadius: 2,
                mb: 1,
                color: "#1f2937",
                "&.Mui-selected": {
                  backgroundColor: "#dbe4f0",
                  fontWeight: 700,
                },
                "&.Mui-selected:hover": {
                  backgroundColor: "#d1dceb",
                },
                "&:hover": {
                  backgroundColor: "#e3e9f2",
                },
              }}
            >
              <ListItemText primary="Usuarios" />
            </ListItemButton>
          )}
        </List>
      </Box>
    </>
  );

  return (
    <Box sx={{ display: "flex" }}>
      <CssBaseline />
      <AppBar
        position="fixed"
        sx={{
          zIndex: (t) => t.zIndex.drawer + 1,
          backgroundColor: "#2f6fb3",
          width: isMobile ? "100%" : `calc(100% - ${drawerWidth}px)`,
          ml: isMobile ? 0 : `${drawerWidth}px`,
        }}
      >
        <Toolbar>
          <IconButton
            color="inherit"
            edge="start"
            onClick={toggleMobileDrawer}
            sx={{ mr: 2, display: { md: "none" } }}
            aria-label="abrir menu"
          >
            <MenuIcon />
          </IconButton>
          <Typography variant="h6" noWrap component="div">
            Dashboard Inventario
          </Typography>
          <Button
            color="inherit"
            onClick={handleLogout}
            sx={{
              ml: "auto",
              textTransform: "none",
              fontWeight: 700,
              px: 2,
              borderRadius: 2,
              border: "1px solid rgba(255,255,255,0.45)",
              backgroundColor: "rgba(255,255,255,0.1)",
              "&:hover": {
                backgroundColor: "rgba(255,255,255,0.2)",
                borderColor: "rgba(255,255,255,0.75)",
              },
            }}
          >
            Logout
          </Button>
        </Toolbar>
      </AppBar>

      {/* Drawer movil: se despliega sobre el contenido. */}
      <Drawer
        variant="temporary"
        open={mobileOpen}
        onClose={toggleMobileDrawer}
        ModalProps={{ keepMounted: true }}
        sx={{
          display: { xs: "block", md: "none" },
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#eef1f5",
            borderRight: "1px solid #d7dde6",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Drawer desktop: siempre visible para navegacion rapida. */}
      <Drawer
        variant="permanent"
        sx={{
          display: { xs: "none", md: "block" },
          width: drawerWidth,
          flexShrink: 0,
          [`& .MuiDrawer-paper`]: {
            width: drawerWidth,
            boxSizing: "border-box",
            backgroundColor: "#eef1f5",
            borderRight: "1px solid #d7dde6",
          },
        }}
      >
        {drawerContent}
      </Drawer>

      {/* Contenedor principal centrado y con padding adaptado a movil. */}
      <Box component="main" sx={{ flexGrow: 1, p: { xs: 2, md: 3 }, width: "100%" }}>
        <Toolbar />
        <Box sx={{ width: "100%", maxWidth: 1200, mx: "auto" }}>{children}</Box>
      </Box>
    </Box>
  );
};

export default Layout;
