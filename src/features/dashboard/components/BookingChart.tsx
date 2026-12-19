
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
        <div className="flex h-64 animate-pulse items-end gap-4 rounded-xl border border-white/60 bg-white/25 p-4 backdrop-blur-lg dark:border-slate-700/70 dark:bg-slate-800/40">
          {Array.from({ length: 6 }).map((_, index) => (
            <div
              key={index}
              className="flex flex-1 flex-col items-center gap-2"
            >
              <div
                className="w-full rounded-t-lg bg-[#367F91]/15 dark:bg-[#78B5C0]/20"
                style={{
                  height: `${35 + index * 9}%`,
                }}
              />
              <div className="h-3 w-10 rounded bg-[#263F59]/10 dark:bg-slate-500/30" />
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
        <div className="flex h-64 items-center justify-center rounded-xl border border-dashed border-[#367F91]/25 bg-white/30 px-4 text-center text-sm font-medium text-[#53616A] backdrop-blur-lg dark:border-slate-600/70 dark:bg-slate-800/40 dark:text-slate-300">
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
      {/* Chart Legend */}
      <div className="mb-5 flex flex-wrap items-center gap-x-5 gap-y-3">
        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-[#263F59] shadow-sm shadow-[#263F59]/20" />
          <span className="text-xs font-semibold text-[#53616A] dark:text-slate-300">
            Total Bookings
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-[#367F91] shadow-sm shadow-[#367F91]/20" />
          <span className="text-xs font-semibold text-[#53616A] dark:text-slate-300">
            Approved Bookings
          </span>
        </div>

        <div className="flex items-center gap-2">
          <span className="h-3 w-3 rounded-sm bg-[#B96B63] shadow-sm shadow-[#B96B63]/20" />
          <span className="text-xs font-semibold text-[#53616A] dark:text-slate-300">
            Cancelled Bookings
          </span>
        </div>
      </div>

      {/* Chart Plot */}
      <div className="flex h-64 min-w-0 gap-3 overflow-x-auto rounded-xl border border-white/70 bg-white/35 p-3 pb-7 shadow-inner shadow-[#14243D]/2 backdrop-blur-lg dark:border-slate-700/70 dark:bg-slate-800/50 dark:shadow-black/10">
        <div className="flex shrink-0 flex-col justify-between pb-0 text-right text-xs font-semibold tabular-nums text-[#53616A] dark:text-slate-400">
          <span>{maxValue}</span>
          <span>{Math.round(maxValue * 0.75)}</span>
          <span>{Math.round(maxValue * 0.5)}</span>
          <span>{Math.round(maxValue * 0.25)}</span>
          <span>0</span>
        </div>

        <div className="relative flex min-w-0 flex-1 items-end justify-around gap-2 border-b border-l border-[#263F59]/20 dark:border-slate-500/40">
          {/* Grid Lines */}
          <div className="pointer-events-none absolute inset-0 flex flex-col justify-between">
            {[0, 1, 2, 3].map((line) => (
              <div
                key={line}
                className="w-full border-t border-dashed border-[#263F59]/10 dark:border-slate-500/25"
              />
            ))}
          </div>

          {/* Monthly Bars */}
          {data.map((item, index) => (
            <div
              key={`${item.month}-${index}`}
              className="relative z-10 flex h-full min-w-0 flex-1 flex-col items-center justify-end"
            >
              <div className="flex h-full w-full items-end justify-center gap-1">
                {/* Total Bookings */}
                <div
                  title={`${item.bookings} total bookings`}
                  className="
                    w-full max-w-5 rounded-t-md
                    bg-linear-to-t from-[#14243D] to-[#536F86]
                    shadow-sm shadow-[#14243D]/15
                    transition-all duration-300
                    hover:brightness-110
                  "
                  style={{
                    height: `${(item.bookings / maxValue) * 100}%`,
                    minHeight: item.bookings > 0 ? "3px" : "0",
                  }}
                />

                {/* Approved Bookings */}
                <div
                  title={`${item.approved} approved bookings`}
                  className="
                    w-full max-w-5 rounded-t-md
                    bg-linear-to-t from-[#286B7B] to-[#78B5C0]
                    shadow-sm shadow-[#367F91]/20
                    transition-all duration-300
                    hover:brightness-105
                  "
                  style={{
                    height: `${(item.approved / maxValue) * 100}%`,
                    minHeight: item.approved > 0 ? "3px" : "0",
                  }}
                />

                {/* Cancelled Bookings */}
                <div
                  title={`${item.cancelled} cancelled bookings`}
                  className="
                    w-full max-w-5 rounded-t-md
                    bg-linear-to-t from-[#A6534C] to-[#D18D83]
                    shadow-sm shadow-rose-500/15
                    transition-all duration-300
                    hover:brightness-105
                  "
                  style={{
                    height: `${(item.cancelled / maxValue) * 100}%`,
                    minHeight: item.cancelled > 0 ? "3px" : "0",
                  }}
                />
              </div>

              <span className="absolute -bottom-7 max-w-full truncate px-1 text-xs font-semibold text-[#53616A] dark:text-slate-300">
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
