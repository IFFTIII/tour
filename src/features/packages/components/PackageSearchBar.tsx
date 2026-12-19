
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
    <div className="w-full min-w-0">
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
