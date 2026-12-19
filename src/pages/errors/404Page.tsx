
import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Home, SearchX } from "lucide-react";

import Button from "../../components/ui/Button";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <div className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden px-4 py-12">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 top-10 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl"
      />
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-violet-400/10 blur-3xl"
      />

      {/* Main card */}
      <div className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/70 bg-white/45 px-6 py-10 text-center shadow-xl shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-2xl hover:shadow-slate-900/10 sm:px-10 sm:py-12">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10">
          {/* Error icon */}
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-blue-300/30 bg-linear-to-br from-blue-500/10 via-indigo-500/10 to-violet-500/10 text-blue-600 shadow-lg shadow-blue-900/5 backdrop-blur-xl">
            <SearchX size={46} strokeWidth={1.5} />
          </div>

          {/* Error label */}
          <p className="mt-7 inline-flex items-center rounded-full border border-blue-300/30 bg-blue-500/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-blue-700">
            Error 404
          </p>

          {/* Heading */}
          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-slate-900 sm:text-4xl">
            Page Not Found
          </h1>

          {/* Description */}
          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-600 sm:text-base">
            Sorry, the page you're looking for doesn't exist
            or may have been moved. Check the address or return
            to the homepage.
          </p>

          {/* Actions */}
          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button
              onClick={() => navigate(-1)}
              variant="outline"
            >
              <ArrowLeft size={17} className="mr-2" />
              Go Back
            </Button>

            <Link to="/" className="sm:inline-flex">
              <Button block>
                <Home size={17} className="mr-2" />
                Return Home
              </Button>
            </Link>
          </div>

          {/* Footer */}
          <p className="mt-9 border-t border-white/60 pt-5 text-xs font-medium tracking-wide text-slate-400">
            TourFlow · Explore your next destination
          </p>
        </div>
      </div>
    </div>
  );
}

export default NotFoundPage;
