
import Select, {
  type SelectOption,
} from "../../../components/ui/Select";

export type PackageSortOption =
  | "featured"
  | "price-asc"
  | "price-desc"
  | "duration-asc"
  | "duration-desc"
  | "name-asc";

interface SortSelectProps {
  value: PackageSortOption;
  onChange: (value: PackageSortOption) => void;
  disabled?: boolean;
}

const sortOptions: SelectOption[] = [
  { label: "Featured", value: "featured" },
  { label: "Price: Low to High", value: "price-asc" },
  { label: "Price: High to Low", value: "price-desc" },
  { label: "Duration: Short to Long", value: "duration-asc" },
  { label: "Duration: Long to Short", value: "duration-desc" },
  { label: "Package Name: A to Z", value: "name-asc" },
];

function SortSelect({
  value,
  onChange,
  disabled = false,
}: SortSelectProps) {
  return (
    <div className="w-full min-w-0 rounded-2xl border border-white/70 bg-white/45 p-1.5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl transition-colors duration-200 dark:border-white/10 dark:bg-[#172B3C]/75 dark:shadow-black/20 sm:w-64">
      <Select
        label="Sort by"
        name="package-sort"
        options={sortOptions}
        value={value}
        onChange={(selectedValue) =>
          onChange(selectedValue as PackageSortOption)
        }
        disabled={disabled}
      />
    </div>
  );
}

export default SortSelect;
