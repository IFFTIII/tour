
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
      aria-label={isActive ? "Deactivate staff account" : "Activate staff account"}
      disabled={disabled}
      onClick={() => onChange(!isActive)}
      className={`relative inline-flex h-6 w-11 items-center rounded-full transition-colors focus:outline-none focus:ring-2 focus:ring-blue-500 focus:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-50 ${
        isActive ? "bg-green-600" : "bg-slate-300"
      }`}
    >
      <span
        className={`inline-block h-4 w-4 transform rounded-full bg-white shadow transition-transform ${
          isActive ? "translate-x-6" : "translate-x-1"
        }`}
      />
    </button>
  );
}

export default ActiveToggle;
