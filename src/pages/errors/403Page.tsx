
import { Link, useNavigate } from "react-router-dom";
import { ShieldX, ArrowLeft, Home } from "lucide-react";

import Button from "../../components/ui/Button";

function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <main className="relative isolate flex min-h-[70vh] items-center justify-center overflow-hidden bg-slate-50 px-4 py-12">
      {/* Ambient background effects */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -left-20 top-10 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 bottom-0 h-64 w-64 rounded-full bg-red-400/10 blur-3xl"
      />

      <section className="relative z-10 w-full max-w-lg rounded-2xl border border-white/70 bg-white/45 px-6 py-10 text-center shadow-xl shadow-slate-900/5 backdrop-blur-2xl sm:px-10 sm:py-12">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full border border-red-200/60 bg-red-50/70 text-red-600 shadow-sm backdrop-blur-lg">
          <ShieldX size={48} strokeWidth={1.5} />
        </div>

        <p className="mt-7 text-sm font-bold uppercase tracking-[0.2em] text-red-600">
          Error 403
        </p>

        <h1 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
          Access Denied
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-600">
          You don't have permission to access this page.
          Please contact your administrator if you believe
          you should have access.
        </p>

        <div className="mt-8 flex flex-col justify-center gap-3 sm:flex-row">
          <Button onClick={() => navigate(-1)} variant="outline">
            <ArrowLeft size={17} className="mr-2" />
            Go Back
          </Button>

          <Link to="/">
            <Button block>
              <Home size={17} className="mr-2" />
              Return Home
            </Button>
          </Link>
        </div>
      </section>
    </main>
  );
}

export default ForbiddenPage;
