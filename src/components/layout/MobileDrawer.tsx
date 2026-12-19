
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
        className="absolute inset-0 bg-[#14243D]/55 backdrop-blur-md transition-opacity duration-200"
      />

      {/* Drawer */}
      <aside
        role="dialog"
        aria-modal="true"
        aria-label="Mobile admin navigation"
        className="
          absolute inset-y-0 left-0 flex w-[min(20rem,85vw)]
          flex-col overflow-hidden
          border-r border-white/50
          bg-[linear-gradient(155deg,rgba(250,249,245,0.96),rgba(220,226,227,0.88))]
          shadow-2xl shadow-[#14243D]/25
          backdrop-blur-2xl
          animate-in slide-in-from-left duration-200
        "
      >
        {/* Decorative glass highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#78B5C0]/20 blur-3xl"
        />
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#367F91]/10 blur-3xl"
        />

        {/* Drawer Header */}
        <div className="relative z-10 flex h-20 shrink-0 items-center justify-between border-b border-[#263F59]/10 bg-white/35 px-5 backdrop-blur-xl">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl border border-white/30 bg-linear-to-br from-[#263F59] to-[#367F91] text-white shadow-lg shadow-[#14243D]/20">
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

            <div className="min-w-0">
              <h2 className="truncate text-lg font-bold tracking-tight text-[#14243D]">
                TourFlow
              </h2>
              <p className="text-xs font-medium text-[#53616A]">
                Admin Dashboard
              </p>
            </div>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Close navigation menu"
            className="
              flex h-10 w-10 shrink-0 items-center justify-center
              rounded-xl border border-white/70
              bg-white/55 text-[#53616A]
              shadow-sm backdrop-blur-xl
              transition-all duration-200
              hover:border-[#367F91]/30 hover:bg-white/85
              hover:text-[#14243D] hover:shadow-md
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#367F91]
              focus-visible:ring-offset-2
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
          className="relative z-10 flex-1 space-y-1.5 overflow-y-auto px-3 py-6"
        >
          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#53616A]">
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
                  relative flex min-h-12 items-center justify-between gap-3
                  overflow-hidden rounded-xl border px-3 py-3
                  text-sm font-semibold
                  transition-all duration-200
                  focus-visible:outline-none
                  focus-visible:ring-2 focus-visible:ring-[#367F91]
                  focus-visible:ring-offset-2
                  ${
                    active
                      ? "border-[#367F91]/25 bg-[#367F91]/15 text-[#14243D] shadow-md shadow-[#367F91]/10 backdrop-blur-xl"
                      : "border-white/50 bg-white/25 text-[#53616A] shadow-sm shadow-[#14243D]/2 backdrop-blur-lg hover:border-white/80 hover:bg-white/65 hover:text-[#14243D] hover:shadow-md"
                  }
                `}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#367F91]"
                  />
                )}

                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={`
                      flex h-9 w-9 shrink-0 items-center justify-center
                      rounded-lg border
                      transition-colors duration-200
                      ${
                        active
                          ? "border-[#367F91]/20 bg-white/65 text-[#367F91]"
                          : "border-white/50 bg-white/35 text-[#53616A]"
                      }
                    `}
                  >
                    {item.icon}
                  </span>

                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge !== undefined && (
                  <span className="shrink-0 rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-2.5 py-1 text-xs font-bold tabular-nums text-[#263F59]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Drawer Footer */}
        <div className="relative z-10 shrink-0 border-t border-[#263F59]/10 bg-white/25 p-4 backdrop-blur-xl">
          <div className="rounded-xl border border-white/70 bg-white/45 px-3 py-3 text-center shadow-sm shadow-[#14243D]/5 backdrop-blur-xl">
            <p className="text-xs font-semibold tracking-wide text-[#263F59]">
              TourFlow Booking Management
            </p>
            <p className="mt-1 text-[10px] font-medium text-[#53616A]">
              Sapphire & Glacier
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default MobileDrawer;
