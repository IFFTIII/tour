
import type { StaffMember } from "../types/staff.types";
import RoleBadge from "./RoleBadge";
import ActiveToggle from "./ActiveToggle";
import StaffRowActions from "./StaffRowActions";

interface StaffTableProps {
  staff: StaffMember[];
  loading?: boolean;
  processingStaffId?: string | null;
  onEdit: (member: StaffMember) => void;
  onToggleStatus: (member: StaffMember) => void;
}

function StaffTable({
  staff,
  loading = false,
  processingStaffId = null,
  onEdit,
  onToggleStatus,
}: StaffTableProps) {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="space-y-4 p-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-12 animate-pulse rounded-lg bg-slate-100"
            />
          ))}
        </div>
      </div>
    );
  }

  if (staff.length === 0) {
    return (
      <div className="rounded-xl border border-dashed border-slate-300 bg-white px-6 py-12 text-center">
        <h3 className="text-base font-semibold text-slate-800">
          No staff members found
        </h3>
        <p className="mt-2 text-sm text-slate-500">
          Add a staff member or adjust your search filters.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-xl border border-slate-200 bg-white">
      <table className="w-full min-w-212.5 text-left text-sm">
        <thead className="border-b border-slate-200 bg-slate-50">
          <tr>
            <th className="px-5 py-4 font-semibold text-slate-600">
              Staff Member
            </th>
            <th className="px-5 py-4 font-semibold text-slate-600">
              Contact
            </th>
            <th className="px-5 py-4 font-semibold text-slate-600">
              Role
            </th>
            <th className="px-5 py-4 font-semibold text-slate-600">
              Account Status
            </th>
            <th className="px-5 py-4 font-semibold text-slate-600">
              Joined
            </th>
            <th className="px-5 py-4 text-right font-semibold text-slate-600">
              Actions
            </th>
          </tr>
        </thead>

        <tbody className="divide-y divide-slate-100">
          {staff.map((member) => {
            const isProcessing = processingStaffId === member.id;

            return (
              <tr
                key={member.id}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="px-5 py-4">
                  <p className="font-semibold text-slate-800">
                    {member.name}
                  </p>
                  <p className="mt-1 text-xs text-slate-500">
                    ID: {member.id}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <p className="text-slate-700">{member.email}</p>
                  <p className="mt-1 text-xs text-slate-500">
                    {member.phone || "No phone provided"}
                  </p>
                </td>

                <td className="px-5 py-4">
                  <RoleBadge role={member.role} />
                </td>

                <td className="px-5 py-4">
                  <div className="flex items-center gap-3">
                    <ActiveToggle
                      isActive={member.isActive}
                      disabled={isProcessing}
                      onChange={() => onToggleStatus(member)}
                    />

                    <span
                      className={`text-xs font-medium ${
                        member.isActive
                          ? "text-green-700"
                          : "text-slate-500"
                      }`}
                    >
                      {member.isActive ? "Active" : "Inactive"}
                    </span>
                  </div>
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {new Date(member.createdAt).toLocaleDateString("en-PK", {
                    day: "2-digit",
                    month: "short",
                    year: "numeric",
                  })}
                </td>

                <td className="px-5 py-4 text-right">
                  <div className="flex justify-end">
                    <StaffRowActions
                      isActive={member.isActive}
                      loading={isProcessing}
                      onEdit={() => onEdit(member)}
                      onToggleStatus={() => onToggleStatus(member)}
                    />
                  </div>
                </td>
              </tr>
            );
          })}
        </tbody>
      </table>
    </div>
  );
}

export default StaffTable;
