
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
  Mail,
  ShieldCheck,
  X,
  UserPlus,
  RefreshCw,
  Pencil,
  KeyRound,
  CheckCircle2,
  Ban,
  LoaderCircle,
  UserRoundX,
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

const actionButtonBase =
  "inline-flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-[#172A40]";

const directoryCardClass =
  "relative overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-xl shadow-[#14243D]/6 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 hover:shadow-2xl hover:shadow-[#14243D]/8 dark:border-white/10 dark:bg-[#172A40]/75 dark:shadow-black/10 dark:hover:bg-[#1B3048]/85 dark:hover:shadow-black/20";

const toolbarClass =
  "flex flex-wrap items-center justify-between gap-3 rounded-2xl border border-white/70 bg-white/40 p-4 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#172A40]/65";

const inputClass =
  "h-11 w-full rounded-xl border border-white/80 bg-white/65 text-sm text-[#14243D] shadow-sm outline-none transition placeholder:text-[#849198] focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-[#102238]/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#78B5C0]/60 dark:focus:bg-[#102238] dark:focus:ring-[#78B5C0]/10";

const mutedTextClass = "text-[#53616A] dark:text-slate-300";
const headingTextClass = "text-[#14243D] dark:text-slate-100";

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

    if (error.response?.status === 404) {
      return "The requested staff account or endpoint could not be found.";
    }

    if (error.response?.status === 409) {
      return "This operation conflicts with an existing account.";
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
    .filter((item) => {
      // Do not accidentally display administrator or customer accounts.
      return item.role === undefined || item.role === "staff";
    })
    .map((item) => {
      const rawStatus = String(item.status ?? "");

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

const formatJoinedDate = (value: string): string => {
  if (!value) return "—";

  const date = new Date(value);

  if (Number.isNaN(date.getTime())) {
    return "—";
  }

  return date.toLocaleDateString("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  });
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

  /**
   * showLoader:
   * true  = initial load or manual refresh
   * false = background refresh after a successful mutation
   */
  const fetchStaff = useCallback(async (showLoader = true) => {
    if (showLoader) {
      setIsLoading(true);
    }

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
      if (showLoader) {
        setIsLoading(false);
      }
    }
  }, []);

  useEffect(() => {
    void fetchStaff();
  }, [fetchStaff]);

  const totalStaff = staff.length;

  const activeStaff = staff.filter(
    (member) => member.status === "active"
  ).length;

  const inactiveStaff = staff.filter(
    (member) => member.status === "inactive"
  ).length;

  const suspendedStaff = staff.filter(
    (member) => member.status === "suspended"
  ).length;

  const filteredStaff = useMemo(() => {
    const searchValue = search.toLowerCase().trim();

    return staff.filter((member) => {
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
    setModalMode("edit");
  };

  const openResetModal = (member: StaffMember) => {
    setSelectedStaff(member);
    setFormValues(emptyForm);
    setFormError("");
    setModalMode("reset");
  };

  const closeModal = () => {
    if (isSubmitting) return;

    setModalMode(null);
    setSelectedStaff(null);
    setFormValues(emptyForm);
    setFormError("");
  };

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
      setSelectedStaff(null);
      setFormValues(emptyForm);

      setSuccessMessage("Staff account created successfully.");

      await fetchStaff(false);
    } catch (error: unknown) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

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

      setSuccessMessage("Staff profile updated successfully.");

      await fetchStaff(false);
    } catch (error: unknown) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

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

      const staffName = selectedStaff.name;

      setModalMode(null);
      setSelectedStaff(null);
      setFormValues(emptyForm);

      setSuccessMessage(
        `Password reset successfully for ${staffName}.`
      );
    } catch (error: unknown) {
      setFormError(getErrorMessage(error));
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleToggleStatus = async (member: StaffMember) => {
    // Prevent concurrent status mutations across multiple rows.
    if (updatingStaffId !== null || isSubmitting) return;

    setUpdatingStaffId(member.id);
    setPageError("");
    setSuccessMessage("");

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
        member.status === "suspended"
          ? `Suspended account for ${member.name} reactivated successfully.`
          : `Staff account ${nextStatus} successfully.`
      );

      await fetchStaff(false);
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
      <AdminPageHeader
        title="Staff Management"
        description="Manage your team, create staff accounts, update profiles and control staff account access."
      />

      <div className={toolbarClass}>
        <p className={`text-sm font-medium ${mutedTextClass}`}>
          Manage your team and staff account permissions.
        </p>

        <Button
          onClick={openCreateModal}
          disabled={isSubmitting || updatingStaffId !== null}
        >
          <span className="inline-flex items-center gap-2">
            <Plus size={18} />
            Add New Staff
          </span>
        </Button>
      </div>

      {pageError && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/75 px-5 py-4 text-sm text-rose-800 shadow-lg shadow-rose-900/5 backdrop-blur-2xl dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-200 dark:shadow-black/10"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-rose-200 bg-rose-100/80 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300">
              <X size={17} />
            </div>

            <div>
              <p className="font-semibold text-rose-900 dark:text-rose-200">
                Something went wrong
              </p>

              <p className="mt-1 leading-6">{pageError}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setPageError("")}
            aria-label="Dismiss error"
            className="rounded-lg p-1 text-rose-600 transition hover:bg-rose-100 dark:text-rose-300 dark:hover:bg-rose-400/15"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {successMessage && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-2xl border border-[#367F91]/25 bg-[#EAF4F3]/80 px-5 py-4 text-sm text-[#367F91] shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-[#78B5C0]/20 dark:bg-[#367F91]/10 dark:text-[#A8D5DC] dark:shadow-black/10"
        >
          <div className="flex items-start gap-3">
            <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#78B5C0]/10 dark:text-[#A8D5DC]">
              <UserCheck size={17} />
            </div>

            <div>
              <p className="font-semibold text-[#14243D] dark:text-slate-100">
                Operation Successful
              </p>

              <p className="mt-1 leading-6">{successMessage}</p>
            </div>
          </div>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss success message"
            className="rounded-lg p-1 text-[#367F91] transition hover:bg-[#367F91]/10 dark:text-[#A8D5DC] dark:hover:bg-[#78B5C0]/10"
          >
            <X size={17} />
          </button>
        </div>
      )}

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
        <StatCard
          title="Total Staff"
          value={totalStaff}
          icon={<Users size={21} />}
          iconClass="border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]"
          description="All registered staff"
        />

        <StatCard
          title="Active Staff"
          value={activeStaff}
          icon={<UserCheck size={21} />}
          iconClass="border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]"
          description="Currently active accounts"
        />

        <StatCard
          title="Inactive Staff"
          value={inactiveStaff}
          icon={<UserX size={21} />}
          iconClass="border-rose-300/40 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300"
          description="Deactivated accounts"
        />

        <StatCard
          title="Suspended Staff"
          value={suspendedStaff}
          icon={<UserRoundX size={21} />}
          iconClass="border-amber-300/40 bg-amber-500/10 text-amber-700 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300"
          description="Temporarily restricted accounts"
        />
      </div>

      <section className={directoryCardClass}>
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-16 -top-20 h-48 w-48 rounded-full bg-[#367F91]/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/70 bg-white/20 p-5 dark:border-white/10 dark:bg-white/2 lg:flex-row lg:items-center sm:p-6">
          <div>
            <div className="mb-3 h-1 w-10 rounded-full bg-[#367F91] dark:bg-[#78B5C0]" />

            <h2 className={`text-lg font-bold ${headingTextClass}`}>
              Staff Directory
            </h2>

            <p className={`mt-1 text-sm ${mutedTextClass}`}>
              View and manage all registered staff members.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative min-w-0 sm:w-64">
              <Search
                size={18}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#849198] dark:text-slate-500"
              />

              <input
                type="text"
                value={search}
                onChange={(event) => setSearch(event.target.value)}
                placeholder="Search staff..."
                aria-label="Search staff members"
                className={`${inputClass} pl-10 pr-4`}
              />
            </div>

            <select
              value={statusFilter}
              onChange={(event) =>
                setStatusFilter(
                  event.target.value as "all" | StaffStatus
                )
              }
              aria-label="Filter staff by status"
              className="h-11 rounded-xl border border-white/80 bg-white/65 px-4 text-sm text-[#263F59] shadow-sm outline-none transition focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-[#102238]/80 dark:text-slate-200 dark:focus:border-[#78B5C0]/60 dark:focus:bg-[#102238] dark:focus:ring-[#78B5C0]/10"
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
              disabled={isLoading || updatingStaffId !== null}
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
            <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#367F91]/20 bg-[#EAF4F3]/80 text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]">
              <RefreshCw size={21} className="animate-spin" />
            </div>

            <p className={`mt-4 text-sm font-semibold ${headingTextClass}`}>
              Loading staff members...
            </p>

            <p className={`mt-1 text-xs ${mutedTextClass}`}>
              Please wait while we retrieve your staff directory.
            </p>
          </div>
        ) : filteredStaff.length > 0 ? (
          <div className="relative z-10 overflow-x-auto">
            <table className="w-full min-w-225 text-left">
              <thead>
                <tr className="border-b border-white/70 bg-[#DCE2E3]/30 dark:border-white/10 dark:bg-white/4">
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#53616A] dark:text-slate-400">
                    Staff Member
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#53616A] dark:text-slate-400">
                    Role
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#53616A] dark:text-slate-400">
                    Status
                  </th>

                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-[#53616A] dark:text-slate-400">
                    Joined Date
                  </th>

                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-[#53616A] dark:text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/60 dark:divide-white/[0.07]">
                {filteredStaff.map((member) => {
                  const isUpdating =
                    updatingStaffId === member.id;

                  const statusActionDisabled =
                    updatingStaffId !== null || isSubmitting;

                  return (
                    <tr
                      key={member.id}
                      className="transition-colors duration-200 hover:bg-white/45 dark:hover:bg-white/[0.035]"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-sm font-bold uppercase text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]">
                            {member.name
                              .split(" ")
                              .map((part) => part[0])
                              .slice(0, 2)
                              .join("") || "ST"}
                          </div>

                          <div className="min-w-0">
                            <p className={`truncate font-semibold ${headingTextClass}`}>
                              {member.name}
                            </p>

                            <p className="mt-1 flex items-center gap-1.5 text-xs text-[#53616A] dark:text-slate-400">
                              <Mail size={13} className="shrink-0" />

                              <span className="truncate">
                                {member.email}
                              </span>
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <span className="inline-flex items-center gap-1.5 rounded-lg border border-[#367F91]/20 bg-[#367F91]/10 px-3 py-1.5 text-xs font-semibold capitalize text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]">
                          <ShieldCheck size={14} />
                          {member.role}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <span
                          className={`inline-flex items-center gap-1.5 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
                            member.status === "active"
                              ? "border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]"
                              : member.status === "inactive"
                                ? "border-rose-200/70 bg-rose-500/10 text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300"
                                : "border-amber-200/70 bg-amber-500/10 text-amber-800 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300"
                          }`}
                        >
                          <span
                            className={`h-1.5 w-1.5 rounded-full ${
                              member.status === "active"
                                ? "bg-[#367F91] dark:bg-[#78B5C0]"
                                : member.status === "inactive"
                                  ? "bg-rose-500"
                                  : "bg-amber-500"
                            }`}
                          />

                          {member.status}
                        </span>
                      </td>

                      <td className="px-6 py-4 text-sm text-[#53616A] dark:text-slate-400">
                        {formatJoinedDate(member.createdAt)}
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() => openEditModal(member)}
                            disabled={
                              statusActionDisabled || isUpdating
                            }
                            title="Edit staff profile"
                            aria-label={`Edit profile for ${member.name}`}
                            className={`${actionButtonBase} border-sky-200/70 bg-sky-50/75 text-sky-700 hover:border-sky-300 hover:bg-sky-100 hover:text-sky-800 focus-visible:ring-sky-500 dark:border-sky-400/20 dark:bg-sky-400/10 dark:text-sky-300 dark:hover:border-sky-400/35 dark:hover:bg-sky-400/15 dark:hover:text-sky-200`}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() => openResetModal(member)}
                            disabled={
                              statusActionDisabled || isUpdating
                            }
                            title="Reset staff password"
                            aria-label={`Reset password for ${member.name}`}
                            className={`${actionButtonBase} border-amber-200/70 bg-amber-50/75 text-amber-700 hover:border-amber-300 hover:bg-amber-100 hover:text-amber-800 focus-visible:ring-amber-500 dark:border-amber-400/20 dark:bg-amber-400/10 dark:text-amber-300 dark:hover:border-amber-400/35 dark:hover:bg-amber-400/15 dark:hover:text-amber-200`}
                          >
                            <KeyRound size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              void handleToggleStatus(member)
                            }
                            disabled={statusActionDisabled}
                            title={
                              member.status === "active"
                                ? "Deactivate staff account"
                                : member.status === "suspended"
                                  ? "Reactivate suspended account"
                                  : "Activate staff account"
                            }
                            aria-label={
                              member.status === "active"
                                ? `Deactivate ${member.name}`
                                : member.status === "suspended"
                                  ? `Reactivate suspended account for ${member.name}`
                                  : `Activate ${member.name}`
                            }
                            className={`${actionButtonBase} ${
                              member.status === "active"
                                ? "border-rose-200/70 bg-rose-50/75 text-rose-700 hover:border-rose-300 hover:bg-rose-100 hover:text-rose-800 focus-visible:ring-rose-500 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300 dark:hover:border-rose-400/35 dark:hover:bg-rose-400/15 dark:hover:text-rose-200"
                                : "border-[#367F91]/25 bg-[#EAF4F3]/80 text-[#367F91] hover:border-[#367F91]/40 hover:bg-[#DCEFED] focus-visible:ring-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC] dark:hover:border-[#78B5C0]/35 dark:hover:bg-[#367F91]/25"
                            }`}
                          >
                            {isUpdating ? (
                              <LoaderCircle
                                size={16}
                                className="animate-spin"
                              />
                            ) : member.status === "active" ? (
                              <Ban size={16} />
                            ) : (
                              <CheckCircle2 size={16} />
                            )}
                          </button>
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="relative z-10 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/60 text-[#849198] shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-white/4 dark:text-slate-500">
              <Users size={26} />
            </div>

            <h3 className={`font-semibold ${headingTextClass}`}>
              No staff members found
            </h3>

            <p className={`mt-2 text-sm ${mutedTextClass}`}>
              {staff.length === 0
                ? "Create your first staff account to get started."
                : "Try changing your search or status filter."}
            </p>

            {staff.length === 0 && (
              <div className="mt-5">
                <Button
                  onClick={openCreateModal}
                  disabled={isSubmitting || updatingStaffId !== null}
                >
                  <span className="inline-flex items-center gap-2">
                    <Plus size={17} />
                    Add New Staff
                  </span>
                </Button>
              </div>
            )}
          </div>
        )}

        <div className="relative z-10 border-t border-white/70 bg-white/25 px-6 py-4 dark:border-white/10 dark:bg-white/2">
          <p className="text-xs text-[#53616A] dark:text-slate-400">
            Showing{" "}
            <span className="font-semibold text-[#14243D] dark:text-slate-100">
              {filteredStaff.length}
            </span>{" "}
            of{" "}
            <span className="font-semibold text-[#14243D] dark:text-slate-100">
              {totalStaff}
            </span>{" "}
            staff members
          </p>
        </div>
      </section>

      {modalMode && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#14243D]/55 p-4 backdrop-blur-md dark:bg-black/70"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeModal();
            }
          }}
        >
          <div className="my-auto w-full max-w-lg overflow-hidden rounded-3xl border border-white/80 bg-white/90 shadow-2xl shadow-[#14243D]/25 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172A40]/95 dark:shadow-black/40">
            <div className="relative overflow-hidden border-b border-white/70 bg-white/40 px-6 py-5 dark:border-white/10 dark:bg-white/3">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-10 -top-16 h-36 w-36 rounded-full bg-[#367F91]/15 blur-3xl"
              />

              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <div className="mb-2 flex items-center gap-3">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15 dark:text-[#A8D5DC]">
                      {modalMode === "create" ? (
                        <UserPlus size={18} />
                      ) : modalMode === "edit" ? (
                        <Pencil size={18} />
                      ) : (
                        <KeyRound size={18} />
                      )}
                    </div>

                    <h2 className={`text-lg font-bold ${headingTextClass}`}>
                      {modalTitle}
                    </h2>
                  </div>

                  <p className={`text-sm ${mutedTextClass}`}>
                    {modalDescription}
                  </p>

                  {selectedStaff && (
                    <p className="mt-2 text-xs font-semibold text-[#263F59] dark:text-slate-200">
                      {selectedStaff.name}
                    </p>
                  )}
                </div>

                <button
                  type="button"
                  onClick={closeModal}
                  disabled={isSubmitting}
                  className="rounded-xl p-2 text-[#53616A] transition hover:bg-white/80 hover:text-[#14243D] disabled:cursor-not-allowed disabled:opacity-50 dark:text-slate-400 dark:hover:bg-white/10 dark:hover:text-slate-100"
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
                <div className="flex items-start gap-3 rounded-xl border border-[#367F91]/25 bg-[#EAF4F3]/75 p-4 backdrop-blur-xl dark:border-[#78B5C0]/20 dark:bg-[#367F91]/10">
                  <ShieldCheck
                    size={19}
                    className="mt-0.5 shrink-0 text-[#367F91] dark:text-[#A8D5DC]"
                  />

                  <div>
                    <p className="text-sm font-semibold text-[#14243D] dark:text-slate-100">
                      Staff access
                    </p>

                    <p className="mt-1 text-xs leading-5 text-[#367F91] dark:text-[#A8D5DC]">
                      This account will be assigned the Staff role.
                      Administrator permissions cannot be assigned here.
                    </p>
                  </div>
                </div>
              )}

              {modalMode === "reset" && (
                <div className="rounded-xl border border-[#A77E5A]/30 bg-[#F5EFE9]/80 p-4 text-sm leading-6 text-[#76583F] backdrop-blur-xl dark:border-amber-300/15 dark:bg-amber-400/[0.07] dark:text-amber-200">
                  The new password will replace the staff member's
                  existing password.
                </div>
              )}

              {formError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200/70 bg-rose-50/80 px-4 py-3 text-sm leading-6 text-rose-700 backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-500/10 dark:text-rose-200"
                >
                  {formError}
                </div>
              )}

              <div className="flex flex-col-reverse gap-3 border-t border-[#DCE2E3]/70 pt-5 dark:border-white/10 sm:flex-row sm:justify-end">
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
    <div className="relative overflow-hidden rounded-3xl border border-white/75 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/60 hover:shadow-2xl hover:shadow-[#14243D]/8 dark:border-white/10 dark:bg-[#172A40]/75 dark:shadow-black/10 dark:hover:bg-[#1B3048]/85 dark:hover:shadow-black/20">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#367F91]/10 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-4">
        <div>
          <p className="text-sm font-medium text-[#53616A] dark:text-slate-400">
            {title}
          </p>

          <h3 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] tabular-nums dark:text-slate-100">
            {value.toString().padStart(2, "0")}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="relative z-10 mt-3 text-xs text-[#53616A] dark:text-slate-400">
        {description}
      </p>
    </div>
  );
}

export default StaffManagementPage;
