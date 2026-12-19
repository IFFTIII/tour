
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="relative flex min-h-screen overflow-hidden bg-linear-to-br from-slate-100 via-blue-50 to-slate-100">
      {/* Background decoration */}
      <div
        className="pointer-events-none absolute -left-32 top-0 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl"
        aria-hidden="true"
      />
      <div
        className="pointer-events-none absolute -bottom-32 right-0 h-96 w-96 rounded-full bg-teal-400/10 blur-3xl"
        aria-hidden="true"
      />

      {/* Branding section */}
      <aside className="relative hidden w-1/2 flex-col justify-between overflow-hidden border-r border-white/10 bg-linear-to-br from-blue-950 via-blue-900 to-slate-950 p-12 text-white lg:flex">
        <div
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full border-[5px] border-teal-400/10"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -left-20 bottom-1/4 h-64 w-64 rounded-full bg-teal-400/10 blur-3xl"
          aria-hidden="true"
        />

        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-300/30 bg-teal-400/15 text-xl font-bold text-teal-200 shadow-lg shadow-teal-950/20 backdrop-blur-xl">
              T
            </div>

            <div>
              <h1 className="text-2xl font-bold tracking-wide">
                TourFlow
              </h1>
              <p className="text-xs text-blue-200">
                Explore Beyond
              </p>
            </div>
          </div>
        </div>

        <div className="relative z-10 max-w-lg">
          <p className="mb-4 text-sm font-semibold uppercase tracking-[0.2em] text-teal-300">
            Your Journey Starts Here
          </p>

          <h2 className="text-4xl font-bold leading-tight xl:text-5xl">
            Discover beautiful destinations.
            Manage every journey with confidence.
          </h2>

          <p className="mt-6 text-base leading-7 text-blue-200">
            Welcome to TourFlow, your platform for managing
            unforgettable travel experiences and tour bookings.
          </p>
        </div>

        <p className="relative z-10 text-sm text-blue-300">
          © {new Date().getFullYear()} TourFlow. All rights reserved.
        </p>
      </aside>

      {/* Authentication content */}
      <main className="relative z-10 flex min-h-screen w-full items-center justify-center px-5 py-12 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md">
          {/* Mobile branding */}
          <div className="mb-10 text-center lg:hidden">
            <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-2xl border border-teal-400/20 bg-teal-500/10 text-xl font-bold text-teal-700 shadow-sm">
              T
            </div>

            <h1 className="text-3xl font-bold text-blue-950">
              TourFlow
            </h1>
            <p className="mt-1 text-sm text-slate-500">
              Explore Beyond
            </p>
          </div>

          <Outlet />
        </div>
      </main>
    </div>
  );
}

export default AuthLayout;
