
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
    "bg-amber-50 text-amber-700 ring-amber-200",

  Approved:
    "bg-green-50 text-green-700 ring-green-200",

  Rejected:
    "bg-red-50 text-red-700 ring-red-200",

  Active:
    "bg-emerald-50 text-emerald-700 ring-emerald-200",

  Inactive:
    "bg-slate-100 text-slate-600 ring-slate-200",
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
        inline-flex
        items-center
        gap-1.5
        rounded-full
        px-3
        py-1
        text-xs
        font-semibold
        ring-1
        ring-inset
        whitespace-nowrap
        ${statusStyles[status]}
      `}
    >
      <StatusIcon status={status} />
      <span>{label ?? status}</span>
    </span>
  );
}

export default Badge;
