
import { Navigate, Outlet, useLocation } from "react-router-dom";

import { useAuthContext } from "../context/AuthContext";

function ProtectedRoute() {
  const { isAuthenticated, isLoading } = useAuthContext();

  const location = useLocation();

  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-[#F3F7F8] dark:bg-[#0D1928]">
        <div className="text-center">
          <div className="mx-auto h-12 w-12 animate-spin rounded-full border-4 border-[#367F91]/20 border-t-[#367F91]" />

          <p className="mt-4 text-sm font-medium text-[#71818B] dark:text-slate-400">
            Verifying your session...
          </p>
        </div>
      </div>
    );
  }

  if (!isAuthenticated) {
    return (
      <Navigate
        to="/login"
        replace
        state={{ from: location }}
      />
    );
  }

  return <Outlet />;
}

export default ProtectedRoute;
