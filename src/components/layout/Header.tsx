
import { useEffect, useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Menu,
  Moon,
  Sun,
  X,
} from "lucide-react";

import { useAuthContext } from "../../context/AuthContext";

interface HeaderUser {
  name: string;
}

interface HeaderProps {
  activePath: string;
  user?: HeaderUser | null;
  onLogin?: () => void;
}

const navigationLinks = [
  { label: "Home", path: "/" },
  { label: "Packages", path: "/packages" },
  { label: "Destinations", path: "/destinations" },
  { label: "Our Team", path: "/team" },
  { label: "About", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Header({ activePath, onLogin }: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

  const [isDarkMode, setIsDarkMode] = useState(
    () => localStorage.getItem("tourflow-theme") === "dark"
  );

  const navigate = useNavigate();
  const { user } = useAuthContext();

  useEffect(() => {
    document.documentElement.classList.toggle("dark", isDarkMode);

    document.documentElement.style.colorScheme = isDarkMode
      ? "dark"
      : "light";

    localStorage.setItem(
      "tourflow-theme",
      isDarkMode ? "dark" : "light"
    );
  }, [isDarkMode]);

  const toggleTheme = () => {
    setIsDarkMode((previous) => !previous);
  };

  const isCustomer = user?.role === "customer";

  const isAdminOrStaff =
    user?.role === "admin" || user?.role === "staff";

  const accountPath = isCustomer ? "/my-bookings" : "/admin";

  const accountLabel = isCustomer
    ? "My Bookings"
    : "Admin Dashboard";

  const isActive = (path: string) => {
    if (path === "/") {
      return activePath === "/";
    }

    return (
      activePath === path ||
      activePath.startsWith(`${path}/`)
    );
  };

  const closeMobileMenu = () => {
    setIsMobileMenuOpen(false);
  };

  const handleLogin = () => {
    closeMobileMenu();

    if (onLogin) {
      onLogin();
    } else {
      navigate("/login");
    }
  };

  const handleSignup = () => {
    closeMobileMenu();
    navigate("/signup");
  };

  const renderThemeButton = (mobile = false) => (
    <button
      type="button"
      onClick={toggleTheme}
      aria-label={
        isDarkMode ? "Switch to light mode" : "Switch to dark mode"
      }
      aria-pressed={isDarkMode}
      title={isDarkMode ? "Switch to light mode" : "Switch to dark mode"}
      className={`
        inline-flex shrink-0 items-center justify-center gap-2
        rounded-xl border border-white/80
        bg-white/65 text-[#263F59]
        shadow-sm backdrop-blur-xl
        transition-all duration-300
        hover:-translate-y-0.5 hover:border-[#367F91]/50
        hover:bg-white/90 hover:text-[#367F91]
        focus-visible:outline-none focus-visible:ring-2
        focus-visible:ring-[#367F91]
        dark:border-slate-600 dark:bg-slate-800/80
        dark:text-slate-100 dark:hover:border-slate-500
        dark:hover:bg-slate-700 dark:hover:text-[#8BCBD5]
        ${
          mobile
            ? "w-full justify-center px-4 py-3"
            : "size-10"
        }
      `}
    >
      {isDarkMode ? (
        <Sun className="size-5" />
      ) : (
        <Moon className="size-5" />
      )}

      {mobile && (
        <span className="text-sm font-semibold">
          {isDarkMode ? "Light Mode" : "Dark Mode"}
        </span>
      )}
    </button>
  );

  const renderAccountLink = (mobile = false) => {
    if (!user || (!isCustomer && !isAdminOrStaff)) {
      return null;
    }

    return (
      <Link
        to={accountPath}
        onClick={mobile ? closeMobileMenu : undefined}
        aria-current={isActive(accountPath) ? "page" : undefined}
        className={`
          inline-flex min-w-0 items-center justify-center gap-2
          rounded-xl border border-[#78B5C0]/40
          bg-linear-to-r from-[#263F59]/95 to-[#367F91]/95
          px-4 py-2.5 text-sm font-semibold text-white
          shadow-lg shadow-[#14243D]/15
          backdrop-blur-2xl transition duration-300
          hover:-translate-y-0.5 hover:brightness-110
          hover:shadow-xl
          ${mobile ? "w-full py-3" : ""}
        `}
      >
        {accountLabel}
        <ArrowRight className="size-4 shrink-0" />
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-white/65 bg-white/65 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-950/85 dark:shadow-black/20">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between gap-3 px-4 sm:px-6 lg:px-8">
        {/* Brand */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="group flex min-w-0 shrink-0 items-center gap-3"
          aria-label="TourFlow home"
        >
          <div className="flex size-11 shrink-0 items-center justify-center rounded-xl border border-white/35 bg-linear-to-br from-[#367F91] to-[#263F59] text-white shadow-lg shadow-[#367F91]/20 transition duration-300 group-hover:-translate-y-0.5">
            <svg
              viewBox="0 0 24 24"
              className="size-6"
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

          <div className="min-w-0 leading-tight">
            <span className="block truncate text-xl font-bold tracking-tight text-[#14243D] dark:text-slate-100">
              TourFlow
            </span>

            <span className="mt-1 block text-[9px] font-semibold uppercase tracking-[0.2em] text-[#367F91] dark:text-[#8BCBD5]">
              Explore Beyond
            </span>
          </div>
        </Link>

        {/* Desktop navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationLinks.map((link) => {
            const active = isActive(link.path);

            return (
              <Link
                key={link.path}
                to={link.path}
                aria-current={active ? "page" : undefined}
                className={`
                  relative rounded-xl border px-3.5 py-2.5
                  text-sm font-semibold transition-all duration-300
                  ${
                    active
                      ? "border-[#367F91]/30 bg-[#367F91]/15 text-[#14243D] shadow-sm backdrop-blur-xl dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-[#B9E8EF]"
                      : "border-transparent text-[#53616A] hover:border-white/80 hover:bg-white/65 hover:text-[#367F91] dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/80 dark:hover:text-[#8BCBD5]"
                  }
                `}
              >
                {link.label}

                {active && (
                  <span className="absolute bottom-0 left-1/2 h-0.5 w-6 -translate-x-1/2 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />
                )}
              </Link>
            );
          })}
        </nav>

        {/* Desktop account actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {renderThemeButton()}

          {user ? (
            renderAccountLink()
          ) : (
            <>
              <button
                type="button"
                onClick={handleSignup}
                className="rounded-xl border border-white/85 bg-white/55 px-5 py-2.5 text-sm font-semibold text-[#263F59] shadow-sm backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-700"
              >
                Sign Up
              </button>

              <button
                type="button"
                onClick={handleLogin}
                className="rounded-xl border border-[#367F91]/40 bg-linear-to-r from-[#263F59] to-[#367F91] px-5 py-2.5 text-sm font-semibold text-white shadow-md shadow-[#14243D]/15 backdrop-blur-xl transition duration-300 hover:-translate-y-0.5 hover:brightness-110 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91]"
              >
                Login
              </button>
            </>
          )}
        </div>

        {/* Mobile controls */}
        <div className="flex shrink-0 items-center gap-2 lg:hidden">
          {renderThemeButton()}

          <button
            type="button"
            onClick={() =>
              setIsMobileMenuOpen((previous) => !previous)
            }
            aria-label={
              isMobileMenuOpen
                ? "Close navigation menu"
                : "Open navigation menu"
            }
            aria-expanded={isMobileMenuOpen}
            aria-controls="mobile-navigation"
            className="inline-flex size-10 shrink-0 items-center justify-center rounded-xl border border-white/80 bg-white/65 text-[#263F59] shadow-sm backdrop-blur-xl transition duration-300 hover:border-[#367F91]/50 hover:bg-white/90 hover:text-[#367F91] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] dark:border-slate-600 dark:bg-slate-800/80 dark:text-slate-100 dark:hover:border-slate-500 dark:hover:bg-slate-700 dark:hover:text-[#8BCBD5]"
          >
            {isMobileMenuOpen ? (
              <X className="size-5" />
            ) : (
              <Menu className="size-5" />
            )}
          </button>
        </div>
      </div>

      {/* Mobile navigation */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-white/70 bg-white/80 px-4 py-4 shadow-xl shadow-[#14243D]/10 backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700 dark:bg-slate-950/95 dark:shadow-black/30 sm:px-6 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigationLinks.map((link) => {
              const active = isActive(link.path);

              return (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={closeMobileMenu}
                  aria-current={active ? "page" : undefined}
                  className={`
                    rounded-xl border px-4 py-3 text-sm font-semibold
                    transition-all duration-200
                    ${
                      active
                        ? "border-[#367F91]/30 bg-[#367F91]/15 text-[#14243D] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/25 dark:text-[#B9E8EF]"
                        : "border-transparent text-[#53616A] hover:border-white/80 hover:bg-white/75 hover:text-[#367F91] dark:text-slate-300 dark:hover:border-slate-600 dark:hover:bg-slate-800/80 dark:hover:text-[#8BCBD5]"
                    }
                  `}
                >
                  {link.label}
                </Link>
              );
            })}

            <div className="mt-3 flex flex-col gap-3 border-t border-[#DCE2E3]/80 pt-4 dark:border-slate-700">
              {renderThemeButton(true)}

              {user ? (
                renderAccountLink(true)
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleSignup}
                    className="rounded-xl border border-white/85 bg-white/65 px-4 py-3 text-sm font-semibold text-[#263F59] backdrop-blur-xl transition hover:bg-white dark:border-slate-600 dark:bg-slate-800 dark:text-slate-100 dark:hover:bg-slate-700"
                  >
                    Sign Up
                  </button>

                  <button
                    type="button"
                    onClick={handleLogin}
                    className="rounded-xl border border-[#367F91]/40 bg-linear-to-r from-[#263F59] to-[#367F91] px-4 py-3 text-sm font-semibold text-white shadow-md backdrop-blur-xl transition hover:brightness-110"
                  >
                    Login
                  </button>
                </div>
              )}
            </div>
          </div>
        </nav>
      )}
    </header>
  );
}

export default Header;
