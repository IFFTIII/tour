
import { Navigate, Route, Routes } from "react-router-dom";
import type { ReactNode } from "react";

// Scroll management
import ScrollManager from "../components/layout/ScrollManager";
import ScrollToTopButton from "../components/ui/ScrollToTopButton";

// Reusable loading screen
import LoadingScreen from "../components/feedback/LoadingScreen";

// Public pages
import HomePage from "../pages/public/HomePage";
import PackagesPage from "../pages/public/PackagesPage";
import PackageDetailsPage from "../pages/public/PackageDetailsPage";
import BookingPage from "../pages/public/BookingPage";
import BookingSuccessPage from "../pages/public/BookingSuccessPage";
import DestinationsPage from "../pages/public/DestinationsPage";
import DestinationDetailsPage from "../pages/public/DestinationDetailsPage";
import AboutPage from "../pages/public/AboutPage";
import ContactPage from "../pages/public/ContactPage";
import TeamPage from "../pages/public/TeamPage";

// Customer layout and pages
import CustomerDashboardLayout from "../layouts/CustomerDashboardLayout";
import CustomerDashboardPage from "../pages/customer/CustomerDashboardPage";
import MyBookingsPage from "../pages/customer/MyBookingsPage";
import MyTestimonialsPage from "../pages/customer/MyTestimonialsPage";

// Authentication pages
import LoginPage from "../pages/auth/LoginPage";
import SignupPage from "../pages/auth/SignupPage";
import ForgotPasswordPage from "../pages/auth/ForgotPasswordPage";
import InitialAdminSetupPage from "../pages/auth/InitialAdminSetupPage";

// Admin dashboard layout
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
import DestinationsManagementPage from "../pages/admin/DestinationsManagementPage";
import LeadershipManagementPage from "../pages/admin/LeadershipManagementPage";
import TeamManagementPage from "../pages/admin/TeamManagementPage";
import TestimonialsManagementPage from "../pages/admin/TestimonialsManagementPage";
import ProfilePage from "../pages/admin/ProfilePage";
import SettingsPage from "../pages/admin/SettingsPage";

// Authentication context
import { useAuthContext } from "../context/AuthContext";

// Error pages
import Error403Page from "../pages/errors/403Page";
import Error404Page from "../pages/errors/404Page";

type UserRole = "admin" | "staff" | "customer";

interface ProtectedRouteProps {
  children: ReactNode;
  allowedRoles: UserRole[];
}

function ProtectedRoute({
  children,
  allowedRoles,
}: ProtectedRouteProps) {
  const { user, isAuthenticated, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <LoadingScreen
        title="Checking your account"
        description="Please wait while we securely verify your account."
      />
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

// Redirect authenticated users to their role-specific workspace.
function GuestOnly({ children }: { children: ReactNode }) {
  const { user, isAuthenticated, isLoading } = useAuthContext();

  if (isLoading) {
    return (
      <LoadingScreen
        title="Checking your account"
        description="Please wait while we securely verify your account."
      />
    );
  }

  if (isAuthenticated && user) {
    switch (user.role) {
      case "admin":
      case "staff":
        return <Navigate to="/admin" replace />;

      case "customer":
        return <Navigate to="/customer" replace />;

      default:
        return <Navigate to="/403" replace />;
    }
  }

  return <>{children}</>;
}

function AdminOnly({ children }: { children: ReactNode }) {
  return (
    <ProtectedRoute allowedRoles={["admin"]}>
      {children}
    </ProtectedRoute>
  );
}

function App() {
  return (
    <>
      {/* Global scroll management */}
      <ScrollManager />

      {/* Global scroll-to-top button */}
      <ScrollToTopButton />

      <Routes>
        {/* ================= PUBLIC ROUTES ================= */}

        <Route path="/" element={<HomePage />} />

        <Route path="/packages" element={<PackagesPage />} />

        <Route
          path="/packages/:packageId"
          element={<PackageDetailsPage />}
        />

        <Route
          path="/destinations"
          element={<DestinationsPage />}
        />

        <Route
          path="/destinations/:slug"
          element={<DestinationDetailsPage />}
        />

        <Route path="/about" element={<AboutPage />} />

        <Route path="/contact" element={<ContactPage />} />

        <Route path="/team" element={<TeamPage />} />

        {/* ================= BOOKING ROUTES ================= */}

        <Route
          path="/packages/:packageId/book"
          element={<BookingPage />}
        />

        <Route
          path="/booking/success/:reference"
          element={<BookingSuccessPage />}
        />

        {/* ================= AUTHENTICATION ROUTES ================= */}

        <Route
          path="/login"
          element={
            <GuestOnly>
              <LoginPage />
            </GuestOnly>
          }
        />

        <Route
          path="/signup"
          element={
            <GuestOnly>
              <SignupPage />
            </GuestOnly>
          }
        />

        <Route
          path="/forgot-password"
          element={<ForgotPasswordPage />}
        />

        <Route
          path="/setup-admin"
          element={<InitialAdminSetupPage />}
        />

        {/* ================= CUSTOMER WORKSPACE ================= */}

        <Route
          path="/customer"
          element={
            <ProtectedRoute allowedRoles={["customer"]}>
              <CustomerDashboardLayout />
            </ProtectedRoute>
          }
        >
          <Route
            index
            element={<CustomerDashboardPage />}
          />

          <Route
            path="bookings"
            element={<MyBookingsPage />}
          />

          <Route
            path="reviews"
            element={<MyTestimonialsPage />}
          />

          <Route
            path="profile"
            element={<ProfilePage />}
          />

          <Route
            path="settings"
            element={<SettingsPage />}
          />
        </Route>

        {/* Backward-compatible customer URLs */}

        <Route
          path="/my-bookings"
          element={
            <Navigate to="/customer/bookings" replace />
          }
        />

        <Route
          path="/my-reviews"
          element={
            <Navigate to="/customer/reviews" replace />
          }
        />

        {/* ================= ADMIN AND STAFF WORKSPACE ================= */}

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

          {/* Destination management */}

          <Route
            path="destinations"
            element={
              <AdminOnly>
                <DestinationsManagementPage />
              </AdminOnly>
            }
          />

          {/* Departure management */}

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

          {/* Testimonials management */}

          <Route
            path="testimonials"
            element={<TestimonialsManagementPage />}
          />

          {/* Staff account management */}

          <Route
            path="staff"
            element={
              <AdminOnly>
                <StaffManagementPage />
              </AdminOnly>
            }
          />

          {/* CEO and Founder management */}

          <Route
            path="leadership"
            element={
              <AdminOnly>
                <LeadershipManagementPage />
              </AdminOnly>
            }
          />

          {/* Public team member management */}

          <Route
            path="team"
            element={
              <AdminOnly>
                <TeamManagementPage />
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

          {/* Account profile */}

          <Route
            path="profile"
            element={<ProfilePage />}
          />

          {/* Application settings */}

          <Route
            path="settings"
            element={<SettingsPage />}
          />
        </Route>

        {/* ================= ERROR ROUTES ================= */}

        <Route path="/403" element={<Error403Page />} />

        <Route path="/404" element={<Error404Page />} />

        {/* ================= UNKNOWN ROUTES ================= */}

        <Route
          path="*"
          element={<Navigate to="/404" replace />}
        />
      </Routes>
    </>
  );
}

export default App;
