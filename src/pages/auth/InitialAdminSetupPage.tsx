
import { useState, type FormEvent, type ChangeEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowLeft,
  CheckCircle2,
  KeyRound,
  LockKeyhole,
  ShieldCheck,
  UserRound,
} from "lucide-react";

import authService from "../../features/auth/services/authService";

interface SetupForm {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
  setupSecret: string;
}

function InitialAdminSetupPage() {
  const [form, setForm] = useState<SetupForm>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
    setupSecret: "",
  });

  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const handleChange = (event: ChangeEvent<HTMLInputElement>) => {
    const { name, value } = event.target;

    setForm((previous) => ({
      ...previous,
      [name]: value,
    }));

    setError("");
    setSuccess("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (form.name.trim().length < 3) {
      setError("Name must contain at least 3 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) {
      setError("Please enter a valid email address.");
      return;
    }

    if (form.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return;
    }

    if (form.password !== form.confirmPassword) {
      setError("Passwords do not match.");
      return;
    }

    if (!form.setupSecret.trim()) {
      setError("Admin setup key is required.");
      return;
    }

    setLoading(true);

    try {
      await authService.setupFirstAdmin({
        name: form.name.trim(),
        email: form.email.trim().toLowerCase(),
        password: form.password,
        setupSecret: form.setupSecret,
      });

      setSuccess(
        "Administrator account created. Redirecting to the dashboard..."
      );

      window.location.assign("/admin");
    } catch (err: unknown) {
      const apiError = err as {
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      setError(
        apiError.response?.data?.message ||
          "Unable to create the administrator account. Please try again."
      );
    } finally {
      setLoading(false);
    }
  };

  const inputClass =
    "w-full rounded-xl border border-slate-200 bg-[#FAFCFC] px-4 py-3.5 text-sm text-[#14243D] outline-none transition placeholder:text-slate-400 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:bg-slate-100 dark:border-slate-700 dark:bg-slate-800 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/15 dark:disabled:bg-slate-900";

  const labelClass =
    "mb-2 block text-sm font-semibold text-[#14243D] dark:text-slate-200";

  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-4 py-10 transition-colors duration-300 dark:bg-[#0B1422]">
      <div className="pointer-events-none absolute -left-40 -top-40 h-96 w-96 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />
      <div className="pointer-events-none absolute -bottom-40 -right-32 h-96 w-96 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15" />

      <div className="relative w-full max-w-xl">
        <div className="mb-7 text-center">
          <Link to="/" className="inline-flex items-center gap-3">
            <span className="flex h-12 w-12 items-center justify-center rounded-2xl bg-[#14243D] text-xl font-black text-white shadow-lg shadow-[#14243D]/20">
              T
            </span>

            <span className="text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100">
              Tour<span className="text-[#367F91] dark:text-[#8BCBD5]">Flow</span>
            </span>
          </Link>
        </div>

        <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-xl shadow-[#14243D]/8 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/30">
          <div className="bg-linear-to-br from-[#14243D] via-[#1D4055] to-[#367F91] px-7 py-8 text-white sm:px-9">
            <div className="mb-5 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/20 bg-white/10 text-[#B8E0E5]">
              <ShieldCheck size={29} />
            </div>

            <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8E0E5]">
              Secure account initialization
            </p>

            <h1 className="text-2xl font-bold tracking-tight sm:text-3xl">
              Initial Administrator Setup
            </h1>

            <p className="mt-3 max-w-md text-sm leading-7 text-white/75">
              Create the first administrator account for your TourFlow
              management portal.
            </p>
          </div>

          <div className="p-6 sm:p-9">
            {error && (
              <div
                role="alert"
                aria-live="assertive"
                className="mb-5 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm leading-6 text-red-700 dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
              >
                {error}
              </div>
            )}

            {success && (
              <div
                role="status"
                className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm leading-6 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
              >
                <CheckCircle2 size={19} className="mt-0.5 shrink-0" />
                {success}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div>
                <label htmlFor="name" className={labelClass}>
                  Full Name
                </label>

                <div className="relative">
                  <UserRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  />

                  <input
                    id="name"
                    name="name"
                    type="text"
                    autoComplete="name"
                    required
                    minLength={3}
                    maxLength={50}
                    value={form.name}
                    onChange={handleChange}
                    placeholder="Enter administrator name"
                    disabled={loading}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="email" className={labelClass}>
                  Email Address
                </label>

                <div className="relative">
                  <span className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500">
                    @
                  </span>

                  <input
                    id="email"
                    name="email"
                    type="email"
                    autoComplete="email"
                    required
                    value={form.email}
                    onChange={handleChange}
                    placeholder="admin@example.com"
                    disabled={loading}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="password" className={labelClass}>
                  Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  />

                  <input
                    id="password"
                    name="password"
                    type="password"
                    autoComplete="new-password"
                    required
                    minLength={8}
                    maxLength={72}
                    value={form.password}
                    onChange={handleChange}
                    placeholder="Create a strong password"
                    disabled={loading}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="confirmPassword" className={labelClass}>
                  Confirm Password
                </label>

                <div className="relative">
                  <LockKeyhole
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  />

                  <input
                    id="confirmPassword"
                    name="confirmPassword"
                    type="password"
                    autoComplete="new-password"
                    required
                    value={form.confirmPassword}
                    onChange={handleChange}
                    placeholder="Confirm your password"
                    disabled={loading}
                    className={`${inputClass} pl-11`}
                  />
                </div>
              </div>

              <div>
                <label htmlFor="setupSecret" className={labelClass}>
                  Private Admin Setup Key
                </label>

                <div className="relative">
                  <KeyRound
                    size={18}
                    className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 dark:text-slate-500"
                  />

                  <input
                    id="setupSecret"
                    name="setupSecret"
                    type="password"
                    autoComplete="off"
                    required
                    value={form.setupSecret}
                    onChange={handleChange}
                    placeholder="Enter your private setup key"
                    disabled={loading}
                    className={`${inputClass} pl-11`}
                  />
                </div>

                <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
                  This key must match the private key configured on your
                  backend. Never share it publicly.
                </p>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="flex w-full items-center justify-center gap-2 rounded-xl bg-[#367F91] px-4 py-3.5 text-sm font-semibold text-white shadow-lg shadow-[#367F91]/20 transition hover:bg-[#2D6D7D] focus:outline-none focus:ring-4 focus:ring-[#367F91]/20 disabled:cursor-not-allowed disabled:opacity-60 dark:bg-[#367F91] dark:hover:bg-[#438FA1] dark:focus:ring-[#78B5C0]/20"
              >
                {loading ? "Creating Administrator..." : "Create Administrator"}
              </button>
            </form>

            <div className="mt-7 border-t border-slate-100 pt-6 text-center dark:border-slate-700">
              <Link
                to="/login"
                className="inline-flex items-center gap-2 text-sm font-semibold text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
              >
                <ArrowLeft size={16} />
                Back to Login
              </Link>
            </div>
          </div>
        </section>

        <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
          TourFlow Administration Portal
        </p>
      </div>
    </main>
  );
}

export default InitialAdminSetupPage;
