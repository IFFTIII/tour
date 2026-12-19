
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
      className={`relative inline-flex h-7 w-12 shrink-0 items-center rounded-full border shadow-sm backdrop-blur-xl transition-all duration-300 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        isActive
          ? "border-green-400/30 bg-green-500/80 shadow-green-900/10"
          : "border-white/70 bg-slate-300/70 shadow-slate-900/5"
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
