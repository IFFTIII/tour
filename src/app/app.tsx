
import { Navigate, Route, Routes } from "react-router-dom";

import HomePage from "../pages/public/HomePage";
import PackagesPage from "../pages/public/PackagesPage";

// Authentication pages
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";

// Dashboard layout
import DashboardLayout from "../layouts/DashboardLayout";

// Admin pages
import DashboardPage from "../pages/admin/DashboardPage";
import PackagesManagementPage from "../pages/admin/PackagesManagementPage";
import PackageCreatePage from "../pages/admin/PackageCreatePage";
import PackageEditPage from "../pages/admin/PackageEditPage";
import BookingsPage from "../pages/admin/BookingsPage";
import BookingDetailsPage from "../pages/admin/BookingDetailsPage";
import StaffManagementPage from "../pages/admin/StaffManagementPage";

// Authentication context
import { useAuthContext } from "../context/AuthContext";

// Error pages
import Error403Page from "../pages/errors/403Page";
import Error404Page from "../pages/errors/404Page";

type UserRole = "admin" | "staff" | "customer";

interface ProtectedRouteProps {
  children: React.ReactNode;
  allowedRoles: UserRole[];
}

/**
 * Protected Route
 *
 * Checks whether the user is authenticated
 * and has permission to access the requested page.
 */
function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuthContext();

  // Wait until authentication status is determined
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto mb-3 h-8 w-8 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

          <p className="text-sm font-medium text-slate-500">
            Checking authentication...
          </p>
        </div>
      </div>
    );
  }

  // Redirect unauthenticated users to login
  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  // Check user role permissions
  if (!allowedRoles.includes(user.role as UserRole)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
}

/**
 * Main Application Routes
 */
function App() {
  return (
    <Routes>
      {/* ===================================== */}
      {/* Public Routes                         */}
      {/* ===================================== */}

      <Route path="/" element={<HomePage />} />

      <Route path="/packages" element={<PackagesPage />} />

      {/* ===================================== */}
      {/* Authentication Routes                 */}
      {/* ===================================== */}

      <Route path="/login" element={<LoginPage />} />

      <Route path="/signup" element={<SignupPage />} />

      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />

      {/* ===================================== */}
      {/* Error Routes                          */}
      {/* ===================================== */}

      <Route path="/403" element={<Error403Page />} />

      <Route path="/404" element={<Error404Page />} />

      {/* ===================================== */}
      {/* Protected Admin and Staff Routes      */}
      {/* ===================================== */}

      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Admin Dashboard */}
        <Route index element={<DashboardPage />} />

        {/* Package Management */}
        <Route
          path="packages"
          element={<PackagesManagementPage />}
        />

        <Route
          path="packages/new"
          element={<PackageCreatePage />}
        />

        <Route
          path="packages/:id/edit"
          element={<PackageEditPage />}
        />

        {/* Booking Management */}
        <Route
          path="bookings"
          element={<BookingsPage />}
        />

        <Route
          path="bookings/:id"
          element={<BookingDetailsPage />}
        />

        {/* Staff Management - Admin Only */}
        <Route
          path="staff"
          element={
            <ProtectedRoute allowedRoles={["admin"]}>
              <StaffManagementPage />
            </ProtectedRoute>
          }
        />
      </Route>

      {/* ===================================== */}
      {/* Unknown Routes                        */}
      {/* ===================================== */}

      <Route
        path="*"
        element={<Navigate to="/404" replace />}
      />
    </Routes>
  );
}

export default App;
