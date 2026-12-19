
import { useId } from "react";

export interface SelectOption {
  label: string;
  value: string;
}

interface SelectProps {
  label: string;
  options: SelectOption[];
  value: string;
  onChange: (value: string) => void;
  error?: string;
  placeholder?: string;
  name?: string;
  required?: boolean;
  disabled?: boolean;
  className?: string;
}

function Select({
  label,
  options,
  value,
  onChange,
  error,
  placeholder = "Select an option",
  name,
  required = false,
  disabled = false,
  className = "",
}: SelectProps) {
  const generatedId = useId();
  const selectId = `select-${generatedId}`;
  const errorId = `${selectId}-error`;

  return (
    <div className={`w-full min-w-0 ${className}`}>
      <label
        htmlFor={selectId}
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

      <div className="relative w-full min-w-0">
        <select
          id={selectId}
          name={name}
          value={value}
          onChange={(event) => onChange(event.target.value)}
          required={required}
          disabled={disabled}
          aria-invalid={Boolean(error)}
          aria-describedby={error ? errorId : undefined}
          className={`
            block min-h-11 w-full min-w-0 appearance-none
            rounded-xl border px-4 py-2.5 pr-11
            text-sm leading-5
            shadow-sm backdrop-blur-2xl
            outline-none transition-all duration-200
            disabled:cursor-not-allowed
            disabled:bg-slate-100/75
            disabled:text-slate-500
            disabled:opacity-70
            dark:disabled:border-slate-700
            dark:disabled:bg-slate-800/70
            dark:disabled:text-slate-500
            ${
              value
                ? "text-[#14243D] dark:text-slate-100"
                : "text-[#53616A]/75 dark:text-slate-400"
            }
            ${
              error
                ? `
                  border-red-400/80 bg-red-50/75
                  focus:border-red-500 focus:ring-2 focus:ring-red-400/20
                  dark:border-red-500/50 dark:bg-red-950/30
                  dark:text-slate-100
                  dark:focus:border-red-400 dark:focus:ring-red-400/20
                `
                : `
                  border-white/85 bg-white/65
                  hover:border-[#78B5C0] hover:bg-white/80
                  focus:border-[#367F91] focus:bg-white/90
                  focus:ring-2 focus:ring-[#367F91]/20
                  dark:border-slate-600/70 dark:bg-slate-800/60
                  dark:hover:border-slate-500 dark:hover:bg-slate-800/80
                  dark:focus:border-[#78B5C0]
                  dark:focus:bg-slate-800/90
                  dark:focus:ring-[#367F91]/30
                `
            }
          `}
        >
          <option
            value=""
            disabled
            className="bg-white text-slate-500 dark:bg-slate-900 dark:text-slate-400"
          >
            {placeholder}
          </option>

          {options.map((option) => (
            <option
              key={option.value}
              value={option.value}
              className="bg-white text-slate-800 dark:bg-slate-900 dark:text-slate-100"
            >
              {option.label}
            </option>
          ))}
        </select>

        <span
          className="
            pointer-events-none absolute inset-y-0 right-0
            flex w-11 items-center justify-center
          "
          aria-hidden="true"
        >
          <svg
            className={`
              h-4 w-4 shrink-0
              ${
                disabled
                  ? "text-slate-400 dark:text-slate-600"
                  : "text-[#367F91] dark:text-[#78B5C0]"
              }
            `}
            viewBox="0 0 24 24"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
          >
            <path d="m6 9 6 6 6-6" />
          </svg>
        </span>
      </div>

      {error && (
        <p
          id={errorId}
          role="alert"
          className="mt-1.5 text-xs font-medium text-red-700 dark:text-red-400"
        >
          {error}
        </p>
      )}
    </div>
  );
}

export default Select;
