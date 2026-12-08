
import type { ReactNode } from "react";

import { Navigate, Outlet } from "react-router-dom";

import { useAuthContext } from "../context/AuthContext";

import type { UserRole } from "../features/auth/types/auth.types";

interface RoleRouteProps {
  allowedRoles: UserRole[];
  children?: ReactNode;
}

function RoleRoute({
  allowedRoles,
  children,
}: RoleRouteProps) {
  const { user, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <p className="text-sm text-slate-500">
          Checking permissions...
        </p>
      </div>
    );
  }

  if (!user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role)) {
    return <Navigate to="/403" replace />;
  }

  return children ? <>{children}</> : <Outlet />;
}

export default RoleRoute;
