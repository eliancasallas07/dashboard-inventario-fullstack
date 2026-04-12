import React from "react";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import LoginView from "./views/LoginView";
import DashboardView from "./views/DashboardView";
import ProductosView from "./views/ProductosView";
import UsuariosView from "./views/UsuariosView";
import ProtectedRoute from "./components/ProtectedRoute";

// Define rutas publicas y privadas, incluyendo control por rol para /usuarios.
const AppRouter: React.FC = () => (
  <Router>
    <Routes>
      <Route path="/login" element={<LoginView />} />
      <Route
        path="/dashboard"
        element={
          <ProtectedRoute>
            <DashboardView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/productos"
        element={
          <ProtectedRoute>
            <ProductosView />
          </ProtectedRoute>
        }
      />
      <Route
        path="/usuarios"
        element={
          <ProtectedRoute requiredRole="ADMIN">
            <UsuariosView />
          </ProtectedRoute>
        }
      />
      <Route path="*" element={<Navigate to="/login" />} />
    </Routes>
  </Router>
);

export default AppRouter;
