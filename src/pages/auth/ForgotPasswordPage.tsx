import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import { ArrowLeft, Mail, ShieldCheck } from "lucide-react";

function ForgotPasswordPage() {
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setMessage("");
    setError("");

    if (!email.trim()) {
      setError("Please enter your email address.");
      return;
    }

    setMessage(
      "The password reset service is not connected yet. Please contact the administrator for assistance."
    );
  };

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-4 py-12">
      <div className="pointer-events-none absolute -left-32 -top-32 h-96 w-96 rounded-full bg-[#78B5C0]/20 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-40 -right-24 h-96 w-96 rounded-full bg-[#367F91]/10 blur-3xl" />

      <div className="relative w-full max-w-md">
        <div className="mb-7 text-center">
          <Link
            to="/"
            className="inline-flex items-center gap-3"
            aria-label="TourFlow home"
          >
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14243D] text-xl font-black text-white shadow-lg shadow-[#14243D]/20">
              T
            </span>
            <span className="text-2xl font-bold tracking-tight text-[#14243D]">
              Tour<span className="text-[#367F91]">Flow</span>
            </span>
          </Link>
        </div>

        <section className="rounded-3xl border border-white/80 bg-white/90 p-7 shadow-xl shadow-[#14243D]/8 backdrop-blur-xl sm:p-9">
          <div className="mb-7">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91]">
              <Mail size={27} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#367F91]">
              Account assistance
            </p>

            <h1 className="text-3xl font-bold tracking-tight text-[#14243D]">
              Forgot your password?
            </h1>

            <p className="mt-3 text-sm leading-7 text-slate-500">
              Enter the email address associated with your account. We’ll
              help you get back into your TourFlow account.
            </p>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div>
              <label
                htmlFor="email"
                className="mb-2 block text-sm font-semibold text-[#14243D]"
              >
                Email Address
              </label>

              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                placeholder="Enter your registered email"
                value={email}
                onChange={(event) => {
                  setEmail(event.target.value);
                  setError("");
                  setMessage("");
                }}
                required
                className="w-full rounded-xl border border-slate-200 bg-[#FAFCFC] px-4 py-3.5 text-sm text-[#14243D] outline-none transition placeholder:text-slate-400 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10"
              />
            </div>

            {error && (
              <div
                role="alert"
                className="rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700"
              >
                {error}
              </div>
            )}

            {message && (
              <div
                role="status"
                className="rounded-xl border border-amber-200 bg-amber-50 px-4 py-3 text-sm leading-6 text-amber-800"
              >
                {message}
              </div>
            )}

            <button
              type="submit"
              className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#367F91] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#367F91]/20 transition hover:bg-[#2D6D7D] focus:outline-none focus:ring-4 focus:ring-[#367F91]/20"
            >
              Send Reset Instructions
            </button>
          </form>

          <div className="mt-7 flex items-center justify-center border-t border-slate-100 pt-6">
            <Link
              to="/login"
              className="inline-flex items-center gap-2 text-sm font-semibold text-[#367F91] transition hover:text-[#14243D]"
            >
              <ArrowLeft size={16} />
              Back to Login
            </Link>
          </div>
        </section>

        <div className="mt-6 flex items-center justify-center gap-2 text-xs text-slate-400">
          <ShieldCheck size={14} />
          <span>TourFlow Account Support</span>
        </div>
      </div>
    </main>
  );
}

export default ForgotPasswordPage;