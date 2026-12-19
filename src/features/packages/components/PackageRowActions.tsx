
import Button from "../../../components/ui/Button";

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
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        disabled={loading}
        onClick={() => onEdit(packageId)}
      >
        Edit
      </Button>

      {isActive ? (
        <Button
          type="button"
          variant="danger"
          size="sm"
          disabled={loading}
          loading={loading}
          onClick={() => onDeactivate(packageId)}
        >
          Deactivate
        </Button>
      ) : (
        <Button
          type="button"
          variant="primary"
          size="sm"
          disabled={loading}
          loading={loading}
          onClick={() => onActivate(packageId)}
        >
          Activate
        </Button>
      )}

      <Button
        type="button"
        variant="danger"
        size="sm"
        disabled={loading}
        onClick={() => onDelete(packageId)}
      >
        Archive
      </Button>
    </div>
  );
}

export default PackageRowActions;
