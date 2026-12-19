
import { useState, type FormEvent, type ReactNode } from "react";
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";
import {
  CalendarDays,
  Plus,
  RefreshCw,
  Pencil,
  Trash2,
  X,
  Users,
  CheckCircle2,
  Ban,
  LoaderCircle,
} from "lucide-react";

import packageService from "../../features/packages/services/packageService";
import departureService from "../../features/departures/services/departureService";

import type {
  CreateDeparturePayload,
  Departure,
  DepartureStatus,
  UpdateDepartureStatusPayload,
} from "../../features/departures/types/departure.types";

import type { TourPackage } from "../../features/packages/types/package.types";

import Button from "../../components/ui/Button";
import AdminPageHeader from "../../layouts/AdminPageHeader";

const departureQueryKey = ["departures"];

interface DepartureFormState {
  packageId: string;
  departureDate: string;
  endDate: string;
  capacity: string;
  notes: string;
}

const initialForm: DepartureFormState = {
  packageId: "",
  departureDate: "",
  endDate: "",
  capacity: "10",
  notes: "",
};

function getErrorMessage(error: unknown, fallback: string): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "response" in error
  ) {
    const response = (
      error as {
        response?: {
          data?: {
            message?: unknown;
          };
        };
      }
    ).response;

    if (
      typeof response?.data?.message === "string" &&
      response.data.message.trim()
    ) {
      return response.data.message;
    }
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
}

function getPackageId(packageData: TourPackage): string {
  const rawPackage = packageData as TourPackage & {
    _id?: string;
  };

  return rawPackage.id || rawPackage._id || "";
}

function getDeparturePackageName(departure: Departure): string {
  if (typeof departure.packageId === "string") {
    return "Package information unavailable";
  }

  return departure.packageId.name;
}

function getDeparturePackageId(departure: Departure): string {
  if (typeof departure.packageId === "string") {
    return departure.packageId;
  }

  return departure.packageId.id;
}

function formatDate(date: string): string {
  if (!date) return "—";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "—";
  }

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
    timeZone: "UTC",
  }).format(parsedDate);
}

function getDateInputValue(date: string): string {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return [
    parsedDate.getUTCFullYear(),
    String(parsedDate.getUTCMonth() + 1).padStart(2, "0"),
    String(parsedDate.getUTCDate()).padStart(2, "0"),
  ].join("-");
}

function getTodayInputValue(): string {
  const today = new Date();

  return [
    today.getFullYear(),
    String(today.getMonth() + 1).padStart(2, "0"),
    String(today.getDate()).padStart(2, "0"),
  ].join("-");
}

function statusClasses(status: DepartureStatus): string {
  switch (status) {
    case "scheduled":
      return "border-[#367F91]/25 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE]";

    case "cancelled":
      return "border-rose-300/50 bg-rose-50/80 text-rose-700 dark:border-rose-400/25 dark:bg-rose-950/40 dark:text-rose-300";

    case "completed":
      return "border-[#DCE2E3] bg-[#DCE2E3]/40 text-[#64747D] dark:border-white/10 dark:bg-slate-700/60 dark:text-slate-300";

    default:
      return "border-[#DCE2E3] bg-[#DCE2E3]/40 text-[#64747D] dark:border-white/10 dark:bg-slate-700/60 dark:text-slate-300";
  }
}

