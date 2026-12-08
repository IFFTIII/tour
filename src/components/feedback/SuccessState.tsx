
import { type ReactNode } from "react";
import { CheckCircle2 } from "lucide-react";

interface SuccessStateProps {
  title?: string;
  description?: string;
  icon?: ReactNode;
  action?: ReactNode;
  className?: string;
}

function SuccessState({
  title = "Successfully Completed!",
  description = "Your request has been completed successfully.",
  icon,
  action,
  className = "",
}: SuccessStateProps) {
  return (
    <div
      role="status"
      className={`flex flex-col items-center justify-center rounded-2xl border border-green-200 bg-white px-6 py-10 text-center shadow-sm ${className}`}
    >
      <div className="mb-5 flex h-16 w-16 items-center justify-center rounded-full bg-green-100 text-green-600">
        {icon || <CheckCircle2 size={36} strokeWidth={2} />}
      </div>

      <h2 className="text-xl font-bold text-slate-900">
        {title}
      </h2>

      <p className="mt-3 max-w-md text-sm leading-6 text-slate-600">
        {description}
      </p>

      {action && (
        <div className="mt-6 w-full max-w-xs">
          {action}
        </div>
      )}
    </div>
  );
}

export default SuccessState;
