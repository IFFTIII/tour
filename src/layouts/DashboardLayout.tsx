
import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Sidebar, {
  type SidebarItem,
} from "../components/layout/Sidebar";

import Topbar from "../components/layout/Topbar";
import MobileDrawer from "../components/layout/MobileDrawer";

import { useAuthContext } from "../context/AuthContext";

// Dashboard navigation items
const dashboardItems: SidebarItem[] = [
  {
    label: "Dashboard",
    path: "/admin",
    icon: <span aria-hidden="true">▦</span>,
  },
  {
    label: "Tour Packages",
    path: "/admin/packages",
    icon: <span aria-hidden="true">▣</span>,
  },
  {
    label: "Bookings",
    path: "/admin/bookings",
    icon: <span aria-hidden="true">▤</span>,
  },
  {
    label: "Staff Management",
    path: "/admin/staff",
    icon: <span aria-hidden="true">♙</span>,
  },
];

// Dashboard page titles
const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/packages": "Tour Packages",
  "/admin/packages/new": "Create Package",
  "/admin/bookings": "Bookings",
  "/admin/staff": "Staff Management",
};

// Get current page title
function getPageTitle(pathname: string): string {
  if (pageTitles[pathname]) {
    return pageTitles[pathname];
  }

  if (pathname.includes("/admin/packages/")) {
    return "Edit Package";
  }

  if (pathname.includes("/admin/bookings/")) {
    return "Booking Details";
  }

  return "Dashboard";
}

function DashboardLayout() {
  const location = useLocation();
  const navigate = useNavigate();

  const { user, isLoading, logout } = useAuthContext();

  const [collapsed, setCollapsed] = useState(false);
  const [mobileDrawerOpen, setMobileDrawerOpen] = useState(false);

  const currentPath = location.pathname;
  const pageTitle = getPageTitle(currentPath);

  // Close mobile drawer whenever the route changes.
  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [currentPath]);

  // Show only navigation items the current role can access.
  const visibleItems = dashboardItems.filter((item) => {
    if (
      item.path === "/admin/staff" &&
      user?.role !== "admin"
    ) {
      return false;
    }

    return true;
  });

  // Logout
  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  // Authentication loading state.
  if (isLoading) {
    return (
      <div className="flex min-h-screen items-center justify-center bg-slate-50">
        <div className="text-center">
          <div className="mx-auto h-9 w-9 animate-spin rounded-full border-4 border-slate-200 border-t-blue-600" />

          <p className="mt-4 text-sm font-medium text-slate-500">
            Loading dashboard...
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-slate-50">
      {/* Desktop Sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden lg:block">
        <Sidebar
          items={visibleItems}
          activePath={currentPath}
          collapsed={collapsed}
        />
      </aside>

      {/* Mobile Navigation Drawer */}
      <MobileDrawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        items={visibleItems}
        activePath={currentPath}
      />

      {/* Main Dashboard Content */}
      <div
        className={`min-h-screen transition-[margin] duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
        {/* Top Navigation Bar */}
        <Topbar
          title={pageTitle}
          breadcrumb={
            currentPath === "/admin"
              ? ["Dashboard"]
              : ["Dashboard", pageTitle]
          }
          user={{
            name: user?.name ?? "Account",
            role: user?.role ?? "User",
            avatarUrl: user?.avatarUrl,
          }}
          onLogout={handleLogout}
          onMenuClick={() => {
            const isDesktop = window.matchMedia(
              "(min-width: 1024px)"
            ).matches;

            if (isDesktop) {
              setCollapsed((previous) => !previous);
            } else {
              setMobileDrawerOpen(true);
            }
          }}
        />

        {/* Page Content */}
        <main className="min-h-[calc(100vh-64px)] p-4 sm:p-6 lg:p-8">
          <div className="mx-auto w-full max-w-[1600px]">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;
