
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
      <div className="relative isolate overflow-hidden rounded-2xl border border-white/70 bg-white/50 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/50 dark:shadow-black/20">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#78B5C0]/15 blur-3xl" />

        <div className="relative z-10 space-y-4 p-6">
          {Array.from({ length: 5 }).map((_, index) => (
            <div
              key={index}
              className="h-12 animate-pulse rounded-xl border border-white/70 bg-white/45 dark:border-white/10 dark:bg-slate-800/60"
            />
          ))}
        </div>
      </div>
    );
  }

  if (staff.length === 0) {
    return (
      <div className="relative isolate overflow-hidden rounded-2xl border border-dashed border-white/80 bg-white/50 px-6 py-12 text-center shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/15 dark:bg-slate-900/50 dark:shadow-black/20">
        <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#78B5C0]/15 blur-3xl" />

        <div className="relative z-10">
          <span className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/25 dark:bg-[#78B5C0]/10 dark:text-[#78B5C0]">
            <svg
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              className="h-7 w-7"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M16 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2m6-10a4 4 0 1 0 0-8 4 4 0 0 0 0 8Zm10 10v-2a4 4 0 0 0-3-3.87m-1-11.13a4 4 0 0 1 0 7.75"
              />
            </svg>
          </span>

          <h3 className="mt-4 text-base font-bold text-[#14243D] dark:text-slate-100">
            No staff members found
          </h3>

          <p className="mt-2 text-sm text-[#53616A] dark:text-slate-400">
            Add a staff member or adjust your search filters.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative isolate overflow-hidden rounded-2xl border border-white/70 bg-white/50 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 hover:shadow-2xl hover:shadow-[#14243D]/10 dark:border-white/10 dark:bg-slate-900/50 dark:shadow-black/20 dark:hover:bg-slate-900/70 dark:hover:shadow-black/30">
      <div className="pointer-events-none absolute -right-16 -top-16 h-48 w-48 rounded-full bg-[#78B5C0]/15 blur-3xl" />

      <div className="relative z-10 overflow-x-auto">
        <table className="w-full min-w-212.5 text-left text-sm">
          <thead className="border-b border-white/70 bg-[#14243D]/4 dark:border-white/10 dark:bg-slate-950/40">
            <tr>
              <th className="px-5 py-4 font-semibold text-[#263F59] dark:text-slate-200">
                Staff Member
              </th>

              <th className="px-5 py-4 font-semibold text-[#263F59] dark:text-slate-200">
                Contact
              </th>

              <th className="px-5 py-4 font-semibold text-[#263F59] dark:text-slate-200">
                Role
              </th>

              <th className="px-5 py-4 font-semibold text-[#263F59] dark:text-slate-200">
                Account Status
              </th>

              <th className="px-5 py-4 font-semibold text-[#263F59] dark:text-slate-200">
                Joined
              </th>

              <th className="px-5 py-4 text-right font-semibold text-[#263F59] dark:text-slate-200">
                Actions
              </th>
            </tr>
          </thead>

          <tbody className="divide-y divide-white/70 dark:divide-white/10">
            {staff.map((member) => {
              const isProcessing = processingStaffId === member.id;

              return (
                <tr
                  key={member.id}
                  className="transition-colors duration-200 hover:bg-white/55 dark:hover:bg-slate-800/50"
                >
                  <td className="px-5 py-4">
                    <p className="font-semibold text-[#14243D] dark:text-slate-100">
                      {member.name}
                    </p>

                    <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
                      ID: {member.id}
                    </p>
                  </td>

                  <td className="px-5 py-4">
                    <p className="text-[#263F59] dark:text-slate-200">
                      {member.email}
                    </p>

                    <p className="mt-1 text-xs text-[#53616A] dark:text-slate-400">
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
                        className={`text-xs font-semibold ${
                          member.isActive
                            ? "text-[#367F91] dark:text-[#78B5C0]"
                            : "text-[#53616A] dark:text-slate-400"
                        }`}
                      >
                        {member.isActive ? "Active" : "Inactive"}
                      </span>
                    </div>
                  </td>

                  <td className="px-5 py-4 text-[#53616A] dark:text-slate-400">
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
