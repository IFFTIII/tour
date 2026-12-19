
import { useId } from "react";

interface SearchInputProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
  className?: string;
}

function SearchInput({
  value,
  onChange,
  placeholder = "Search...",
  disabled = false,
  className = "",
}: SearchInputProps) {
  const inputId = useId();

  return (
    <div className={`relative w-full ${className}`}>
      {/* Search Icon */}
      <svg
        className="
          pointer-events-none absolute left-3.5
          top-1/2 h-5 w-5 -translate-y-1/2
          text-slate-400 dark:text-slate-500
        "
        viewBox="0 0 24 24"
        fill="none"
        stroke="currentColor"
        strokeWidth="2"
        aria-hidden="true"
      >
        <circle cx="11" cy="11" r="7" />
        <path d="m20 20-4-4" />
      </svg>

      {/* Search Input */}
      <input
        id={inputId}
        type="search"
        value={value}
        onChange={(event) => onChange(event.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        aria-label={placeholder}
        className="
          w-full rounded-xl border border-white/70
          bg-white/35 py-3 pl-11 pr-11
          text-sm text-slate-800 shadow-sm
          backdrop-blur-xl
          outline-none transition-all duration-300
          placeholder:text-slate-400
          hover:bg-white/45
          focus:border-blue-400/60
          focus:bg-white/55
          focus:ring-2 focus:ring-blue-400/20
          disabled:cursor-not-allowed
          disabled:bg-slate-100/50
          disabled:opacity-60
          dark:border-slate-600/70
          dark:bg-slate-800/50
          dark:text-slate-100
          dark:placeholder:text-slate-500
          dark:hover:border-slate-500
          dark:hover:bg-slate-800/70
          dark:focus:border-[#78B5C0]
          dark:focus:bg-slate-800/80
          dark:focus:ring-[#367F91]/30
          dark:disabled:border-slate-700
          dark:disabled:bg-slate-800/60
          dark:disabled:text-slate-500
        "
      />

      {/* Clear Button */}
      {value && !disabled && (
        <button
          type="button"
          onClick={() => onChange("")}
          aria-label="Clear search"
          className="
            absolute right-3 top-1/2
            -translate-y-1/2 rounded-lg
            border border-transparent
            p-1 text-slate-400
            transition-all duration-200
            hover:border-white/60
            hover:bg-white/60
            hover:text-slate-700
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-blue-500
            dark:text-slate-400
            dark:hover:border-slate-600
            dark:hover:bg-slate-700/80
            dark:hover:text-slate-100
            dark:focus-visible:ring-[#78B5C0]
          "
        >
          <svg
            viewBox="0 0 24 24"
            className="h-4 w-4"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="m18 6-12 12M6 6l12 12" />
          </svg>
        </button>
      )}
    </div>
  );
}

export default SearchInput;
