
import {
  ArrowUpRight,
  LayoutDashboard,
  Sparkles,
} from "lucide-react";

interface AdminPageHeaderProps {
  title: string;
  description: string;
}

function AdminPageHeader({
  title,
  description,
}: AdminPageHeaderProps) {
  return (
    <header className="relative isolate overflow-hidden rounded-3xl border border-white/15 bg-linear-to-br from-[#14243D] via-[#1D455B] to-[#367F91] px-6 py-7 text-white shadow-xl shadow-[#14243D]/10 sm:px-8 sm:py-9 lg:px-10 lg:py-10">
      {/* Background decoration */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute inset-0 -z-10 opacity-[0.12]"
        style={{
          backgroundImage:
            "linear-gradient(rgba(255,255,255,0.18) 1px, transparent 1px), linear-gradient(90deg, rgba(255,255,255,0.18) 1px, transparent 1px)",
          backgroundSize: "36px 36px",
          maskImage:
            "linear-gradient(to left, black, transparent 85%)",
        }}
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-32 -z-10 h-80 w-80 rounded-full bg-[#78B5C0]/25 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-40 left-1/3 -z-10 h-72 w-72 rounded-full bg-[#78B5C0]/15 blur-3xl"
      />

      <div className="relative flex flex-col justify-between gap-8 sm:flex-row sm:items-center">
        {/* Header content */}
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/30 bg-[#102D43]/70 px-3.5 py-2 text-xs font-bold tracking-wide text-[#F0FCFF] shadow-sm backdrop-blur-md">
            <Sparkles className="h-3.5 w-3.5 text-[#B9E8EF]" />
            <span>TourFlow Administration</span>
          </div>

          <h1 className="mt-5 text-2xl font-extrabold leading-tight tracking-tight text-white sm:text-3xl lg:text-4xl">
            {title}
          </h1>

          <p className="mt-3 max-w-2xl text-sm font-medium leading-7 text-[#F0F7FA] sm:text-base">
            {description}
          </p>

          <div className="mt-6 flex items-center gap-2 text-xs font-semibold text-[#E1F5F7]">
            <span className="h-2 w-2 rounded-full bg-emerald-300 shadow-[0_0_10px_rgba(110,231,183,0.8)]" />
            <span>Management workspace</span>
            <ArrowUpRight className="h-3.5 w-3.5 text-[#E1F5F7]" />
          </div>
        </div>

        {/* Decorative dashboard emblem */}
        <div className="hidden shrink-0 sm:flex sm:items-center sm:justify-center">
          <div className="relative flex h-28 w-28 items-center justify-center rounded-4xl border border-white/25 bg-[#102D43]/35 shadow-2xl shadow-[#14243D]/20 backdrop-blur-md lg:h-32 lg:w-32">
            <div className="absolute inset-2 rounded-3xl border border-white/20" />

            <div className="flex h-16 w-16 items-center justify-center rounded-2xl border border-white/20 bg-white/15 shadow-inner lg:h-18 lg:w-18">
              <LayoutDashboard className="h-8 w-8 text-white lg:h-9 lg:w-9" />
            </div>

            <span className="absolute -right-2 -top-2 flex h-8 w-8 items-center justify-center rounded-xl border border-white/30 bg-[#78B5C0] text-[#14243D] shadow-lg">
              <Sparkles className="h-4 w-4" />
            </span>
          </div>
        </div>
      </div>
    </header>
  );
}

export default AdminPageHeader;
