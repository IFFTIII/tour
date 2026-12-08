
import { Link } from "react-router-dom";

const quickLinks = [
  { label: "Home", path: "/" },
  { label: "Tour Packages", path: "/packages" },
  { label: "Destinations", path: "/#destinations" },
  { label: "About Us", path: "/#about" },
  { label: "Contact", path: "/#contact" },
];

function Footer() {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="border-t border-slate-800 bg-blue-950 text-slate-300">
      <div className="mx-auto max-w-7xl px-4 py-12 sm:px-6 lg:px-8">
        <div className="grid grid-cols-1 gap-10 sm:grid-cols-2 lg:grid-cols-3">

          {/* Brand Information */}
          <div>
            <Link
              to="/"
              className="inline-flex items-center gap-3"
              aria-label="TourFlow home"
            >
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-blue-600 text-white">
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

              <span className="text-2xl font-bold tracking-tight text-white">
                TourFlow
              </span>
            </Link>

            <p className="mt-5 max-w-sm text-sm leading-7 text-slate-400">
              Discover destinations, explore exciting tour
              packages, and plan your next journey with
              TourFlow. Your next adventure starts here.
            </p>
          </div>

          {/* Quick Links */}
          <div>
            <h2 className="text-base font-semibold text-white">
              Quick Links
            </h2>

            <ul className="mt-5 space-y-3">
              {quickLinks.map((link) => (
                <li key={link.path}>
                  <Link
                    to={link.path}
                    className="text-sm text-slate-400 transition-colors hover:text-white"
                  >
                    {link.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          {/* Platform Information */}
          <div>
            <h2 className="text-base font-semibold text-white">
              Plan Your Journey
            </h2>

            <p className="mt-5 text-sm leading-7 text-slate-400">
              Browse available tour packages and submit a
              booking request. Our team can review your
              request and help you plan your trip.
            </p>

            <Link
              to="/packages"
              className="mt-5 inline-flex items-center gap-2 rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition-colors hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-400 focus-visible:ring-offset-2 focus-visible:ring-offset-blue-950"
            >
              Explore Packages
              <svg
                viewBox="0 0 24 24"
                className="h-4 w-4"
                fill="none"
                stroke="currentColor"
                strokeWidth="2"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M5 12h14m-7-7 7 7-7 7" />
              </svg>
            </Link>
          </div>
        </div>

        {/* Copyright */}
        <div className="mt-12 flex flex-col gap-3 border-t border-slate-800 pt-6 text-center sm:flex-row sm:items-center sm:justify-between sm:text-left">
          <p className="text-xs text-slate-400">
            © {currentYear} TourFlow. All rights reserved.
          </p>

          <p className="text-xs text-slate-500">
            Explore Beyond. Travel Better.
          </p>
        </div>
      </div>
    </footer>
  );
}

export default Footer;
