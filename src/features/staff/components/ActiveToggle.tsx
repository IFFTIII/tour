
interface ActiveToggleProps {
  isActive: boolean;
  onChange: (nextValue: boolean) => void;
  disabled?: boolean;
}

function ActiveToggle({
  isActive,
  onChange,
  disabled = false,
}: ActiveToggleProps) {
  return (
    <button
      type="button"
      role="switch"
      aria-checked={isActive}
      aria-label={
        isActive ? "Deactivate staff account" : "Activate staff account"
      }
      disabled={disabled}
      onClick={() => onChange(!isActive)}
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border shadow-sm backdrop-blur-xl transition-all duration-300 focus:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 focus-visible:ring-offset-white dark:focus-visible:ring-[#78B5C0] dark:focus-visible:ring-offset-slate-900 disabled:cursor-not-allowed disabled:opacity-50 ${
        isActive
          ? "border-[#367F91]/40 bg-[#367F91] shadow-[#367F91]/20"
          : "border-white/80 bg-[#DCE2E3]/80 shadow-[#14243D]/5 dark:border-slate-600 dark:bg-slate-700/80 dark:shadow-black/20"
      }`}
    >
      <span
        className={`inline-block h-5 w-5 transform rounded-full border border-white/80 bg-white shadow-md transition-transform duration-300 ${
          isActive ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default ActiveToggle;