function StatCard({
  title,
  value,
  icon,
  iconClass,
  description,
}: {
  title: string;
  value: number;
  icon: ReactNode;
  iconClass: string;
  description?: string;
}) {
  return (
    <div className="relative isolate overflow-hidden rounded-2xl border border-white/85 bg-white/65 p-5 shadow-[0_10px_35px_rgba(20,36,61,0.055)] backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/80 hover:shadow-[0_14px_40px_rgba(20,36,61,0.09)] dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_10px_35px_rgba(0,0,0,0.2)] dark:hover:bg-slate-900/85 dark:hover:shadow-black/30">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#64747D] dark:text-slate-400">
            {title}
          </p>

          <p className="mt-3 text-3xl font-extrabold tracking-tight text-[#14243D] dark:text-slate-100">
            {value.toLocaleString()}
          </p>

          {description && (
            <p className="mt-2 text-xs leading-5 text-[#71818B] dark:text-slate-500">
              {description}
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/80 dark:border-white/10 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-white/90 bg-white/70 px-3 py-2.5 text-sm font-medium text-[#14243D] shadow-sm outline-none backdrop-blur-xl transition placeholder:text-[#87949B] hover:border-[#367F91]/30 hover:bg-white/85 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 disabled:cursor-not-allowed disabled:bg-[#DCE2E3]/40 disabled:opacity-70 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-[#78B5C0]/40 dark:hover:bg-slate-800 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/15 dark:disabled:bg-slate-800/40";

const labelClasses =
  "mb-2 block text-sm font-bold text-[#344955] dark:text-slate-300";

const actionButtonBase =
  "inline-flex h-9 w-9 items-center justify-center rounded-xl border shadow-sm backdrop-blur-xl transition-all duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-50 dark:focus-visible:ring-offset-slate-900";

function DeparturesManagementPage() {
  const queryClient = useQueryClient();

  const [showForm, setShowForm] = useState(false);
  const [editingDeparture, setEditingDeparture] =
    useState<Departure | null>(null);

  const [form, setForm] =
    useState<DepartureFormState>(initialForm);

  const [formError, setFormError] = useState("");

  const [cancellingDeparture, setCancellingDeparture] =
    useState<Departure | null>(null);

  const [cancellationReason, setCancellationReason] =
    useState("");

  const [cancellationError, setCancellationError] =
    useState("");

  const departuresQuery = useQuery({
    queryKey: [...departureQueryKey, "admin"],
    queryFn: () =>
      departureService.getAdminDepartures({
        page: 1,
        limit: 100,
        sortOrder: "asc",
      }),
    staleTime: 1000 * 60,
  });

  const packagesQuery = useQuery({
    queryKey: ["packages", "departure-options"],
    queryFn: () =>
      packageService.getAdminPackages({
        isActive: true,
        page: 1,
        limit: 100,
      }),
    staleTime: 1000 * 60 * 5,
  });

  const departures = departuresQuery.data?.departures ?? [];

  const packages = (packagesQuery.data?.packages ?? []).filter(
    (item) => getPackageId(item),
  );

  const createMutation = useMutation({
    mutationFn: (payload: CreateDeparturePayload) =>
      departureService.createDeparture(payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: departureQueryKey,
      });

      closeForm();
    },

    onError: (error: unknown) => {
      setFormError(
        getErrorMessage(error, "Unable to create departure."),
      );
    },
  });

  const updateMutation = useMutation({
    mutationFn: ({
      departureId,
      values,
    }: {
      departureId: string;
      values: Partial<Omit<CreateDeparturePayload, "packageId">>;
    }) =>
      departureService.updateDeparture(departureId, values),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: departureQueryKey,
      });

      closeForm();
    },

    onError: (error: unknown) => {
      setFormError(
        getErrorMessage(error, "Unable to update departure."),
      );
    },
  });

  const statusMutation = useMutation({
    mutationFn: (payload: UpdateDepartureStatusPayload) =>
      departureService.updateDepartureStatus(payload),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: departureQueryKey,
      });

      setCancellingDeparture(null);
      setCancellationReason("");
      setCancellationError("");
    },

    onError: (error: unknown) => {
      const message = getErrorMessage(
        error,
        "Unable to update departure status.",
      );

      if (cancellingDeparture) {
        setCancellationError(message);
      }
    },
  });

  const deleteMutation = useMutation({
    mutationFn: (departureId: string) =>
      departureService.deleteDeparture(departureId),

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: departureQueryKey,
      });
    },
  });

  function closeForm() {
    setShowForm(false);
    setEditingDeparture(null);
    setForm(initialForm);
    setFormError("");
  }

  function openCreateForm() {
    setEditingDeparture(null);
    setForm(initialForm);
    setFormError("");
    setShowForm(true);
  }

  function openEditForm(departure: Departure) {
    if (departure.status !== "scheduled") {
      return;
    }

    setEditingDeparture(departure);

    setForm({
      packageId: getDeparturePackageId(departure),
      departureDate: getDateInputValue(departure.departureDate),
      endDate: getDateInputValue(departure.endDate),
      capacity: String(departure.capacity),
      notes: departure.notes ?? "",
    });

    setFormError("");
    setShowForm(true);
  }

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setFormError("");

    const capacity = Number(form.capacity);

    if (!editingDeparture && !form.packageId) {
      setFormError("Please select a tour package.");
      return;
    }

    if (!form.departureDate || !form.endDate) {
      setFormError(
        "Please select both departure and return dates.",
      );
      return;
    }

    if (form.departureDate < getTodayInputValue()) {
      setFormError("Departure date cannot be in the past.");
      return;
    }

    if (form.endDate < form.departureDate) {
      setFormError(
        "Return date cannot be before departure date.",
      );
      return;
    }

    if (
      !Number.isInteger(capacity) ||
      capacity < 1 ||
      capacity > 10000
    ) {
      setFormError(
        "Capacity must be a whole number between 1 and 10000.",
      );
      return;
    }

    const payload = {
      departureDate: `${form.departureDate}T00:00:00.000Z`,
      endDate: `${form.endDate}T00:00:00.000Z`,
      capacity,
      notes: form.notes.trim(),
    };

    if (editingDeparture) {
      updateMutation.mutate({
        departureId: editingDeparture.id,
        values: payload,
      });
    } else {
      createMutation.mutate({
        packageId: form.packageId,
        ...payload,
      });
    }
  }

  function handleDelete(departure: Departure) {
    if (deleteMutation.isPending) return;

    const confirmed = window.confirm(
      `Are you sure you want to delete the departure for ${getDeparturePackageName(departure)}?`,
    );

    if (confirmed) {
      deleteMutation.mutate(departure.id);
    }
  }

  function openCancellationDialog(departure: Departure) {
    if (
      departure.status !== "scheduled" ||
      statusMutation.isPending
    ) {
      return;
    }

    setCancellingDeparture(departure);
    setCancellationReason("");
    setCancellationError("");
  }

  function closeCancellationDialog() {
    if (statusMutation.isPending) {
      return;
    }

    setCancellingDeparture(null);
    setCancellationReason("");
    setCancellationError("");
  }

  function handleCancellationSubmit(
    event: FormEvent<HTMLFormElement>,
  ) {
    event.preventDefault();

    const reason = cancellationReason.trim();

    if (reason.length < 5) {
      setCancellationError(
        "Please provide a cancellation reason of at least 5 characters.",
      );
      return;
    }

    if (reason.length > 1000) {
      setCancellationError(
        "Cancellation reason cannot exceed 1000 characters.",
      );
      return;
    }

    if (!cancellingDeparture) {
      return;
    }

    setCancellationError("");

    statusMutation.mutate({
      departureId: cancellingDeparture.id,
      status: "cancelled",
      cancellationReason: reason,
    });
  }

  function handleStatusChange(
    departure: Departure,
    status: DepartureStatus,
  ) {
    if (statusMutation.isPending) {
      return;
    }

    if (status === "cancelled") {
      openCancellationDialog(departure);
      return;
    }

    const confirmed = window.confirm(
      `Change this departure status to ${status}?`,
    );

    if (confirmed) {
      statusMutation.mutate({
        departureId: departure.id,
        status,
      });
    }
  }

  const isSaving =
    createMutation.isPending || updateMutation.isPending;

  const scheduledCount = departures.filter(
    (item) => item.status === "scheduled",
  ).length;

  const totalSeats = departures.reduce(
    (total, item) => total + item.capacity,
    0,
  );

  const availableSeats = departures.reduce(
    (total, item) =>
      total +
      (item.status === "scheduled" ? item.remainingSeats : 0),
    0,
  );

  const operationError = deleteMutation.isError
    ? getErrorMessage(
        deleteMutation.error,
        "Unable to delete departure.",
      )
    : statusMutation.isError && !cancellingDeparture
      ? getErrorMessage(
          statusMutation.error,
          "Unable to update departure status.",
        )
      : "";

  return (
    <div className="min-h-screen space-y-7 bg-linear-to-br from-[#FAF9F5] via-[#E9F1F2]/70 to-[#DCE7EC]/70 p-4 dark:from-slate-950 dark:via-slate-900 dark:to-[#14243D] sm:p-6 lg:p-8">
      <AdminPageHeader
        title="Departure Management"
        description="Create, review and manage tour departure schedules, availability and cancellation requests."
      />

      <div className="flex flex-col justify-end gap-3 sm:flex-row">
        <Button
          variant="outline"
          onClick={() => {
            void departuresQuery.refetch();
          }}
          disabled={departuresQuery.isFetching}
        >
          <RefreshCw
            className={`mr-2 h-4 w-4 ${
              departuresQuery.isFetching ? "animate-spin" : ""
            }`}
          />
          Refresh
        </Button>

        <Button onClick={openCreateForm}>
          <Plus className="mr-2 h-4 w-4" />
          Add Departure
        </Button>
      </div>

      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Departures"
          value={departures.length}
          icon={<CalendarDays className="h-5 w-5" />}
          iconClass="bg-[#263F59]/10 text-[#263F59] dark:bg-slate-700/70 dark:text-slate-200"
          description="All departure schedules"
        />

        <StatCard
          title="Scheduled Departures"
          value={scheduledCount}
          icon={<CalendarDays className="h-5 w-5" />}
          iconClass="bg-[#367F91]/10 text-[#246779] dark:bg-[#367F91]/20 dark:text-[#9BD4DE]"
          description="Currently available schedules"
        />

        <StatCard
          title="Available Seats"
          value={availableSeats}
          icon={<Users className="h-5 w-5" />}
          iconClass="bg-[#78B5C0]/20 text-[#246779] dark:bg-[#367F91]/20 dark:text-[#9BD4DE]"
          description={`Total capacity: ${totalSeats.toLocaleString()} seats`}
        />
      </div>

      {showForm && (
        <section className="relative isolate overflow-hidden rounded-2xl border border-white/85 bg-white/65 p-5 shadow-[0_12px_40px_rgba(20,36,61,0.06)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/70 dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#78B5C0]/20 blur-3xl"
          />

          <div className="relative z-10 mb-6 flex items-center justify-between gap-4 border-b border-white/80 pb-5 dark:border-white/10">
            <div>
              <h2 className="text-lg font-extrabold text-[#14243D] dark:text-slate-100">
                {editingDeparture
                  ? "Edit Departure"
                  : "Create New Departure"}
              </h2>

              <p className="mt-1 text-sm text-[#64747D] dark:text-slate-400">
                Enter the tour schedule and available capacity.
              </p>
            </div>

            <button
              type="button"
              onClick={closeForm}
              className="rounded-xl border border-white/90 bg-white/65 p-2 text-[#64747D] shadow-sm transition hover:border-[#367F91]/30 hover:bg-[#367F91]/10 hover:text-[#246779] dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-400 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20 dark:hover:text-[#9BD4DE]"
              aria-label="Close form"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="relative z-10 space-y-5"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label
                  htmlFor="departure-package"
                  className={labelClasses}
                >
                  Tour Package
                </label>

                <select
                  id="departure-package"
                  value={form.packageId}
                  disabled={
                    Boolean(editingDeparture) ||
                    packagesQuery.isLoading
                  }
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      packageId: event.target.value,
                    }))
                  }
                  className={inputClasses}
                >
                  <option value="">
                    Select a tour package
                  </option>

                  {packages.map((item) => (
                    <option
                      key={getPackageId(item)}
                      value={getPackageId(item)}
                    >
                      {item.name} — {item.destination}
                    </option>
                  ))}
                </select>

                {packagesQuery.isLoading && (
                  <p className="mt-2 text-xs text-[#71818B] dark:text-slate-500">
                    Loading packages...
                  </p>
                )}

                {!packagesQuery.isLoading &&
                  packages.length === 0 && (
                    <p className="mt-2 text-xs font-medium text-[#805B3E] dark:text-amber-300">
                      No active packages available. Create or activate a package first.
                    </p>
                  )}

                {packagesQuery.isError && (
                  <p className="mt-2 text-xs font-medium text-rose-600 dark:text-rose-400">
                    Unable to load packages. Refresh and try again.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="departure-date"
                  className={labelClasses}
                >
                  Departure Date
                </label>

                <input
                  id="departure-date"
                  type="date"
                  min={getTodayInputValue()}
                  value={form.departureDate}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      departureDate: event.target.value,
                    }))
                  }
                  required
                  className={inputClasses}
                />
              </div>

              <div>
                <label
                  htmlFor="departure-end-date"
                  className={labelClasses}
                >
                  Return Date
                </label>

                <input
                  id="departure-end-date"
                  type="date"
                  min={form.departureDate || getTodayInputValue()}
                  value={form.endDate}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      endDate: event.target.value,
                    }))
                  }
                  required
                  className={inputClasses}
                />
              </div>

              <div>
                <label
                  htmlFor="departure-capacity"
                  className={labelClasses}
                >
                  Total Capacity
                </label>

                <input
                  id="departure-capacity"
                  type="number"
                  min="1"
                  max="10000"
                  step="1"
                  value={form.capacity}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      capacity: event.target.value,
                    }))
                  }
                  required
                  className={inputClasses}
                />

                {editingDeparture && (
                  <p className="mt-2 text-xs text-[#71818B] dark:text-slate-500">
                    Capacity cannot be lower than already reserved seats.
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="departure-notes"
                  className={labelClasses}
                >
                  Notes (Optional)
                </label>

                <textarea
                  id="departure-notes"
                  rows={3}
                  value={form.notes}
                  maxLength={1000}
                  onChange={(event) =>
                    setForm((previous) => ({
                      ...previous,
                      notes: event.target.value,
                    }))
                  }
                  placeholder="Add any special information about this departure..."
                  className={`${inputClasses} resize-y`}
                />
              </div>
            </div>

            {formError && (
              <div
                role="alert"
                className="rounded-xl border border-rose-200/90 bg-rose-50/85 px-4 py-3 text-sm font-medium text-rose-700 shadow-sm dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300"
              >
                {formError}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3 border-t border-white/80 pt-5 dark:border-white/10">
              <Button
                type="button"
                variant="outline"
                onClick={closeForm}
              >
                Cancel
              </Button>

              <Button
                type="submit"
                disabled={
                  isSaving ||
                  (!editingDeparture && packages.length === 0)
                }
              >
                {isSaving
                  ? "Saving..."
                  : editingDeparture
                    ? "Update Departure"
                    : "Create Departure"}
              </Button>
            </div>
          </form>
        </section>
      )}

      <section className="relative isolate overflow-hidden rounded-2xl border border-white/85 bg-white/65 shadow-[0_12px_40px_rgba(20,36,61,0.06)] backdrop-blur-2xl transition-all duration-300 hover:shadow-[0_16px_45px_rgba(20,36,61,0.09)] dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)] dark:hover:shadow-black/30">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#78B5C0]/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-2 border-b border-white/80 p-5 dark:border-white/10">
          <h2 className="text-lg font-extrabold text-[#14243D] dark:text-slate-100">
            All Departures
          </h2>

          <p className="text-sm text-[#64747D] dark:text-slate-400">
            Manage the scheduled dates for your tour packages.
          </p>
        </div>

        {departuresQuery.isLoading ? (
          <div className="relative z-10 space-y-3 p-6">
            <div className="h-10 animate-pulse rounded-xl bg-[#DCE7EC]/60 dark:bg-slate-800/80" />
            <div className="h-14 animate-pulse rounded-xl bg-white/75 dark:bg-slate-800/70" />
            <div className="h-14 animate-pulse rounded-xl bg-white/75 dark:bg-slate-800/70" />
            <div className="h-14 animate-pulse rounded-xl bg-white/75 dark:bg-slate-800/70" />
          </div>
        ) : departuresQuery.isError ? (
          <div className="relative z-10 px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-200/70 bg-rose-50/80 text-rose-600 dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300">
              <CalendarDays className="h-6 w-6" />
            </div>

            <h3 className="mt-4 font-bold text-[#14243D] dark:text-slate-100">
              Unable to load departures
            </h3>

            <p className="mt-1 text-sm text-[#71818B] dark:text-slate-400">
              Something went wrong while retrieving departure schedules.
            </p>

            <button
              type="button"
              onClick={() => {
                void departuresQuery.refetch();
              }}
              className="mt-4 rounded-lg border border-[#367F91]/25 bg-[#367F91]/10 px-4 py-2 text-sm font-bold text-[#246779] transition hover:bg-[#367F91]/20 dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE] dark:hover:bg-[#367F91]/30"
            >
              Try again
            </button>
          </div>
        ) : departures.length === 0 ? (
          <div className="relative z-10 px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/90 bg-white/70 text-[#87949B] shadow-sm dark:border-white/10 dark:bg-slate-800/70 dark:text-slate-400">
              <CalendarDays className="h-7 w-7" />
            </div>

            <h3 className="mt-4 font-bold text-[#14243D] dark:text-slate-100">
              No departures created
            </h3>

            <p className="mt-1 text-sm text-[#71818B] dark:text-slate-400">
              Create a departure schedule so customers can book your tours.
            </p>

            <div className="mt-5">
              <Button onClick={openCreateForm}>
                <Plus className="mr-2 h-4 w-4" />
                Create First Departure
              </Button>
            </div>
          </div>
        ) : (
          <div className="relative z-10 overflow-x-auto">
            <table className="w-full min-w-225 text-left text-sm">
              <thead className="bg-[#E9F1F2]/70 dark:bg-slate-800/80">
                <tr>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Package
                  </th>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Departure
                  </th>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Return
                  </th>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Capacity
                  </th>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Available
                  </th>
                  <th className="px-5 py-4 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Status
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-[#DCE2E3]/70 dark:divide-white/10">
                {departures.map((departure) => (
                  <tr
                    key={departure.id}
                    className="transition-colors hover:bg-white/75 dark:hover:bg-slate-800/55"
                  >
                    <td className="px-5 py-4">
                      <p className="font-bold text-[#14243D] dark:text-slate-100">
                        {getDeparturePackageName(departure)}
                      </p>

                      <p className="mt-1 max-w-xs truncate text-xs text-[#71818B] dark:text-slate-500">
                        {departure.notes || "No additional notes"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#53616A] dark:text-slate-300">
                      {formatDate(departure.departureDate)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-[#53616A] dark:text-slate-300">
                      {formatDate(departure.endDate)}
                    </td>

                    <td className="px-5 py-4 font-semibold text-[#344955] dark:text-slate-300">
                      {departure.capacity.toLocaleString()}
                    </td>

                    <td className="px-5 py-4 font-extrabold text-[#246779] dark:text-[#9BD4DE]">
                      {departure.remainingSeats.toLocaleString()}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-bold capitalize ${statusClasses(departure.status)}`}
                      >
                        <span
                          className={`mr-2 h-1.5 w-1.5 rounded-full ${
                            departure.status === "scheduled"
                              ? "bg-[#367F91] dark:bg-[#78B5C0]"
                              : departure.status === "cancelled"
                                ? "bg-rose-500"
                                : "bg-[#87949B]"
                          }`}
                        />
                        {departure.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-2">
                        {departure.status === "scheduled" && (
                          <>
                            <button
                              type="button"
                              title="Edit departure"
                              aria-label="Edit departure"
                              onClick={() => openEditForm(departure)}
                              className={`${actionButtonBase} border-[#367F91]/25 bg-[#367F91]/10 text-[#246779] hover:border-[#367F91]/40 hover:bg-[#367F91]/20 focus-visible:ring-[#367F91]/40 dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE] dark:hover:border-[#78B5C0]/40 dark:hover:bg-[#367F91]/30`}
                            >
                              <Pencil className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              title="Cancel departure"
                              aria-label="Cancel departure"
                              onClick={() =>
                                openCancellationDialog(departure)
                              }
                              disabled={statusMutation.isPending}
                              className={`${actionButtonBase} border-[#A77E5A]/25 bg-[#A77E5A]/10 text-[#805B3E] hover:border-[#A77E5A]/40 hover:bg-[#A77E5A]/20 focus-visible:ring-[#A77E5A]/40 dark:border-amber-300/20 dark:bg-amber-950/30 dark:text-amber-300 dark:hover:border-amber-300/40 dark:hover:bg-amber-950/50`}
                            >
                              {statusMutation.isPending &&
                              cancellingDeparture?.id === departure.id ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                              ) : (
                                <Ban className="h-4 w-4" />
                              )}
                            </button>

                            <button
                              type="button"
                              title="Mark completed"
                              aria-label="Mark departure completed"
                              onClick={() =>
                                handleStatusChange(
                                  departure,
                                  "completed",
                                )
                              }
                              disabled={statusMutation.isPending}
                              className={`${actionButtonBase} border-[#367F91]/25 bg-[#367F91]/10 text-[#246779] hover:border-[#367F91]/40 hover:bg-[#367F91]/20 focus-visible:ring-[#367F91]/40 dark:border-[#78B5C0]/25 dark:bg-[#367F91]/20 dark:text-[#9BD4DE] dark:hover:border-[#78B5C0]/40 dark:hover:bg-[#367F91]/30`}
                            >
                              {statusMutation.isPending &&
                              !cancellingDeparture ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                              ) : (
                                <CheckCircle2 className="h-4 w-4" />
                              )}
                            </button>

                            <button
                              type="button"
                              title="Delete departure"
                              aria-label="Delete departure"
                              onClick={() => handleDelete(departure)}
                              disabled={deleteMutation.isPending}
                              className={`${actionButtonBase} border-rose-300/50 bg-rose-50/80 text-rose-700 hover:border-rose-300 hover:bg-rose-100 focus-visible:ring-rose-400/40 dark:border-rose-400/25 dark:bg-rose-950/40 dark:text-rose-300 dark:hover:border-rose-400/40 dark:hover:bg-rose-950/60`}
                            >
                              {deleteMutation.isPending ? (
                                <LoaderCircle className="h-4 w-4 animate-spin" />
                              ) : (
                                <Trash2 className="h-4 w-4" />
                              )}
                            </button>
                          </>
                        )}
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>

      {cancellingDeparture && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#14243D]/60 p-4 backdrop-blur-md"
          role="presentation"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeCancellationDialog();
            }
          }}
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-departure-title"
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/85 bg-[#FAF9F5]/95 shadow-[0_25px_80px_rgba(20,36,61,0.3)] backdrop-blur-2xl dark:border-white/10 dark:bg-slate-900/95 dark:shadow-[0_25px_80px_rgba(0,0,0,0.55)]"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/80 bg-white/70 px-6 py-5 backdrop-blur-xl dark:border-white/10 dark:bg-slate-800/80">
              <div>
                <h2
                  id="cancel-departure-title"
                  className="text-lg font-extrabold text-[#14243D] dark:text-slate-100"
                >
                  Cancel Departure
                </h2>

                <p className="mt-1 text-sm text-[#64747D] dark:text-slate-400">
                  {getDeparturePackageName(cancellingDeparture)}
                </p>
              </div>

              <button
                type="button"
                onClick={closeCancellationDialog}
                disabled={statusMutation.isPending}
                className="rounded-lg border border-white/90 bg-white/70 p-2 text-[#64747D] shadow-sm transition hover:border-[#367F91]/30 hover:bg-[#367F91]/10 hover:text-[#246779] disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-slate-700/70 dark:text-slate-400 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20 dark:hover:text-[#9BD4DE]"
                aria-label="Close cancellation dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleCancellationSubmit}
              className="space-y-5 p-6"
            >
              <div>
                <label
                  htmlFor="departure-cancellation-reason"
                  className={labelClasses}
                >
                  Cancellation Reason
                </label>

                <textarea
                  id="departure-cancellation-reason"
                  rows={4}
                  minLength={5}
                  maxLength={1000}
                  required
                  value={cancellationReason}
                  disabled={statusMutation.isPending}
                  onChange={(event) => {
                    setCancellationReason(event.target.value);
                    setCancellationError("");
                  }}
                  placeholder="Explain why this departure is being cancelled..."
                  className={`${inputClasses} resize-y`}
                />

                <p className="mt-2 text-xs text-[#71818B] dark:text-slate-500">
                  Minimum 5 and maximum 1000 characters.
                </p>
              </div>

              {cancellationError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-200/90 bg-rose-50/85 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300"
                >
                  {cancellationError}
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-3 border-t border-white/80 pt-5 dark:border-white/10">
                <Button
                  type="button"
                  variant="outline"
                  onClick={closeCancellationDialog}
                  disabled={statusMutation.isPending}
                >
                  Keep Departure
                </Button>

                <Button
                  type="submit"
                  disabled={
                    statusMutation.isPending ||
                    cancellationReason.trim().length < 5 ||
                    cancellationReason.trim().length > 1000
                  }
                >
                  {statusMutation.isPending
                    ? "Cancelling..."
                    : "Confirm Cancellation"}
                </Button>
              </div>
            </form>
          </div>
        </div>
      )}

      {operationError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-200/90 bg-rose-50/85 px-4 py-3 text-sm font-medium text-rose-700 shadow-sm backdrop-blur-xl dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300"
        >
          {operationError}
        </div>
      )}
    </div>
  );
}

export default DeparturesManagementPage;
