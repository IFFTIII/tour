
import { useMemo, useState, type FormEvent } from "react";

import {
  Search,
  Plus,
  Users,
  UserCheck,
  UserX,
  MoreHorizontal,
  Mail,
  ShieldCheck,
  X,
  UserPlus,
  RefreshCw,
} from "lucide-react";

import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";

type StaffStatus = "active" | "inactive";

interface StaffMember {
  id: string;
  name: string;
  email: string;
  role: "staff";
  status: StaffStatus;
  createdAt: string;
}

interface StaffFormValues {
  name: string;
  email: string;
  password: string;
  confirmPassword: string;
}

const initialStaff: StaffMember[] = [
  {
    id: "1",
    name: "Ali Khan",
    email: "ali@example.com",
    role: "staff",
    status: "active",
    createdAt: "2026-11-20",
  },
  {
    id: "2",
    name: "Ahmed Hussain",
    email: "ahmed@example.com",
    role: "staff",
    status: "active",
    createdAt: "2026-11-25",
  },
  {
    id: "3",
    name: "Sara Ahmed",
    email: "sara@example.com",
    role: "staff",
    status: "inactive",
    createdAt: "2026-12-01",
  },
];

const emptyForm: StaffFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

function StaffManagementPage() {
  const [staff, setStaff] = useState<StaffMember[]>(initialStaff);

  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState<
    "all" | StaffStatus
  >("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] =
    useState<StaffFormValues>(emptyForm);

  const [formError, setFormError] = useState("");

  const [visibleMenu, setVisibleMenu] = useState<string | null>(null);

  // Staff statistics.
  const totalStaff = staff.length;
  const activeStaff = staff.filter(
    (member) => member.status === "active"
  ).length;
  const inactiveStaff = totalStaff - activeStaff;

  // Search and filter staff.
  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "all" ||
        member.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [staff, search, statusFilter]);

  // Update form fields.
  const handleChange = (
    field: keyof StaffFormValues,
    value: string
  ) => {
    setFormValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setFormError("");
  };

  // Create a staff member locally (API integration comes next).
  const handleCreateStaff = (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();
    setFormError("");

    const name = formValues.name.trim();
    const email = formValues.email.trim().toLowerCase();

    if (name.length < 3) {
      setFormError("Name must contain at least 3 characters.");
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (formValues.password.length < 8) {
      setFormError("Password must contain at least 8 characters.");
      return;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    const emailExists = staff.some(
      (member) => member.email.toLowerCase() === email
    );

    if (emailExists) {
      setFormError("A staff account with this email already exists.");
      return;
    }

    const newStaff: StaffMember = {
      id: crypto.randomUUID(),
      name,
      email,
      role: "staff",
      status: "active",
      createdAt: new Date().toISOString().split("T")[0],
    };

    setStaff((previous) => [newStaff, ...previous]);

    setFormValues(emptyForm);
    setIsModalOpen(false);
  };

  // Toggle staff status locally.
  const handleToggleStatus = (id: string) => {
    setStaff((previous) =>
      previous.map((member) =>
        member.id === id
          ? {
              ...member,
              status:
                member.status === "active"
                  ? "inactive"
                  : "active",
            }
          : member
      )
    );

    setVisibleMenu(null);
  };

  const openCreateModal = () => {
    setFormValues(emptyForm);
    setFormError("");
    setIsModalOpen(true);
  };

  const closeCreateModal = () => {
    setIsModalOpen(false);
    setFormValues(emptyForm);
    setFormError("");
  };

  return (
    <div className="min-h-screen space-y-7 bg-slate-50 p-4 sm:p-6 lg:p-8">

      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <div className="mb-2 flex items-center gap-2 text-sm text-slate-500">
            <span>Dashboard</span>
            <span>/</span>
            <span className="font-medium text-slate-700">
              Staff Management
            </span>
          </div>

          <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
            Staff Management
          </h1>

          <p className="mt-2 text-sm text-slate-500">
            Manage your team, create staff accounts and control access.
          </p>
        </div>

        <Button onClick={openCreateModal}>
          <span className="inline-flex items-center gap-2">
            <Plus size={18} />
            Add New Staff
          </span>
        </Button>
      </div>

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">

        <StatCard
          title="Total Staff"
          value={totalStaff}
          icon={<Users size={21} />}
          iconClass="bg-blue-100 text-blue-700"
          description="All registered staff"
        />

        <StatCard
          title="Active Staff"
          value={activeStaff}
          icon={<UserCheck size={21} />}
          iconClass="bg-emerald-100 text-emerald-700"
          description="Currently active accounts"
        />

        <StatCard
          title="Inactive Staff"
          value={inactiveStaff}
          icon={<UserX size={21} />}
          iconClass="bg-rose-100 text-rose-700"
          description="Deactivated accounts"
        />

      </div>

      {/* Staff Directory */}
      <section className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">

        {/* Directory Header */}
        <div className="flex flex-col justify-between gap-4 border-b border-slate-200 p-5 lg:flex-row lg:items-center">

          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Staff Directory
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              View and manage all registered staff members.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">

            {/* Search */}
            <div className="relative min-w-0 sm:w-64">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search staff..."
                className="h-11 w-full rounded-xl border border-slate-200 bg-white pl-10 pr-4 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
              />
            </div>

            {/* Status Filter */}
            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as "all" | StaffStatus
                )
              }
              className="h-11 rounded-xl border border-slate-200 bg-white px-4 text-sm text-slate-700 outline-none focus:border-blue-500"
            >
              <option value="all">All Staff</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
            </select>

          </div>
        </div>

        {/* Staff Table */}
        {filteredStaff.length > 0 ? (
          <div className="overflow-x-auto">
            <table className="w-full min-w-175 text-left">

              <thead className="bg-slate-50">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Staff Member
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Role
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Joined Date
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">

                {filteredStaff.map((member) => (
                  <tr
                    key={member.id}
                    className="transition hover:bg-slate-50"
                  >

                    {/* Staff Member */}
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">

                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full bg-blue-100 text-sm font-bold uppercase text-blue-700">
                          {member.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </div>

                        <div>
                          <p className="font-semibold text-slate-900">
                            {member.name}
                          </p>

                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <Mail size={13} />
                            {member.email}
                          </p>
                        </div>

                      </div>
                    </td>

                    {/* Role */}
                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                        <ShieldCheck size={14} />
                        {member.role}
                      </span>
                    </td>

                    {/* Status */}
                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
                          member.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : "bg-rose-50 text-rose-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            member.status === "active"
                              ? "bg-emerald-500"
                              : "bg-rose-500"
                          }`}
                        />

                        {member.status}
                      </span>
                    </td>

                    {/* Joined Date */}
                    <td className="px-6 py-4 text-sm text-slate-600">
                      {new Date(
                        `${member.createdAt}T00:00:00`
                      ).toLocaleDateString("en-GB", {
                        day: "2-digit",
                        month: "short",
                        year: "numeric",
                      })}
                    </td>

                    {/* Actions */}
                    <td className="px-6 py-4 text-right">
                      <div className="relative inline-block">

                        <button
                          type="button"
                          onClick={() =>
                            setVisibleMenu(
                              visibleMenu === member.id
                                ? null
                                : member.id
                            )
                          }
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900"
                          aria-label={`Actions for ${member.name}`}
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {visibleMenu === member.id && (
                          <div className="absolute right-0 top-full z-20 mt-1 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-left shadow-xl">

                            <button
                              type="button"
                              onClick={() =>
                                handleToggleStatus(member.id)
                              }
                              className="flex w-full items-center gap-2 px-4 py-3 text-sm text-slate-700 transition hover:bg-slate-50"
                            >
                              <RefreshCw size={15} />

                              {member.status === "active"
                                ? "Deactivate Account"
                                : "Activate Account"}
                            </button>

                          </div>
                        )}

                      </div>
                    </td>

                  </tr>
                ))}

              </tbody>
            </table>
          </div>
        ) : (
          <div className="px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl bg-slate-100 text-slate-400">
              <Users size={26} />
            </div>

            <h3 className="font-semibold text-slate-900">
              No staff members found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              Try changing your search or status filter.
            </p>
          </div>
        )}

        {/* Table Footer */}
        <div className="border-t border-slate-200 px-6 py-4">
          <p className="text-xs text-slate-500">
            Showing {filteredStaff.length} of {totalStaff} staff members
          </p>
        </div>

      </section>

      {/* Create Staff Modal */}
      {isModalOpen && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCreateModal();
            }
          }}
        >

          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl bg-white shadow-2xl">

            {/* Modal Header */}
            <div className="flex items-center justify-between border-b border-slate-200 px-6 py-5">

              <div>
                <div className="mb-1 flex items-center gap-2">
                  <div className="flex h-9 w-9 items-center justify-center rounded-xl bg-blue-100 text-blue-700">
                    <UserPlus size={18} />
                  </div>

                  <h2 className="text-lg font-bold text-slate-900">
                    Create Staff Account
                  </h2>
                </div>

                <p className="text-sm text-slate-500">
                  Add a new member to your team.
                </p>
              </div>

              <button
                type="button"
                onClick={closeCreateModal}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>

            </div>

            {/* Modal Form */}
            <form
              onSubmit={handleCreateStaff}
              className="space-y-5 p-6"
              noValidate
            >

              <TextInput
                label="Full Name"
                name="name"
                type="text"
                value={formValues.name}
                onChange={(value) => handleChange("name", value)}
                placeholder="Enter staff full name"
                required
              />

              <TextInput
                label="Email Address"
                name="email"
                type="email"
                value={formValues.email}
                onChange={(value) => handleChange("email", value)}
                placeholder="staff@example.com"
                required
              />

              <TextInput
                label="Password"
                name="password"
                type="password"
                value={formValues.password}
                onChange={(value) => handleChange("password", value)}
                placeholder="Minimum 8 characters"
                required
              />

              <TextInput
                label="Confirm Password"
                name="confirmPassword"
                type="password"
                value={formValues.confirmPassword}
                onChange={(value) =>
                  handleChange("confirmPassword", value)
                }
                placeholder="Confirm staff password"
                required
              />

              {/* Role Notice */}
              <div className="flex items-start gap-3 rounded-xl border border-blue-100 bg-blue-50 p-4">
                <ShieldCheck
                  size={19}
                  className="mt-0.5 shrink-0 text-blue-700"
                />

                <div>
                  <p className="text-sm font-semibold text-blue-900">
                    Staff access
                  </p>

                  <p className="mt-1 text-xs leading-5 text-blue-800">
                    This account will be assigned the Staff role.
                    Administrator permissions cannot be assigned here.
                  </p>
                </div>
              </div>

              {/* Form Error */}
              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                >
                  {formError}
                </div>
              )}

              {/* Form Actions */}
              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">

                <Button
                  type="button"
                  variant="outline"
                  onClick={closeCreateModal}
                >
                  Cancel
                </Button>

                <Button type="submit">
                  <span className="inline-flex items-center gap-2">
                    <UserPlus size={16} />
                    Create Staff
                  </span>
                </Button>

              </div>

            </form>
          </div>
        </div>
      )}

    </div>
  );
}

// Statistics Card
interface StatCardProps {
  title: string;
  value: number;
  icon: React.ReactNode;
  iconClass: string;
  description: string;
}

function StatCard({
  title,
  value,
  icon,
  iconClass,
  description,
}: StatCardProps) {
  return (
    <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">

      <div className="flex items-center justify-between">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value.toString().padStart(2, "0")}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 items-center justify-center rounded-xl ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="mt-3 text-xs text-slate-500">
        {description}
      </p>

    </div>
  );
}

export default StaffManagementPage;
