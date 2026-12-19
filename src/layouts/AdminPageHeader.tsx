interface AdminPageHeaderProps {
  title: string;
  description: string;
  className?: string;
}

function AdminPageHeader({
  title,
  description,
  className = "",
}: AdminPageHeaderProps) {
  return (
    <header
      className={`relative isolate overflow-hidden rounded-2xl border border-white/80 bg-white/60 p-6 shadow-[0_12px_35px_rgba(20,36,61,0.07)] backdrop-blur-2xl sm:rounded-3xl sm:p-8 ${className}`}
    >
      {/* Glass background accents */}
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full bg-[#78B5C0]/20 blur-[70px]"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-24 left-1/3 h-48 w-48 rounded-full bg-[#367F91]/10 blur-[65px]"
      />

      <div className="relative z-10">
        <div className="inline-flex items-center gap-2 rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-3 py-1.5">
          <span className="h-1.5 w-1.5 rounded-full bg-[#367F91]" />
          <p className="text-[10px] font-bold uppercase tracking-[0.18em] text-[#246779] sm:text-xs">
            TourFlow Administration
          </p>
        </div>

        <h1 className="mt-4 text-2xl font-extrabold tracking-tight text-[#14243D] sm:text-3xl">
          {title}
        </h1>

        <p className="mt-2 max-w-2xl text-sm leading-6 text-[#53616A] sm:text-base">
          {description}
        </p>

        <div
          aria-hidden="true"
          className="mt-5 h-1 w-16 rounded-full bg-linear-to-r from-[#367F91] to-[#78B5C0]"
        />
      </div>
    </header>
  );
}

export default AdminPageHeader;