
import { useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

import {
  ArrowRight,
  CheckCircle2,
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
import apiClient from "../../services/apiClient";

interface SignupFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

function SignupPage() {
  const [values, setValues] = useState<SignupFormValues>({
    name: "",
    email: "",
    password: "",
    confirmPassword: "",
  });

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [loading, setLoading] = useState(false);

  const handleChange = (field: keyof SignupFormValues, value: string) => {
    setValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
    setSuccess("");
  };

  const validateForm = (): boolean => {
    if (values.name.trim().length < 3) {
      setError("Name must contain at least 3 characters.");
      return false;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email.trim())) {
      setError("Please enter a valid email address.");
      return false;
    }

    if (values.password.length < 8) {
      setError("Password must contain at least 8 characters.");
      return false;
    }

    if (values.password !== values.confirmPassword) {
      setError("Passwords do not match.");
      return false;
    }

    return true;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (loading || !validateForm()) return;

    setLoading(true);

    try {
      const response = await apiClient.post("/auth/register", {
        name: values.name.trim(),
        email: values.email.trim().toLowerCase(),
        password: values.password,
      });

      setSuccess(
        response.data?.message ||
          "Your account has been created successfully."
      );

      setValues({
        name: "",
        email: "",
        password: "",
        confirmPassword: "",
      });
    } catch (err: unknown) {
      if (axios.isAxiosError(err)) {
        const message =
          err.response?.data?.message ||
          "Registration failed. Please try again.";

        setError(message);
      } else {
        setError("Unable to connect to the server. Please try again.");
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
      {/* Global Header */}
      <Header activePath="/signup" />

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
              Your next journey starts here
            </div>

            <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">
              Explore more.
              <br />
              Experience more.
              <br />
              <span className="text-[#A9D6DE]">Travel better.</span>
            </h1>

            <p className="mt-6 max-w-md text-base leading-8 text-[#D6E0E7]/85">
              Create your TourFlow account and discover unforgettable
              destinations, exciting experiences, and journeys worth
              remembering.
            </p>

            <div className="mt-10 space-y-5">
              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <Globe2 size={21} className="text-[#A9D6DE]" />
                </div>
                <div>
                  <p className="font-semibold">Discover destinations</p>
                  <p className="text-sm text-[#D6E0E7]/65">
                    Find your next favorite place.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <ShieldCheck size={21} className="text-[#A9D6DE]" />
                </div>
                <div>
                  <p className="font-semibold">Manage your bookings</p>
                  <p className="text-sm text-[#D6E0E7]/65">
                    Keep your travel plans organized.
                  </p>
                </div>
              </div>

              <div className="flex items-center gap-4">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-white/10 bg-white/10">
                  <Compass size={21} className="text-[#A9D6DE]" />
                </div>
                <div>
                  <p className="font-semibold">Travel with confidence</p>
                  <p className="text-sm text-[#D6E0E7]/65">
                    Your journey, all in one place.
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

        {/* Signup form */}
        <section className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#F4F7F7] px-5 py-10 transition-colors duration-300 dark:bg-[#0B1422] sm:px-10 lg:px-12">
          <div className="pointer-events-none absolute -right-32 -top-32 h-80 w-80 rounded-full bg-[#78B5C0]/20 blur-3xl dark:bg-[#78B5C0]/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-32 h-80 w-80 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15" />

          <div className="relative w-full max-w-md">
            <div className="mb-8">
              <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#78B5C0]/15 dark:text-[#8BCBD5]">
                <Compass size={25} />
              </div>

              <p className="mb-2 text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                Start your journey
              </p>

              <h2 className="text-3xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-4xl">
                Create an account
              </h2>

              <p className="mt-3 text-sm leading-7 text-slate-500 dark:text-slate-400">
                Sign up to explore destinations and manage your travel bookings.
              </p>
            </div>

            <div className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-[#14243D]/8 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/90 dark:shadow-black/30 sm:p-8">
              <FormError message={error || null} title="Registration Error" />

              {success && (
                <div
                  role="status"
                  className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm leading-6 text-emerald-700 dark:border-emerald-900/60 dark:bg-emerald-950/40 dark:text-emerald-300"
                >
                  <CheckCircle2 size={20} className="mt-0.5 shrink-0" />
                  <div>
                    <p className="font-semibold">Registration successful</p>
                    <p className="mt-1">{success}</p>
                  </div>
                </div>
              )}

              <form onSubmit={handleSubmit} className="space-y-5">
                <TextInput
                  label="Full Name"
                  name="name"
                  value={values.name}
                  onChange={(value) => handleChange("name", value)}
                  placeholder="Enter your full name"
                  required
                  autoComplete="name"
                />

                <TextInput
                  label="Email Address"
                  name="email"
                  type="email"
                  value={values.email}
                  onChange={(value) => handleChange("email", value)}
                  placeholder="you@example.com"
                  required
                  autoComplete="email"
                />

                <PasswordInput
                  label="Password"
                  name="password"
                  value={values.password}
                  onChange={(value) => handleChange("password", value)}
                  placeholder="Minimum 8 characters"
                />

                <PasswordInput
                  label="Confirm Password"
                  name="confirmPassword"
                  value={values.confirmPassword}
                  onChange={(value) => handleChange("confirmPassword", value)}
                  placeholder="Re-enter your password"
                />

                <div className="flex items-start gap-2 rounded-xl bg-[#F4F7F7] p-3 text-xs leading-5 text-slate-500 dark:bg-slate-800 dark:text-slate-400">
                  <CheckCircle2
                    size={16}
                    className="mt-0.5 shrink-0 text-[#367F91] dark:text-[#8BCBD5]"
                  />
                  <p>
                    Your account details will be used to manage your TourFlow
                    experience and bookings.
                  </p>
                </div>

                <Button
                  type="submit"
                  block
                  loading={loading}
                  disabled={loading}
                >
                  <span className="inline-flex items-center justify-center gap-2">
                    Create Account
                    <ArrowRight size={17} />
                  </span>
                </Button>
              </form>

              <div className="mt-7 border-t border-slate-100 pt-6 text-center dark:border-slate-700">
                <p className="text-sm text-slate-600 dark:text-slate-300">
                  Already have an account?{" "}
                  <Link
                    to="/login"
                    className="font-semibold text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
                  >
                    Sign in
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

export default SignupPage;
