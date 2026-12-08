
import { Outlet } from "react-router-dom";

function AuthLayout() {
  return (
    <div className="flex min-h-screen bg-slate-50">

      {/* Branding section */}
      <aside className="relative hidden w-1/2 flex-col justify-between overflow-hidden bg-blue-950 p-12 text-white lg:flex">
        <div className="relative z-10">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-teal-500 text-xl font-bold">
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

        {/* Decorative background elements */}
        <div
          className="pointer-events-none absolute -bottom-32 -right-24 h-96 w-96 rounded-full border-5 border-teal-400/10"
          aria-hidden="true"
        />

        <div
          className="pointer-events-none absolute -right-20 top-1/3 h-72 w-72 rounded-full bg-blue-500/20 blur-3xl"
          aria-hidden="true"
        />

        <p className="relative z-10 text-sm text-blue-300">
          © {new Date().getFullYear()} TourFlow. All rights reserved.
        </p>
      </aside>

      {/* Authentication content */}
      <main className="flex min-h-screen w-full items-center justify-center px-5 py-12 lg:w-1/2 lg:px-12">
        <div className="w-full max-w-md">

          {/* Mobile branding */}
          <div className="mb-10 text-center lg:hidden">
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
