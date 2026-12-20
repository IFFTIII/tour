import { Link, useNavigate } from "react-router-dom";
import { ArrowLeft, Home, SearchX, Compass } from "lucide-react";

import Button from "../../components/ui/Button";

function NotFoundPage() {
  const navigate = useNavigate();

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-4 py-12 transition-colors duration-300 dark:bg-[#0B1422]">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#367F91]/15"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15"
      />

      <section className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-white/80 bg-white/85 px-6 py-10 text-center shadow-xl shadow-[#14243D]/8 backdrop-blur-xl transition duration-300 hover:shadow-2xl hover:shadow-[#14243D]/10 dark:border-slate-700/70 dark:bg-slate-900/85 dark:shadow-black/30 dark:hover:shadow-black/40 sm:px-10 sm:py-12">
        {/* Decorative element */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/15 blur-3xl dark:bg-[#78B5C0]/10"
        />

        <div className="relative z-10">
          <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-[#367F91]/20 bg-linear-to-br from-[#367F91]/10 via-[#78B5C0]/10 to-[#14243D]/5 text-[#367F91] shadow-lg shadow-[#14243D]/5 dark:border-[#78B5C0]/20 dark:from-[#367F91]/20 dark:via-[#78B5C0]/10 dark:to-[#14243D]/20 dark:text-[#8BCBD5] dark:shadow-black/20">
            <SearchX size={46} strokeWidth={1.5} />
          </div>

          <p className="mt-7 inline-flex items-center rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.2em] text-[#367F91] dark:border-[#78B5C0]/25 dark:bg-[#78B5C0]/10 dark:text-[#8BCBD5]">
            Error 404 · Not Found
          </p>

          <h1 className="mt-4 text-3xl font-extrabold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-4xl">
            Page Not Found
          </h1>

          <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 dark:text-slate-300 sm:text-base">
            Sorry, the page you're looking for doesn't exist or may have been
            moved. Check the address or return to the homepage.
          </p>

          <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#367F91]/15 bg-[#367F91]/5 px-4 py-2 text-xs font-medium text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10 dark:text-[#8BCBD5]">
            <Compass size={15} />
            Your next adventure is waiting
          </div>

          <div className="mt-9 flex flex-col justify-center gap-3 sm:flex-row">
            <Button onClick={() => navigate(-1)} variant="outline">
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

          <p className="mt-9 border-t border-slate-100 pt-5 text-xs font-medium tracking-wide text-slate-400 dark:border-slate-700 dark:text-slate-500">
            TourFlow · Discover. Book. Experience.
          </p>
        </div>
      </section>
    </main>
  );
}

export default NotFoundPage;