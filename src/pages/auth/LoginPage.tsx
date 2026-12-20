
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Compass,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

import Header from "../../components/layout/Header";
import TextInput from "../../components/ui/TextInput";
import PasswordInput from "../../components/ui/PasswordInput";
import Button from "../../components/ui/Button";

import FormError from "../../features/auth/component/FormError";
import { useAuthContext } from "../../context/AuthContext";

import type { LoginCredentials } from "../../features/auth/types/auth.types";

function LoginPage() {
  const navigate = useNavigate();
  const { login, isLoggingIn } = useAuthContext();

  const [credentials, setCredentials] = useState<LoginCredentials>({
    email: "",
    password: "",
  });

  const [error, setError] = useState("");

  const handleChange = (field: keyof LoginCredentials, value: string) => {
    setCredentials((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  const validateForm = (): boolean => {
    const email = credentials.email.trim();

    if (!email) {
      setError("Please enter your email address.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (!credentials.password) {
      setError("Please enter your password.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (isLoggingIn) return;

    setError("");

    if (!validateForm()) return;

    try {
      const response = await login({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      });

      const authenticatedUser = response.data.user;

      switch (authenticatedUser.role) {
        case "admin":
        case "staff":
          navigate("/admin", { replace: true });
          break;

        case "customer":
          navigate("/my-bookings", { replace: true });
          break;

        default:
          setError(
            "Your account has an invalid role. Please contact the administrator."
          );
      }
    } catch (err: unknown) {
      const errorObject = err as {
        message?: string;
        response?: {
          data?: {
            message?: string;
          };
        };
      };

      const message =
        errorObject.response?.data?.message ||
        errorObject.message ||
        "Invalid email or password. Please try again.";

      setError(message);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
      {/* Global Header */}
      <Header activePath="/login" />

      <main className="min-h-[calc(100vh-5rem)] bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422] lg:grid lg:grid-cols-2">
        {/* Left travel panel */}
        <section className="relative hidden min-h-screen overflow-hidden bg-[#14243D] p-12 text-white lg:flex lg:flex-col lg:justify-between xl:p-16">
          <div
            className="absolute inset-0 bg-cover bg-center opacity-35"
            style={{
              backgroundImage:
                "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85')",
            }}
          />

          <div className="absolute inset-0 bg-linear-to-br from-[#14243D]/95 via-[#14243D]/75 to-[#367F91]/70" />

          <div className="relative z-10">
            <Link to="/" className="inline-flex items-center gap-3">
              <span className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl font-black text-[#14243D]">
                T
              </span>
              <span className="text-2xl font-bold tracking-tight">
                TourFlow
              </span>
            </Link>
          </div>

          <div className="relative z-10 max-w-xl py-16">
            <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-[#D6E0E7] backdrop-blur-md">
              <Sparkles size={15} className="text-[#A9D6DE]" />
              Welcome back to your journey
            </div>

            <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">
              Your journey.
              <br />
              Your memories.
              <br />
              <span className="text-[#A9D6DE]">Your adventure.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-[#D6E0E7]/85">
              Sign in to your TourFlow account and continue discovering
              remarkable destinations and unforgettable travel experiences.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <Globe2 size={21} className="text-[#A9D6DE]" />
                </div>
                <div>
                  <p className="font-semibold">Explore destinations</p>
                  <p className="text-sm text-[#D6E0E7]/65">
                    Discover places worth visiting.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <ShieldCheck size={21} className="text-[#A9D6DE]" />
                </div>
                <div>
                  <p className="font-semibold">Secure account access</p>
                  <p className="text-sm text-[#D6E0E7]/65">
                    Access your account with confidence.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <Compass size={21} className="text-[#A9D6DE]" />
                </div>
                <div>
                  <p className="font-semibold">Manage your bookings</p>
                  <p className="text-sm text-[#D6E0E7]/65">
                    Keep your travel plans organized.
                  </p>
                </div>
              </div>
            </div>
          </div>

          <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-[#D6E0E7]/60">
            <span>© {new Date().getFullYear()} TourFlow</span>
            <span>Discover. Book. Experience.</span>
          </div>
        </section>

        {/* Login form */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-5 py-10 transition-colors duration-300 dark:bg-[#0B1422] sm:px-10 lg:px-12">
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15" />

          <div className="relative w-full max-w-md">
            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#78B5C0]/15 dark:text-[#8BCBD5]">
                <Compass size={25} />
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                Welcome back
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-4xl">
                Sign in to TourFlow
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                Enter your account details to continue your journey.
              </p>
            </div>

            <div className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-[#14243D]/8 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/30 sm:p-8">
              <FormError message={error || null} title="Login Failed" />

              <form onSubmit={handleSubmit} className="space-y-5" noValidate>
                <TextInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={credentials.email}
                  onChange={(value) => handleChange("email", value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />

                <PasswordInput
                  label="Password"
                  name="password"
                  value={credentials.password}
                  onChange={(value) => handleChange("password", value)}
                  placeholder="Enter your password"
                />

                <div className="flex justify-end">
                  <Link
                    to="/forgot-password"
                    className="text-sm font-semibold text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
                  >
                    Forgot Password?
                  </Link>
                </div>

                <Button
                  type="submit"
                  block
                  loading={isLoggingIn}
                  disabled={isLoggingIn}
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    Sign In
                    <ArrowRight size={17} />
                  </span>
                </Button>
              </form>

              <div className="mt-7 border-t border-slate-100 pt-6 text-center dark:border-slate-700">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Don&apos;t have an account?{" "}
                  <Link
                    to="/signup"
                    className="font-semibold text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
                  >
                    Create Account
                  </Link>
                </p>

                <Link
                  to="/"
                  className="mt-5 inline-block text-xs font-medium text-slate-400 transition hover:text-[#367F91] dark:text-slate-500 dark:hover:text-[#8BCBD5]"
                >
                  Back to Home
                </Link>
              </div>
            </div>

            <p className="mt-6 text-center text-xs text-slate-400 dark:text-slate-500">
              Discover. Book. Experience.
            </p>
          </div>
        </section>
      </main>
    </div>
  );
}

export default LoginPage;
