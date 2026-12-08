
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
      color: "bg-blue-50 text-blue-600",
    },
    {
      title: "Manage Bookings",
      description: "Review booking requests",
      href: "/admin/bookings",
      icon: <CalendarDays size={20} />,
      color: "bg-teal-50 text-teal-600",
    },
    {
      title: "Tour Packages",
      description: "View and manage packages",
      href: "/admin/packages",
      icon: <Package size={20} />,
      color: "bg-amber-50 text-amber-600",
    },
    ...(isAdmin
      ? [
          {
            title: "Manage Staff",
            description: "View and manage staff members",
            href: "/admin/staff",
            icon: <Users size={20} />,
            color: "bg-purple-50 text-purple-600",
          },
        ]
      : []),
  ];

  return (
    <section className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
      <div className="mb-5">
        <h2 className="text-base font-semibold text-slate-900">
          Quick Actions
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Common dashboard shortcuts
        </p>
      </div>

      <div className="grid grid-cols-1 gap-3 sm:grid-cols-2">
        {actions.map((action) => (
          <button
            key={action.href}
            type="button"
            onClick={() => onNavigate?.(action.href)}
            disabled={!onNavigate}
            className="group flex items-center gap-3 rounded-xl border border-slate-200 p-4 text-left transition hover:border-blue-200 hover:bg-slate-50 disabled:cursor-default"
          >
            <span
              className={`flex h-11 w-11 shrink-0 items-center justify-center rounded-xl ${action.color}`}
            >
              {action.icon}
            </span>

            <span className="min-w-0 flex-1">
              <span className="block text-sm font-semibold text-slate-800">
                {action.title}
              </span>
              <span className="mt-1 block text-xs text-slate-500">
                {action.description}
              </span>
            </span>

            <ArrowRight
              size={16}
              className="shrink-0 text-slate-400 transition group-hover:translate-x-1 group-hover:text-blue-600"
            />
          </button>
        ))}
      </div>
    </section>
  );
}

export default DashboardQuickActions;
