
import type { StaffRole } from "../types/staff.types";

interface RoleBadgeProps {
  role: StaffRole;
}

function RoleBadge({ role }: RoleBadgeProps) {
  const styles: Record<StaffRole, string> = {
    admin:
      "border-purple-400/25 bg-purple-400/10 text-purple-700",
    staff:
      "border-blue-400/25 bg-blue-400/10 text-blue-700",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize shadow-sm backdrop-blur-xl ${styles[role]}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          role === "admin" ? "bg-purple-500" : "bg-blue-500"
        }`}
      />

      {role}
    </span>
  );
}

export default RoleBadge;
