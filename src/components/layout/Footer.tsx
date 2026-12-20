import { Link } from "react-router-dom";
import { ArrowRight, Compass, MapPin } from "lucide-react";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Tour Packages", path: "/packages" },
  { label: "Destinations", path: "/destinations" },
  { label: "About Us", path: "/about" },
  { label: "Contact", path: "/contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative isolate mt-auto overflow-hidden border-t border-[#DCE2E3] bg-[#F5F8F8] text-[#263F59] shadow-[0_-12px_40px_rgba(20,36,61,0.06)] backdrop-blur-2xl transition-colors duration-300 dark:border-slate-700/80 dark:bg-slate-950 dark:text-slate-200 dark:shadow-[0_-12px_40px_rgba(0,0,0,0.2)]">
      {/* Background decorations */}
      <div
        className="pointer-events-none absolute -left-32 -top-32 size-96 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute -bottom-40 -right-24 size-96 rounded-full bg-[#263F59]/10 blur-3xl dark:bg-[#263F59]/50"
        aria-hidden="true"
      />

      <div
        className="pointer-events-none absolute right-1/3 top-0 size-72 rounded-full bg-[#A77E5A]/10 blur-3xl dark:bg-[#A77E5A]/5"
        aria-hidden="true"
      />

      <div className="relative mx-auto max-w-7xl px-4 py-14 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3 lg:gap-16">
          {/* Brand section */}
          <div>
            <Link
              to="/"
              className="group inline-flex items-center gap-3"
              aria-label="TourFlow home"
            >
              <div className="flex size-12 items-center justify-center rounded-2xl border border-white/20 bg-linear-to-br from-[#367F91] to-[#263F59] text-white shadow-lg shadow-black/20 transition duration-300 group-hover:-translate-y-1">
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

              <div className="leading-tight">
                <span className="block text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100">
                  TourFlow
                </span>

                <span className="mt-1 block text-[10px] font-semibold uppercase tracking-[0.22em] text-[#367F91] dark:text-[#8BCBD5]">
                  Explore Beyond
                </span>
              </div>
            </Link>

            <p className="mt-6 max-w-sm text-sm leading-7 text-[#53616A] dark:text-slate-300">
              Discover remarkable destinations, explore thoughtfully
              selected tour packages, and experience the extraordinary
              beauty of northern Pakistan with TourFlow.
            </p>

            <div className="mt-6 inline-flex items-center gap-2 rounded-full border border-[#367F91]/20 bg-[#367F91]/5 px-4 py-2 text-xs font-semibold text-[#263F59] shadow-sm backdrop-blur-2xl dark:border-slate-600 dark:bg-slate-900/80 dark:text-[#B9E8EF]">
              <MapPin className="size-3.5 text-[#367F91] dark:text-[#8BCBD5]" />
              Discover Northern Pakistan
            </div>
          </div>

          {/* Quick links */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#14243D] dark:text-slate-100">
              Explore TourFlow
            </h2>

            <div className="mt-3 h-0.5 w-10 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

            <ul className="mt-6 space-y-4">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="group inline-flex items-center gap-2 text-sm text-[#53616A] transition duration-200 hover:translate-x-1 hover:text-[#367F91] focus-visible:outline-none focus-visible:text-[#367F91] dark:text-slate-300 dark:hover:text-[#8BCBD5] dark:focus-visible:text-[#8BCBD5]"
                  >
                    <span className="size-1 rounded-full bg-[#367F91]/70 transition group-hover:bg-[#367F91] dark:bg-[#78B5C0]/80 dark:group-hover:bg-[#8BCBD5]" />
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Call to action */}
          <div>
            <h2 className="text-sm font-bold uppercase tracking-[0.16em] text-[#14243D] dark:text-slate-100">
              Start Your Journey
            </h2>

            <div className="mt-3 h-0.5 w-10 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

            <p className="mt-6 text-sm leading-7 text-[#53616A] dark:text-slate-300">
              Browse destinations and available tour packages, then
              submit your booking request. Our team can review your
              request and help you plan your next journey.
            </p>

            <Link
              to="/packages"
              className="group mt-7 inline-flex max-w-full items-center gap-3 rounded-xl border border-[#367F91]/30 bg-[#367F91]/10 px-5 py-3.5 text-sm font-semibold text-[#263F59] shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl transition duration-300 hover:-translate-y-0.5 hover:border-[#367F91]/60 hover:bg-[#367F91]/15 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] dark:border-[#78B5C0]/40 dark:bg-slate-900/80 dark:text-slate-100 dark:shadow-black/20 dark:hover:border-[#78B5C0]/70 dark:hover:bg-slate-800 dark:focus-visible:ring-[#78B5C0]"
            >
              <Compass className="size-4 shrink-0 text-[#367F91] dark:text-[#8BCBD5]" />
              <span>Explore Packages</span>
              <ArrowRight className="size-4 shrink-0 transition-transform duration-300 group-hover:translate-x-1" />
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-14 h-px bg-linear-to-r from-transparent via-[#367F91]/25 to-transparent dark:via-slate-700" />

        <div className="flex flex-col gap-4 pt-7 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-[#53616A] dark:text-slate-400">
            © {currentYear} TourFlow. All rights reserved.
          </p>

          <p className="text-xs font-semibold tracking-wide text-[#367F91] dark:text-[#8BCBD5]">
            Explore Beyond. Travel Better.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;