
import { useState } from "react";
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

import type {
  TourPackage,
} from "../../features/packages/types/package.types";

import Button from "../../components/ui/Button";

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

  return new Intl.DateTimeFormat("en-GB", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date(date));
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
      return "bg-green-100 text-green-700";

    case "cancelled":
      return "bg-red-100 text-red-700";

    case "completed":
      return "bg-slate-200 text-slate-700";

    default:
      return "bg-slate-100 text-slate-600";
  }
}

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

  const packages = (packagesQuery.data?.packages ?? [])
    .filter((item) => getPackageId(item));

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

  // Uses the discriminated status payload type.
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

  function handleSubmit(
    event: React.FormEvent<HTMLFormElement>,
  ) {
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
    event: React.FormEvent<HTMLFormElement>,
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
    createMutation.isPending ||
    updateMutation.isPending;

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
      (item.status === "scheduled"
        ? item.remainingSeats
        : 0),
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
    <div className="space-y-6">
      {/* Page heading */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <h1 className="text-2xl font-bold text-slate-900">
            Departure Management
          </h1>

          <p className="mt-1 text-sm text-slate-500">
            Create and manage scheduled tour departure dates.
          </p>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            onClick={() => {
              void departuresQuery.refetch();
            }}
          >
            <RefreshCw className="mr-2 h-4 w-4" />
            Refresh
          </Button>

          <Button onClick={openCreateForm}>
            <Plus className="mr-2 h-4 w-4" />
            Add Departure
          </Button>
        </div>
      </div>

      {/* Summary cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Total Departures
            </p>
            <CalendarDays className="h-5 w-5 text-blue-600" />
          </div>

          <p className="mt-3 text-2xl font-bold text-slate-900">
            {departures.length}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Scheduled Departures
            </p>
            <CalendarDays className="h-5 w-5 text-green-600" />
          </div>

          <p className="mt-3 text-2xl font-bold text-slate-900">
            {scheduledCount}
          </p>
        </div>

        <div className="rounded-xl border border-slate-200 bg-white p-5">
          <div className="flex items-center justify-between">
            <p className="text-sm text-slate-500">
              Available Seats
            </p>
            <Users className="h-5 w-5 text-teal-600" />
          </div>

          <p className="mt-3 text-2xl font-bold text-slate-900">
            {availableSeats}
          </p>

          <p className="mt-1 text-xs text-slate-400">
            Total capacity: {totalSeats}
          </p>
        </div>
      </div>

      {/* Create / edit form */}
      {showForm && (
        <div className="rounded-xl border border-slate-200 bg-white p-5 shadow-sm sm:p-6">
          <div className="mb-6 flex items-center justify-between">
            <div>
              <h2 className="text-lg font-semibold text-slate-900">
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
              className="rounded-lg p-2 text-slate-500 hover:bg-slate-100"
              aria-label="Close form"
            >
              <X className="h-5 w-5" />
            </button>
          </div>

          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div className="md:col-span-2">
                <label
                  htmlFor="departure-package"
                  className="mb-2 block text-sm font-medium text-slate-700"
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
                  className="w-full rounded-lg border border-slate-300 bg-white px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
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
                  <p className="mt-1 text-xs text-slate-500">
                    Loading packages...
                  </p>
                )}

                {!packagesQuery.isLoading &&
                  packages.length === 0 && (
                    <p className="mt-1 text-xs text-amber-600">
                      No active packages available. Create or activate a package first.
                    </p>
                  )}

                {packagesQuery.isError && (
                  <p className="mt-1 text-xs text-red-600">
                    Unable to load packages. Refresh and try again.
                  </p>
                )}
              </div>

              <div>
                <label
                  htmlFor="departure-date"
                  className="mb-2 block text-sm font-medium text-slate-700"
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
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="departure-end-date"
                  className="mb-2 block text-sm font-medium text-slate-700"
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
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>

              <div>
                <label
                  htmlFor="departure-capacity"
                  className="mb-2 block text-sm font-medium text-slate-700"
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
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />

                {editingDeparture && (
                  <p className="mt-1 text-xs text-slate-500">
                    Capacity cannot be lower than already reserved seats.
                  </p>
                )}
              </div>

              <div className="md:col-span-2">
                <label
                  htmlFor="departure-notes"
                  className="mb-2 block text-sm font-medium text-slate-700"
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
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
                />
              </div>
            </div>

            {formError && (
              <div className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700">
                {formError}
              </div>
            )}

            <div className="flex flex-wrap justify-end gap-3">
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
        </div>
      )}

      {/* Departure table */}
      <div className="overflow-hidden rounded-xl border border-slate-200 bg-white">
        <div className="border-b border-slate-200 px-5 py-4">
          <h2 className="font-semibold text-slate-900">
            All Departures
          </h2>

          <p className="mt-1 text-sm text-slate-500">
            Manage the scheduled dates for your tour packages.
          </p>
        </div>

        {departuresQuery.isLoading ? (
          <div className="p-10 text-center text-sm text-slate-500">
            Loading departures...
          </div>
        ) : departuresQuery.isError ? (
          <div className="p-10 text-center">
            <p className="text-sm text-red-600">
              Unable to load departures.
            </p>

            <button
              type="button"
              onClick={() => {
                void departuresQuery.refetch();
              }}
              className="mt-3 text-sm font-medium text-blue-600 hover:underline"
            >
              Try again
            </button>
          </div>
        ) : departures.length === 0 ? (
          <div className="p-10 text-center">
            <CalendarDays className="mx-auto h-10 w-10 text-slate-300" />

            <h3 className="mt-3 font-semibold text-slate-800">
              No departures created
            </h3>

            <p className="mt-1 text-sm text-slate-500">
              Create a departure schedule so customers can book your tours.
            </p>

            <div className="mt-4">
              <Button onClick={openCreateForm}>
                <Plus className="mr-2 h-4 w-4" />
                Create First Departure
              </Button>
            </div>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-225 text-left text-sm">
              <thead className="bg-slate-50 text-xs uppercase text-slate-500">
                <tr>
                  <th className="px-5 py-4 font-semibold">Package</th>
                  <th className="px-5 py-4 font-semibold">Departure</th>
                  <th className="px-5 py-4 font-semibold">Return</th>
                  <th className="px-5 py-4 font-semibold">Capacity</th>
                  <th className="px-5 py-4 font-semibold">Available</th>
                  <th className="px-5 py-4 font-semibold">Status</th>
                  <th className="px-5 py-4 text-right font-semibold">Actions</th>
                </tr>
              </thead>

              <tbody className="divide-y divide-slate-100">
                {departures.map((departure) => (
                  <tr
                    key={departure.id}
                    className="hover:bg-slate-50"
                  >
                    <td className="px-5 py-4">
                      <p className="font-medium text-slate-900">
                        {getDeparturePackageName(departure)}
                      </p>

                      <p className="mt-1 text-xs text-slate-500">
                        {departure.notes || "No additional notes"}
                      </p>
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(departure.departureDate)}
                    </td>

                    <td className="whitespace-nowrap px-5 py-4 text-slate-600">
                      {formatDate(departure.endDate)}
                    </td>

                    <td className="px-5 py-4 text-slate-700">
                      {departure.capacity}
                    </td>

                    <td className="px-5 py-4 font-medium text-slate-700">
                      {departure.remainingSeats}
                    </td>

                    <td className="px-5 py-4">
                      <span
                        className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold capitalize ${statusClasses(departure.status)}`}
                      >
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
                              onClick={() => openEditForm(departure)}
                              className="rounded-lg p-2 text-blue-600 hover:bg-blue-50"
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
                              className="rounded-lg px-2 py-1.5 text-xs font-medium text-amber-700 hover:bg-amber-50 disabled:opacity-50"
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
                              className="rounded-lg px-2 py-1.5 text-xs font-medium text-green-700 hover:bg-green-50 disabled:opacity-50"
                            >
                              Complete
                            </button>

                            <button
                              type="button"
                              title="Delete departure"
                              onClick={() => handleDelete(departure)}
                              disabled={deleteMutation.isPending}
                              className="rounded-lg p-2 text-red-600 hover:bg-red-50 disabled:opacity-50"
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
      </div>

      {/* Cancellation dialog */}
      {cancellingDeparture && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4"
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="cancel-departure-title"
            className="w-full max-w-lg rounded-xl bg-white p-6 shadow-xl"
          >
            <div className="mb-4 flex items-start justify-between gap-4">
              <div>
                <h2
                  id="cancel-departure-title"
                  className="text-lg font-semibold text-slate-900"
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
                className="rounded-lg p-2 text-slate-500 hover:bg-slate-100 disabled:opacity-50"
                aria-label="Close cancellation dialog"
              >
                <X className="h-5 w-5" />
              </button>
            </div>

            <form
              onSubmit={handleCancellationSubmit}
              className="space-y-4"
            >
              <div>
                <label
                  htmlFor="departure-cancellation-reason"
                  className="mb-2 block text-sm font-medium text-slate-700"
                >
                  Cancellation reason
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
                  className="w-full rounded-lg border border-slate-300 px-3 py-2.5 text-sm outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-100 disabled:bg-slate-100"
                />

                <p className="mt-1 text-xs text-slate-500">
                  Minimum 5 and maximum 1000 characters.
                </p>
              </div>

              {cancellationError && (
                <div
                  role="alert"
                  className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
                >
                  {cancellationError}
                </div>
              )}

              <div className="flex justify-end gap-3">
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
          className="rounded-lg bg-red-50 px-4 py-3 text-sm text-red-700"
        >
          {operationError}
        </div>
      )}
    </div>
  );
}

export default DeparturesManagementPage;
