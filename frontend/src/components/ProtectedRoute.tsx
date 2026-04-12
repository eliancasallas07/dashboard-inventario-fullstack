import React from "react";
import { Navigate } from "react-router-dom";

interface Props {
  children: React.ReactElement;
  requiredRole?: "ADMIN" | "USER";
}

// Valida sesion y, opcionalmente, rol requerido antes de renderizar la vista.
const ProtectedRoute: React.FC<Props> = ({ children, requiredRole }) => {
  const token = sessionStorage.getItem("token");

  const userRaw = sessionStorage.getItem("user");

  let user: any = null;
  try {
    user = userRaw ? JSON.parse(userRaw) : null;
  } catch {
    user = null;
  }

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  // Si la ruta exige rol, redirige al dashboard cuando no coincide.
  if (requiredRole && user.role !== requiredRole) {
    return <Navigate to="/dashboard" replace />;
  }

  return children;
};

export default ProtectedRoute;
