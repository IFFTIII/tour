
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
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10 space-y-4 p-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-12 animate-pulse rounded-xl border border-white/50 bg-white/35"
            />
          ))}
        </div>
      </div>
    );
  }

  if (staff.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-dashed border-white/70 bg-white/45 px-6 py-12 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative z-10">
          <h3 className="text-base font-semibold text-slate-800">
            No staff members found
          </h3>
          <p className="mt-2 text-sm text-slate-500">
            Add a staff member or adjust your search filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative z-10 overflow-x-auto">
        <table className="w-full min-w-212.5` text-left text-sm">
          <thead className="border-b border-white/60 bg-white/25">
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

          <tbody className="divide-y divide-white/50">
            {staff.map((member) => {
              const isProcessing = processingStaffId === member.id;

              return (
                <tr
                  key={member.id}
                  className="transition-colors duration-200 hover:bg-white/35"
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
    </div>
  );
}

export default StaffTable;
