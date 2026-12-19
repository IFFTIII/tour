
import Button from "../../../components/ui/Button";

interface StaffRowActionsProps {
  isActive: boolean;
  loading?: boolean;
  onEdit: () => void;
  onToggleStatus: () => void;
}

function StaffRowActions({
  isActive,
  loading = false,
  onEdit,
  onToggleStatus,
}: StaffRowActionsProps) {
  return (
    <div className="flex flex-wrap items-center justify-end gap-2">
      <Button
        type="button"
        variant="outline"
        size="sm"
        onClick={onEdit}
        disabled={loading}
      >
        Edit
      </Button>

      <Button
        type="button"
        variant={isActive ? "danger" : "secondary"}
        size="sm"
        onClick={onToggleStatus}
        loading={loading}
        disabled={loading}
      >
        {isActive ? "Deactivate" : "Activate"}
      </Button>
    </div>
  );
}

export default StaffRowActions;
