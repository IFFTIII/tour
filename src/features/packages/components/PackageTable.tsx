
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
  if (loading) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -right-10 -top-10 h-36 w-36 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative space-y-4 p-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-12 animate-pulse rounded-xl border border-white/50 bg-white/30"
            />
          ))}
        </div>
      </div>
    );
  }

  if (packages.length === 0) {
    return (
      <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 px-6 py-12 text-center shadow-lg shadow-slate-900/5 backdrop-blur-2xl">
        <div className="pointer-events-none absolute -right-10 -top-10 h-32 w-32 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative">
          <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10 text-blue-600">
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
                d="M3 7.5 12 3l9 4.5M3 7.5 12 12m-9-4.5V17l9 4m9-13.5L12 12m9-4.5V17l-9 4m0-9v9"
              />
            </svg>
          </div>

          <h3 className="mt-4 text-lg font-bold text-slate-900">
            No packages found
          </h3>

          <p className="mt-2 text-sm text-slate-500">
            There are currently no packages to display.
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 shadow-lg shadow-slate-900/5 transition-all duration-300 hover:shadow-xl hover:shadow-slate-900/10">
      <div className="pointer-events-none absolute -right-12 -top-12 h-40 w-40 rounded-full bg-blue-400/10 blur-3xl" />

      <div className="relative overflow-x-auto">
        <table className="w-full min-w-262.5 text-left text-sm">
          <thead className="border-b border-white/60 bg-white/30 text-xs uppercase tracking-wide text-slate-500">
            <tr>
              <th className="px-5 py-4 font-semibold">Package</th>
              <th className="px-5 py-4 font-semibold">Destination</th>
              <th className="px-5 py-4 font-semibold">Departure</th>
              <th className="px-5 py-4 font-semibold">Price</th>
              <th className="px-5 py-4 font-semibold">Capacity</th>
              <th className="px-5 py-4 font-semibold">Remaining Seats</th>
              <th className="px-5 py-4 font-semibold">Status</th>

              {!readOnly && (
                <th className="px-5 py-4 text-right font-semibold">
                  Actions
                </th>
              )}
            </tr>
          </thead>

          <tbody className="divide-y divide-white/50">
            {packages.map((tourPackage) => (
              <tr
                key={tourPackage.id}
                className="transition-colors duration-200 hover:bg-white/40"
              >
                <td className="px-5 py-4 font-semibold text-slate-900">
                  {tourPackage.name}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {tourPackage.destination}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {formatDate(tourPackage.departureDate)}
                </td>

                <td className="px-5 py-4 font-semibold text-slate-800">
                  {formatPrice(
                    tourPackage.price,
                    tourPackage.currency
                  )}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {tourPackage.capacity}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {tourPackage.remainingSeats}
                </td>

                <td className="px-5 py-4">
                  <Badge
                    status={tourPackage.isActive ? "Active" : "Inactive"}
                  />
                </td>

                {!readOnly && (
                  <td className="px-5 py-4">
                    <PackageRowActions
                      packageId={tourPackage.id}
                      isActive={tourPackage.isActive}
                      loading={processingPackageId === tourPackage.id}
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
    </div>
  );
}

export default PackageTable;
