
type BadgeStatus =
  | "Pending"
  | "Approved"
  | "Rejected"
  | "Active"
  | "Inactive";

interface BadgeProps {
  status: BadgeStatus;
  label?: string;
}

const statusStyles: Record<BadgeStatus, string> = {
  Pending:
    "border-amber-400/50 bg-amber-100/75 text-amber-800",

  Approved:
    "border-emerald-400/50 bg-emerald-100/75 text-emerald-800",

  Rejected:
    "border-red-400/50 bg-red-100/75 text-red-800",

  Active:
    "border-teal-400/50 bg-teal-100/75 text-teal-800",

  Inactive:
    "border-slate-400/50 bg-slate-100/75 text-slate-700",
};

function StatusIcon({ status }: { status: BadgeStatus }) {
  const commonProps = {
    className: "h-3.5 w-3.5 shrink-0",
    viewBox: "0 0 24 24",
    fill: "none",
    stroke: "currentColor",
    strokeWidth: 2,
    strokeLinecap: "round" as const,
    strokeLinejoin: "round" as const,
    "aria-hidden": true as const,
  };

  switch (status) {
    case "Pending":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="M12 7v5l3 2" />
        </svg>
      );

    case "Approved":
    case "Active":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m8 12 2.5 2.5L16 9" />
        </svg>
      );

    case "Rejected":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 9 6 6m0-6-6 6" />
        </svg>
      );

    case "Inactive":
      return (
        <svg {...commonProps}>
          <circle cx="12" cy="12" r="9" />
          <path d="m9 9 6 6" />
        </svg>
      );

    default:
      return null;
  }
}

function Badge({ status, label }: BadgeProps) {
  return (
    <span
      className={`
        inline-flex max-w-full items-center gap-1.5
        whitespace-nowrap rounded-full border
        px-3 py-1 text-xs font-semibold
        shadow-sm backdrop-blur-xl
        transition-colors duration-200
        ${statusStyles[status]}
      `}
    >
      <StatusIcon status={status} />
      <span>{label ?? status}</span>
    </span>
  );
}

export default Badge;
