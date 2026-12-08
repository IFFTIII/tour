
import { type ReactNode } from "react";
import { Link } from "react-router-dom";

export interface SidebarItem {
  label: string;
  path: string;
  icon: ReactNode;
  badge?: string | number;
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
  const isActive = (path: string) => {
    if (path === "/admin") {
      return activePath === path;
    }

    return (
      activePath === path ||
      activePath.startsWith(`${path}/`)
    );
  };

  return (
    <aside
      className={`
        flex h-full min-h-screen shrink-0 flex-col
        border-r border-slate-200 bg-white
        transition-all duration-200
        ${collapsed ? "w-20" : "w-64"}
      `}
    >
      {/* Sidebar Brand */}
      <div
        className={`
          flex h-20 shrink-0 items-center border-b border-slate-200
          ${collapsed ? "justify-center px-2" : "gap-3 px-6"}
        `}
      >
        <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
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
            <h2 className="text-lg font-bold tracking-tight text-blue-950">
              TourFlow
            </h2>
            <p className="text-xs font-medium text-slate-500">
              Admin Dashboard
            </p>
          </div>
        )}
      </div>

      {/* Navigation */}
      <nav
        aria-label="Admin navigation"
        className="flex-1 space-y-1 overflow-y-auto px-3 py-6"
      >
        {!collapsed && (
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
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
              title={collapsed ? item.label : undefined}
              className={`
                group flex min-h-11 items-center rounded-xl
                text-sm font-medium transition-colors duration-200
                ${
                  collapsed
                    ? "justify-center px-2"
                    : "justify-between gap-3 px-3"
                }
                ${
                  active
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-slate-900"
                }
              `}
            >
              <span className="flex min-w-0 items-center gap-3">
                <span
                  className={`
                    flex h-5 w-5 shrink-0 items-center justify-center
                    ${
                      active
                        ? "text-blue-600"
                        : "text-slate-400 group-hover:text-slate-700"
                    }
                  `}
                >
                  {item.icon}
                </span>

                {!collapsed && (
                  <span className="truncate">
                    {item.label}
                  </span>
                )}
              </span>

              {item.badge !== undefined && (
                <span
                  className={`
                    rounded-full bg-blue-100 px-2 py-0.5
                    text-xs font-semibold text-blue-700
                    ${collapsed ? "absolute ml-8 -mt-7" : ""}
                  `}
                >
                  {item.badge}
                </span>
              )}
            </Link>
          );
        })}
      </nav>

      {/* Sidebar Footer */}
      <div className="shrink-0 border-t border-slate-200 p-3">
        <div
          className={`
            flex items-center rounded-xl bg-slate-50 p-3
            ${collapsed ? "justify-center" : "gap-3"}
          `}
        >
          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-teal-100 text-sm font-bold text-teal-700">
            TF
          </div>

          {!collapsed && (
            <div className="min-w-0">
              <p className="truncate text-sm font-semibold text-slate-800">
                TourFlow
              </p>
              <p className="text-xs text-slate-500">
                Booking Management
              </p>
            </div>
          )}
        </div>
      </div>
    </aside>
  );
}

export default Sidebar;
