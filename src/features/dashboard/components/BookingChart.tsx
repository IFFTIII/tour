
import ChartCard from "./ChartCard";

export interface BookingChartData {
  month: string;
  bookings: number;
  approved: number;
  cancelled: number;
}

interface BookingChartProps {
  data: BookingChartData[];
  loading?: boolean;
}

function BookingChart({
  data,
  loading = false,
}: BookingChartProps) {
  const maxValue = Math.max(
    ...data.map((item) =>
      Math.max(
        item.bookings,
        item.approved,
        item.cancelled,
      ),
    ),
    1,
  );

  if (loading) {
    return (
      <ChartCard
        title="Booking Overview"
        subtitle="Monthly booking activity"
      >
        <div className="flex h-64 animate-pulse items-end gap-4">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className="w-full rounded-t-lg bg-slate-200"
                style={{
                  height: `${35 + index * 9}%`,
                }}
              />
              <div className="h-3 w-10 rounded bg-slate-200" />
            </div>
          ))}
        </div>
      </ChartCard>
    );
  }

  if (data.length === 0) {
    return (
      <ChartCard
        title="Booking Overview"
        subtitle="Monthly booking activity"
      >
        <div className="flex h-64 items-center justify-center text-sm text-slate-500">
          No booking data available yet.
        </div>
      </ChartCard>
    );
  }

  return (
    <ChartCard
      title="Booking Overview"
      subtitle="Monthly booking activity"
    >
      <div className="mb-5 flex flex-wrap items-center gap-5">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-blue-600" />
          <span className="text-xs text-slate-600">
            Total Bookings
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-teal-500" />
          <span className="text-xs text-slate-600">
            Approved Bookings
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-rose-500" />
          <span className="text-xs text-slate-600">
            Cancelled Bookings
          </span>
        </div>
      </div>

      <div className="flex h-64 min-w-0 gap-3 pb-7">
        <div className="flex shrink-0 flex-col justify-between pb-0 text-right text-xs text-slate-400">
          <span>{maxValue}</span>
          <span>{Math.round(maxValue * 0.75)}</span>
          <span>{Math.round(maxValue * 0.5)}</span>
          <span>{Math.round(maxValue * 0.25)}</span>
          <span>0</span>
        </div>

        <div className="relative flex min-w-0 flex-1 items-end justify-around gap-2 border-b border-l border-slate-200">
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((line) => (
              <div
                key={line}
                className="w-full border-t border-dashed border-slate-100"
              />
            ))}
          </div>

          {data.map((item, index) => (
            <div
              key={`${item.month}-${index}`}
              className="relative z-10 flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              <div className="flex h-full w-full items-end justify-center gap-1">
                <div
                  title={`${item.bookings} total bookings`}
                  className="w-full max-w-5 rounded-t-md bg-blue-600 transition-all hover:bg-blue-700"
                  style={{
                    height: `${(item.bookings / maxValue) * 100}%`,
                    minHeight: item.bookings > 0 ? "3px" : "0",
                  }}
                />

                <div
                  title={`${item.approved} approved bookings`}
                  className="w-full max-w-5 rounded-t-md bg-teal-500 transition-all hover:bg-teal-600"
                  style={{
                    height: `${(item.approved / maxValue) * 100}%`,
                    minHeight: item.approved > 0 ? "3px" : "0",
                  }}
                />

                <div
                  title={`${item.cancelled} cancelled bookings`}
                  className="w-full max-w-5 rounded-t-md bg-rose-500 transition-all hover:bg-rose-600"
                  style={{
                    height: `${(item.cancelled / maxValue) * 100}%`,
                    minHeight: item.cancelled > 0 ? "3px" : "0",
                  }}
                />
              </div>

              <span className="absolute -bottom-7 max-w-full truncate text-xs text-slate-500">
                {item.month}
              </span>
            </div>
          ))}
        </div>
      </div>
    </ChartCard>
  );
}

export default BookingChart;
