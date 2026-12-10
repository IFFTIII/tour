
import {
  useCallback,
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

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

import axios from "axios";

import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";
import apiClient from "../../services/apiClient";

type StaffStatus = "active" | "inactive" | "suspended";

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

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
}

interface StaffListResult {
  users?: StaffMember[];
  items?: StaffMember[];
  pagination?: unknown;
}

const emptyForm: StaffFormValues = {
  name: "",
  email: "",
  password: "",
  confirmPassword: "",
};

const getErrorMessage = (error: unknown): string => {
  if (axios.isAxiosError(error)) {
    const responseData = error.response?.data as
      | { message?: string; errors?: unknown }
      | undefined;

    if (responseData?.message) {
      return responseData.message;
    }

    if (error.response?.status === 401) {
      return "Your session has expired. Please log in again.";
    }

    if (error.response?.status === 403) {
      return "You do not have permission to manage staff accounts.";
    }

    if (!error.response) {
      return "Unable to connect to the server. Check that your backend is running.";
    }
  }

  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
};

const normalizeStaff = (value: unknown): StaffMember[] => {
  if (!Array.isArray(value)) {
    return [];
  }

  return value
    .filter(
      (item): item is Record<string, unknown> =>
        typeof item === "object" && item !== null
    )
    .map((item) => ({
      id: String(item.id ?? item._id ?? ""),
      name: String(item.name ?? ""),
      email: String(item.email ?? ""),
      role: "staff" as const,
      status: (
        ["active", "inactive", "suspended"].includes(
          String(item.status)
        )
          ? item.status
          : "active"
      ) as StaffStatus,
      createdAt: String(item.createdAt ?? ""),
    }))
    .filter((member) => member.id && member.email);
};

function StaffManagementPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    "all" | StaffStatus
  >("all");

  const [isModalOpen, setIsModalOpen] = useState(false);
  const [formValues, setFormValues] =
    useState<StaffFormValues>(emptyForm);

  const [formError, setFormError] = useState("");
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [isLoading, setIsLoading] = useState(true);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [updatingStaffId, setUpdatingStaffId] =
    useState<string | null>(null);

  const [visibleMenu, setVisibleMenu] =
    useState<string | null>(null);

  // Load actual staff records from the backend.
  const fetchStaff = useCallback(async () => {
    setIsLoading(true);
    setPageError("");

    try {
      const response = await apiClient.get<
        ApiEnvelope<StaffListResult | StaffMember[]>
      >("/users/staff", {
        params: {
          page: 1,
          limit: 100,
        },
      });

      const result = response.data.data;

      let records: unknown;

      if (Array.isArray(result)) {
        records = result;
      } else {
        records = result.users ?? result.items ?? [];
      }

      setStaff(normalizeStaff(records));
    } catch (error: unknown) {
      setPageError(getErrorMessage(error));
    } finally {
      setIsLoading(false);
    }
  }, []);

  useEffect(() => {
    void fetchStaff();
  }, [fetchStaff]);

  // Statistics.
  const totalStaff = staff.length;

  const activeStaff = staff.filter(
    (member) => member.status === "active"
  ).length;

  const inactiveStaff = staff.filter(
    (member) => member.status === "inactive"
  ).length;

  // Search and filter.
  const filteredStaff = useMemo(() => {
    return staff.filter((member) => {
      const searchValue = search.toLowerCase();

      const matchesSearch =
        member.name.toLowerCase().includes(searchValue) ||
        member.email.toLowerCase().includes(searchValue);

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

  // Create staff account through backend.
  const handleCreateStaff = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setFormError("");
    setSuccessMessage("");

    const name = formValues.name.trim();
    const email = formValues.email.trim().toLowerCase();

    if (name.length < 3) {
      setFormError(
        "Name must contain at least 3 characters."
      );
      return;
    }

    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      setFormError("Please enter a valid email address.");
      return;
    }

    if (
      formValues.password.length < 8 ||
      formValues.password.length > 72
    ) {
      setFormError(
        "Password must contain between 8 and 72 characters."
      );
      return;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setFormError("Passwords do not match.");
      return;
    }

    setIsSubmitting(true);

    try {
      await apiClient.post("/users/staff", {
        name,
        email,
        password: formValues.password,
      });

      setFormValues(emptyForm);
      setIsModalOpen(false);
      setSuccessMessage(
        "Staff account created successfully."
      );

      await fetchStaff();
    } catch (error: unknown) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Update staff status through backend.
  const handleToggleStatus = async (member: StaffMember) => {
    setUpdatingStaffId(member.id);
    setPageError("");
    setSuccessMessage("");
    setVisibleMenu(null);

    const nextStatus: StaffStatus =
      member.status === "active" ? "inactive" : "active";

    try {
      await apiClient.patch(`/users/${member.id}`, {
        status: nextStatus,
      });

      setSuccessMessage(
        `Staff account ${nextStatus} successfully.`
      );

      await fetchStaff();
    } catch (error: unknown) {
      setPageError(getErrorMessage(error));
    } finally {
      setUpdatingStaffId(null);
    }
  };

  const openCreateModal = () => {
    setFormValues(emptyForm);
    setFormError("");
    setIsModalOpen(true);
  };

  const closeCreateModal = () => {
    if (isSubmitting) return;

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

      {/* Notifications */}
      {pageError && (
        <div
          role="alert"
          className="flex items-center justify-between rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
        >
          <span>{pageError}</span>
          <button
            type="button"
            onClick={() => setPageError("")}
            aria-label="Dismiss error"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700"
        >
          <span>{successMessage}</span>
          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss success message"
          >
            <X size={17} />
          </button>
        </div>
      )}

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
              <option value="suspended">Suspended</option>
            </select>

            <Button
              type="button"
              variant="outline"
              onClick={() => void fetchStaff()}
              disabled={isLoading}
            >
              <span className="inline-flex items-center gap-2">
                <RefreshCw
                  size={16}
                  className={isLoading ? "animate-spin" : ""}
                />
                Refresh
              </span>
            </Button>
          </div>
        </div>

        {/* Staff Table */}
        {isLoading ? (
          <div className="px-6 py-16 text-center text-sm text-slate-500">
            Loading staff members...
          </div>
        ) : filteredStaff.length > 0 ? (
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

                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg bg-blue-50 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                        <ShieldCheck size={14} />
                        {member.role}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold capitalize ${
                          member.status === "active"
                            ? "bg-emerald-50 text-emerald-700"
                            : member.status === "inactive"
                              ? "bg-rose-50 text-rose-700"
                              : "bg-amber-50 text-amber-700"
                        }`}
                      >
                        <span
                          className={`h-1.5 w-1.5 rounded-full ${
                            member.status === "active"
                              ? "bg-emerald-500"
                              : member.status === "inactive"
                                ? "bg-rose-500"
                                : "bg-amber-500"
                          }`}
                        />
                        {member.status}
                      </span>
                    </td>

                    <td className="px-6 py-4 text-sm text-slate-600">
                      {member.createdAt
                        ? new Date(member.createdAt).toLocaleDateString(
                            "en-GB",
                            {
                              day: "2-digit",
                              month: "short",
                              year: "numeric",
                            }
                          )
                        : "—"}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <div className="relative inline-block">
                        <button
                          type="button"
                          disabled={updatingStaffId === member.id}
                          onClick={() =>
                            setVisibleMenu(
                              visibleMenu === member.id
                                ? null
                                : member.id
                            )
                          }
                          className="rounded-lg p-2 text-slate-500 transition hover:bg-slate-100 hover:text-slate-900 disabled:opacity-50"
                          aria-label={`Actions for ${member.name}`}
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {visibleMenu === member.id && (
                          <div className="absolute right-0 top-full z-20 mt-1 w-48 overflow-hidden rounded-xl border border-slate-200 bg-white py-1 text-left shadow-xl">
                            <button
                              type="button"
                              onClick={() =>
                                void handleToggleStatus(member)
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
              {staff.length === 0
                ? "Create your first staff account to get started."
                : "Try changing your search or status filter."}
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
                disabled={isSubmitting}
                className="rounded-lg p-2 text-slate-400 transition hover:bg-slate-100 hover:text-slate-700"
                aria-label="Close modal"
              >
                <X size={20} />
              </button>
            </div>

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

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeCreateModal}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span className="inline-flex items-center gap-2">
                    <UserPlus size={16} />
                    {isSubmitting
                      ? "Creating Account..."
                      : "Create Staff"}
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
  icon: ReactNode;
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
