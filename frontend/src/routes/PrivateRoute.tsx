import { Navigate } from "react-router-dom";
import { useContext, type JSX } from "react";
import { AuthContext } from "../context/AuthContext";

interface ProtectedRouteProps {
  children: JSX.Element;
  roles?: string[]; 
}

export default function ProtectedRoute({ children, roles }: ProtectedRouteProps) {
  const { isAuthenticated, role } = useContext(AuthContext)!;

  if (!isAuthenticated) return <Navigate to="/login" />;

  if (roles && !roles.includes(role!)) {
    return <Navigate to="/unauthorized" />;
  }

  return children;
}
