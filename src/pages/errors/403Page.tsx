
import { Link, useNavigate } from "react-router-dom";
import { ShieldX, ArrowLeft, Home } from "lucide-react";

import Button from "../../components/ui/Button";

function ForbiddenPage() {
  const navigate = useNavigate();

  return (
    <div className="flex min-h-[70vh] items-center justify-center px-4 py-12">
      <div className="w-full max-w-lg text-center">
        <div className="mx-auto flex h-24 w-24 items-center justify-center rounded-full bg-red-50 text-red-600">
          <ShieldX size={48} strokeWidth={1.5} />
        </div>

        <p className="mt-7 text-sm font-bold uppercase tracking-widest text-red-600">
          Error 403
        </p>

        <h1 className="mt-3 text-3xl font-bold text-slate-900">
          Access Denied
        </h1>

        <p className="mx-auto mt-4 max-w-md text-sm leading-6 text-slate-500">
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
      </div>
    </div>
  );
}

export default ForbiddenPage;
