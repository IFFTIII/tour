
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
    <header className="sticky top-0 z-30 flex min-h-20 w-full items-center justify-between gap-3 border-b border-slate-200 bg-white/90 px-4 backdrop-blur-xl sm:px-6 lg:px-8">
      {/* Left: Menu and Page Information */}
      <div className="flex min-w-0 items-center gap-3">
        <button
          type="button"
          onClick={onMenuClick}
          aria-label="Toggle sidebar"
          className="inline-flex h-10 w-10 shrink-0 items-center justify-center rounded-lg text-slate-600 transition-colors hover:bg-slate-100 hover:text-slate-900 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500"
        >
          <svg
            viewBox="0 0 24 24"
            className="h-6 w-6"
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
          {/* Breadcrumb */}
          {breadcrumb.length > 0 && (
            <nav
              aria-label="Breadcrumb"
              className="mb-1 hidden items-center gap-2 text-xs text-slate-500 sm:flex"
            >
              {breadcrumb.map((item, index) => (
                <span
                  key={`${item}-${index}`}
                  className="flex items-center gap-2"
                >
                  {index > 0 && (
                    <svg
                      viewBox="0 0 24 24"
                      className="h-3 w-3"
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
                        ? "font-medium text-slate-700"
                        : ""
                    }
                  >
                    {item}
                  </span>
                </span>
              ))}
            </nav>
          )}

          {/* Page Title */}
          <h1 className="truncate text-lg font-bold text-slate-900 sm:text-xl">
            {title}
          </h1>
        </div>
      </div>

      {/* Right: User Information and Logout */}
      <div className="flex shrink-0 items-center gap-2 sm:gap-3">
        <div className="hidden text-right sm:block">
          <p className="max-w-36 truncate text-sm font-semibold text-slate-800">
            {user.name}
          </p>

          {user.role && (
            <p className="text-xs capitalize text-slate-500">
              {user.role}
            </p>
          )}
        </div>

        {/* User Avatar */}
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt={`${user.name}'s profile`}
            className="h-10 w-10 rounded-full border border-slate-200 object-cover"
          />
        ) : (
          <div
            aria-label={`${user.name}'s initials`}
            className="flex h-10 w-10 items-center justify-center rounded-full bg-blue-100 text-sm font-bold text-blue-700"
          >
            {initials || "U"}
          </div>
        )}

        {/* Logout Button */}
        <button
          type="button"
          onClick={() => {
            void onLogout();
          }}
          className="inline-flex h-10 items-center justify-center gap-2 rounded-lg border border-red-200 bg-white px-3 text-sm font-semibold text-red-600 transition-colors hover:bg-red-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500 sm:px-4"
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
