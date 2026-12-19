import {
  Plus,
  CalendarDays,
  Package,
  Users,
  ArrowRight,
} from "lucide-react";

interface QuickAction {
  title: string;
  description: string;
  href: string;
  icon: React.ReactNode;
  color: string;
}

interface DashboardQuickActionsProps {
  onNavigate?: (path: string) => void;
  isAdmin?: boolean;
}

function DashboardQuickActions({
  onNavigate,
  isAdmin = false,
}: DashboardQuickActionsProps) {
  const actions: QuickAction[] = [
    {
      title: "Create Package",
      description: "Add a new tour package",
      href: "/admin/packages/new",
      icon: <Plus size={20} />,
      color:
        "border-[#263F59]/20 bg-[#263F59]/10 text-[#263F59]",
    },
    {
      title: "Manage Bookings",
      description: "Review booking requests",
      href: "/admin/bookings",
      icon: <CalendarDays size={20} />,
      color:
        "border-[#367F91]/25 bg-[#367F91]/10 text-[#367F91]",
    },
    {
      title: "Tour Packages",
      description: "View and manage packages",
      href: "/admin/packages",
      icon: <Package size={20} />,
      color:
        "border-[#A77E5A]/25 bg-[#A77E5A]/10 text-[#8B684A]",
    },
    ...(isAdmin
      ? [
          {
            title: "Manage Staff",
            description: "View and manage staff members",
            href: "/admin/staff",
            icon: <Users size={20} />,
            color:
              "border-[#536F86]/25 bg-[#536F86]/10 text-[#36546B]",
          },
        ]
      : []),
  ];

  return (
    <section
      className="
        group relative isolate overflow-hidden rounded-2xl
        border border-white/75 bg-white/55
        shadow-lg shadow-[#14243D]/[0.06]
        backdrop-blur-2xl
        transition-all duration-300
        hover:bg-white/65
        hover:shadow-xl hover:shadow-[#14243D]/10
      "
    >
      {/* Glass highlight */}
      <div
        aria-hidden="true"
        className="
          pointer-events-none absolute -right-12 -top-12
          h-36 w-36 rounded-full
          bg-[#78B5C0]/15 blur-3xl
        "
      />

      {/* Section Header */}
      <div className="relative z-10 border-b border-[#263F59]/10 bg-white/20 p-5 backdrop-blur-xl">
        <h2 className="text-base font-bold tracking-tight text-[#14243D]">
          Quick Actions
        </h2>

        <p className="mt-1 text-sm text-[#53616A]">
          Common dashboard shortcuts
        </p>
      </div>

      {/* Action Tiles */}
      <div className="relative z-10 grid grid-cols-1 gap-3 p-5 sm:grid-cols-2">
        {actions.map((action) => (
          <button
            key={action.href}
            type="button"
            onClick={() => onNavigate?.(action.href)}
            disabled={!onNavigate}
            className="
              group/action flex min-w-0 items-center gap-3
              rounded-xl border border-white/75
              bg-white/35 p-4 text-left
              shadow-sm shadow-[#14243D]/[0.04]
              backdrop-blur-xl
              transition-all duration-300
              hover:-translate-y-0.5
              hover:border-white
              hover:bg-white/70
              hover:shadow-lg hover:shadow-[#14243D]/[0.08]
              focus-visible:outline-none
              focus-visible:ring-2 focus-visible:ring-[#367F91]
              focus-visible:ring-offset-2
              disabled:cursor-default
            "
          >
            <span
              className={`
                flex h-11 w-11 shrink-0 items-center
                justify-center rounded-xl border
                shadow-sm backdrop-blur-lg
                transition-transform duration-300
                group-hover/action:scale-105
                ${action.color}
              `}
            >
              {action.icon}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block truncate text-sm font-bold text-[#263F59]">
                {action.title}
              </span>

              <span className="mt-1 block text-xs leading-5 text-[#53616A]">
                {action.description}
              </span>
            </span>

            <ArrowRight
              size={16}
              className="
                shrink-0 text-[#87969C]
                transition-all duration-300
                group-hover/action:translate-x-1
                group-hover/action:text-[#367F91]
              "
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export default DashboardQuickActions;