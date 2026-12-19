
import { useId } from "react";

export type TextInputType =
  | "text"
  | "email"
  | "tel"
  | "number"
  | "date"
  | "password";

export interface TextInputProps {
  label: string;
  name?: string;
  value: string | number;
  onChange: (value: string) => void;
  type?: TextInputType;
  placeholder?: string;
  error?: string;
  required?: boolean;
  disabled?: boolean;
  autoComplete?: string;
  className?: string;
  min?: string | number;
  max?: string | number;
  step?: string | number;
}

function TextInput({
  label,
  name,
  value,
  onChange,
  type = "text",
  placeholder,
  error,
  required = false,
  disabled = false,
  autoComplete,
  className = "",
  min,
  max,
  step,
}: TextInputProps) {
  const generatedId = useId();
  const inputId = name || generatedId;
  const errorId = `${inputId}-error`;

  return (
    <div className="w-full min-w-0">
      <label
        htmlFor={inputId}
        className="
          mb-2 block text-sm font-semibold
          text-[#263F59] dark:text-slate-200
        "
      >
        {label}
        {required && (
          <span className="ml-1 text-red-600" aria-hidden="true">
            *
          </span>
        )}
      </label>

      <input
        id={inputId}
        name={name}
        type={type}
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        required={required}
        disabled={disabled}
        autoComplete={autoComplete}
        min={min}
        max={max}
        step={step}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? errorId : undefined}
        className={`
          block min-h-11 w-full min-w-0 rounded-xl border
          px-4 py-2.5 text-sm text-[#14243D]
          shadow-sm backdrop-blur-2xl
          outline-none transition-all duration-200
          placeholder:text-[#53616A]/65
          disabled:cursor-not-allowed
          disabled:border-slate-300/60
          disabled:bg-slate-100/65
          disabled:text-slate-500
          disabled:opacity-70
          dark:text-slate-100
          dark:placeholder:text-slate-500
          dark:disabled:border-slate-700
          dark:disabled:bg-slate-800/70
          dark:disabled:text-slate-500
          ${
            error
              ? `
                border-red-400/80 bg-red-50/75
                focus:border-red-500 focus:ring-2 focus:ring-red-400/20
                dark:border-red-500/50 dark:bg-red-950/30
                dark:focus:border-red-400 dark:focus:ring-red-400/20
              `
              : `
                border-white/85 bg-white/60
                hover:border-[#78B5C0] hover:bg-white/75
                focus:border-[#367F91] focus:bg-white/85
                focus:ring-2 focus:ring-[#367F91]/20
                dark:border-slate-600/70 dark:bg-slate-800/60
                dark:hover:border-slate-500 dark:hover:bg-slate-800/80
                dark:focus:border-[#78B5C0]
                dark:focus:bg-slate-800/90
                dark:focus:ring-[#367F91]/30
              `
          }
          ${className}
        `}
      />

      {error && (
        <p
          id={errorId}
          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
          role="alert"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default TextInput;
