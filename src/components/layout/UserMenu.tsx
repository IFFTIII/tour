import { useEffect, useRef, useState } from "react";

interface UserMenuUser {
  name: string;
  role?: string;
  avatarUrl?: string;
}

interface UserMenuProps {
  user: UserMenuUser;
  onProfileClick?: () => void;
  onSettingsClick?: () => void;
  onLogout: () => void;
}

function UserMenu({
  user,
  onProfileClick,
  onSettingsClick,
  onLogout,
}: UserMenuProps) {
  const [open, setOpen] = useState(false);
  const menuRef = useRef<HTMLDivElement>(null);

  const initials = user.name
    .trim()
    .split(/\s+/)
    .filter(Boolean)
    .slice(0, 2)
    .map((part) => part.charAt(0).toUpperCase())
    .join("");

  useEffect(() => {
    if (!open) return;

    const handlePointerDown = (event: PointerEvent) => {
      if (
        menuRef.current &&
        !menuRef.current.contains(event.target as Node)
      ) {
        setOpen(false);
      }
    };

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        setOpen(false);
      }
    };

    document.addEventListener("pointerdown", handlePointerDown);
    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("pointerdown", handlePointerDown);
      document.removeEventListener("keydown", handleKeyDown);
    };
  }, [open]);

  const handleAction = (action?: () => void) => {
    setOpen(false);
    action?.();
  };

  return (
    <div ref={menuRef} className="relative">
      {/* User Menu Trigger */}
      <button
        type="button"
        onClick={() => setOpen((previous) => !previous)}
        aria-haspopup="menu"
        aria-expanded={open}
        aria-label={`Open account menu for ${user.name}`}
        className="
          flex items-center gap-3 rounded-xl p-1.5
          transition-colors hover:bg-slate-100
          focus-visible:outline-none focus-visible:ring-2
          focus-visible:ring-blue-500
        "
      >
        {user.avatarUrl ? (
          <img
            src={user.avatarUrl}
            alt=""
            className="h-10 w-10 rounded-full border border-slate-200 object-cover"
          />
        ) : (
          <span
            className="
              flex h-10 w-10 items-center justify-center rounded-full
              bg-blue-100 text-sm font-bold text-blue-700
            "
          >
            {initials || "U"}
          </span>
        )}

        <span className="hidden min-w-0 text-left sm:block">
          <span className="block max-w-36 truncate text-sm font-semibold text-slate-800">
            {user.name}
          </span>

          {user.role && (
            <span className="block text-xs text-slate-500">
              {user.role}
            </span>
          )}
        </span>

        <svg
          viewBox="0 0 24 24"
          className={`
            hidden h-4 w-4 text-slate-400 transition-transform sm:block
            ${open ? "rotate-180" : ""}
          `}
          fill="none"
          stroke="currentColor"
          strokeWidth="2"
          strokeLinecap="round"
          strokeLinejoin="round"
          aria-hidden="true"
        >
          <path d="m6 9 6 6 6-6" />
        </svg>
      </button>

      {/* Dropdown Menu */}
      {open && (
        <div
          role="menu"
          aria-label="User account menu"
          className="
            absolute right-0 top-full z-50 mt-3 w-64
            overflow-hidden rounded-xl border border-slate-200
            bg-white shadow-xl shadow-slate-900/10
          "
        >
          {/* User Information */}
          <div className="border-b border-slate-100 px-4 py-4">
            <p className="truncate text-sm font-semibold text-slate-900">
              {user.name}
            </p>

            {user.role && (
              <p className="mt-1 text-xs text-slate-500">
                {user.role}
              </p>
            )}
          </div>

          {/* Account Actions */}
          <div className="p-2">
            {onProfileClick && (
              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(onProfileClick)}
                className="
                  flex w-full items-center gap-3 rounded-lg px-3 py-2.5
                  text-left text-sm text-slate-700 transition-colors
                  hover:bg-slate-100 focus-visible:outline-none
                  focus-visible:bg-slate-100
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="8" r="4" />
                  <path d="M5 21a7 7 0 0 1 14 0" />
                </svg>

                My Profile
              </button>
            )}

            {onSettingsClick && (
              <button
                type="button"
                role="menuitem"
                onClick={() => handleAction(onSettingsClick)}
                className="
                  flex w-full items-center gap-3 rounded-lg px-3 py-2.5
                  text-left text-sm text-slate-700 transition-colors
                  hover:bg-slate-100 focus-visible:outline-none
                  focus-visible:bg-slate-100
                "
              >
                <svg
                  viewBox="0 0 24 24"
                  className="h-5 w-5 text-slate-400"
                  fill="none"
                  stroke="currentColor"
                  strokeWidth="1.8"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  aria-hidden="true"
                >
                  <circle cx="12" cy="12" r="3" />
                  <path d="m19.4 15 .1.1a1.7 1.7 0 0 1-2.4 2.4l-.1-.1a1.7 1.7 0 0 0-2.9 1.2v.2a1.7 1.7 0 0 1-3.4 0v-.2a1.7 1.7 0 0 0-2.9-1.2l-.1.1a1.7 1.7 0 0 1-2.4-2.4l.1-.1a1.7 1.7 0 0 0-1.2-2.9H4a1.7 1.7 0 0 1 0-3.4h.2a1.7 1.7 0 0 0 1.2-2.9l-.1-.1a1.7 1.7 0 0 1 2.4-2.4l.1.1a1.7 1.7 0 0 0 2.9-1.2V2a1.7 1.7 0 0 1 3.4 0v.2a1.7 1.7 0 0 0 2.9 1.2l.1-.1a1.7 1.7 0 0 1 2.4 2.4l-.1.1a1.7 1.7 0 0 0 1.2 2.9h.2a1.7 1.7 0 0 1 0 3.4h-.2a1.7 1.7 0 0 0-1.2 2.9Z" />
                </svg>

                Settings
              </button>
            )}
          </div>

          {/* Logout */}
          <div className="border-t border-slate-100 p-2">
            <button
              type="button"
              role="menuitem"
              onClick={() => handleAction(onLogout)}
              className="
                flex w-full items-center gap-3 rounded-lg px-3 py-2.5
                text-left text-sm font-medium text-red-600
                transition-colors hover:bg-red-50
                focus-visible:outline-none focus-visible:bg-red-50
              "
            >
              <svg
                viewBox="0 0 24 24"
                className="h-5 w-5"
                fill="none"
                stroke="currentColor"
                strokeWidth="1.8"
                strokeLinecap="round"
                strokeLinejoin="round"
                aria-hidden="true"
              >
                <path d="M10 17l5-5-5-5" />
                <path d="M15 12H3" />
                <path d="M12 3h6a2 2 0 0 1 2 2v14a2 2 0 0 1-2 2h-6" />
              </svg>

              Logout
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserMenu;