import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { Moon, Sun } from "lucide-react";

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
  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("tourflow-theme") === "dark",
  );

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode
      ? "dark"
      : "light";

    localStorage.setItem(
      "tourflow-theme",
      isDarkMode ? "dark" : "light",
    );
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((previous) => !previous);
  };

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

  const accountActive = isActive("/admin/profile");
  const settingsActive = isActive("/admin/settings");

  if (!open) return null;

  const navigationLinkClass = (active: boolean) =>
    `
      relative flex min-h-12 items-center justify-between gap-3
      overflow-hidden rounded-xl border px-3 py-3
      text-sm font-semibold
      transition-all duration-200
      focus-visible:outline-none
      focus-visible:ring-2 focus-visible:ring-[#367F91]
      focus-visible:ring-offset-2
      focus-visible:ring-offset-white
      dark:focus-visible:ring-offset-[#111d2e]
      ${
        active
          ? "border-[#367F91]/25 bg-[#367F91]/15 text-[#14243D] shadow-md shadow-[#367F91]/10 backdrop-blur-xl dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-white"
          : "border-white/50 bg-white/25 text-[#53616A] shadow-sm shadow-[#14243D]/2 backdrop-blur-lg hover:border-white/80 hover:bg-white/65 hover:text-[#14243D] hover:shadow-md dark:border-slate-700/70 dark:bg-slate-800/35 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/80 dark:hover:text-white"
      }
    `;

  const personalLinkClass = (active: boolean) =>
    `
      flex min-h-12 items-center gap-3 rounded-xl border px-3 py-3
      text-sm font-semibold transition-all duration-200
      focus-visible:outline-none
      focus-visible:ring-2 focus-visible:ring-[#367F91]
      focus-visible:ring-offset-2
      focus-visible:ring-offset-white
      dark:focus-visible:ring-offset-[#111d2e]
      ${
        active
          ? "border-[#367F91]/25 bg-[#367F91]/15 text-[#14243D] shadow-md shadow-[#367F91]/10 dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-white"
          : "border-white/50 bg-white/25 text-[#53616A] hover:border-white/80 hover:bg-white/65 hover:text-[#14243D] dark:border-slate-700/70 dark:bg-slate-800/35 dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/80 dark:hover:text-white"
      }
    `;

  return (
    <div className="fixed inset-0 z-50 lg:hidden">
      {/* Backdrop */}
      <button
        type="button"
        aria-label="Close navigation menu"
        onClick={onClose}
        className="absolute inset-0 bg-[#14243D]/55 backdrop-blur-md transition-opacity duration-200 dark:bg-black/70"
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
          transition-colors duration-300
          dark:border-slate-700/80
          dark:bg-[linear-gradient(155deg,rgba(17,29,46,0.98),rgba(11,20,34,0.98))]
          dark:shadow-black/50
          animate-in slide-in-from-left
        "
      >
        {/* Decorative highlights */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-56 w-56 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#367F91]/20"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -bottom-24 -left-20 h-56 w-56 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15"
        />

        {/* Drawer Header */}
        <div className="relative z-10 flex h-20 shrink-0 items-center justify-between border-b border-[#263F59]/10 bg-white/35 px-5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/35">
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
              <h2 className="truncate text-lg font-bold tracking-tight text-[#14243D] dark:text-white">
                TourFlow
              </h2>
              <p className="text-xs font-medium text-[#53616A] dark:text-slate-400">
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
              dark:border-slate-600/70
              dark:bg-slate-800/70
              dark:text-slate-300
              dark:hover:border-[#78B5C0]/40
              dark:hover:bg-slate-700
              dark:hover:text-white
              dark:focus-visible:ring-offset-[#111d2e]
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

        {/* Main Navigation */}
        <nav
          aria-label="Mobile admin navigation"
          className="relative z-10 flex-1 space-y-1.5 overflow-y-auto px-3 py-6"
        >
          <p className="mb-4 px-3 text-[11px] font-bold uppercase tracking-[0.16em] text-[#53616A] dark:text-slate-500">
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
                className={navigationLinkClass(active)}
              >
                {active && (
                  <span
                    aria-hidden="true"
                    className="absolute bottom-2 left-0 top-2 w-1 rounded-r-full bg-[#367F91] dark:bg-[#78B5C0]"
                  />
                )}

                <span className="flex min-w-0 items-center gap-3">
                  <span
                    className={`
                      flex h-9 w-9 shrink-0 items-center justify-center
                      rounded-lg border transition-colors duration-200
                      ${
                        active
                          ? "border-[#367F91]/20 bg-white/65 text-[#367F91] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#9bd5df]"
                          : "border-white/50 bg-white/35 text-[#53616A] dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-400"
                      }
                    `}
                  >
                    {item.icon}
                  </span>

                  <span className="truncate">{item.label}</span>
                </span>

                {item.badge !== undefined && (
                  <span className="shrink-0 rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-2.5 py-1 text-xs font-bold tabular-nums text-[#263F59] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-[#a6dce4]">
                    {item.badge}
                  </span>
                )}
              </Link>
            );
          })}
        </nav>

        {/* Account and Settings */}
        <div className="relative z-10 shrink-0 space-y-2 border-t border-[#263F59]/10 bg-white/25 p-4 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/35">
          <p className="px-2 pb-1 text-[10px] font-bold uppercase tracking-[0.16em] text-[#71818B] dark:text-slate-500">
            Personal
          </p>

          {/* Account */}
          <Link
            to="/admin/profile"
            onClick={onClose}
            aria-current={accountActive ? "page" : undefined}
            className={personalLinkClass(accountActive)}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                accountActive
                  ? "border-[#367F91]/20 bg-white/65 text-[#367F91] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#9bd5df]"
                  : "border-white/50 bg-white/35 text-[#53616A] dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-400"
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
                aria-hidden="true"
              >
                <circle cx="12" cy="8" r="4" />
                <path d="M5 21v-2a7 7 0 0 1 14 0v2" />
              </svg>
            </span>

            <span>Account</span>
          </Link>

          {/* Settings */}
          <Link
            to="/admin/settings"
            onClick={onClose}
            aria-current={settingsActive ? "page" : undefined}
            className={personalLinkClass(settingsActive)}
          >
            <span
              className={`flex h-9 w-9 shrink-0 items-center justify-center rounded-lg border ${
                settingsActive
                  ? "border-[#367F91]/20 bg-white/65 text-[#367F91] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#9bd5df]"
                  : "border-white/50 bg-white/35 text-[#53616A] dark:border-slate-700/70 dark:bg-slate-800/70 dark:text-slate-400"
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
                aria-hidden="true"
              >
                <circle cx="12" cy="12" r="3" />
                <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V4a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2.9Z" />
              </svg>
            </span>

            <span>Settings</span>
          </Link>

          {/* Theme Toggle */}
          <button
            type="button"
            onClick={toggleTheme}
            aria-label={
              isDarkMode ? "Switch to light mode" : "Switch to dark mode"
            }
            aria-pressed={isDarkMode}
            className="
              flex min-h-12 w-full items-center justify-between
              rounded-xl border border-white/50 bg-white/35
              px-3 py-3 text-sm font-semibold text-[#53616A]
              shadow-sm backdrop-blur-lg transition-all duration-200
              hover:border-[#367F91]/40 hover:bg-white/70
              focus-visible:outline-none focus-visible:ring-2
              focus-visible:ring-[#367F91] focus-visible:ring-offset-2
              focus-visible:ring-offset-white
              dark:border-slate-700/70 dark:bg-slate-800/70
              dark:text-slate-200 dark:hover:border-slate-600
              dark:hover:bg-slate-800
              dark:focus-visible:ring-offset-[#111d2e]
            "
          >
            <span className="flex items-center gap-3">
              <span className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#367F91]/20 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#9bd5df]">
                {isDarkMode ? (
                  <Sun className="size-5" />
                ) : (
                  <Moon className="size-5" />
                )}
              </span>

              <span>{isDarkMode ? "Light Mode" : "Dark Mode"}</span>
            </span>

            <span className="text-xs text-[#71818B] dark:text-slate-400">
              {isDarkMode ? "On" : "Off"}
            </span>
          </button>

          {/* Footer Branding */}
          <div className="mt-3 rounded-xl border border-white/70 bg-white/45 px-3 py-3 text-center shadow-sm shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-800/60 dark:shadow-black/20">
            <p className="text-xs font-semibold tracking-wide text-[#263F59] dark:text-slate-200">
              TourFlow Booking Management
            </p>

            <p className="mt-1 text-[10px] font-medium text-[#53616A] dark:text-slate-400">
              Sapphire & Glacier
            </p>
          </div>
        </div>
      </aside>
    </div>
  );
}

export default MobileDrawer;