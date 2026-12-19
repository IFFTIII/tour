import { useEffect, useState } from "react";
import { Outlet, useLocation, useNavigate } from "react-router-dom";

import Sidebar, {
  type SidebarItem,
} from "../components/layout/Sidebar";

import Topbar from "../components/layout/Topbar";
import MobileDrawer from "../components/layout/MobileDrawer";

import { useAuthContext } from "../context/AuthContext";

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
    label: "Departures",
    path: "/admin/departures",
    icon: <span aria-hidden="true">▧</span>,
  },
  {
    label: "Bookings",
    path: "/admin/bookings",
    icon: <span aria-hidden="true">▤</span>,
  },
  {
    label: "Customer Management",
    path: "/admin/customers",
    icon: <span aria-hidden="true">♧</span>,
  },
  {
    label: "Staff Management",
    path: "/admin/staff",
    icon: <span aria-hidden="true">♙</span>,
  },
];

const pageTitles: Record<string, string> = {
  "/admin": "Dashboard",
  "/admin/packages": "Tour Packages",
  "/admin/packages/new": "Create Package",
  "/admin/departures": "Departure Management",
  "/admin/bookings": "Bookings",
  "/admin/customers": "Customer Management",
  "/admin/staff": "Staff Management",
};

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

  if (pathname.includes("/admin/customers/")) {
    return "Customer Booking History";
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

  useEffect(() => {
    setMobileDrawerOpen(false);
  }, [currentPath]);

  const visibleItems = dashboardItems.filter((item) => {
    if (
      (item.path === "/admin/staff" ||
        item.path === "/admin/departures" ||
        item.path === "/admin/customers") &&
      user?.role !== "admin"
    ) {
      return false;
    }

    return true;
  });

  const handleLogout = async () => {
    try {
      await logout();
    } catch (error) {
      console.error("Logout failed:", error);
    } finally {
      navigate("/login", { replace: true });
    }
  };

  const handleMenuClick = () => {
    const isDesktop = window.matchMedia("(min-width: 1024px)").matches;

    if (isDesktop) {
      setCollapsed((previous) => !previous);
    } else {
      setMobileDrawerOpen(true);
    }
  };

  if (isLoading) {
    return (
      <div className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#eaf0f3] px-4">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 -top-24 h-80 w-80 rounded-full bg-[#367F91]/15 blur-3xl"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -right-24 h-80 w-80 rounded-full bg-[#14243D]/10 blur-3xl"
        />

        <div className="relative z-10 w-full max-w-sm rounded-3xl border border-white/80 bg-white/65 px-8 py-9 text-center shadow-[0_20px_60px_rgba(20,36,61,0.10)] backdrop-blur-2xl">
          <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-2xl border border-[#367F91]/20 bg-[#367F91]/10">
            <div className="h-7 w-7 animate-spin rounded-full border-[3px] border-[#367F91]/20 border-t-[#367F91]" />
          </div>

          <h2 className="mt-5 text-base font-bold text-[#14243D]">
            Loading your dashboard
          </h2>

          <p className="mt-1.5 text-sm text-[#53616A]">
            Please wait while we prepare your workspace.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative min-h-screen overflow-x-hidden bg-[#eaf0f3] text-[#14243D]">
      {/* Dashboard background */}
      <div
        aria-hidden="true"
        className="pointer-events-none fixed -left-40 -top-40 z-0 h-120 w-120 rounded-full bg-[#367F91]/15 blur-[100px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed -right-40 top-1/4 z-0 h-120 w-120 rounded-full bg-[#78B5C0]/20 blur-[110px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none fixed -bottom-48 left-1/3 z-0 h-120 w-120 rounded-full bg-[#14243D]/[0.07] blur-[110px]"
      />

      {/* Desktop sidebar */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden lg:block">
        <Sidebar
          items={visibleItems}
          activePath={currentPath}
          collapsed={collapsed}
        />
      </aside>

      {/* Mobile navigation */}
      <MobileDrawer
        open={mobileDrawerOpen}
        onClose={() => setMobileDrawerOpen(false)}
        items={visibleItems}
        activePath={currentPath}
      />

      {/* Main dashboard area */}
      <div
        className={`relative z-10 min-h-screen transition-[margin] duration-300 ${
          collapsed ? "lg:ml-20" : "lg:ml-64"
        }`}
      >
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
          onMenuClick={handleMenuClick}
        />

        <main className="relative min-h-[calc(100vh-80px)] px-3 py-5 sm:px-5 sm:py-6 lg:px-8 lg:py-8">
          <div className="mx-auto w-full max-w-[1600px] min-w-0">
            <Outlet />
          </div>
        </main>
      </div>
    </div>
  );
}

export default DashboardLayout;