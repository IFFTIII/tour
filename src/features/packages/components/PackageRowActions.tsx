
import {
  Pencil,
  CheckCircle2,
  Ban,
  Archive,
  LoaderCircle,
} from "lucide-react";

interface PackageRowActionsProps {
  packageId: string;
  isActive: boolean;
  onEdit: (packageId: string) => void;
  onDeactivate: (packageId: string) => void;
  onActivate: (packageId: string) => void;
  onDelete: (packageId: string) => void;
  loading?: boolean;
}

function PackageRowActions({
  packageId,
  isActive,
  onEdit,
  onDeactivate,
  onActivate,
  onDelete,
  loading = false,
}: PackageRowActionsProps) {
  const iconButtonClass =
    "inline-flex h-9 w-9 items-center justify-center rounded-xl border bg-white/65 shadow-sm backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-40 disabled:hover:translate-y-0 dark:bg-[#172B3C]/80 dark:shadow-black/20";

  return (
    <div className="flex min-w-0 items-center justify-end gap-2">
      <button
        type="button"
        title="Edit package"
        aria-label="Edit package"
        disabled={loading}
        onClick={() => onEdit(packageId)}
        className={`${iconButtonClass} border-[#367F91]/25 text-[#367F91] hover:border-[#367F91]/50 hover:bg-[#E9F1F2] dark:border-[#78B5C0]/30 dark:text-[#78B5C0] dark:hover:border-[#78B5C0]/60 dark:hover:bg-[#244454]`}
      >
        <Pencil size={16} />
      </button>

      {isActive ? (
        <button
          type="button"
          title="Deactivate package"
          aria-label="Deactivate package"
          disabled={loading}
          onClick={() => onDeactivate(packageId)}
          className={`${iconButtonClass} border-amber-200/80 text-amber-600 hover:bg-amber-50 dark:border-amber-400/25 dark:text-amber-400 dark:hover:bg-amber-400/10`}
        >
          {loading ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <Ban size={17} />
          )}
        </button>
      ) : (
        <button
          type="button"
          title="Activate package"
          aria-label="Activate package"
          disabled={loading}
          onClick={() => onActivate(packageId)}
          className={`${iconButtonClass} border-emerald-200/80 text-emerald-600 hover:bg-emerald-50 dark:border-emerald-400/25 dark:text-emerald-400 dark:hover:bg-emerald-400/10`}
        >
          {loading ? (
            <LoaderCircle size={17} className="animate-spin" />
          ) : (
            <CheckCircle2 size={17} />
          )}
        </button>
      )}

      <button
        type="button"
        title="Archive package"
        aria-label="Archive package"
        disabled={loading}
        onClick={() => onDelete(packageId)}
        className={`${iconButtonClass} border-rose-200/80 text-rose-600 hover:bg-rose-50 dark:border-rose-400/25 dark:text-rose-400 dark:hover:bg-rose-400/10`}
      >
        <Archive size={17} />
      </button>
    </div>
  );
}

export default PackageRowActions;
