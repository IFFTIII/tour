
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";

import { getApiAssetUrl } from "../../services/apiClient";

interface TopbarUser {
  name: string;
  role?: string;
  avatarUrl?: string | null;
}

interface TopbarProps {
  title: string;
  breadcrumb?: string[];
  user: TopbarUser;
  onMenuClick: () => void;
  onLogout: () => void | Promise<void>;
}

function Topbar({
  title,
  breadcrumb = [],
  user,
  onMenuClick,
  onLogout,
}: TopbarProps) {
  const [profileOpen, setProfileOpen] = useState(false);
  const [notificationsOpen, setNotificationsOpen] = useState(false);
  const [avatarLoadError, setAvatarLoadError] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(
    () =>
      typeof window !== "undefined" &&
      window.localStorage.getItem("tourflow-theme") === "dark"
  );

  const avatarUrl = getApiAssetUrl(user.avatarUrl);

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);
    document.documentElement.style.colorScheme = isDarkMode
      ? "dark"
      : "light";

    window.localStorage.setItem(
      "tourflow-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  useEffect(() => {
    const handleStorageChange = (event: StorageEvent) => {
      if (event.key === "tourflow-theme") {
        setIsDarkMode(event.newValue === "dark");
      }
    };

    window.addEventListener("storage", handleStorageChange);

    return () => {
      window.removeEventListener("storage", handleStorageChange);
    };
  }, []);

  useEffect(() => {
    setAvatarLoadError(false);
  }, [avatarUrl]);

  const toggleTheme = () => {
    setIsDarkMode((current) => !current);
    setNotificationsOpen(false);
    setProfileOpen(false);
  };

  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  const roleLabel =
    user.role?.charAt(0).toUpperCase() +
      (user.role?.slice(1) ?? "") || "User";

  const closeMenus = () => {
    setProfileOpen(false);
    setNotificationsOpen(false);
  };

  return (
    <header
      className="
        sticky top-0 z-40 isolate
        flex min-h-20 w-full shrink-0 self-start
        items-center justify-between gap-3
        border-b border-white/80
        bg-white/90 px-3
        shadow-[0_6px_25px_rgba(20,36,61,0.045)]
        backdrop-blur-2xl
        transition-colors duration-300
        dark:border-slate-700/70
        dark:bg-[#111d2e]/95
        dark:shadow-black/20
        sm:px-5 lg:px-8
      "
    >
      {/* Left: Navigation and Page Title */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          className="
            inline-flex h-10 w-10 shrink-0
            items-center justify-center rounded-xl
            border border-white/90 bg-white/65
            text-[#53616A] shadow-sm transition
            hover:border-[#367F91]/30
            hover:bg-[#367F91]/10 hover:text-[#246779]
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-[#367F91]
            dark:border-slate-600/70
            dark:bg-slate-800/70 dark:text-slate-200
            dark:hover:border-[#78B5C0]/40
            dark:hover:bg-slate-700 dark:hover:text-white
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
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="min-w-0">
          {breadcrumb.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="
                mb-1 hidden items-center gap-2
                text-xs text-[#71818B]
                dark:text-slate-400 sm:flex
              "
            >
              {breadcrumb.map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex min-w-0 items-center gap-2"
                >
                  {index > 0 && (
                    <svg
                      viewBox="0 0 24 24"
                      className="
                        h-3 w-3 shrink-0
                        text-[#A3B0B7] dark:text-slate-600
                      "
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  )}

                  <span
                    className={
                      index === breadcrumb.length - 1
                        ? "truncate font-semibold text-[#367F91] dark:text-[#78B5C0]"
                        : "truncate"
                    }
                  >
                    {item}
                  </span>
                </span>
              ))}
            </nav>
          )}

          <h1
            className="
              truncate text-base font-extrabold
              tracking-tight text-[#14243D]
              dark:text-white sm:text-xl
            "
          >
            {title}
          </h1>
        </div>
      </div>

      {/* Right: Actions and Profile */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        {/* Dark / Light Mode */}
        <button
          type="button"
          onClick={toggleTheme}
          aria-label={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          aria-pressed={isDarkMode}
          title={`Switch to ${isDarkMode ? "light" : "dark"} mode`}
          className="
            flex h-10 w-10 items-center justify-center
            rounded-xl border border-white/90
            bg-white/65 text-[#53616A] shadow-sm
            transition hover:border-[#367F91]/30
            hover:bg-[#367F91]/10 hover:text-[#246779]
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-[#367F91]
            dark:border-slate-600/70
            dark:bg-slate-800/70 dark:text-amber-300
            dark:hover:border-amber-300/30
            dark:hover:bg-slate-700
          "
        >
          {isDarkMode ? (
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
              <circle cx="12" cy="12" r="4" />
              <path d="M12 2v2M12 20v2M4.93 4.93l1.42 1.42m11.3 11.3 1.42 1.42M2 12h2m16 0h2M4.93 19.07l1.42-1.42m11.3-11.3 1.42-1.42" />
            </svg>
          ) : (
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
              <path d="M20.9 13A9 9 0 0 1 11 3.1 9 9 0 1 0 20.9 13Z" />
            </svg>
          )}
        </button>

        {/* Notifications */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setNotificationsOpen((open) => !open);
              setProfileOpen(false);
            }}
            aria-label="Notifications"
            aria-expanded={notificationsOpen}
            className="
              relative flex h-10 w-10 items-center justify-center
              rounded-xl border border-white/90
              bg-white/65 text-[#53616A] shadow-sm
              transition hover:border-[#367F91]/30
              hover:bg-[#367F91]/10 hover:text-[#246779]
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#367F91]
              dark:border-slate-600/70
              dark:bg-slate-800/70 dark:text-slate-200
              dark:hover:bg-slate-700 dark:hover:text-white
            "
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
              <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
              <path d="M10 21h4" />
            </svg>
          </button>

          {notificationsOpen && (
            <div
              className="
                absolute right-0 top-12 z-50
                w-[min(90vw,360px)] overflow-hidden
                rounded-2xl border border-white/80
                bg-white/95
                shadow-[0_18px_55px_rgba(20,36,61,0.16)]
                backdrop-blur-2xl
                dark:border-slate-700
                dark:bg-[#17283d] dark:shadow-black/40
              "
            >
              <div
                className="
                  flex items-center justify-between
                  border-b border-slate-100 px-4 py-4
                  dark:border-slate-700
                "
              >
                <div>
                  <h2 className="text-sm font-extrabold text-[#14243D] dark:text-white">
                    Notifications
                  </h2>
                  <p className="mt-0.5 text-xs text-[#71818B] dark:text-slate-400">
                    Dashboard activity
                  </p>
                </div>

                <span
                  className="
                    rounded-full bg-slate-100
                    px-2.5 py-1 text-[10px] font-bold
                    text-slate-500
                    dark:bg-slate-700 dark:text-slate-300
                  "
                >
                  0 unread
                </span>
              </div>

              <div className="px-5 py-9 text-center">
                <div
                  className="
                    mx-auto flex h-12 w-12 items-center
                    justify-center rounded-2xl
                    bg-[#367F91]/10 text-[#367F91]
                    dark:bg-[#367F91]/20 dark:text-[#78B5C0]
                  "
                >
                  <svg
                    viewBox="0 0 24 24"
                    className="h-6 w-6"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.7"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    aria-hidden="true"
                  >
                    <path d="M18 8a6 6 0 0 0-12 0c0 7-3 7-3 9h18c0-2-3-2-3-9" />
                    <path d="M10 21h4" />
                  </svg>
                </div>

                <p className="mt-3 text-sm font-bold text-[#14243D] dark:text-white">
                  You're all caught up
                </p>

                <p className="mt-1 text-xs leading-5 text-[#71818B] dark:text-slate-400">
                  Notifications will appear here when dashboard activity is
                  connected.
                </p>
              </div>
            </div>
          )}
        </div>

        {/* Profile Menu */}
        <div className="relative">
          <button
            type="button"
            onClick={() => {
              setProfileOpen((open) => !open);
              setNotificationsOpen(false);
            }}
            aria-label="Open account menu"
            aria-expanded={profileOpen}
            className="
              flex items-center gap-2 rounded-xl
              border border-white/80 bg-white/65
              p-1.5 pr-2.5 shadow-sm transition
              hover:bg-white
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#367F91]
              dark:border-slate-600/70
              dark:bg-slate-800/70 dark:hover:bg-slate-700
            "
          >
            {avatarUrl && !avatarLoadError ? (
              <img
                src={avatarUrl}
                alt={`${user.name}'s profile`}
                onError={() => setAvatarLoadError(true)}
                className="
                  h-9 w-9 rounded-full border-2
                  border-white object-cover shadow-sm
                  ring-1 ring-[#367F91]/20
                "
              />
            ) : (
              <span
                className="
                  flex h-9 w-9 shrink-0 items-center
                  justify-center rounded-full border
                  border-white bg-linear-to-br
                  from-[#14243D] to-[#367F91]
                  text-xs font-bold text-white shadow-md
                "
              >
                {initials || "U"}
              </span>
            )}

            <span className="hidden min-w-0 text-left sm:block">
              <span className="block max-w-32 truncate text-xs font-bold text-[#14243D] dark:text-white">
                {user.name}
              </span>
              <span className="mt-0.5 block text-[10px] font-semibold text-[#367F91] dark:text-[#78B5C0]">
                {roleLabel}
              </span>
            </span>

            <svg
              viewBox="0 0 24 24"
              className="hidden h-4 w-4 text-[#71818B] dark:text-slate-400 sm:block"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="m7 10 5 5 5-5" />
            </svg>
          </button>

          {profileOpen && (
            <div
              className="
                absolute right-0 top-12 z-50 w-64
                overflow-hidden rounded-2xl
                border border-white/80 bg-white/95
                shadow-[0_18px_55px_rgba(20,36,61,0.16)]
                backdrop-blur-2xl
                dark:border-slate-700
                dark:bg-[#17283d] dark:shadow-black/40
              "
            >
              <div
                className="
                  border-b border-slate-100
                  bg-linear-to-br from-[#367F91]/10 to-white
                  px-4 py-4
                  dark:border-slate-700
                  dark:from-[#367F91]/20 dark:to-[#17283d]
                "
              >
                <p className="truncate text-sm font-extrabold text-[#14243D] dark:text-white">
                  {user.name}
                </p>

                <span
                  className="
                    mt-2 inline-flex rounded-full
                    border border-[#367F91]/20
                    bg-[#367F91]/10 px-2.5 py-1
                    text-[10px] font-bold capitalize
                    text-[#246779]
                    dark:border-[#78B5C0]/30
                    dark:bg-[#367F91]/20 dark:text-[#9BD4DE]
                  "
                >
                  {roleLabel}
                </span>
              </div>

              <nav className="p-2" aria-label="Account menu">
                <Link
                  to="/admin/profile"
                  onClick={closeMenus}
                  className="
                    flex items-center gap-3 rounded-xl
                    px-3 py-2.5 text-sm font-medium
                    text-[#53616A] transition
                    hover:bg-[#367F91]/10 hover:text-[#14243D]
                    dark:text-slate-300
                    dark:hover:bg-[#367F91]/20 dark:hover:text-white
                  "
                >
                  <span aria-hidden="true">♙</span>
                  Account
                </Link>

                <Link
                  to="/admin/settings"
                  onClick={closeMenus}
                  className="
                    flex items-center gap-3 rounded-xl
                    px-3 py-2.5 text-sm font-medium
                    text-[#53616A] transition
                    hover:bg-[#367F91]/10 hover:text-[#14243D]
                    dark:text-slate-300
                    dark:hover:bg-[#367F91]/20 dark:hover:text-white
                  "
                >
                  <span aria-hidden="true">⚙</span>
                  Settings
                </Link>
              </nav>

              <div className="border-t border-slate-100 p-2 dark:border-slate-700">
                <button
                  type="button"
                  onClick={() => {
                    closeMenus();
                    void onLogout();
                  }}
                  className="
                    flex w-full items-center gap-3
                    rounded-xl px-3 py-2.5 text-left
                    text-sm font-semibold text-red-600
                    transition hover:bg-red-50
                    dark:text-red-400 dark:hover:bg-red-500/10
                  "
                >
                  <span aria-hidden="true">↪</span>
                  Logout
                </button>
              </div>
            </div>
          )}
        </div>
      </div>
    </header>
  );
}

export default Topbar;
