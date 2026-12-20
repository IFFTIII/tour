
import type { ReactNode } from "react";

import { Navigate, Outlet } from "react-router-dom";

import { useAuthContext } from "../context/AuthContext";

import type { UserRole } from "../features/auth/types/auth.types";

interface RoleRouteProps {
  allowedRoles: UserRole[];
  children?: ReactNode;
}

function RoleRoute({ allowedRoles, children }: RoleRouteProps) {
  const { user, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F7F8] dark:bg-[#0D1928]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#367F91]/20 border-t-[#367F91]" />

          <p className="mt-4 text-sm font-medium text-[#71818B] dark:text-slate-400">
            Checking permissions...
          </p>
        </div>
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
