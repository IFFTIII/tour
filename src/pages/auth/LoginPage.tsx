
import { useState, type FormEvent } from "react";
import { Link, useNavigate } from "react-router-dom";

import {
  ArrowRight,
  Compass,
  Globe2,
  ShieldCheck,
  Sparkles,
} from "lucide-react";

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

  // Handle input changes.
  const handleChange = (
    field: keyof LoginCredentials,
    value: string
  ) => {
    setCredentials((previous) => ({
      ...previous,
      [field]: value,
    }));

    setError("");
  };

  // Validate login form.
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

  // Submit login form.
  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (isLoggingIn) return;

    setError("");

    if (!validateForm()) return;

    try {
      // Step 1: Authenticate user.
      const response = await login({
        email: credentials.email.trim().toLowerCase(),
        password: credentials.password,
      });

      // Step 2: Get authenticated user.
      const authenticatedUser = response.data.user;

      // Step 3: Navigate according to user role.
      switch (authenticatedUser.role) {
        case "admin":
        case "staff":
          navigate("/admin", { replace: true });
          break;

        case "customer":
          navigate("/", { replace: true });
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
    <div className="min-h-screen bg-slate-50 lg:grid lg:grid-cols-2">

      {/* Left: Travel Visual Panel */}
      <section className="relative hidden min-h-screen overflow-hidden bg-[#10213f] p-12 text-white lg:flex lg:flex-col lg:justify-between">

        <div
          className="absolute inset-0 bg-cover bg-center opacity-35"
          style={{
            backgroundImage:
              "url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?auto=format&fit=crop&w=1800&q=85')",
          }}
        />

        <div className="absolute inset-0 bg-linear-to-br from-[#10213f]/95 via-[#10213f]/65 to-blue-950/80" />

        {/* Brand */}
        <div className="relative z-10">
          <Link to="/" className="inline-flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white text-xl font-black text-blue-900">
              T
            </div>

            <span className="text-2xl font-bold tracking-tight">
              TourFlow
            </span>
          </Link>
        </div>

        {/* Main Content */}
        <div className="relative z-10 max-w-xl py-16">

          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-100 backdrop-blur">
            <Sparkles size={15} />
            Welcome back to your journey
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">
            Your journey.
            <br />
            Your memories.
            <br />
            <span className="text-sky-300">
              Your adventure.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-blue-100/80">
            Sign in to your TourFlow account and continue discovering
            remarkable destinations and unforgettable travel experiences.
          </p>

          {/* Benefits */}
          <div className="mt-10 space-y-5">

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Globe2 size={21} className="text-sky-300" />
              </div>

              <div>
                <p className="font-semibold">
                  Explore destinations
                </p>

                <p className="text-sm text-blue-100/60">
                  Discover places worth visiting.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={21} className="text-sky-300" />
              </div>

              <div>
                <p className="font-semibold">
                  Secure account access
                </p>

                <p className="text-sm text-blue-100/60">
                  Access your account with confidence.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Compass size={21} className="text-sky-300" />
              </div>

              <div>
                <p className="font-semibold">
                  Manage your bookings
                </p>

                <p className="text-sm text-blue-100/60">
                  Keep your travel plans organized.
                </p>
              </div>
            </div>

          </div>
        </div>

        {/* Footer */}
        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-blue-100/60">
          <span>© {new Date().getFullYear()} TourFlow</span>
          <span>Discover. Book. Experience.</span>
        </div>
      </section>

      {/* Right: Login Form */}
      <section className="flex min-h-screen items-center justify-center px-5 py-10 sm:px-10 lg:px-12">

        <div className="w-full max-w-md">

          {/* Mobile Brand */}
          <div className="mb-10 flex items-center justify-between lg:hidden">

            <Link to="/" className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-blue-700 text-lg font-bold text-white">
                T
              </div>

              <span className="text-xl font-bold text-slate-900">
                TourFlow
              </span>
            </Link>

            <Link
              to="/signup"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Create Account
            </Link>

          </div>

          {/* Heading */}
          <div className="mb-8">

            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Compass size={25} />
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
              Welcome back
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Sign in to TourFlow
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Enter your account details to continue your journey.
            </p>

          </div>

          {/* Login Error */}
          <FormError
            message={error || null}
            title="Login Failed"
          />

          {/* Login Form */}
          <form
            onSubmit={handleSubmit}
            className="space-y-5"
            noValidate
          >

            <TextInput
              label="Email Address"
              name="email"
              type="email"
              value={credentials.email}
              onChange={(value) =>
                handleChange("email", value)
              }
              placeholder="you@example.com"
              required
              autoComplete="email"
            />

            <PasswordInput
              label="Password"
              name="password"
              value={credentials.password}
              onChange={(value) =>
                handleChange("password", value)
              }
              placeholder="Enter your password"
            />

            {/* Submit Button */}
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

          {/* Signup and Forgot Password */}
          <div className="mt-8 border-t border-slate-200 pt-6 text-center">

            <p className="text-sm text-slate-600">
              Don't have an account?{" "}

              <Link
                to="/signup"
                className="font-semibold text-blue-700 transition hover:text-blue-800"
              >
                Create Account
              </Link>
            </p>

            <div className="mt-4">
              <Link
                to="/forgot-password"
                className="text-sm font-medium text-slate-500 transition hover:text-blue-700"
              >
                Forgot Password?
              </Link>
            </div>

            <Link
              to="/"
              className="mt-5 inline-block text-xs font-medium text-slate-400 transition hover:text-slate-600"
            >
              Back to Home
            </Link>

          </div>

        </div>
      </section>
    </div>
  );
}

export default LoginPage;
