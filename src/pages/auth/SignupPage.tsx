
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

  const handleChange = (
    field: keyof SignupFormValues,
    value: string
  ) => {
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

    if (
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(
        values.email.trim()
      )
    ) {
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

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    if (!validateForm()) return;

    setLoading(true);

    try {
      const response = await apiClient.post(
        "/auth/register",
        {
          name: values.name.trim(),
          email: values.email.trim().toLowerCase(),
          password: values.password,
        }
      );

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
        setError(
          "Unable to connect to the server. Please try again."
        );
      }
    } finally {
      setLoading(false);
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

        <div className="relative z-10 max-w-xl py-16">
          <div className="mb-6 inline-flex items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm text-blue-100 backdrop-blur">
            <Sparkles size={15} />
            Your next journey starts here
          </div>

          <h1 className="text-5xl font-bold leading-tight tracking-tight xl:text-6xl">
            Explore more.
            <br />
            Experience more.
            <br />
            <span className="text-sky-300">
              Travel better.
            </span>
          </h1>

          <p className="mt-6 max-w-md text-base leading-8 text-blue-100/80">
            Create your TourFlow account and discover unforgettable
            destinations, exciting experiences, and journeys worth
            remembering.
          </p>

          <div className="mt-10 space-y-5">
            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Globe2 size={21} className="text-sky-300" />
              </div>

              <div>
                <p className="font-semibold">
                  Discover destinations
                </p>
                <p className="text-sm text-blue-100/60">
                  Find your next favorite place.
                </p>
              </div>
            </div>

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <ShieldCheck size={21} className="text-sky-300" />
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

            <div className="flex items-center gap-4">
              <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-white/10">
                <Compass size={21} className="text-sky-300" />
              </div>

              <div>
                <p className="font-semibold">
                  Travel with confidence
                </p>
                <p className="text-sm text-blue-100/60">
                  Your journey, all in one place.
                </p>
              </div>
            </div>
          </div>
        </div>

        <div className="relative z-10 flex items-center justify-between border-t border-white/15 pt-6 text-xs text-blue-100/60">
          <span>© {new Date().getFullYear()} TourFlow</span>
          <span>Discover. Book. Experience.</span>
        </div>
      </section>

      {/* Right: Signup Form */}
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
              to="/login"
              className="text-sm font-semibold text-blue-700 hover:text-blue-800"
            >
              Sign in
            </Link>
          </div>

          {/* Form Heading */}
          <div className="mb-8">
            <div className="mb-5 flex h-12 w-12 items-center justify-center rounded-2xl bg-blue-100 text-blue-700">
              <Compass size={25} />
            </div>

            <p className="mb-2 text-sm font-semibold uppercase tracking-wider text-blue-700">
              Start your journey
            </p>

            <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">
              Create an account
            </h2>

            <p className="mt-3 text-sm leading-6 text-slate-500">
              Sign up to explore destinations and manage your travel
              bookings.
            </p>
          </div>

          {/* Registration Error */}
          <FormError
            message={error || null}
            title="Registration Error"
          />

          {/* Registration Success */}
          {success && (
            <div
              role="status"
              className="mb-5 flex items-start gap-3 rounded-xl border border-emerald-200 bg-emerald-50 p-4 text-sm text-emerald-700"
            >
              <CheckCircle2
                size={20}
                className="mt-0.5 shrink-0"
              />

              <div>
                <p className="font-semibold">
                  Registration successful
                </p>
                <p className="mt-1">{success}</p>
              </div>
            </div>
          )}

          {/* Signup Form */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <TextInput
              label="Full Name"
              name="name"
              value={values.name}
              onChange={(value) =>
                handleChange("name", value)
              }
              placeholder="Enter your full name"
              required
              autoComplete="name"
            />

            <TextInput
              label="Email Address"
              name="email"
              type="email"
              value={values.email}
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
              value={values.password}
              onChange={(value) =>
                handleChange("password", value)
              }
              placeholder="Minimum 8 characters"
            />

            <PasswordInput
              label="Confirm Password"
              name="confirmPassword"
              value={values.confirmPassword}
              onChange={(value) =>
                handleChange("confirmPassword", value)
              }
              placeholder="Re-enter your password"
            />

            <div className="flex items-start gap-2 text-xs leading-5 text-slate-500">
              <CheckCircle2
                size={16}
                className="mt-0.5 shrink-0 text-emerald-600"
              />

              <p>
                Your account details will be used to manage your
                TourFlow experience and bookings.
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

          {/* Login */}
          <div className="mt-8 border-t border-slate-200 pt-6 text-center">
            <p className="text-sm text-slate-600">
              Already have an account?{" "}
              <Link
                to="/login"
                className="font-semibold text-blue-700 transition hover:text-blue-800"
              >
                Sign in
              </Link>
            </p>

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

export default SignupPage;
