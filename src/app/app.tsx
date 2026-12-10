
import { Navigate, Route, Routes } from "react-router-dom";

// Public pages
import HomePage from "../pages/public/HomePage";
import PackagesPage from "../pages/public/PackagesPage";

// Authentication pages
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";

// Dashboard layout
import DashboardLayout from "../layouts/DashboardLayout";

// Admin and staff pages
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
 * Checks authentication and user permissions.
 */
function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuthContext();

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

  if (!isAuthenticated || !user) {
    return <Navigate to="/login" replace />;
  }

  if (!allowedRoles.includes(user.role as UserRole)) {
    return <Navigate to="/403" replace />;
  }

  return <>{children}</>;
}

/**
 * Admin Only Route
 */
function AdminOnly({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      {children}
    </ProtectedRoute>
  );
}

/**
 * Main Application
 */
function App() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />

      <Route path="/packages" element={<PackagesPage />} />

      {/* Authentication Routes */}
      <Route path="/login" element={<LoginPage />} />

      <Route path="/signup" element={<SignupPage />} />

      <Route
        path="/forgot-password"
        element={<ForgotPasswordPage />}
      />

      {/* Error Routes */}
      <Route path="/403" element={<Error403Page />} />

      <Route path="/404" element={<Error404Page />} />

      {/* Admin and Staff Dashboard */}
      <Route
        path="/admin"
        element={
          <ProtectedRoute allowedRoles={["admin", "staff"]}>
            <DashboardLayout />
          </ProtectedRoute>
        }
      >
        {/* Dashboard */}
        <Route index element={<DashboardPage />} />

        {/* Package Management */}
        <Route
          path="packages"
          element={<PackagesManagementPage />}
        />

        {/* Create Package - Admin Only */}
        <Route
          path="packages/new"
          element={
            <AdminOnly>
              <PackageCreatePage />
            </AdminOnly>
          }
        />

        {/* Edit Package - Admin Only */}
        <Route
          path="packages/:id/edit"
          element={
            <AdminOnly>
              <PackageEditPage />
            </AdminOnly>
          }
        />

        {/* Booking Management - Admin and Staff */}
        <Route
          path="bookings"
          element={<BookingsPage />}
        />

        {/* Booking Details - Admin and Staff */}
        <Route
          path="bookings/:id"
          element={<BookingDetailsPage />}
        />

        {/* Staff Management - Admin Only */}
        <Route
          path="staff"
          element={
            <AdminOnly>
              <StaffManagementPage />
            </AdminOnly>
          }
        />
      </Route>

      {/* Unknown Routes */}
      <Route
        path="*"
        element={<Navigate to="/404" replace />}
      />
    </Routes>
  );
}

export default App;
