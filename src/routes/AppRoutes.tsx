
import { Navigate, Route, Routes, useNavigate } from "react-router-dom";

import AuthLayout from "../layouts/AuthLayout";
import DashboardLayout from "../layouts/DashboardLayout";
import CustomerDashboardLayout from "../layouts/CustomerDashboardLayout";

import HomePage from "../pages/public/HomePage";
import PackagesPage from "../pages/public/PackagesPage";

import ProfilePage from "../pages/admin/ProfilePage";
import SettingsPage from "../pages/admin/SettingsPage";

import CustomerDashboardPage from "../pages/customer/CustomerDashboardPage";
import MyBookingsPage from "../pages/customer/MyBookingsPage";
import MyTestimonialsPage from "../pages/customer/MyTestimonialsPage";

import LoginForm from "../features/auth/component/LoginForm";

import { useAuthContext } from "../context/AuthContext";

import ProtectedRoute from "./ProtectedRoute";
import RoleRoute from "./RoleRoute";

function LoginRoutePage() {
  const navigate = useNavigate();
  const { login } = useAuthContext();

  const handleLogin = async (credentials: {
    email: string;
    password: string;
  }) => {
    const response = await login(credentials);
    const role = response.data.user.role;

    if (role === "admin" || role === "staff") {
      navigate("/admin", { replace: true });
    } else {
      navigate("/customer", { replace: true });
    }
  };

  return <LoginForm onSubmit={handleLogin} />;
}

function AccessDeniedPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-[#0D1928]">
      <h1 className="text-6xl font-bold text-red-600">403</h1>

      <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
        Access Forbidden
      </h2>

      <p className="mt-2 text-slate-500 dark:text-slate-400">
        You do not have permission to access this page.
      </p>

      <a
        href="/"
        className="mt-6 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#286b7b]"
      >
        Return Home
      </a>
    </div>
  );
}

function NotFoundPage() {
  return (
    <div className="flex min-h-screen flex-col items-center justify-center bg-slate-50 px-4 text-center dark:bg-[#0D1928]">
      <h1 className="text-6xl font-bold text-[#14243D] dark:text-white">
        404
      </h1>

      <h2 className="mt-4 text-2xl font-bold text-slate-900 dark:text-white">
        Page Not Found
      </h2>

      <p className="mt-2 text-slate-500 dark:text-slate-400">
        The page you are looking for does not exist.
      </p>

      <a
        href="/"
        className="mt-6 rounded-xl bg-[#367F91] px-5 py-3 text-sm font-bold text-white transition hover:bg-[#286b7b]"
      >
        Return Home
      </a>
    </div>
  );
}

function AppRoutes() {
  return (
    <Routes>
      {/* Public Routes */}
      <Route path="/" element={<HomePage />} />

      <Route path="/packages" element={<PackagesPage />} />

      {/* Authentication Routes */}
      <Route element={<AuthLayout />}>
        <Route path="/login" element={<LoginRoutePage />} />
      </Route>

      {/* Protected Routes */}
      <Route element={<ProtectedRoute />}>
        {/* Admin and Staff Workspace */}
        <Route element={<RoleRoute allowedRoles={["admin", "staff"]} />}>
          <Route path="/admin" element={<DashboardLayout />}>
            <Route index element={<div>Dashboard Page</div>} />

            <Route path="packages" element={<div>Packages Management</div>} />

            <Route path="packages/new" element={<div>Create Tour Package</div>} />

            <Route path="packages/:id/edit" element={<div>Edit Tour Package</div>} />

            <Route path="bookings" element={<div>Bookings Management</div>} />

            <Route path="bookings/:id" element={<div>Booking Details</div>} />

            <Route path="profile" element={<ProfilePage />} />

            <Route path="settings" element={<SettingsPage />} />

            {/* Admin-only Routes */}
            <Route
              path="staff"
              element={
                <RoleRoute allowedRoles={["admin"]}>
                  <div>Staff Management</div>
                </RoleRoute>
              }
            />
          </Route>
        </Route>

        {/* Customer Workspace */}
        <Route element={<RoleRoute allowedRoles={["customer"]} />}>
          <Route path="/customer" element={<CustomerDashboardLayout />}>
            <Route index element={<CustomerDashboardPage />} />

            <Route path="bookings" element={<MyBookingsPage />} />

            <Route path="reviews" element={<MyTestimonialsPage />} />

            <Route path="profile" element={<ProfilePage />} />

            <Route path="settings" element={<SettingsPage />} />
          </Route>
        </Route>
      </Route>

      {/* Error Routes */}
      <Route path="/403" element={<AccessDeniedPage />} />

      <Route path="/404" element={<NotFoundPage />} />

      {/* Unknown Routes */}
      <Route path="*" element={<Navigate to="/404" replace />} />
    </Routes>
  );
}

export default AppRoutes;
