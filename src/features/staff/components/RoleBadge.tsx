
import type { StaffRole } from "../types/staff.types";

interface RoleBadgeProps {
  role: StaffRole;
}

function RoleBadge({ role }: RoleBadgeProps) {
  const styles: Record<StaffRole, string> = {
    admin: "bg-purple-100 text-purple-700",
    staff: "bg-blue-100 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center rounded-full px-3 py-1 text-xs font-semibold capitalize ${styles[role]}`}
    >
      {role}
    </span>
  );
}

export default RoleBadge;
