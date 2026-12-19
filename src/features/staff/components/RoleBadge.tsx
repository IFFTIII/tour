
import type { StaffRole } from "../types/staff.types";

interface RoleBadgeProps {
  role: StaffRole;
}

function RoleBadge({ role }: RoleBadgeProps) {
  const styles: Record<StaffRole, string> = {
    admin:
      "border-[#A77E5A]/35 bg-[#A77E5A]/10 text-[#805B3D]",
    staff:
      "border-[#367F91]/30 bg-[#367F91]/10 text-[#263F59]",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize shadow-sm backdrop-blur-xl ${styles[role]}`}
    >
      <span
        aria-hidden="true"
        className={`h-1.5 w-1.5 rounded-full ${
          role === "admin" ? "bg-[#A77E5A]" : "bg-[#367F91]"
        }`}
      />

      {role}
    </span>
  );
}

export default RoleBadge;
