
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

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
  { label: "Destinations", path: "/#destinations" },
  { label: "About", path: "/#about" },
  { label: "Contact", path: "/#contact" },
];

function Header({
  activePath,
  onLogin,
}: HeaderProps) {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const navigate = useNavigate();

  const { user } = useAuthContext();

  const isCustomer = user?.role === "customer";
  const isAdminOrStaff =
    user?.role === "admin" || user?.role === "staff";

  const accountPath = isCustomer
    ? "/my-bookings"
    : "/admin";

  const accountLabel = isCustomer
    ? "My Bookings"
    : "Admin Dashboard";

  const isActive = (path: string) => {
    if (path.includes("#")) {
      return false;
    }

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

  const renderAccountLink = (mobile = false) => {
    if (!user || (!isCustomer && !isAdminOrStaff)) {
      return null;
    }

    return (
      <Link
        to={accountPath}
        onClick={mobile ? closeMobileMenu : undefined}
        aria-current={
          isActive(accountPath) ? "page" : undefined
        }
        className={
          mobile
            ? "block rounded-xl bg-blue-600 px-4 py-3 text-center text-sm font-semibold text-white hover:bg-blue-700"
            : "rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
        }
      >
        {accountLabel}
      </Link>
    );
  };

  return (
    <header className="sticky top-0 z-40 w-full border-b border-slate-200 bg-white/90 shadow-sm backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-4 sm:px-6 lg:px-8">
        {/* Logo / Brand */}
        <Link
          to="/"
          onClick={closeMobileMenu}
          className="flex shrink-0 items-center gap-2.5"
          aria-label="TourFlow home"
        >
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-600 text-white shadow-sm">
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

          <div className="leading-tight">
            <span className="block text-xl font-bold tracking-tight text-blue-950">
              TourFlow
            </span>

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-slate-500">
              Explore Beyond
            </span>
          </div>
        </Link>

        {/* Desktop Navigation */}
        <nav
          aria-label="Main navigation"
          className="hidden items-center gap-1 lg:flex"
        >
          {navigationLinks.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              aria-current={
                isActive(link.path) ? "page" : undefined
              }
              className={`
                rounded-lg px-3 py-2 text-sm font-medium
                transition-colors duration-200
                ${
                  isActive(link.path)
                    ? "bg-blue-50 text-blue-700"
                    : "text-slate-600 hover:bg-slate-100 hover:text-blue-700"
                }
              `}
            >
              {link.label}
            </Link>
          ))}
        </nav>

        {/* Desktop Account Actions */}
        <div className="hidden items-center gap-3 lg:flex">
          {user ? (
            renderAccountLink()
          ) : (
            <>
              <button
                type="button"
                onClick={handleSignup}
                className="rounded-xl border border-blue-600 px-5 py-2.5 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
              >
                Sign Up
              </button>

              <button
                type="button"
                onClick={handleLogin}
                className="rounded-xl bg-blue-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2"
              >
                Login
              </button>
            </>
          )}
        </div>

        {/* Mobile Menu Button */}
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
          className="inline-flex h-10 w-10 items-center justify-center rounded-lg text-slate-700 transition-colors hover:bg-slate-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 lg:hidden"
        >
          {isMobileMenuOpen ? (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="m18 6-12 12M6 6l12 12" />
            </svg>
          ) : (
            <svg
              viewBox="0 0 24 24"
              className="h-6 w-6"
              fill="none"
              stroke="currentColor"
              strokeWidth="2"
              strokeLinecap="round"
              aria-hidden="true"
            >
              <path d="M4 6h16M4 12h16M4 18h16" />
            </svg>
          )}
        </button>
      </div>

      {/* Mobile Navigation */}
      {isMobileMenuOpen && (
        <nav
          id="mobile-navigation"
          aria-label="Mobile navigation"
          className="border-t border-slate-200 bg-white px-4 py-4 shadow-lg sm:px-6 lg:hidden"
        >
          <div className="flex flex-col gap-1">
            {navigationLinks.map((link) => (
              <Link
                key={link.path}
                to={link.path}
                onClick={closeMobileMenu}
                aria-current={
                  isActive(link.path) ? "page" : undefined
                }
                className={`
                  rounded-lg px-4 py-3 text-sm font-medium
                  transition-colors
                  ${
                    isActive(link.path)
                      ? "bg-blue-50 text-blue-700"
                      : "text-slate-700 hover:bg-slate-100"
                  }
                `}
              >
                {link.label}
              </Link>
            ))}

            {/* Mobile Account Actions */}
            <div className="mt-2 border-t border-slate-200 pt-3">
              {user ? (
                renderAccountLink(true)
              ) : (
                <div className="grid grid-cols-2 gap-3">
                  <button
                    type="button"
                    onClick={handleSignup}
                    className="rounded-xl border border-blue-600 px-4 py-3 text-sm font-semibold text-blue-700 transition-colors hover:bg-blue-50"
                  >
                    Sign Up
                  </button>

                  <button
                    type="button"
                    onClick={handleLogin}
                    className="rounded-xl bg-blue-600 px-4 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700"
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
