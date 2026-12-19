
import {
  useEffect,
  useMemo,
  useState,
  type FormEvent,
  type ReactNode,
} from "react";

import axios from "axios";

import {
  Search,
  Users,
  UserRound,
  Mail,
  Phone,
  ClipboardList,
  CheckCircle2,
  RefreshCw,
  ChevronLeft,
  ChevronRight,
  Eye,
  X,
} from "lucide-react";

import apiClient from "../../services/apiClient";
import AdminPageHeader from "../../layouts/AdminPageHeader";

type CustomerStatus = "active" | "inactive" | "suspended";
type BookingStatus = "pending" | "approved" | "rejected" | "cancelled";
type Currency = "PKR" | "USD" | "EUR";

interface PaginationMeta {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

interface CustomerBookingStatistics {
  totalBookings: number;
  approvedBookings: number;
  approvedBookingValue: Record<Currency, number>;
}

interface Customer {
  id: string;
  name: string;
  email: string;
  phone: string | null;
  role: "customer";
  status: CustomerStatus;
  createdAt: string;
  updatedAt: string;
  bookingStatistics: CustomerBookingStatistics;
}

interface CustomerListResult {
  customers: Customer[];
  pagination: PaginationMeta;
}

interface ApiEnvelope<T> {
  success: boolean;
  message?: string;
  data: T;
  pagination?: PaginationMeta;
}

interface PopulatedPackage {
  name?: string;
  destination?: string;
}

interface PopulatedDeparture {
  departureDate?: string;
  endDate?: string;
}

interface BookingRecord {
  _id?: string;
  id?: string;
  reference?: string;
  packageId?: string | PopulatedPackage | null;
  departureId?: string | PopulatedDeparture | null;
  fullName?: string;
  email?: string;
  phone?: string;
  travellers?: number;
  totalPrice?: number;
  currency?: Currency;
  status: BookingStatus;
  createdAt?: string;
}

const emptyPagination: PaginationMeta = {
  currentPage: 1,
  totalPages: 0,
  totalItems: 0,
  itemsPerPage: 10,
  hasNextPage: false,
  hasPreviousPage: false,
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
      return "You do not have permission to view customers.";
    }

    if (error.response?.status === 404) {
      return "The requested customer or resource was not found.";
    }

    if (!error.response) {
      return "Unable to connect to the server. Check that your backend is running.";
    }
  }

  return error instanceof Error
    ? error.message
    : "Something went wrong. Please try again.";
};

const normalizeCustomer = (value: unknown): Customer[] => {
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

      const status: CustomerStatus =
        rawStatus === "active" ||
        rawStatus === "inactive" ||
        rawStatus === "suspended"
          ? rawStatus
          : "inactive";

      const rawStatistics =
        typeof item.bookingStatistics === "object" &&
        item.bookingStatistics !== null
          ? (item.bookingStatistics as Record<string, unknown>)
          : {};

      const rawValues =
        typeof rawStatistics.approvedBookingValue === "object" &&
        rawStatistics.approvedBookingValue !== null
          ? (rawStatistics.approvedBookingValue as Record<string, unknown>)
          : {};

      return {
        id: String(item.id ?? item._id ?? ""),
        name: String(item.name ?? ""),
        email: String(item.email ?? ""),
        phone:
          typeof item.phone === "string" ? item.phone : null,
        role: "customer" as const,
        status,
        createdAt: String(item.createdAt ?? ""),
        updatedAt: String(item.updatedAt ?? ""),
        bookingStatistics: {
          totalBookings: Number(rawStatistics.totalBookings ?? 0),
          approvedBookings: Number(rawStatistics.approvedBookings ?? 0),
          approvedBookingValue: {
            PKR: Number(rawValues.PKR ?? 0),
            USD: Number(rawValues.USD ?? 0),
            EUR: Number(rawValues.EUR ?? 0),
          },
        },
      };
    })
    .filter((customer) => customer.id && customer.email);
};

