
import { type ReactNode } from "react";
import { Link } from "react-router-dom";

export interface SidebarItem {
  label: string;
  path: string;
  icon: ReactNode;
  badge?: string | number;
  adminOnly?: boolean;
}

interface SidebarProps {
  items: SidebarItem[];
  activePath: string;
  collapsed?: boolean;
}

function Sidebar({
  items,
  activePath,
  collapsed = false,
}: SidebarProps) {
  // Detect which workspace is using the shared sidebar.
  const isAdminWorkspace = items.some(
    (item) => item.path === "/admin",
  );

  // Root dashboard routes must match exactly.
  // Other routes can also match their nested detail pages.
  const isActive = (path: string) => {
    if (path === "/admin" || path === "/customer") {
      return activePath === path;
    }

    return (
      activePath === path ||
      activePath.startsWith(`${path}/`)
    );
  };

  const accountActive = isActive("/admin/profile");
  const settingsActive = isActive("/admin/settings");

  const footerLinkClass = (active: boolean) =>
    `flex min-h-12 items-center rounded-xl border text-sm transition-colors duration-200 ${
      collapsed ? "justify-center px-2" : "gap-3 px-3"
    } ${
      active
        ? "border-[#367F91]/25 bg-[#367F91]/13 font-bold text-[#14243D] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-white"
        : "border-transparent font-medium text-[#53616A] hover:border-white/90 hover:bg-white/75 hover:text-[#14243D] dark:text-slate-300 dark:hover:border-slate-600/70 dark:hover:bg-slate-800/80 dark:hover:text-white"
    }`;

  return (
    <aside
      className={`flex h-full min-h-screen shrink-0 flex-col border-r border-white/70 bg-white/65 shadow-[12px_0_45px_rgba(20,36,61,0.07)] backdrop-blur-2xl transition-[width,background-color,border-color] duration-300 dark:border-slate-700/70 dark:bg-[#111d2e]/90 dark:shadow-[12px_0_45px_rgba(0,0,0,0.25)] ${
        collapsed ? "w-20" : "w-64"
      }`}
    >
      {/* Sidebar branding */}
      <div
        className={`flex h-20 shrink-0 items-center border-b border-white/80 dark:border-slate-700/70 ${
          collapsed ? "justify-center px-2" : "gap-3 px-5"
        }`}
      >
        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/50 bg-linear-to-br from-[#14243D] to-[#367F91] text-white shadow-lg shadow-[#14243D]/15">
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
            fill="none"
            stroke="currentColor"
            strokeWidth="1.8"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="m3 19 6-10 4 6 3-4 5 8H3Z" />
            <path d="m8 19 4-6 4 6" />
            <path d="M9 5 12 2l3 3" />
          </svg>
        </div>

        {!collapsed && (
          <div className="min-w-0">
            <h2 className="truncate text-lg font-extrabold tracking-tight text-[#14243D] dark:text-white">
              TourFlow
            </h2>

            <p className="mt-0.5 text-[11px] font-semibold uppercase tracking-[0.13em] text-[#367F91] dark:text-[#78B5C0]">
              {isAdminWorkspace
                ? "Admin Workspace"
                : "Customer Workspace"}
            </p>
          </div>
        )}
      </div>

      {/* Main navigation */}
      <nav
        aria-label={
          isAdminWorkspace
            ? "Admin navigation"
            : "Customer navigation"
        }
        className="min-h-0 flex-1 space-y-1.5 overflow-y-auto px-3 py-6"
      >
        {!collapsed && (
          <p className="mb-3 px-3 text-[10px] font-bold uppercase tracking-[0.18em] text-[#71818B] dark:text-slate-500">
            Main Menu
          </p>
        )}

        {items.map((item) => {
          const active = isActive(item.path);

          return (
            <Link
              key={item.path}
              to={item.path}
              aria-current={active ? "page" : undefined}
              aria-label={collapsed ? item.label : undefined}
              title={collapsed ? item.label : undefined}
              className={`group relative flex min-h-12 items-center rounded-xl border text-sm transition-all duration-200 ${
                collapsed
                  ? "justify-center px-2"
                  : "justify-between gap-3 px-3"
              } ${
                active
                  ? "border-[#367F91]/25 bg-[#367F91]/13 font-bold text-[#14243D] shadow-[0_4px_14px_rgba(54,127,145,0.08)] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-white dark:shadow-[0_4px_14px_rgba(0,0,0,0.15)]"
                  : "border-transparent font-medium text-[#53616A] hover:border-white/90 hover:bg-white/75 hover:text-[#14243D] hover:shadow-sm dark:text-slate-300 dark:hover:border-slate-600/70 dark:hover:bg-slate-800/80 dark:hover:text-white"
              }`}
            >
              {active && (
                <span className="absolute bottom-2 left-0 top-2 w-0.75 rounded-r-full bg-[#367F91] dark:bg-[#78B5C0]" />
              )}

              <span className="flex min-w-0 items-center gap-3">
                <span
                  aria-hidden="true"
                  className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg text-base transition-all duration-200 ${
                    active
                      ? "bg-[#367F91]/15 text-[#246779] dark:bg-[#78B5C0]/20 dark:text-[#9bd5df]"
                      : "bg-white/45 text-[#71818B] group-hover:bg-[#367F91]/10 group-hover:text-[#367F91] dark:bg-slate-800/70 dark:text-slate-400 dark:group-hover:bg-[#367F91]/20 dark:group-hover:text-[#9bd5df]"
                  }`}
                >
                  {item.icon}
                </span>

                {!collapsed && (
                  <span className="truncate">{item.label}</span>
                )}
              </span>

              {item.badge !== undefined && (
                <span
                  className={`shrink-0 rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-2 py-0.5 text-[11px] font-bold text-[#246779] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-[#a6dce4] ${
                    collapsed ? "absolute -right-1 -top-1" : ""
                  }`}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Admin-only footer navigation */}
      {isAdminWorkspace && (
        <div className="shrink-0 border-t border-white/80 p-3 dark:border-slate-700/70">
          {/* Account */}
          <Link
            to="/admin/profile"
            aria-current={accountActive ? "page" : undefined}
            aria-label={collapsed ? "Account" : undefined}
            title={collapsed ? "Account" : undefined}
            className={`${footerLinkClass(accountActive)} mb-2`}
          >
            <span
              aria-hidden="true"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                accountActive
                  ? "bg-[#367F91]/15 text-[#246779] dark:bg-[#78B5C0]/20 dark:text-[#9bd5df]"
                  : "bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </span>

            {!collapsed && <span>Account</span>}
          </Link>

          {/* Settings */}
          <Link
            to="/admin/settings"
            aria-current={settingsActive ? "page" : undefined}
            aria-label={collapsed ? "Settings" : undefined}
            title={collapsed ? "Settings" : undefined}
            className={`${footerLinkClass(settingsActive)} mb-3`}
          >
            <span
              aria-hidden="true"
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg ${
                settingsActive
                  ? "bg-[#367F91]/15 text-[#246779] dark:bg-[#78B5C0]/20 dark:text-[#9bd5df]"
                  : "bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]"
              }`}
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" />
              </svg>
            </span>

            {!collapsed && <span>Settings</span>}
          </Link>

          {/* Workspace footer */}
          <div
            className={`flex items-center rounded-xl border border-white/80 bg-white/55 p-3 shadow-sm backdrop-blur-xl transition-colors hover:bg-white/80 dark:border-slate-700/70 dark:bg-slate-800/60 dark:hover:bg-slate-800/90 ${
              collapsed ? "justify-center" : "gap-3"
            }`}
          >
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-xs font-extrabold tracking-wide text-[#246779] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#a6dce4]">
              TF
            </div>

            {!collapsed && (
              <div className="min-w-0">
                <p className="truncate text-sm font-bold text-[#14243D] dark:text-white">
                  TourFlow
                </p>
                <p className="truncate text-[11px] text-[#71818B] dark:text-slate-400">
                  Booking Management
                </p>
              </div>
            )}
          </div>
        </div>
      )}
    </aside>
  );
}

export default Sidebar;
