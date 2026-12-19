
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
        phone: typeof item.phone === "string" ? item.phone : null,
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
    active:
      "border-[#367F91]/25 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#A9D8E0]",
    inactive:
      "border-[#DCE2E3] bg-[#DCE2E3]/35 text-[#64747D] dark:border-slate-500/30 dark:bg-slate-500/15 dark:text-slate-300",
    suspended:
      "border-[#A77E5A]/25 bg-[#A77E5A]/10 text-[#805B3E] dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300",
    pending:
      "border-[#A77E5A]/25 bg-[#A77E5A]/10 text-[#805B3E] dark:border-amber-400/25 dark:bg-amber-400/10 dark:text-amber-300",
    approved:
      "border-[#367F91]/25 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/30 dark:bg-[#367F91]/20 dark:text-[#A9D8E0]",
    rejected:
      "border-rose-300/50 bg-rose-50/80 text-rose-700 dark:border-rose-400/25 dark:bg-rose-400/10 dark:text-rose-300",
    cancelled:
      "border-[#DCE2E3] bg-[#DCE2E3]/35 text-[#64747D] dark:border-slate-500/30 dark:bg-slate-500/15 dark:text-slate-300",
  };

  const dotStyles: Record<string, string> = {
    active: "bg-[#367F91] dark:bg-[#78B5C0]",
    inactive: "bg-[#71818B] dark:bg-slate-400",
    suspended: "bg-[#A77E5A] dark:bg-amber-400",
    pending: "bg-[#A77E5A] dark:bg-amber-400",
    approved: "bg-[#367F91] dark:bg-[#78B5C0]",
    rejected: "bg-rose-500",
    cancelled: "bg-[#71818B] dark:bg-slate-400",
  };

  return (
    <span
      className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold capitalize ${
        styles[status] ??
        "border-[#DCE2E3] bg-[#DCE2E3]/35 text-[#64747D] dark:border-slate-500/30 dark:bg-slate-500/15 dark:text-slate-300"
      }`}
    >
      <span
        className={`h-1.5 w-1.5 rounded-full ${
          dotStyles[status] ?? "bg-[#71818B] dark:bg-slate-400"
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
    <div className="relative isolate overflow-hidden rounded-2xl border border-white/75 bg-white/50 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:-translate-y-0.5 hover:bg-white/65 hover:shadow-2xl hover:shadow-[#14243D]/8 dark:border-white/10 dark:bg-[#172A40]/75 dark:shadow-black/20 dark:hover:bg-[#1D354D]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-12 -top-12 h-36 w-36 rounded-full bg-[#78B5C0]/20 blur-3xl"
      />

      <div className="relative z-10 flex items-center justify-between gap-3">
        <div className="min-w-0">
          <p className="text-sm font-semibold text-[#64747D] dark:text-slate-400">
            {title}
          </p>

          <h3 className="mt-3 wrap-break-words text-3xl font-extrabold tracking-tight text-[#14243D] dark:text-slate-100">
            {value.toLocaleString()}
          </h3>
        </div>

        <div
          className={`flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-white/80 dark:border-white/10 ${iconClass}`}
        >
          {icon}
        </div>
      </div>

      <p className="relative z-10 mt-3 text-xs leading-5 text-[#71818B] dark:text-slate-400">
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

  const inputClasses =
    "h-11 w-full min-w-0 rounded-xl border border-white/70 bg-white/55 px-4 text-sm text-[#263F59] shadow-sm shadow-slate-900/5 outline-none backdrop-blur-xl transition placeholder:text-slate-400 hover:bg-white/75 focus:border-[#367F91]/60 focus:bg-white/85 focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-[#101F30]/75 dark:text-slate-100 dark:shadow-black/10 dark:placeholder:text-slate-500 dark:hover:bg-[#14283D] dark:focus:border-[#78B5C0]/60 dark:focus:bg-[#14283D] dark:focus:ring-[#78B5C0]/10";

  const iconButtonClasses =
    "inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-white/70 bg-white/55 text-[#367F91] shadow-sm shadow-slate-900/5 backdrop-blur-xl transition-all duration-200 hover:-translate-y-0.5 hover:border-[#367F91]/35 hover:bg-[#367F91]/10 hover:text-[#246779] hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#367F91]/20 active:translate-y-0 dark:border-white/10 dark:bg-[#20364D]/70 dark:text-[#A9D8E0] dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20 dark:hover:text-white dark:focus-visible:ring-[#78B5C0]/20";

  const secondaryButtonClasses =
    "inline-flex h-9 items-center gap-1 rounded-xl border border-white/70 bg-white/55 px-3 text-sm font-semibold text-[#263F59] shadow-sm backdrop-blur-xl transition hover:border-[#367F91]/25 hover:bg-[#367F91]/10 hover:text-[#246779] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:bg-[#20364D]/70 dark:text-slate-200 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20 dark:hover:text-white";

  const modalPanelClasses =
    "rounded-2xl border border-white/80 bg-white/55 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-[#1B3046]/80 dark:shadow-black/10";

  return (
    <div className="space-y-6">
      {/* Page Header */}
      <AdminPageHeader
        title="Customer Management"
        description="View registered customers, their booking activity and booking history."
      />

      {/* Refresh Action */}
      <div className="flex justify-end">
        <button
          type="button"
          onClick={refreshCustomers}
          disabled={isLoading}
          className="inline-flex h-11 shrink-0 items-center justify-center gap-2 rounded-xl border border-white/70 bg-white/55 px-4 text-sm font-semibold text-[#263F59] shadow-sm shadow-slate-900/5 backdrop-blur-xl transition hover:border-[#367F91]/30 hover:bg-white/85 hover:shadow-md disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:bg-[#20364D]/70 dark:text-slate-200 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#29445E]"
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
          className="flex items-center justify-between gap-3 rounded-2xl border border-rose-200/70 bg-rose-50/75 px-5 py-4 text-sm font-medium text-rose-700 shadow-lg shadow-rose-900/5 backdrop-blur-2xl dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300 dark:shadow-black/10"
        >
          <span>{pageError}</span>

          <button
            type="button"
            onClick={() => setPageError("")}
            aria-label="Dismiss error"
            className="shrink-0 rounded-lg p-1 transition hover:bg-rose-100 dark:hover:bg-rose-400/15"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Success Message */}
      {successMessage && (
        <div
          role="status"
          className="flex items-center justify-between gap-3 rounded-2xl border border-[#367F91]/25 bg-[#367F91]/10 px-5 py-4 text-sm font-medium text-[#246779] shadow-sm backdrop-blur-xl dark:border-[#78B5C0]/25 dark:bg-[#367F91]/15 dark:text-[#A9D8E0]"
        >
          <span>{successMessage}</span>

          <button
            type="button"
            onClick={() => setSuccessMessage("")}
            aria-label="Dismiss success message"
            className="shrink-0 rounded-lg p-1 transition hover:bg-[#367F91]/15 dark:hover:bg-[#78B5C0]/15"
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
          iconClass="bg-[#367F91]/10 text-[#246779] dark:bg-[#367F91]/20 dark:text-[#A9D8E0]"
          description="All registered customer accounts"
        />

        <StatCard
          title="Bookings on This Page"
          value={currentPageBookings}
          icon={<ClipboardList size={21} />}
          iconClass="bg-[#263F59]/10 text-[#263F59] dark:bg-slate-400/10 dark:text-slate-300"
          description="Bookings belonging to displayed customers"
        />

        <StatCard
          title="Approved Bookings"
          value={currentPageApprovedBookings}
          icon={<CheckCircle2 size={21} />}
          iconClass="bg-[#367F91]/10 text-[#246779] dark:bg-[#367F91]/20 dark:text-[#A9D8E0]"
          description="Approved bookings on this page"
        />
      </div>

      {/* Customer Directory */}
      <section className="relative isolate overflow-hidden rounded-3xl border border-white/75 bg-white/50 shadow-xl shadow-[#14243D]/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/60 hover:shadow-2xl hover:shadow-[#14243D]/8 dark:border-white/10 dark:bg-[#172A40]/75 dark:shadow-black/20 dark:hover:bg-[#1B3046]">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#78B5C0]/15 blur-3xl"
        />

        <div className="relative z-10 flex flex-col justify-between gap-5 border-b border-white/70 bg-white/20 p-5 sm:p-6 lg:flex-row lg:items-center dark:border-white/10 dark:bg-white/2">
          <div>
            <div className="mb-3 h-1 w-10 rounded-full bg-[#367F91]" />

            <h2 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
              Customer Directory
            </h2>

            <p className="mt-1 text-sm leading-6 text-[#53616A] dark:text-slate-400">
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
                  className="absolute left-3 top-1/2 -translate-y-1/2 text-[#87949B] dark:text-slate-500"
                />

                <input
                  type="text"
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search customers..."
                  className={`${inputClasses} pl-10 pr-4`}
                />
              </div>

              <button
                type="submit"
                className="h-11 shrink-0 rounded-xl bg-[#367F91] px-4 text-sm font-semibold text-white shadow-sm shadow-[#367F91]/20 transition hover:bg-[#2D6F80] hover:shadow-md focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-[#367F91]/20"
              >
                Search
              </button>
            </form>

            <select
              value={statusFilter}
              onChange={(event) =>
                handleStatusChange(event.target.value)
              }
              className={`${inputClasses} sm:w-44`}
            >
              <option value="all">All Statuses</option>
              <option value="active">Active</option>
              <option value="inactive">Inactive</option>
              <option value="suspended">Suspended</option>
            </select>
          </div>
        </div>

        {isLoading ? (
          <div className="relative z-10 space-y-3 p-5 sm:p-6">
            <div className="h-10 animate-pulse rounded-xl bg-[#DCE7EC]/60 dark:bg-slate-700/50" />
            <div className="h-16 animate-pulse rounded-xl bg-white/70 dark:bg-slate-700/30" />
            <div className="h-16 animate-pulse rounded-xl bg-white/70 dark:bg-slate-700/30" />
            <div className="h-16 animate-pulse rounded-xl bg-white/70 dark:bg-slate-700/30" />
          </div>
        ) : customers.length > 0 ? (
          <div className="relative z-10 overflow-x-auto p-3 sm:p-5">
            <div className="overflow-hidden rounded-2xl border border-white/80 bg-white/35 dark:border-white/10 dark:bg-[#101F30]/45">
              <table className="w-full min-w-250 text-left">
                <thead className="bg-[#E9F1F2]/75 dark:bg-[#263F59]/70">
                  <tr>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Customer
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Contact
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Status
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Bookings
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Approved Value
                    </th>
                    <th className="px-6 py-4 text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Joined
                    </th>
                    <th className="px-6 py-4 text-right text-xs font-bold uppercase tracking-wider text-[#64747D] dark:text-slate-300">
                      Action
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#DCE2E3]/70 dark:divide-white/10">
                  {customers.map((customer) => (
                    <tr
                      key={customer.id}
                      className="transition-colors hover:bg-white/70 dark:hover:bg-white/4"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-sm font-extrabold uppercase text-[#246779] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/20 dark:text-[#A9D8E0]">
                            {customer.name
                              .split(" ")
                              .map((part) => part[0])
                              .slice(0, 2)
                              .join("") || "C"}
                          </div>

                          <div className="min-w-0">
                            <p className="font-bold text-[#14243D] dark:text-slate-100">
                              {customer.name}
                            </p>
                            <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                              Customer account
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <div className="space-y-1.5">
                          <p className="flex items-center gap-2 text-sm text-[#344955] dark:text-slate-300">
                            <Mail size={14} className="shrink-0 text-[#367F91] dark:text-[#78B5C0]" />
                            {customer.email}
                          </p>

                          <p className="flex items-center gap-2 text-xs text-[#71818B] dark:text-slate-400">
                            <Phone size={13} className="shrink-0 text-[#87949B] dark:text-slate-500" />
                            {customer.phone || "No phone provided"}
                          </p>
                        </div>
                      </td>

                      <td className="px-6 py-4">
                        <StatusBadge status={customer.status} />
                      </td>

                      <td className="px-6 py-4">
                        <p className="font-extrabold text-[#14243D] dark:text-slate-100">
                          {customer.bookingStatistics.totalBookings}
                        </p>
                        <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                          {customer.bookingStatistics.approvedBookings} approved
                        </p>
                      </td>

                      <td className="px-6 py-4">
                        <div className="space-y-1">
                          {(["PKR", "USD", "EUR"] as Currency[]).map(
                            (currency) => (
                              <p
                                key={currency}
                                className="whitespace-nowrap text-xs text-[#64747D] dark:text-slate-400"
                              >
                                <span className="font-bold text-[#344955] dark:text-slate-300">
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

                      <td className="whitespace-nowrap px-6 py-4 text-sm text-[#64747D] dark:text-slate-400">
                        {formatDate(customer.createdAt)}
                      </td>

                      <td className="px-6 py-4 text-right">
                        <div className="flex items-center justify-end">
                          <button
                            type="button"
                            onClick={() => openBookingHistory(customer)}
                            className={iconButtonClasses}
                            title={`View booking history for ${customer.name}`}
                            aria-label={`View booking history for ${customer.name}`}
                          >
                            <Eye size={17} strokeWidth={2.2} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>
        ) : (
          <div className="relative z-10 px-6 py-16 text-center">
            <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-2xl border border-white/80 bg-white/65 text-[#87949B] shadow-sm dark:border-white/10 dark:bg-[#20364D] dark:text-slate-400">
              <Users size={26} />
            </div>

            <h3 className="font-bold text-[#14243D] dark:text-slate-100">
              No customers found
            </h3>

            <p className="mt-2 text-sm text-[#71818B] dark:text-slate-400">
              {appliedSearch || statusFilter !== "all"
                ? "Try changing your search or status filter."
                : "Registered customer accounts will appear here."}
            </p>
          </div>
        )}

        {/* Customer Pagination */}
        <div className="relative z-10 flex flex-col items-center justify-between gap-3 border-t border-white/70 bg-white/20 px-5 py-4 sm:flex-row sm:px-6 dark:border-white/10 dark:bg-white/2">
          <p className="text-xs text-[#71818B] dark:text-slate-400">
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
              className={secondaryButtonClasses}
            >
              <ChevronLeft size={16} />
              Previous
            </button>

            <span className="px-2 text-sm font-medium text-[#53616A] dark:text-slate-300">
              Page {pagination.currentPage} of{" "}
              {Math.max(1, pagination.totalPages)}
            </span>

            <button
              type="button"
              disabled={!pagination.hasNextPage || isLoading}
              onClick={() => setPage((previous) => previous + 1)}
              className={secondaryButtonClasses}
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
          className="fixed inset-0 z-50 flex items-center justify-center overflow-y-auto bg-[#14243D]/60 p-4 backdrop-blur-md"
          onMouseDown={(event) => {
            if (event.target === event.currentTarget) {
              closeBookingHistory();
            }
          }}
        >
          <div className="my-auto max-h-[90vh] w-full max-w-5xl overflow-y-auto rounded-3xl border border-white/80 bg-[#FAF9F5]/90 shadow-[0_25px_80px_rgba(20,36,61,0.3)] backdrop-blur-2xl dark:border-white/10 dark:bg-[#14263A]/95 dark:shadow-black/50">
            {/* Modal Header */}
            <div className="sticky top-0 z-10 flex items-center justify-between border-b border-white/70 bg-white/85 px-5 py-5 backdrop-blur-2xl sm:px-6 dark:border-white/10 dark:bg-[#172A40]/95">
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-xl border border-[#367F91]/20 bg-[#367F91]/10 text-[#246779] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/20 dark:text-[#A9D8E0]">
                  <UserRound size={19} />
                </div>

                <div>
                  <h2 className="text-lg font-extrabold text-[#14243D] dark:text-slate-100">
                    Booking History
                  </h2>
                  <p className="mt-1 text-sm text-[#64747D] dark:text-slate-400">
                    {selectedCustomer.name}
                  </p>
                </div>
              </div>

              <button
                type="button"
                onClick={closeBookingHistory}
                className={iconButtonClasses}
                aria-label="Close booking history"
                title="Close booking history"
              >
                <X size={19} />
              </button>
            </div>

            <div className="space-y-5 p-5 sm:p-6">
              {/* Customer Summary */}
              <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                <div className={modalPanelClasses + " p-4"}>
                  <p className="text-xs font-semibold text-[#71818B] dark:text-slate-400">
                    Total Bookings
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#14243D] dark:text-slate-100">
                    {selectedCustomer.bookingStatistics.totalBookings}
                  </p>
                </div>

                <div className="rounded-2xl border border-[#367F91]/20 bg-[#367F91]/10 p-4 backdrop-blur-xl dark:border-[#78B5C0]/20 dark:bg-[#367F91]/15">
                  <p className="text-xs font-semibold text-[#53616A] dark:text-slate-300">
                    Approved Bookings
                  </p>
                  <p className="mt-2 text-2xl font-extrabold text-[#246779] dark:text-[#A9D8E0]">
                    {selectedCustomer.bookingStatistics.approvedBookings}
                  </p>
                </div>

                <div className={modalPanelClasses + " p-4"}>
                  <p className="text-xs font-semibold text-[#71818B] dark:text-slate-400">
                    Customer Status
                  </p>
                  <div className="mt-3">
                    <StatusBadge status={selectedCustomer.status} />
                  </div>
                </div>
              </div>

              {/* Approved Booking Value */}
              <div className={modalPanelClasses + " p-4"}>
                <h3 className="mb-3 text-sm font-extrabold text-[#14243D] dark:text-slate-100">
                  Approved Booking Value
                </h3>

                <div className="grid grid-cols-1 gap-3 sm:grid-cols-3">
                  {(["PKR", "USD", "EUR"] as Currency[]).map(
                    (currency) => (
                      <div
                        key={currency}
                        className="rounded-xl border border-white/80 bg-white/65 p-3 dark:border-white/10 dark:bg-[#101F30]/60"
                      >
                        <p className="text-xs font-semibold text-[#71818B] dark:text-slate-400">
                          {currency}
                        </p>
                        <p className="mt-1 font-extrabold text-[#14243D] dark:text-slate-100">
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
                  className="rounded-2xl border border-rose-200/70 bg-rose-50/75 px-4 py-3 text-sm font-medium text-rose-700 dark:border-rose-400/20 dark:bg-rose-400/10 dark:text-rose-300"
                >
                  {historyError}
                </div>
              )}

              {/* Booking Records */}
              <div>
                <div className="mb-4 flex items-center justify-between gap-3">
                  <div>
                    <div className="mb-2 h-1 w-8 rounded-full bg-[#367F91]" />
                    <h3 className="font-extrabold text-[#14243D] dark:text-slate-100">
                      Booking Records
                    </h3>
                    <p className="mt-1 text-xs leading-5 text-[#71818B] dark:text-slate-400">
                      Booking history linked to this registered customer account.
                    </p>
                  </div>

                  <span className="shrink-0 rounded-lg border border-[#367F91]/20 bg-[#367F91]/10 px-3 py-2 text-xs font-semibold text-[#246779] dark:border-[#78B5C0]/20 dark:bg-[#367F91]/20 dark:text-[#A9D8E0]">
                    {historyPagination.totalItems} records
                  </span>
                </div>

                {historyLoading ? (
                  <div className="space-y-3 rounded-2xl border border-white/80 bg-white/45 p-5 backdrop-blur-xl dark:border-white/10 dark:bg-[#101F30]/50">
                    <div className="h-8 animate-pulse rounded-lg bg-[#DCE7EC]/60 dark:bg-slate-700/50" />
                    <div className="h-12 animate-pulse rounded-lg bg-white/80 dark:bg-slate-700/30" />
                    <div className="h-12 animate-pulse rounded-lg bg-white/80 dark:bg-slate-700/30" />
                  </div>
                ) : bookingHistory.length > 0 ? (
                  <div className="overflow-x-auto rounded-2xl border border-white/80 bg-white/45 backdrop-blur-xl dark:border-white/10 dark:bg-[#101F30]/50">
                    <table className="w-full min-w-175 text-left">
                      <thead className="bg-[#E9F1F2]/75 dark:bg-[#263F59]/70">
                        <tr>
                          <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#64747D] dark:text-slate-300">
                            Booking
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#64747D] dark:text-slate-300">
                            Package
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#64747D] dark:text-slate-300">
                            Departure
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#64747D] dark:text-slate-300">
                            Travellers
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#64747D] dark:text-slate-300">
                            Total
                          </th>
                          <th className="px-4 py-3 text-xs font-bold uppercase tracking-wide text-[#64747D] dark:text-slate-300">
                            Status
                          </th>
                        </tr>
                      </thead>

                      <tbody className="divide-y divide-[#DCE2E3]/70 dark:divide-white/10">
                        {bookingHistory.map((booking, index) => (
                          <tr
                            key={
                              booking.id ??
                              booking._id ??
                              booking.reference ??
                              index
                            }
                            className="transition-colors hover:bg-white/75 dark:hover:bg-white/4"
                          >
                            <td className="px-4 py-4">
                              <p className="text-sm font-bold text-[#14243D] dark:text-slate-100">
                                {booking.reference || "Booking"}
                              </p>
                              <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                                {formatDate(booking.createdAt)}
                              </p>
                            </td>

                            <td className="px-4 py-4">
                              <p className="text-sm font-semibold text-[#344955] dark:text-slate-300">
                                {getPackageName(booking.packageId)}
                              </p>
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 text-sm text-[#64747D] dark:text-slate-400">
                              {getDepartureDate(booking.departureId)}
                            </td>

                            <td className="px-4 py-4 text-sm text-[#64747D] dark:text-slate-400">
                              {booking.travellers ?? "—"}
                            </td>

                            <td className="whitespace-nowrap px-4 py-4 text-sm font-bold text-[#14243D] dark:text-slate-100">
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
                  <div className="rounded-2xl border border-dashed border-[#DCE2E3] bg-white/45 px-5 py-12 text-center backdrop-blur-xl dark:border-white/15 dark:bg-[#101F30]/40">
                    <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-xl border border-white/80 bg-white/70 text-[#87949B] dark:border-white/10 dark:bg-[#20364D] dark:text-slate-400">
                      <ClipboardList size={22} />
                    </div>

                    <h4 className="font-bold text-[#344955] dark:text-slate-200">
                      No booking history
                    </h4>

                    <p className="mt-1 text-sm text-[#71818B] dark:text-slate-400">
                      No bookings are linked to this customer account.
                    </p>
                  </div>
                )}

                {!historyLoading &&
                  historyPagination.totalPages > 1 && (
                    <div className="mt-4 flex items-center justify-between rounded-xl border border-white/70 bg-white/40 px-4 py-3 dark:border-white/10 dark:bg-[#101F30]/50">
                      <p className="text-xs font-medium text-[#71818B] dark:text-slate-400">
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
                          className={iconButtonClasses}
                          aria-label="Previous booking page"
                          title="Previous booking page"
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
                          className={iconButtonClasses}
                          aria-label="Next booking page"
                          title="Next booking page"
                        >
                          <ChevronRight size={17} />
                        </button>
                      </div>
                    </div>
                  )}
              </div>
            </div>

            {/* Modal Footer */}
            <div className="sticky bottom-0 flex justify-end border-t border-white/70 bg-white/85 px-5 py-4 backdrop-blur-2xl sm:px-6 dark:border-white/10 dark:bg-[#172A40]/95">
              <button
                type="button"
                onClick={closeBookingHistory}
                className="rounded-xl border border-white/70 bg-white/55 px-5 py-2.5 text-sm font-semibold text-[#263F59] shadow-sm backdrop-blur-xl transition hover:border-[#367F91]/30 hover:bg-[#367F91]/10 hover:text-[#246779] dark:border-white/10 dark:bg-[#20364D]/70 dark:text-slate-200 dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20 dark:hover:text-white"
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
