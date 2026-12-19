import { Link, useNavigate } from "react-router-dom";
import { ShieldX, ArrowLeft, Home, ShieldCheck } from "lucide-react";

import Button from "../../components/ui/Button";

function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <main className="relative isolate flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-4 py-12">
      {/* Ambient background */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-24 -top-24 h-96 w-96 rounded-full bg-[#78B5C0]/20 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 -right-24 h-96 w-96 rounded-full bg-red-400/10 blur-3xl"
      />

      <section className="relative z-10 w-full max-w-lg overflow-hidden rounded-3xl border border-white/80 bg-white/85 px-6 py-10 text-center shadow-xl shadow-[#14243D]/8 backdrop-blur-xl sm:px-10 sm:py-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-3xl border border-red-200/70 bg-red-50 text-red-600 shadow-sm">
          <ShieldX size={46} strokeWidth={1.5} />
        </div>

        <p className="mt-7 text-xs font-bold uppercase tracking-[0.2em] text-red-600">
          Error 403 · Forbidden
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
          Access Denied
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-7 text-slate-500 sm:text-base">
          You don't have permission to access this page. Please contact your
          administrator if you believe you should have access.
        </p>

        <div className="mt-7 inline-flex items-center gap-2 rounded-full border border-[#367F91]/15 bg-[#367F91]/5 px-4 py-2 text-xs font-medium text-[#367F91]">
          <ShieldCheck size={15} />
          Your account remains secure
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

        <p className="mt-9 border-t border-slate-100 pt-5 text-xs font-medium tracking-wide text-slate-400">
          TourFlow · Discover. Book. Experience.
        </p>
      </section>
    </main>
  );
}

export default ForbiddenPage;