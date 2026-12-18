
import { Navigate, Route, Routes } from "react-router-dom";

// Scroll management
import ScrollManager from "../components/layout/ScrollManager";

// Public pages
import HomePage from "../pages/public/HomePage";
import PackagesPage from "../pages/public/PackagesPage";
import PackageDetailsPage from "../pages/public/PackageDetailsPage";
import BookingPage from "../pages/public/BookingPage";
import BookingSuccessPage from "../pages/public/BookingSuccessPage";

// Customer pages
import MyBookingsPage from "../pages/customer/MyBookingsPage";

// Authentication pages
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import InitialAdminSetupPage from "../pages/auth/InitialAdminSetupPage";

// Dashboard layout
import DashboardLayout from "../layouts/DashboardLayout";

// Admin and staff pages
import DashboardPage from "../pages/admin/DashboardPage";
import PackagesManagementPage from "../pages/admin/PackagesManagementPage";
import PackageCreatePage from "../pages/admin/PackageCreatePage";
import PackageEditPage from "../pages/admin/PackageEditPage";
import BookingsManagementPage from "../pages/admin/BookingsManagementPage";
import BookingDetailsPage from "../pages/admin/BookingDetailsPage";
import StaffManagementPage from "../pages/admin/StaffManagementPage";
import DeparturesManagementPage from "../pages/admin/DeparturesManagementPage";
import CustomersManagementPage from "../pages/admin/CustomersManagementPage";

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

function App() {
  return (
    <>
      <ScrollManager />

      <Routes>
        {/* Public routes */}
        <Route path="/" element={<HomePage />} />

        <Route path="/packages" element={<PackagesPage />} />

        <Route
          path="/packages/:packageId"
          element={<PackageDetailsPage />}
        />

        {/* Customer booking routes */}
        <Route
          path="/packages/:packageId/book"
          element={<BookingPage />}
        />

        <Route
          path="/booking/success/:reference"
          element={<BookingSuccessPage />}
        />

        {/* Customer booking history */}
        <Route
          path="/my-bookings"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <MyBookingsPage />
            </ProtectedRoute>
          }
        />

        {/* Authentication routes */}
        <Route path="/login" element={<LoginPage />} />
        <Route path="/signup" element={<SignupPage />} />

        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />

        {/* Initial administrator setup */}
        <Route
          path="/setup-admin"
          element={<InitialAdminSetupPage />}
        />

        {/* Error routes */}
        <Route path="/403" element={<Error403Page />} />
        <Route path="/404" element={<Error404Page />} />

        {/* Admin and staff dashboard */}
        <Route
          path="/admin"
          element={
            <ProtectedRoute allowedRoles={["admin", "staff"]}>
              <DashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route index element={<DashboardPage />} />

          <Route
            path="packages"
            element={<PackagesManagementPage />}
          />

          <Route
            path="packages/new"
            element={
              <AdminOnly>
                <PackageCreatePage />
              </AdminOnly>
            }
          />

          <Route
            path="packages/:id/edit"
            element={
              <AdminOnly>
                <PackageEditPage />
              </AdminOnly>
            }
          />

          <Route
            path="departures"
            element={
              <AdminOnly>
                <DeparturesManagementPage />
              </AdminOnly>
            }
          />

          {/* Booking management */}
          <Route
            path="bookings"
            element={<BookingsManagementPage />}
          />

          <Route
            path="bookings/:id"
            element={<BookingDetailsPage />}
          />

          {/* Staff management */}
          <Route
            path="staff"
            element={
              <AdminOnly>
                <StaffManagementPage />
              </AdminOnly>
            }
          />

          {/* Customer management */}
          <Route
            path="customers"
            element={
              <AdminOnly>
                <CustomersManagementPage />
              </AdminOnly>
            }
          />
        </Route>

        {/* Unknown routes */}
        <Route
          path="*"
          element={<Navigate to="/404" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
