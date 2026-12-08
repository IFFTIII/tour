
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
          text-slate-400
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
          w-full rounded-xl border border-slate-300
          bg-white py-3 pl-11 pr-11
          text-sm text-slate-800 shadow-sm
          outline-none transition-all duration-200
          placeholder:text-slate-400
          focus:border-blue-500 focus:ring-2
          focus:ring-blue-100
          disabled:cursor-not-allowed
          disabled:bg-slate-100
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
            -translate-y-1/2 rounded-md
            p-1 text-slate-400
            hover:bg-slate-100 hover:text-slate-700
            focus-visible:outline-none
            focus-visible:ring-2 focus-visible:ring-blue-500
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
