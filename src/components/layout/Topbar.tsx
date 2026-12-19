interface TopbarUser {
  name: string;
  role?: string;
  avatarUrl?: string;
}

interface TopbarProps {
  title: string;
  breadcrumb?: string[];
  user: TopbarUser;
  onMenuClick: () => void;
  onLogout: () => void | Promise<void>;
}

function Topbar({
  title,
  breadcrumb = [],
  user,
  onMenuClick,
  onLogout,
}: TopbarProps) {
  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  return (
    <header className="sticky top-0 z-30 flex min-h-20 w-full items-center justify-between gap-3 border-b border-white/80 bg-white/65 px-3 shadow-[0_6px_25px_rgba(20,36,61,0.045)] backdrop-blur-2xl sm:px-5 lg:px-8">
      {/* Left: Menu and page information */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-xl border border-white/90 bg-white/65 text-[#53616A] shadow-sm transition-all duration-200 hover:border-[#367F91]/30 hover:bg-[#367F91]/10 hover:text-[#246779] focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            aria-hidden="true"
          >
            <path d="M4 6h16M4 12h16M4 18h16" />
          </svg>
        </button>

        <div className="min-w-0">
          {breadcrumb.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-1 hidden items-center gap-2 text-xs text-[#71818B] sm:flex"
            >
              {breadcrumb.map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex min-w-0 items-center gap-2"
                >
                  {index > 0 && (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3 shrink-0 text-[#A3B0B7]"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="2"
                      aria-hidden="true"
                    >
                      <path d="m9 18 6-6-6-6" />
                    </svg>
                  )}

                  <span
                    className={
                      index === breadcrumb.length - 1
                        ? "truncate font-semibold text-[#367F91]"
                        : "truncate"
                    }
                  >
                    {item}
                  </span>
                </span>
              ))}
            </nav>
          )}

          <h1 className="truncate text-base font-extrabold tracking-tight text-[#14243D] sm:text-xl">
            {title}
          </h1>
        </div>
      </div>

      {/* Right: User information and logout */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden text-right sm:block">
          <p className="max-w-36 truncate text-sm font-bold text-[#14243D]">
            {user.name}
          </p>

          {user.role && (
            <p className="mt-0.5 text-[11px] font-semibold capitalize text-[#367F91]">
              {user.role}
            </p>
          )}
        </div>

        {/* User avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={`${user.name}'s profile`}
            className="h-10 w-10 rounded-full border-2 border-white object-cover shadow-sm ring-1 ring-[#367F91]/20"
          />
        ) : (
          <div
            aria-label={`${user.name}'s initials`}
            className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-white bg-linear-to-br from-[#14243D] to-[#367F91] text-sm font-bold text-white shadow-md shadow-[#14243D]/15"
          >
            {initials || "U"}
          </div>
        )}

        {/* Logout */}
        <button
          type="button"
          onClick={() => {
            void onLogout();
          }}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-xl border border-red-200/80 bg-red-50/75 px-3 text-sm font-semibold text-red-700 shadow-sm backdrop-blur-xl transition-all duration-200 hover:border-red-300 hover:bg-red-100 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 focus-visible:ring-offset-2 sm:px-4"
          aria-label="Logout"
          title="Logout"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-5 w-5"
            fill="none"
            stroke="currentColor"
            strokeWidth="2"
            strokeLinecap="round"
            strokeLinejoin="round"
            aria-hidden="true"
          >
            <path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4" />
            <path d="M16 17l5-5-5-5" />
            <path d="M21 12H9" />
          </svg>

          <span className="hidden sm:inline">Logout</span>
        </button>
      </div>
    </header>
  );
}

export default Topbar;