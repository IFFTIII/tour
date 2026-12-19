
import Badge from "../../../components/ui/Badge";
import PackageRowActions from "./PackageRowActions";

export interface PackageTableItem {
  id: string;
  name: string;
  destination: string;
  departureDate: string;
  price: number;
  currency: string;
  capacity: number;
  remainingSeats: number;
  isActive: boolean;
}

interface PackageTableProps {
  packages: PackageTableItem[];
  loading?: boolean;
  processingPackageId?: string | null;
  readOnly?: boolean;
  onEdit: (packageId: string) => void;
  onActivate: (packageId: string) => void;
  onDeactivate: (packageId: string) => void;
  onDelete: (packageId: string) => void;
}

function formatDate(date: string): string {
  if (!date) return "—";

  const parsedDate = new Date(`${date.slice(0, 10)}T00:00:00`);

  if (Number.isNaN(parsedDate.getTime())) return "—";

  return new Intl.DateTimeFormat("en", {
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(parsedDate);
}

function formatPrice(price: number, currency: string): string {
  return `${currency} ${price.toLocaleString("en-US")}`;
}

function PackageTable({
  packages,
  loading = false,
  processingPackageId = null,
  readOnly = false,
  onEdit,
  onActivate,
  onDeactivate,
  onDelete,
}: PackageTableProps) {
  return (
    <section className="relative isolate overflow-hidden rounded-[22px] border border-white/85 bg-white/65 shadow-[0_12px_40px_rgba(20,36,61,0.07)] backdrop-blur-2xl transition-all duration-300 dark:border-white/10 dark:bg-[#172B3C]/80 dark:shadow-[0_12px_40px_rgba(0,0,0,0.2)]">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full bg-[#78B5C0]/15 blur-3xl dark:bg-[#367F91]/15"
      />

      <div className="relative z-10 border-b border-white/80 px-6 py-5 dark:border-white/10 sm:px-7">
        <h2 className="text-xl font-extrabold tracking-tight text-[#14243D] dark:text-slate-100">
          All Tour Packages
        </h2>

        <p className="mt-2 text-sm text-[#53616A] dark:text-slate-400">
          Manage the tour packages available for your customers.
        </p>
      </div>

      {loading ? (
        <div className="relative z-10">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="flex h-22 animate-pulse items-center gap-6 border-b border-[#DCE2E3]/70 px-6 last:border-b-0 dark:border-white/10"
            >
              <div className="h-4 w-32 rounded-md bg-[#DCE7EC]/70 dark:bg-slate-600/40" />
              <div className="h-4 w-24 rounded-md bg-[#DCE7EC]/70 dark:bg-slate-600/40" />
              <div className="h-4 w-24 rounded-md bg-[#DCE7EC]/70 dark:bg-slate-600/40" />
              <div className="h-4 w-16 rounded-md bg-[#DCE7EC]/70 dark:bg-slate-600/40" />
            </div>
          ))}
        </div>
      ) : packages.length === 0 ? (
        <div className="relative z-10 px-6 py-16 text-center">
          <div className="mx-auto mb-4 flex h-14 w-14 items-center justify-center rounded-full border border-[#DCE2E3] bg-[#E9F1F2]/80 text-[#367F91] dark:border-white/10 dark:bg-[#367F91]/15 dark:text-[#78B5C0]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              className="h-7 w-7"
              fill="none"
              viewBox="0 0 24 24"
              stroke="currentColor"
              strokeWidth={1.7}
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M3 7.5 12 3l9 4.5M3 7.5 12 12m-9-4.5v9L12 21m0-9 9-4.5M12 12v9m9-13.5v9L12 21"
              />
            </svg>
          </div>

          <h3 className="text-base font-extrabold text-[#14243D] dark:text-slate-100">
            No packages found
          </h3>

          <p className="mt-2 text-sm text-[#64747D] dark:text-slate-400">
            There are currently no packages to display.
          </p>
        </div>
      ) : (
        <div className="relative z-10 overflow-x-auto">
          <table className="w-full min-w-275 text-left text-sm">
            <thead className="bg-[#E9F1F2]/75 dark:bg-[#20394D]/90">
              <tr>
                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Package
                </th>

                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Destination
                </th>

                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Departure
                </th>

                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Price
                </th>

                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Capacity
                </th>

                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Remaining Seats
                </th>

                <th className="whitespace-nowrap px-6 py-5 text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                  Status
                </th>

                {!readOnly && (
                  <th className="whitespace-nowrap px-6 py-5 text-right text-xs font-extrabold uppercase tracking-wider text-[#64747D] dark:text-slate-400">
                    Actions
                  </th>
                )}
              </tr>
            </thead>

            <tbody className="divide-y divide-[#DCE2E3]/75 dark:divide-white/10">
              {packages.map((tourPackage) => (
                <tr
                  key={tourPackage.id}
                  className="transition-colors duration-200 hover:bg-white/65 dark:hover:bg-[#20394D]/65"
                >
                  <td className="min-w-45 px-6 py-5">
                    <span className="block font-extrabold text-[#14243D] dark:text-slate-100">
                      {tourPackage.name}
                    </span>
                  </td>

                  <td className="whitespace-nowrap px-6 py-5 text-[#53616A] dark:text-slate-300">
                    {tourPackage.destination}
                  </td>

                  <td className="whitespace-nowrap px-6 py-5 text-[#53616A] dark:text-slate-300">
                    {formatDate(tourPackage.departureDate)}
                  </td>

                  <td className="whitespace-nowrap px-6 py-5 font-bold text-[#263F59] dark:text-slate-200">
                    {formatPrice(
                      tourPackage.price,
                      tourPackage.currency
                    )}
                  </td>

                  <td className="px-6 py-5 font-semibold text-[#53616A] dark:text-slate-300">
                    {tourPackage.capacity}
                  </td>

                  <td className="px-6 py-5 font-extrabold text-[#367F91] dark:text-[#78B5C0]">
                    {tourPackage.remainingSeats}
                  </td>

                  <td className="px-6 py-5">
                    <Badge
                      status={tourPackage.isActive ? "Active" : "Inactive"}
                    />
                  </td>

                  {!readOnly && (
                    <td className="px-6 py-5">
                      <PackageRowActions
                        packageId={tourPackage.id}
                        isActive={tourPackage.isActive}
                        loading={
                          processingPackageId === tourPackage.id
                        }
                        onEdit={onEdit}
                        onActivate={onActivate}
                        onDeactivate={onDeactivate}
                        onDelete={onDelete}
                      />
                    </td>
                  )}
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </section>
  );
}

export default PackageTable;
