
import { useState, type FormEvent } from "react";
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

function getErrorMessage(
  error: unknown,
  fallback: string,
): string {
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
  }).format(parsedDate);
}

function getDateInputValue(date: string): string {
  if (!date) return "";

  const parsedDate = new Date(date);

  if (Number.isNaN(parsedDate.getTime())) {
    return "";
  }

  return [
    parsedDate.getFullYear(),
    String(parsedDate.getMonth() + 1).padStart(2, "0"),
    String(parsedDate.getDate()).padStart(2, "0"),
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
      return "border-emerald-400/20 bg-emerald-400/10 text-emerald-700";

    case "cancelled":
      return "border-rose-400/20 bg-rose-400/10 text-rose-700";

    case "completed":
      return "border-slate-300/60 bg-slate-400/10 text-slate-600";

    default:
      return "border-slate-300/60 bg-slate-400/10 text-slate-600";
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
  icon: React.ReactNode;
  iconClass: string;
  description?: string;
}) {
  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-medium text-slate-500">
            {title}
          </p>

          <p className="mt-3 text-3xl font-bold tracking-tight text-slate-900">
            {value.toLocaleString()}
          </p>

          {description && (
            <p className="mt-2 text-xs text-slate-500">
              {description}
            </p>
          )}
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/50 ${iconClass}`}
        >
          {icon}
        </div>
      </div>
    </div>
  );
}

const inputClasses =
  "w-full rounded-xl border border-white/70 bg-white/40 px-3 py-2.5 text-sm text-slate-700 shadow-sm outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/55 focus:border-blue-400/60 focus:bg-white/65 focus:ring-2 focus:ring-blue-400/15 disabled:cursor-not-allowed disabled:bg-slate-100/60 disabled:opacity-70";

const labelClasses =
  "mb-2 block text-sm font-semibold text-slate-700";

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
      if (cancellingDeparture) {
        setCancellationError(
          getErrorMessage(
            error,
            "Unable to cancel departure.",
          ),
        );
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
    <div className="min-h-screen space-y-7 bg-linear-to-br from-slate-50 via-blue-50/40 to-indigo-50/40 p-4 sm:p-6 lg:p-8">
      <AdminPageHeader
        title="Departure Management"
        description="Create, review and manage tour departure schedules, availability and cancellation requests."
      />

      {/* Page Actions */}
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

      {/* Summary Cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Departures"
          value={departures.length}
          icon={<CalendarDays className="h-5 w-5" />}
          iconClass="bg-blue-400/10 text-blue-700"
          description="All departure schedules"
        />

        <StatCard
          title="Scheduled Departures"
          value={scheduledCount}
          icon={<CalendarDays className="h-5 w-5" />}
          iconClass="bg-emerald-400/10 text-emerald-700"
          description="Currently available schedules"
        />

        <StatCard
          title="Available Seats"
          value={availableSeats}
          icon={<Users className="h-5 w-5" />}
          iconClass="bg-violet-400/10 text-violet-700"
          description={`Total capacity: ${totalSeats.toLocaleString()} seats`}
        />
      </div>

      {/* Create / Edit Form */}
      {showForm && (
        <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl sm:p-6">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-blue-400/10 blur-3xl"
          />

          <div className="relative z-10 mb-6 flex items-center justify-between gap-4 border-b border-white/60 pb-5">
            <div>
              <h2 className="text-lg font-bold text-slate-900">
                {editingDeparture
                  ? "Edit Departure"
                  : "Create New Departure"}
              </h2>

              <p className="mt-1 text-sm text-slate-500">
                Enter the tour schedule and available capacity.
              </p>
            </div>

            <button
              type="button"
              onClick={closeForm}
              className="rounded-xl border border-white/60 bg-white/40 p-2 text-slate-500 shadow-sm transition hover:bg-white/80 hover:text-slate-800"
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
                  <p className="mt-2 text-xs text-slate-500">
                    Loading packages...
                  </p>
                )}

                {!packagesQuery.isLoading &&
                  packages.length === 0 && (
                    <p className="mt-2 text-xs text-amber-700">
                      No active packages available. Create or activate a package first.
                    </p>
                  )}

                {packagesQuery.isError && (
                  <p className="mt-2 text-xs text-rose-600">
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
                  <p className="mt-2 text-xs text-slate-500">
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
                className="rounded-xl border border-rose-300/50 bg-rose-50/70 px-4 py-3 text-sm text-rose-700 shadow-sm"
              >
                {formError}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3 border-t border-white/60 pt-5">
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

      {/* Departure Table */}
      <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-indigo-400/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col gap-2 border-b border-white/60 p-5">
          <h2 className="text-lg font-bold text-slate-900">
            All Departures
          </h2>

          <p className="text-sm text-slate-500">
            Manage the scheduled dates for your tour packages.
          </p>
        </div>

        {departuresQuery.isLoading ? (
          <div className="relative z-10 space-y-3 p-6">
            <div className="h-10 animate-pulse rounded-xl bg-white/40" />
            <div className="h-14 animate-pulse rounded-xl bg-white/30" />
            <div className="h-14 animate-pulse rounded-xl bg-white/30" />
            <div className="h-14 animate-pulse rounded-xl bg-white/30" />
          </div>
        ) : departuresQuery.isError ? (
          <div className="relative z-10 px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-rose-300/30 bg-rose-400/10 text-rose-600">
              <CalendarDays className="h-6 w-6" />
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              Unable to load departures
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Something went wrong while retrieving departure schedules.
            </p>

            <button
              type="button"
              onClick={() => {
                void departuresQuery.refetch();
              }}
              className="mt-4 rounded-lg border border-blue-400/25 bg-blue-400/10 px-4 py-2 text-sm font-semibold text-blue-700 transition hover:bg-blue-400/20"
            >
              Try again
            </button>
          </div>
        ) : departures.length === 0 ? (
          <div className="relative z-10 px-6 py-14 text-center">
            <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-white/60 bg-white/40 text-slate-400">
              <CalendarDays className="h-7 w-7" />
            </div>

            <h3 className="mt-4 font-semibold text-slate-900">
              No departures created
            </h3>

            <p className="mt-1 text-sm text-slate-500">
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
              <thead className="bg-white/25">
                <tr>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Package
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Departure
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Return
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Capacity
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Available
                  </th>
                  <th className="px-5 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>
                  <th className="px-5 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Actions
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/50">
                {departures.map((departure) => (
                  <tr
                    key={departure.id}
                    className="transition-colors hover:bg-white/35"
                  >
                    <td className="px-5 py-4">
                      <p className="font-semibold text-slate-900">
                        {getDeparturePackageName(departure)}
                      </p>

                      <p className="mt-1 max-w-xs truncate text-xs text-slate-500">
                        {departure.notes || "No additional notes"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(departure.departureDate)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(departure.endDate)}
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {departure.capacity.toLocaleString()}
                    </td>

                    <td className="px-5 py-4 font-semibold text-slate-700">
                      {departure.remainingSeats.toLocaleString()}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex items-center rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${statusClasses(departure.status)}`}
                      >
                        <span
                          className={`mr-2 h-1.5 w-1.5 rounded-full ${
                            departure.status === "scheduled"
                              ? "bg-emerald-500"
                              : departure.status === "cancelled"
                                ? "bg-rose-500"
                                : "bg-slate-400"
                          }`}
                        />
                        {departure.status}
                      </span>
                    </td>

                    <td className="px-5 py-4">
                      <div className="flex items-center justify-end gap-1.5">
                        {departure.status === "scheduled" && (
                          <>
                            <button
                              type="button"
                              title="Edit departure"
                              aria-label="Edit departure"
                              onClick={() => openEditForm(departure)}
                              className="rounded-lg border border-blue-400/20 bg-blue-400/10 p-2 text-blue-700 transition hover:bg-blue-400/20"
                            >
                              <Pencil className="h-4 w-4" />
                            </button>

                            <button
                              type="button"
                              title="Cancel departure"
                              onClick={() =>
                                openCancellationDialog(departure)
                              }
                              disabled={statusMutation.isPending}
                              className="rounded-lg border border-amber-400/20 bg-amber-400/10 px-2.5 py-2 text-xs font-semibold text-amber-700 transition hover:bg-amber-400/20 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Cancel
                            </button>

                            <button
                              type="button"
                              title="Mark completed"
                              onClick={() =>
                                handleStatusChange(
                                  departure,
                                  "completed",
                                )
                              }
                              disabled={statusMutation.isPending}
                              className="rounded-lg border border-emerald-400/20 bg-emerald-400/10 px-2.5 py-2 text-xs font-semibold text-emerald-700 transition hover:bg-emerald-400/20 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              Complete
                            </button>

                            <button
                              type="button"
                              title="Delete departure"
                              aria-label="Delete departure"
                              onClick={() => handleDelete(departure)}
                              disabled={deleteMutation.isPending}
                              className="rounded-lg border border-rose-400/20 bg-rose-400/10 p-2 text-rose-700 transition hover:bg-rose-400/20 disabled:cursor-not-allowed disabled:opacity-50"
                            >
                              <Trash2 className="h-4 w-4" />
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

      {/* Cancellation Dialog */}
      {cancellingDeparture && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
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
            className="my-auto w-full max-w-lg overflow-hidden rounded-2xl border border-white/70 bg-white/85 shadow-2xl shadow-slate-950/20 backdrop-blur-2xl"
          >
            <div className="flex items-start justify-between gap-4 border-b border-white/60 bg-white/50 px-6 py-5">
              <div>
                <h2
                  id="cancel-departure-title"
                  className="text-lg font-bold text-slate-900"
                >
                  Cancel Departure
                </h2>

                <p className="mt-1 text-sm text-slate-500">
                  {getDeparturePackageName(cancellingDeparture)}
                </p>
              </div>

              <button
                type="button"
                onClick={closeCancellationDialog}
                disabled={statusMutation.isPending}
                className="rounded-lg border border-white/60 bg-white/40 p-2 text-slate-500 transition hover:bg-white/80 hover:text-slate-800 disabled:cursor-not-allowed disabled:opacity-50"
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

                <p className="mt-2 text-xs text-slate-500">
                  Minimum 5 and maximum 1000 characters.
                </p>
              </div>

              {cancellationError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-300/50 bg-rose-50/70 px-4 py-3 text-sm text-rose-700"
                >
                  {cancellationError}
                </div>
              )}

              <div className="flex flex-wrap justify-end gap-3 border-t border-white/60 pt-5">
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

      {/* Operation Error */}
      {operationError && (
        <div
          role="alert"
          className="rounded-xl border border-rose-300/50 bg-rose-50/70 px-4 py-3 text-sm text-rose-700 shadow-sm"
        >
          {operationError}
        </div>
      )}
    </div>
  );
}

export default DeparturesManagementPage;
