
import { useId, useState } from "react";

interface PasswordInputProps {
  label: string;
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
}

function PasswordInput({
  label,
  value,
  onChange,
  error,
  placeholder = "Enter your password",
  name = "password",
  required = false,
  disabled = false,
  autoComplete = "current-password",
}: PasswordInputProps) {
  const [showPassword, setShowPassword] = useState(false);

  const generatedId = useId();
  const inputId = `password-input-${generatedId}`;
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full min-w-0">
      {/* Label */}
      <label
        htmlFor={inputId}
        className="
          mb-2 block text-sm font-medium
          text-slate-700 dark:text-slate-200
        "
      >
        {label}

        {required && (
          <span
            className="ml-1 text-red-500"
            aria-hidden="true"
          >
            *
          </span>
        )}
      </label>

      {/* Password Field */}
      <div className="relative w-full min-w-0">
        <input
          id={inputId}
          name={name}
          type={showPassword ? "text" : "password"}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          placeholder={placeholder}
          required={required}
          disabled={disabled}
          autoComplete={autoComplete}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`
            block w-full min-w-0 rounded-xl border
            bg-white/35 px-4 py-3 pr-12
            text-sm text-slate-800
            shadow-sm backdrop-blur-xl
            outline-none transition-all duration-300
            placeholder:text-slate-400
            disabled:cursor-not-allowed
            disabled:bg-slate-100/50
            disabled:text-slate-400
            disabled:opacity-60
            dark:disabled:border-slate-700
            dark:disabled:bg-slate-800/60
            dark:disabled:text-slate-500
            ${
              error
                ? `
                  border-red-400/70 bg-red-50/40
                  focus:border-red-500 focus:ring-2 focus:ring-red-400/20
                  dark:border-red-500/50 dark:bg-red-950/30
                  dark:text-slate-100
                  dark:focus:border-red-400 dark:focus:ring-red-400/20
                `
                : `
                  border-white/70 hover:bg-white/45
                  focus:border-blue-400/60 focus:bg-white/55
                  focus:ring-2 focus:ring-blue-400/20
                  dark:border-slate-600/70
                  dark:bg-slate-800/50
                  dark:text-slate-100
                  dark:placeholder:text-slate-500
                  dark:hover:border-slate-500
                  dark:hover:bg-slate-800/70
                  dark:focus:border-[#78B5C0]
                  dark:focus:bg-slate-800/80
                  dark:focus:ring-[#367F91]/30
                `
            }
          `}
        />

        {/* Show / Hide Button */}
        <button
          type="button"
          onClick={() => setShowPassword((previous) => !previous)}
          disabled={disabled}
          aria-label={
            showPassword ? "Hide password" : "Show password"
          }
          aria-pressed={showPassword}
          className="
            absolute right-2.5 top-1/2
            inline-flex h-8 w-8
            -translate-y-1/2
            items-center justify-center
            rounded-lg border border-transparent
            text-slate-500
            transition-all duration-200
            hover:border-white/60
            hover:bg-white/60
            hover:text-slate-800
            focus-visible:outline-none
            focus-visible:ring-2
            focus-visible:ring-blue-500
            disabled:cursor-not-allowed
            disabled:opacity-50
            dark:text-slate-400
            dark:hover:border-slate-600
            dark:hover:bg-slate-700/80
            dark:hover:text-slate-100
            dark:focus-visible:ring-[#78B5C0]
          "
        >
          {showPassword ? (
            /* Eye-off Icon */
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M3 3l18 18" />
              <path d="M10.6 10.6a2 2 0 0 0 2.8 2.8" />
              <path d="M9.9 5.2A10.8 10.8 0 0 1 12 5c5 0 8.3 4.5 9 7-.3 1.1-1.1 2.4-2.2 3.5" />
              <path d="M6.2 6.2C4.3 7.4 3.3 9.3 3 12c.7 2.5 4 7 9 7 1 0 2-.2 2.9-.5" />
            </svg>
          ) : (
            /* Eye Icon */
            <svg
              viewBox="0 0 24 24"
              className="h-5 w-5"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              aria-hidden="true"
            >
              <path d="M2.5 12s3.5-7 9.5-7 9.5 7 9.5 7-3.5 7-9.5 7-9.5-7-9.5-7Z" />
              <circle cx="12" cy="12" r="3" />
            </svg>
          )}
        </button>
      </div>

      {/* Validation Error */}
      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-600 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default PasswordInput;
