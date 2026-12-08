import { useEffect } from "react";
import { Link } from "react-router-dom";
import type { SidebarItem } from "./Sidebar";

interface MobileDrawerProps {
  open: boolean;
  onClose: () => void;
  items: SidebarItem[];
  activePath: string;
}

function MobileDrawer({
  open,
  onClose,
  items,
  activePath,
}: MobileDrawerProps) {
  useEffect(() => {
    if (!open) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        onClose();
      }
    };

    document.addEventListener("keydown", handleKeyDown);
    document.body.style.overflow = "hidden";

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = "";
    };
  }, [open, onClose]);

  const isActive = (path: string) => {
    if (path === "/admin") {
      return activePath === path;
    }

    return (
      activePath === path ||
      activePath.startsWith(`${path}/`)
    );
  };

  if (!open) return null;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 bg-slate-950/50 backdrop-blur-sm"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile admin navigation"
        className="
          absolute inset-y-0 left-0 flex w-[min(20rem,85vw)]
          flex-col border-r border-slate-200 bg-white shadow-2xl
          animate-in slide-in-from-left duration-200
        "
      >
        {/* Drawer Header */}
        <div className="flex h-20 shrink-0 items-center justify-between border-b border-slate-200 px-5">
          <div className="flex items-center gap-3">
            <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white">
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

            <div>
              <h2 className="text-lg font-bold tracking-tight text-blue-950">
                TourFlow
              </h2>
              <p className="text-xs text-slate-500">
                Admin Dashboard
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="
              flex h-9 w-9 items-center justify-center rounded-lg
              text-slate-500 transition-colors hover:bg-slate-100
              hover:text-slate-900 focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-blue-500
            "
          >
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          </button>
        </div>

        {/* Navigation Links */}
        <nav
          aria-label="Mobile admin navigation"
          className="flex-1 space-y-1 overflow-y-auto px-3 py-6"
        >
          <p className="mb-3 px-3 text-[11px] font-semibold uppercase tracking-wider text-slate-400">
            Main Menu
          </p>

          {items.map((item) => {
            const active = isActive(item.path);

            return (
              <Link
                key={item.path}
                to={item.path}
                onClick={onClose}
                aria-current={active ? "page" : undefined}
                className={`
                  flex min-h-12 items-center justify-between gap-3
                  rounded-xl px-3 py-2.5 text-sm font-medium
                  transition-colors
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
                          : "text-slate-400"
                      }
                    `}
                  >
                    {item.icon}
                  </span>

                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge !== undefined && (
                  <span className="rounded-full bg-blue-100 px-2 py-0.5 text-xs font-semibold text-blue-700">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Drawer Footer */}
        <div className="shrink-0 border-t border-slate-200 p-4">
          <p className="text-center text-xs text-slate-400">
            TourFlow Booking Management
          </p>
        </div>
      </aside>
    </div>
  );
}

export default MobileDrawer;