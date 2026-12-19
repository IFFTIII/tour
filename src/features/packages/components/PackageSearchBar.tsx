
import SearchInput from "../../../components/ui/SearchInput";

interface PackageSearchBarProps {
  value: string;
  onChange: (value: string) => void;
  placeholder?: string;
  disabled?: boolean;
}

function PackageSearchBar({
  value,
  onChange,
  placeholder = "Search tour packages or destinations...",
  disabled = false,
}: PackageSearchBarProps) {
  return (
    <div className="w-full min-w-0 rounded-2xl border border-white/70 bg-white/55 p-1.5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 focus-within:border-[#367F91]/40 focus-within:shadow-[#367F91]/10 dark:border-white/10 dark:bg-[#172B3C]/75 dark:shadow-black/20 dark:focus-within:border-[#78B5C0]/40 dark:focus-within:shadow-[#367F91]/10">
      <SearchInput
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        disabled={disabled}
      />
    </div>
  );
}

export default PackageSearchBar;
