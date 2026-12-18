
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
}: PackageTableProps) {
  if (loading) {
    return (
      <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
        <div className="space-y-4 p-6">
          {[1, 2, 3, 4].map((item) => (
            <div
              key={item}
              className="h-12 animate-pulse rounded-lg bg-slate-100"
            />
          ))}
        </div>
      </div>
    );
  }

  if (packages.length === 0) {
    return (
      <div className="rounded-2xl border border-slate-200 bg-white px-6 py-12 text-center">
        <h3 className="text-lg font-semibold text-slate-900">
          No packages found
        </h3>

        <p className="mt-2 text-sm text-slate-500">
          There are currently no packages to display.
        </p>
      </div>
    );
  }

  return (
    <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
      <div className="overflow-x-auto">
        <table className="w-full min-w-262.5 text-left text-sm">
          <thead className="bg-slate-50 text-xs uppercase tracking-wide text-slate-500">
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

          <tbody className="divide-y divide-slate-100">
            {packages.map((tourPackage) => (
              <tr
                key={tourPackage.id}
                className="transition-colors hover:bg-slate-50"
              >
                <td className="px-5 py-4 font-medium text-slate-900">
                  {tourPackage.name}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {tourPackage.destination}
                </td>

                <td className="px-5 py-4 text-slate-600">
                  {formatDate(tourPackage.departureDate)}
                </td>

                <td className="px-5 py-4 font-medium text-slate-900">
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