const formatDate = (value?: string): string => {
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

const formatMoney = (
  amount: number,
  currency: Currency
): string => {
  return new Intl.NumberFormat("en", {
    style: "currency",
    currency,
    maximumFractionDigits: 2,
  }).format(amount);
};

const getPackageName = (
  value: BookingRecord["packageId"]
): string => {
  if (!value) return "Package unavailable";

  if (typeof value === "string") {
    return "Package details unavailable";
  }

  return value.name ?? "Package unavailable";
};

const getDepartureDate = (
  value: BookingRecord["departureId"]
): string => {
  if (!value || typeof value === "string") {
    return "—";
  }

  return formatDate(value.departureDate);
};

function StatusBadge({ status }: { status: string }) {
  const styles: Record<string, string> = {
    active: "border-emerald-400/20 bg-emerald-400/10 text-emerald-700",
    inactive: "border-slate-300/60 bg-slate-400/10 text-slate-600",
    suspended: "border-amber-400/20 bg-amber-400/10 text-amber-700",
    pending: "border-amber-400/20 bg-amber-400/10 text-amber-700",
    approved: "border-emerald-400/20 bg-emerald-400/10 text-emerald-700",
    rejected: "border-rose-400/20 bg-rose-400/10 text-rose-700",
    cancelled: "border-slate-300/60 bg-slate-400/10 text-slate-600",
  };

  const dotStyles: Record<string, string> = {
    active: "bg-emerald-500",
    inactive: "bg-slate-400",
    suspended: "bg-amber-500",
    pending: "bg-amber-500",
    approved: "bg-emerald-500",
    rejected: "bg-rose-500",
    cancelled: "bg-slate-400",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
        styles[status] ?? "border-slate-300/60 bg-slate-400/10 text-slate-600"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          dotStyles[status] ?? "bg-slate-400"
        }`}
      />
      {status}
    </span>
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

          <h3 className="mt-3 wrap-break-words text-3xl font-bold tracking-tight text-slate-900">
            {value.toLocaleString()}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/50 ${iconClass}`}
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

function CustomersManagementPage() {
  const [customers, setCustomers] = useState<Customer[]>([]);
  const [pagination, setPagination] =
    useState<PaginationMeta>(emptyPagination);

  const [search, setSearch] = useState("");
  const [appliedSearch, setAppliedSearch] = useState("");

  const [statusFilter, setStatusFilter] = useState<
    "all" | CustomerStatus
  >("all");

  const [page, setPage] = useState(1);
  const [refreshKey, setRefreshKey] = useState(0);

  const [isLoading, setIsLoading] = useState(true);
  const [pageError, setPageError] = useState("");
  const [successMessage, setSuccessMessage] = useState("");

  const [selectedCustomer, setSelectedCustomer] =
    useState<Customer | null>(null);

  const [bookingHistory, setBookingHistory] =
    useState<BookingRecord[]>([]);

  const [historyPagination, setHistoryPagination] =
    useState<PaginationMeta>(emptyPagination);

  const [historyPage, setHistoryPage] = useState(1);
  const [historyLoading, setHistoryLoading] = useState(false);
  const [historyError, setHistoryError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const fetchCustomers = async () => {
      setIsLoading(true);
      setPageError("");

      try {
        const response = await apiClient.get<
          ApiEnvelope<CustomerListResult>
        >("/users/customers", {
          params: {
            page,
            limit: 10,
            search: appliedSearch || undefined,
            status:
              statusFilter === "all" ? undefined : statusFilter,
            sortBy: "createdAt",
            sortOrder: "desc",
          },
        });

        if (cancelled) return;

        const result = response.data.data;

        setCustomers(normalizeCustomer(result?.customers));
        setPagination(result?.pagination ?? emptyPagination);
      } catch (error: unknown) {
        if (!cancelled) {
          setPageError(getErrorMessage(error));
          setCustomers([]);
          setPagination(emptyPagination);
        }
      } finally {
        if (!cancelled) {
          setIsLoading(false);
        }
      }
    };

    void fetchCustomers();

    return () => {
      cancelled = true;
    };
  }, [page, appliedSearch, statusFilter, refreshKey]);

  useEffect(() => {
    if (!selectedCustomer) {
      setBookingHistory([]);
      setHistoryPagination(emptyPagination);
      setHistoryError("");
      return;
    }

    let cancelled = false;

    const fetchBookingHistory = async () => {
      setHistoryLoading(true);
      setHistoryError("");

      try {
        const response = await apiClient.get<
          ApiEnvelope<BookingRecord[]>
        >(
          `/users/customers/${selectedCustomer.id}/bookings`,
          {
            params: {
              page: historyPage,
              limit: 10,
              sortOrder: "desc",
            },
          }
        );

        if (cancelled) return;

        const records = Array.isArray(response.data.data)
          ? response.data.data
          : [];

        setBookingHistory(records);
        setHistoryPagination(
          response.data.pagination ?? emptyPagination
        );
      } catch (error: unknown) {
        if (!cancelled) {
          setHistoryError(getErrorMessage(error));
          setBookingHistory([]);
          setHistoryPagination(emptyPagination);
        }
      } finally {
        if (!cancelled) {
          setHistoryLoading(false);
        }
      }
    };

    void fetchBookingHistory();

    return () => {
      cancelled = true;
    };
  }, [selectedCustomer, historyPage]);

  const totalCustomers = pagination.totalItems;

  const currentPageBookings = useMemo(
    () =>
      customers.reduce(
        (total, customer) =>
          total + customer.bookingStatistics.totalBookings,
        0
      ),
    [customers]
  );

  const currentPageApprovedBookings = useMemo(
    () =>
      customers.reduce(
        (total, customer) =>
          total + customer.bookingStatistics.approvedBookings,
        0
      ),
    [customers]
  );

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setAppliedSearch(search.trim());
  };

  const handleStatusChange = (value: string) => {
    setStatusFilter(value as "all" | CustomerStatus);
    setPage(1);
  };

  const openBookingHistory = (customer: Customer) => {
    setSelectedCustomer(customer);
    setHistoryPage(1);
    setHistoryError("");
  };

  const closeBookingHistory = () => {
    setSelectedCustomer(null);
    setBookingHistory([]);
    setHistoryPage(1);
    setHistoryError("");
  };

  const refreshCustomers = () => {
    setRefreshKey((previous) => previous + 1);
    setSuccessMessage("Customer list refreshed.");
  };

  const historyTotalPages = Math.max(
    1,
    historyPagination.totalPages
  );

  return (
    <div className="min-h-screen space-y-7 bg-linear-to-br from-slate-50 via-blue-50/40 to-indigo-50/40 p-4 sm:p-6 lg:p-8">
      {/* Page Header */}
      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div className="min-w-0 flex-1">
          <AdminPageHeader
            title="Customer Management"
            description="View registered customers, their booking activity and booking history."
          />
        </div>

        <button
          type="button"
          onClick={refreshCustomers}
          disabled={isLoading}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/45 px-4 text-sm font-semibold text-slate-700 shadow-sm backdrop-blur-xl transition hover:bg-white/70 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50"
        >
          <RefreshCw
            size={16}
            className={isLoading ? "animate-spin" : ""}
          />
          Refresh
        </button>
      </div>

      {/* Error Message */}
      {pageError && (
        <div
          role="alert"
          className="flex items-center justify-between gap-3 rounded-xl border border-rose-300/50 bg-rose-50/70 px-4 py-3 text-sm text-rose-700 shadow-sm backdrop-blur-xl"
        >
          <span>{pageError}</span>

          <button
            type="button"
            onClick={() => setPageError("")}
            aria-label="Dismiss error"
            className="shrink-0 rounded-lg p-1 transition hover:bg-rose-100"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-xl border border-emerald-300/50 bg-emerald-50/70 px-4 py-3 text-sm text-emerald-700 shadow-sm backdrop-blur-xl"
        >
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss success message"
            className="shrink-0 rounded-lg p-1 transition hover:bg-emerald-100"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-3">
        <StatCard
          title="Total Customers"
          value={totalCustomers}
          icon={<Users size={21} />}
          iconClass="bg-blue-400/10 text-blue-700"
          description="All registered customer accounts"
        />

        <StatCard
          title="Bookings on This Page"
          value={currentPageBookings}
          icon={<ClipboardList size={21} />}
          iconClass="bg-violet-400/10 text-violet-700"
          description="Bookings belonging to displayed customers"
        />

        <StatCard
          title="Approved Bookings"
          value={currentPageApprovedBookings}
          icon={<CheckCircle2 size={21} />}
          iconClass="bg-emerald-400/10 text-emerald-700"
          description="Approved bookings on this page"
        />
      </div>

      {/* Customer Directory */}
      <section className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-blue-400/10 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-4 border-b border-white/60 p-5 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-bold text-slate-900">
              Customer Directory
            </h2>

            <p className="mt-1 text-sm text-slate-500">
              Search customers by name, email or phone number.
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <form
              onSubmit={handleSearch}
              className="flex min-w-0 gap-2 sm:w-80"
            >
              <div className="relative min-w-0 flex-1">
                <Search
                  size={18}
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-slate-400"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search customers..."
                  className="h-11 w-full rounded-xl border border-white/70 bg-white/35 pl-10 pr-4 text-sm text-slate-700 shadow-sm outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/50 focus:border-blue-400/60 focus:bg-white/60 focus:ring-2 focus:ring-blue-400/15"
                />
              </div>

              <button
                type="submit"
                className="h-11 rounded-xl bg-linear-to-r from-blue-600 to-indigo-600 px-4 text-sm font-semibold text-white shadow-md shadow-blue-600/15 transition hover:-translate-y-0.5 hover:from-blue-700 hover:to-indigo-700 hover:shadow-lg"
              >
                Search
              </button>
            </form>

            <select
              value={statusFilter}
              onChange={(event) =>
                handleStatusChange(event.target.value)
              }
              className="h-11 rounded-xl border border-white/70 bg-white/40 px-4 text-sm text-slate-700 shadow-sm outline-none backdrop-blur-xl transition hover:bg-white/60 focus:border-blue-400/60 focus:ring-2 focus:ring-blue-400/15"
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="relative z-10 space-y-3 p-6">
            <div className="h-10 animate-pulse rounded-xl bg-white/40" />
            <div className="h-16 animate-pulse rounded-xl bg-white/30" />
            <div className="h-16 animate-pulse rounded-xl bg-white/30" />
            <div className="h-16 animate-pulse rounded-xl bg-white/30" />
          </div>
        ) : customers.length > 0 ? (
          <div className="relative z-10 overflow-x-auto">
            <table className="w-full min-w-250 text-left">
              <thead className="bg-white/25">
                <tr>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Customer
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Contact
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Status
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Bookings
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Approved Value
                  </th>
                  <th className="px-6 py-4 text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Joined
                  </th>
                  <th className="px-6 py-4 text-right text-xs font-semibold uppercase tracking-wider text-slate-500">
                    Action
                  </th>
                </tr>
              </thead>

              <tbody className="divide-y divide-white/50">
                {customers.map((customer) => (
                  <tr
                    key={customer.id}
                    className="transition-colors hover:bg-white/35"
                  >
                    <td className="px-6 py-4">
                      <div className="flex items-center gap-3">
                        <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-full border border-blue-400/20 bg-blue-400/10 text-sm font-bold uppercase text-blue-700">
                          {customer.name
                            .split(" ")
                            .map((part) => part[0])
                            .slice(0, 2)
                            .join("") || "C"}
                        </div>

                        <div className="min-w-0">
                          <p className="font-semibold text-slate-900">
                            {customer.name}
                          </p>
                          <p className="mt-1 text-xs text-slate-500">
                            Customer account
                          </p>
                        </div>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-1.5">
                        <p className="flex items-center gap-2 text-sm text-slate-700">
                          <Mail size={14} className="shrink-0 text-slate-400" />
                          {customer.email}
                        </p>

                        <p className="flex items-center gap-2 text-xs text-slate-500">
                          <Phone size={13} className="shrink-0 text-slate-400" />
                          {customer.phone || "No phone provided"}
                        </p>
                      </div>
                    </td>

                    <td className="px-6 py-4">
                      <StatusBadge status={customer.status} />
                    </td>

                    <td className="px-6 py-4">
                      <p className="font-semibold text-slate-900">
                        {customer.bookingStatistics.totalBookings}
                      </p>
                      <p className="mt-1 text-xs text-slate-500">
                        {customer.bookingStatistics.approvedBookings} approved
                      </p>
                    </td>

                    <td className="px-6 py-4">
                      <div className="space-y-1">
                        {(["PKR", "USD", "EUR"] as Currency[]).map(
                          (currency) => (
                            <p
                              key={currency}
                              className="whitespace-nowrap text-xs text-slate-600"
                            >
                              <span className="font-semibold text-slate-800">
                                {currency}
                              </span>{" "}
                              {formatMoney(
                                customer.bookingStatistics
                                  .approvedBookingValue[currency],
                                currency
                              )}
                            </p>
                          )
                        )}
                      </div>
                    </td>

                    <td className="whitespace-nowrap px-6 py-4 text-sm text-slate-600">
                      {formatDate(customer.createdAt)}
                    </td>

                    <td className="px-6 py-4 text-right">
                      <button
                        type="button"
                        onClick={() => openBookingHistory(customer)}
                        className="inline-flex items-center gap-2 rounded-lg border border-blue-400/25 bg-blue-400/10 px-3 py-2 text-xs font-semibold text-blue-700 transition hover:border-blue-400/40 hover:bg-blue-400/20"
                      >
                        <Eye size={15} />
                        History
                      </button>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <div className="relative z-10 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-slate-300/50 bg-white/35 text-slate-400">
              <Users size={26} />
            </div>

            <h3 className="font-semibold text-slate-900">
              No customers found
            </h3>

            <p className="mt-2 text-sm text-slate-500">
              {appliedSearch || statusFilter !== "all"
                ? "Try changing your search or status filter."
                : "Registered customer accounts will appear here."}
            </p>
          </div>
        )}

        {/* Customer Pagination */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-white/60 px-6 py-4 sm:flex-row">
          <p className="text-xs text-slate-500">
            Showing{" "}
            {customers.length > 0
              ? (pagination.currentPage - 1) *
                  pagination.itemsPerPage +
                1
              : 0}{" "}
            to{" "}
            {(pagination.currentPage - 1) *
              pagination.itemsPerPage +
              customers.length}{" "}
            of {pagination.totalItems} customers
          </p>

          <div className="flex items-center gap-2">
            <button
              type="button"
              disabled={!pagination.hasPreviousPage || isLoading}
              onClick={() =>
                setPage((previous) => Math.max(1, previous - 1))
              }
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/70 bg-white/35 px-3 text-sm text-slate-600 transition hover:bg-white/65 disabled:cursor-not-allowed disabled:opacity-40"
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span className="px-2 text-sm text-slate-600">
              Page {pagination.currentPage} of{" "}
              {Math.max(1, pagination.totalPages)}
            </span>

            <button
              type="button"
              disabled={!pagination.hasNextPage || isLoading}
              onClick={() => setPage((previous) => previous + 1)}
              className="inline-flex h-9 items-center gap-1 rounded-lg border border-white/70 bg-white/35 px-3 text-sm text-slate-600 transition hover:bg-white/65 disabled:cursor-not-allowed disabled:opacity-40"
            >
              Next
              <ChevronRight size={16} />
            </button>
          </div>
        </div>
      </section>

      {/* Booking History Modal */}
      {selectedCustomer && (
        <div
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-slate-950/50 p-4 backdrop-blur-sm"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBookingHistory();
            }
          }}
        >
          <div className="my-auto max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-2xl border border-white/70 bg-white/85 shadow-2xl shadow-slate-950/20 backdrop-blur-2xl">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/60 bg-white/75 px-5 py-5 backdrop-blur-2xl sm:px-6">
              <div className="flex items-center gap-2">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10 text-blue-700">
                  <UserRound size={19} />
                </div>

                <div>
                  <h2 className="text-lg font-bold text-slate-900">
                    Booking History
                  </h2>
                  <p className="mt-1 text-sm text-slate-500">
                    {selectedCustomer.name}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeBookingHistory}
                className="rounded-lg border border-white/60 bg-white/40 p-2 text-slate-400 transition hover:bg-white/80 hover:text-slate-700"
                aria-label="Close booking history"
              >
                <X size={20} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* Customer Summary */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className="rounded-xl border border-white/60 bg-white/35 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Total Bookings
                  </p>
                  <p className="mt-2 text-2xl font-bold text-slate-900">
                    {selectedCustomer.bookingStatistics.totalBookings}
                  </p>
                </div>

                <div className="rounded-xl border border-emerald-400/15 bg-emerald-400/5 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Approved Bookings
                  </p>
                  <p className="mt-2 text-2xl font-bold text-emerald-700">
                    {selectedCustomer.bookingStatistics.approvedBookings}
                  </p>
                </div>

                <div className="rounded-xl border border-white/60 bg-white/35 p-4">
                  <p className="text-xs font-medium text-slate-500">
                    Customer Status
                  </p>
                  <div className="mt-3">
                    <StatusBadge status={selectedCustomer.status} />
                  </div>
                </div>
              </div>

              {/* Approved Booking Value */}
              <div className="rounded-xl border border-white/60 bg-white/30 p-4">
                <h3 className="mb-3 text-sm font-semibold text-slate-900">
                  Approved Booking Value
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(["PKR", "USD", "EUR"] as Currency[]).map(
                    (currency) => (
                      <div
                        key={currency}
                        className="rounded-lg border border-white/50 bg-white/35 p-3"
                      >
                        <p className="text-xs font-medium text-slate-500">
                          {currency}
                        </p>
                        <p className="mt-1 font-bold text-slate-900">
                          {formatMoney(
                            selectedCustomer.bookingStatistics
                              .approvedBookingValue[currency],
                            currency
                          )}
                        </p>
                      </div>
                    )
                  )}
                </div>
              </div>

              {historyError && (
                <div
                  role="alert"
                  className="rounded-xl border border-rose-300/50 bg-rose-50/70 px-4 py-3 text-sm text-rose-700"
                >
                  {historyError}
                </div>
              )}

              {/* Booking Records */}
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <h3 className="font-bold text-slate-900">
                      Booking Records
                    </h3>
                    <p className="mt-1 text-xs text-slate-500">
                      Booking history linked to this registered customer account.
                    </p>
                  </div>

                  <span className="shrink-0 text-xs text-slate-500">
                    {historyPagination.totalItems} records
                  </span>
                </div>

                {historyLoading ? (
                  <div className="space-y-3 rounded-xl border border-white/60 bg-white/25 p-5">
                    <div className="h-8 animate-pulse rounded-lg bg-white/50" />
                    <div className="h-12 animate-pulse rounded-lg bg-white/40" />
                    <div className="h-12 animate-pulse rounded-lg bg-white/40" />
                  </div>
                ) : bookingHistory.length > 0 ? (
                  <div className="overflow-x-auto rounded-xl border border-white/60 bg-white/25">
                    <table className="w-full min-w-175 text-left">
                      <thead className="bg-white/35">
                        <tr>
                          <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">
                            Booking
                          </th>
                          <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">
                            Package
                          </th>
                          <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">
                            Departure
                          </th>
                          <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">
                            Travellers
                          </th>
                          <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">
                            Total
                          </th>
                          <th className="px-4 py-3 text-xs font-semibold uppercase text-slate-500">
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-white/50">
                        {bookingHistory.map((booking, index) => (
                          <tr
                            key={
                              booking.id ??
                              booking._id ??
                              booking.reference ??
                              index
                            }
                            className="transition-colors hover:bg-white/35"
                          >
                            <td className="px-4 py-4">
                              <p className="text-sm font-semibold text-slate-900">
                                {booking.reference || "Booking"}
                              </p>
                              <p className="mt-1 text-xs text-slate-500">
                                {formatDate(booking.createdAt)}
                              </p>
                            </td>

                            <td className="px-4 py-4">
                              <p className="text-sm font-medium text-slate-800">
                                {getPackageName(booking.packageId)}
                              </p>
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 text-sm text-slate-600">
                              {getDepartureDate(booking.departureId)}
                            </td>

                            <td className="px-4 py-4 text-sm text-slate-600">
                              {booking.travellers ?? "—"}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 text-sm font-semibold text-slate-800">
                              {booking.totalPrice !== undefined
                                ? formatMoney(
                                    booking.totalPrice,
                                    booking.currency ?? "PKR"
                                  )
                                : "—"}
                            </td>

                            <td className="px-4 py-4">
                              <StatusBadge status={booking.status} />
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                ) : (
                  <div className="rounded-xl border border-dashed border-white/70 bg-white/25 px-5 py-12 text-center">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/60 bg-white/40 text-slate-400">
                      <ClipboardList size={22} />
                    </div>

                    <h4 className="font-semibold text-slate-800">
                      No booking history
                    </h4>

                    <p className="mt-1 text-sm text-slate-500">
                      No bookings are linked to this customer account.
                    </p>
                  </div>
                )}

                {!historyLoading &&
                  historyPagination.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-between">
                      <p className="text-xs text-slate-500">
                        Page {historyPagination.currentPage} of{" "}
                        {historyTotalPages}
                      </p>

                      <div className="flex gap-2">
                        <button
                          type="button"
                          disabled={
                            !historyPagination.hasPreviousPage
                          }
                          onClick={() =>
                            setHistoryPage((previous) =>
                              Math.max(1, previous - 1)
                            )
                          }
                          className="rounded-lg border border-white/70 bg-white/35 p-2 text-slate-600 transition hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Previous booking page"
                        >
                          <ChevronLeft size={17} />
                        </button>

                        <button
                          type="button"
                          disabled={
                            !historyPagination.hasNextPage
                          }
                          onClick={() =>
                            setHistoryPage((previous) => previous + 1)
                          }
                          className="rounded-lg border border-white/70 bg-white/35 p-2 text-slate-600 transition hover:bg-white/70 disabled:cursor-not-allowed disabled:opacity-40"
                          aria-label="Next booking page"
                        >
                          <ChevronRight size={17} />
                        </button>
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 flex justify-end border-t border-white/60 bg-white/75 px-5 py-4 backdrop-blur-2xl sm:px-6">
              <button
                type="button"
                onClick={closeBookingHistory}
                className="rounded-xl border border-white/70 bg-white/45 px-5 py-2.5 text-sm font-semibold text-slate-700 shadow-sm transition hover:bg-white/80"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}

export default CustomersManagementPage;
