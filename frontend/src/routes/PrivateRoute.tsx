import { Navigate } from "react-router-dom";
import { useContext, type JSX } from "react";
import { AuthContext } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: JSX.Element;
  allowedRoles?: string[]; // Roles permitidos para esta ruta
}

export default function ProtectedRoute({ children, allowedRoles }: ProtectedRouteProps) {
  const authContext = useContext(AuthContext);

  // Verificar que el contexto existe
  if (!authContext) {
    console.error("ProtectedRoute debe estar dentro de un AuthProvider");
    return <Navigate to="/login" />;
  }

  const { isAuthenticated, roles } = authContext;

  // 1. Si no está autenticado, redirigir al login
  if (!isAuthenticated) {
    return <Navigate to="/login" replace />;
  }

  // 2. Si no hay roles definidos, verificar si el usuario tiene al menos un rol
  if (!roles || roles.length === 0) {
    // Usuario autenticado pero sin roles asignados
    return <Navigate to="/pending-approval" replace />;
  }

  // 3. Si se especificaron roles permitidos, verificar que el usuario tenga al menos uno
  if (allowedRoles && allowedRoles.length > 0) {
    const hasPermission = roles.some(userRole => 
      allowedRoles.includes(userRole)
    );

    if (!hasPermission) {
      // Usuario no tiene los roles necesarios
      return <Navigate to="/unauthorized" replace />;
    }
  }

  // 4. Usuario autenticado y con permisos correctos
  return children;
}