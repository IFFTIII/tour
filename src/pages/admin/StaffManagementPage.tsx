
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
  Pencil,
  KeyRound,
} from "lucide-react";

import axios from "axios";

import Button from "../../components/ui/Button";
import TextInput from "../../components/ui/TextInput";
import AdminPageHeader from "../../layouts/AdminPageHeader";
import apiClient from "../../services/apiClient";

type StaffStatus = "active" | "inactive" | "suspended";

type ModalMode = "create" | "edit" | "reset" | null;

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
      | { message?: string }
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
    .map((item) => {
      const rawStatus = String(item.status);

      const status: StaffStatus =
        rawStatus === "active" ||
        rawStatus === "inactive" ||
        rawStatus === "suspended"
          ? rawStatus
          : "inactive";

      return {
        id: String(item.id ?? item._id ?? ""),
        name: String(item.name ?? ""),
        email: String(item.email ?? ""),
        role: "staff" as const,
        status,
        createdAt: String(item.createdAt ?? ""),
      };
    })
    .filter((member) => member.id && member.email);
};

function StaffManagementPage() {
  const [staff, setStaff] = useState<StaffMember[]>([]);
  const [search, setSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    "all" | StaffStatus
  >("all");

  const [modalMode, setModalMode] = useState<ModalMode>(null);
  const [selectedStaff, setSelectedStaff] =
    useState<StaffMember | null>(null);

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

  // Load staff records.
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

      const records = Array.isArray(result)
        ? result
        : result?.users ?? result?.items ?? [];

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
      const searchValue = search.toLowerCase().trim();

      const matchesSearch =
        member.name.toLowerCase().includes(searchValue) ||
        member.email.toLowerCase().includes(searchValue);

      const matchesStatus =
        statusFilter === "all" ||
        member.status === statusFilter;

      return matchesSearch && matchesStatus;
    });
  }, [staff, search, statusFilter]);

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

  const openCreateModal = () => {
    setSelectedStaff(null);
    setFormValues(emptyForm);
    setFormError("");
    setModalMode("create");
  };

  const openEditModal = (member: StaffMember) => {
    setSelectedStaff(member);
    setFormValues({
      ...emptyForm,
      name: member.name,
      email: member.email,
    });
    setFormError("");
    setVisibleMenu(null);
    setModalMode("edit");
  };

  const openResetModal = (member: StaffMember) => {
    setSelectedStaff(member);
    setFormValues(emptyForm);
    setFormError("");
    setVisibleMenu(null);
    setModalMode("reset");
  };

  const closeModal = () => {
    if (isSubmitting) return;

    setModalMode(null);
    setSelectedStaff(null);
    setFormValues(emptyForm);
    setFormError("");
  };

  // Validate profile fields.
  const validateProfile = (): boolean => {
    const name = formValues.name.trim();
    const email = formValues.email.trim().toLowerCase();

    if (name.length < 3 || name.length > 50) {
      setFormError(
        "Name must contain between 3 and 50 characters."
      );
      return false;
    }

    if (
      email.length > 254 ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)
    ) {
      setFormError("Please enter a valid email address.");
      return false;
    }

    return true;
  };

  // Validate password fields.
  const validatePassword = (): boolean => {
    if (
      formValues.password.length < 8 ||
      formValues.password.length > 72
    ) {
      setFormError(
        "Password must contain between 8 and 72 characters."
      );
      return false;
    }

    if (formValues.password !== formValues.confirmPassword) {
      setFormError("Passwords do not match.");
      return false;
    }

    return true;
  };

  // Create staff account.
  const handleCreateStaff = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    setFormError("");
    setPageError("");
    setSuccessMessage("");

    if (!validateProfile() || !validatePassword()) {
      return;
    }

    setIsSubmitting(true);

    try {
      await apiClient.post("/users/staff", {
        name: formValues.name.trim(),
        email: formValues.email.trim().toLowerCase(),
        password: formValues.password,
      });

      setModalMode(null);
      setFormValues(emptyForm);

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

  // Edit staff profile.
  const handleUpdateStaff = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!selectedStaff) return;

    setFormError("");
    setPageError("");
    setSuccessMessage("");

    if (!validateProfile()) return;

    setIsSubmitting(true);

    try {
      await apiClient.patch(
        `/users/${selectedStaff.id}`,
        {
          name: formValues.name.trim(),
          email: formValues.email.trim().toLowerCase(),
        }
      );

      setModalMode(null);
      setSelectedStaff(null);
      setFormValues(emptyForm);

      setSuccessMessage(
        "Staff profile updated successfully."
      );

      await fetchStaff();
    } catch (error: unknown) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Reset staff password.
  const handleResetPassword = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (!selectedStaff) return;

    setFormError("");
    setPageError("");
    setSuccessMessage("");

    if (!validatePassword()) return;

    setIsSubmitting(true);

    try {
      await apiClient.patch(
        `/users/${selectedStaff.id}/reset-password`,
        {
          password: formValues.password,
        }
      );

      setModalMode(null);
      setSelectedStaff(null);
      setFormValues(emptyForm);

      setSuccessMessage(
        `Password reset successfully for ${selectedStaff.name}.`
      );
    } catch (error: unknown) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  // Activate or deactivate staff.
  const handleToggleStatus = async (member: StaffMember) => {
    setUpdatingStaffId(member.id);
    setPageError("");
    setSuccessMessage("");
    setVisibleMenu(null);

    const nextStatus: StaffStatus =
      member.status === "active" ? "inactive" : "active";

    try {
      await apiClient.patch(
        `/users/${member.id}/status`,
        {
          status: nextStatus,
        }
      );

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

  const modalTitle =
    modalMode === "create"
      ? "Create Staff Account"
      : modalMode === "edit"
        ? "Edit Staff Profile"
        : "Reset Staff Password";

  const modalDescription =
    modalMode === "create"
      ? "Add a new member to your team."
      : modalMode === "edit"
        ? "Update this staff member's information."
        : "Set a new password for this staff account.";

  const handleModalSubmit = (
    event: FormEvent<HTMLFormElement>
  ) => {
    if (modalMode === "create") {
      void handleCreateStaff(event);
    } else if (modalMode === "edit") {
      void handleUpdateStaff(event);
    } else if (modalMode === "reset") {
      void handleResetPassword(event);
    }
  };

  return (
    <div className="mx-auto w-full max-w-7xl space-y-6">
      {/* Page Header */}
      <AdminPageHeader
        title="Staff Management"
        description="Manage your team, create staff accounts, update profiles and control staff account access."
      />

      {/* Page Actions */}
      <div className="flex flex-wrap items-center justify-between gap-3">
        <p className="text-sm text-slate-500">
          Manage your team and staff account permissions.
        </p>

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
          className="flex items-start justify-between gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/70 px-5 py-4 text-sm text-rose-800 shadow-lg shadow-rose-900/5 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-100/80 text-rose-700">
              <X size={17} />
            </div>
            <div>
              <p className="font-semibold text-rose-900">
                Something went wrong
              </p>
              <p className="mt-1 leading-6">{pageError}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPageError("")}
            aria-label="Dismiss error"
            className="rounded-lg p-1 text-rose-600 transition hover:bg-rose-100"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-2xl border border-emerald-200/70 bg-emerald-50/70 px-5 py-4 text-sm text-emerald-800 shadow-lg shadow-emerald-900/5 backdrop-blur-xl"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-emerald-200 bg-emerald-100/80 text-emerald-700">
              <UserCheck size={17} />
            </div>
            <div>
              <p className="font-semibold text-emerald-900">
                Operation Successful
              </p>
              <p className="mt-1 leading-6">{successMessage}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss success message"
            className="rounded-lg p-1 text-emerald-700 transition hover:bg-emerald-100"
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
          iconClass="border-blue-400/20 bg-blue-500/10 text-blue-700"
          description="All registered staff"
        />

        <StatCard
          title="Active Staff"
          value={activeStaff}
          icon={<UserCheck size={21} />}
          iconClass="border-emerald-400/20 bg-emerald-500/10 text-emerald-700"
          description="Currently active accounts"
        />

        <StatCard
          title="Inactive Staff"
          value={inactiveStaff}
          icon={<UserX size={21} />}
          iconClass="border-rose-400/20 bg-rose-500/10 text-rose-700"
          description="Deactivated accounts"
        />
      </div>

      {/* Staff Directory */}
      <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/60 p-5 lg:flex-row lg:items-center sm:p-6">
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
                className="h-11 w-full rounded-xl border border-white/70 bg-white/60 pl-10 pr-4 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-blue-400 focus:bg-white/80 focus:ring-4 focus:ring-blue-100/70"
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as "all" | StaffStatus
                )
              }
              className="h-11 rounded-xl border border-white/70 bg-white/60 px-4 text-sm text-slate-700 shadow-sm outline-none transition focus:border-blue-400 focus:bg-white/80 focus:ring-4 focus:ring-blue-100/70"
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

        {isLoading ? (
          <div className="relative z-10 flex flex-col items-center justify-center px-6 py-16 text-center">
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-blue-200/50 bg-blue-50/70 text-blue-600">
              <RefreshCw size={21} className="animate-spin" />
            </div>

            <p className="mt-4 text-sm font-medium text-slate-700">
              Loading staff members...
            </p>

            <p className="mt-1 text-xs text-slate-500">
              Please wait while we retrieve your staff directory.
            </p>
          </div>
        ) : filteredStaff.length > 0 ? (
          <div className="relative z-10 overflow-x-auto">
            <table className="w-full min-w-225 text-left">
              <thead>
                <tr className="border-b border-white/60 bg-white/25">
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

              <tbody className="divide-y divide-white/50">
                {filteredStaff.map((member) => (
                  <tr
                    key={member.id}
                    className="transition-colors duration-200 hover:bg-white/40"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-blue-200/50 bg-blue-500/10 text-sm font-bold uppercase text-blue-700">
                          {member.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("")}
                        </div>

                        <div className="min-w-0">
                          <p className="truncate font-semibold text-slate-900">
                            {member.name}
                          </p>

                          <p className="mt-1 flex items-center gap-1.5 text-xs text-slate-500">
                            <Mail size={13} className="shrink-0" />
                            <span className="truncate">
                              {member.email}
                            </span>
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <span className="inline-flex items-center gap-1.5 rounded-lg border border-blue-200/50 bg-blue-500/10 px-3 py-1.5 text-xs font-semibold capitalize text-blue-700">
                        <ShieldCheck size={14} />
                        {member.role}
                      </span>
                    </td>

                    <td className="px-6 py-4">
                      <span
                        className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
                          member.status === "active"
                            ? "border-emerald-200/60 bg-emerald-500/10 text-emerald-700"
                            : member.status === "inactive"
                              ? "border-rose-200/60 bg-rose-500/10 text-rose-700"
                              : "border-amber-200/60 bg-amber-500/10 text-amber-700"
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
                          className="rounded-xl border border-transparent p-2 text-slate-500 transition hover:border-white/70 hover:bg-white/70 hover:text-slate-900 disabled:cursor-not-allowed disabled:opacity-50"
                          aria-label={`Actions for ${member.name}`}
                          aria-expanded={visibleMenu === member.id}
                        >
                          <MoreHorizontal size={20} />
                        </button>

                        {visibleMenu === member.id && (
                          <div className="absolute right-0 top-full z-30 mt-2 w-52 overflow-hidden rounded-xl border border-white/70 bg-white/90 py-1 text-left shadow-xl shadow-slate-900/10 backdrop-blur-2xl">
                            <button
                              type="button"
                              onClick={() => openEditModal(member)}
                              className="flex w-full items-center gap-2 px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50/80 hover:text-blue-700"
                            >
                              <Pencil size={15} />
                              Edit Profile
                            </button>

                            <button
                              type="button"
                              onClick={() => openResetModal(member)}
                              className="flex w-full items-center gap-2 px-4 py-3 text-sm text-slate-700 transition hover:bg-blue-50/80 hover:text-blue-700"
                            >
                              <KeyRound size={15} />
                              Reset Password
                            </button>

                            <div className="my-1 border-t border-slate-100" />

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
          <div className="relative z-10 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-200/70 bg-white/50 text-slate-400">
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

            {staff.length === 0 && (
              <div className="mt-5">
                <Button onClick={openCreateModal}>
                  <span className="inline-flex items-center gap-2">
                    <Plus size={17} />
                    Add New Staff
                  </span>
                </Button>
              </div>
            )}
          </div>
        )}

        <div className="relative z-10 border-t border-white/60 bg-white/20 px-6 py-4">
          <p className="text-xs text-slate-500">
            Showing{" "}
            <span className="font-semibold text-slate-700">
              {filteredStaff.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-slate-700">
              {totalStaff}
            </span>{" "}
            staff members
          </p>
        </div>
      </section>

      {/* Create / Edit / Reset Password Modal */}
      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/70 bg-white/90 shadow-2xl shadow-slate-950/20 backdrop-blur-2xl">
            <div className="relative overflow-hidden border-b border-white/60 bg-white/40 px-6 py-5">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-blue-200/60 bg-blue-500/10 text-blue-700">
                      {modalMode === "create" ? (
                        <UserPlus size={18} />
                      ) : modalMode === "edit" ? (
                        <Pencil size={18} />
                      ) : (
                        <KeyRound size={18} />
                      )}
                    </div>

                    <h2 className="text-lg font-bold text-slate-900">
                      {modalTitle}
                    </h2>
                  </div>

                  <p className="text-sm text-slate-500">
                    {modalDescription}
                  </p>

                  {selectedStaff && (
                    <p className="mt-2 text-xs font-semibold text-slate-700">
                      {selectedStaff.name}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="rounded-xl p-2 text-slate-400 transition hover:bg-white/70 hover:text-slate-700 disabled:cursor-not-allowed disabled:opacity-50"
                  aria-label="Close modal"
                >
                  <X size={20} />
                </button>
              </div>
            </div>

            <form
              onSubmit={handleModalSubmit}
              className="space-y-5 p-6"
              noValidate
            >
              {(modalMode === "create" || modalMode === "edit") && (
                <>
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
                </>
              )}

              {(modalMode === "create" || modalMode === "reset") && (
                <>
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
                    placeholder="Confirm password"
                    required
                  />
                </>
              )}

              {modalMode === "create" && (
                <div className="flex items-start gap-3 rounded-xl border border-blue-200/60 bg-blue-50/60 p-4">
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
              )}

              {modalMode === "reset" && (
                <div className="rounded-xl border border-amber-200/70 bg-amber-50/70 p-4 text-sm leading-6 text-amber-800">
                  The new password will replace the staff member's
                  existing password.
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200/70 bg-rose-50/70 px-4 py-3 text-sm leading-6 text-rose-700"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-slate-100 pt-5 sm:flex-row sm:justify-end">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeModal}
                  disabled={isSubmitting}
                >
                  Cancel
                </Button>

                <Button
                  type="submit"
                  disabled={isSubmitting}
                >
                  <span className="inline-flex items-center gap-2">
                    {modalMode === "create" ? (
                      <UserPlus size={16} />
                    ) : modalMode === "edit" ? (
                      <Pencil size={16} />
                    ) : (
                      <KeyRound size={16} />
                    )}

                    {isSubmitting
                      ? "Please wait..."
                      : modalMode === "create"
                        ? "Create Staff"
                        : modalMode === "edit"
                          ? "Save Changes"
                          : "Reset Password"}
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
    <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-blue-400/5 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-slate-900 tabular-nums">
            {value.toString().padStart(2, "0")}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="relative z-10 mt-3 text-xs text-slate-500">
        {description}
      </p>
    </div>
  );
}

export default StaffManagementPage;
