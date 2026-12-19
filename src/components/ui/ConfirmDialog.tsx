
import { type ReactNode } from "react";
import Button from "./Button";

interface ConfirmDialogProps {
  open: boolean;
  title: string;
  message: string;
  confirmLabel?: string;
  cancelLabel?: string;
  confirmVariant?: "primary" | "danger";
  loading?: boolean;
  children?: ReactNode;
  onConfirm: () => void;
  onCancel: () => void;
}

function ConfirmDialog({
  open,
  title,
  message,
  confirmLabel = "Confirm",
  cancelLabel = "Cancel",
  confirmVariant = "primary",
  loading = false,
  children,
  onConfirm,
  onCancel,
}: ConfirmDialogProps) {
  if (!open) return null;

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        bg-slate-950/40 p-4
        backdrop-blur-md
        animate-in fade-in duration-200
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget && !loading) {
          onCancel();
        }
      }}
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="confirm-dialog-title"
        className="
          relative w-full max-w-md
          overflow-hidden rounded-2xl
          border border-white/70
          bg-white/75 p-6
          shadow-2xl shadow-slate-950/15
          backdrop-blur-2xl
          animate-in zoom-in-95 duration-200
        "
      >
        {/* Ambient Background */}
        <div
          className="
            pointer-events-none absolute
            -right-16 -top-16
            h-40 w-40 rounded-full
            bg-blue-400/10 blur-3xl
          "
          aria-hidden="true"
        />

        <div className="relative z-10">
          <h2
            id="confirm-dialog-title"
            className="text-lg font-semibold text-slate-900"
          >
            {title}
          </h2>

          <p className="mt-2 text-sm leading-6 text-slate-600">
            {message}
          </p>

          {children && (
            <div className="mt-4">
              {children}
            </div>
          )}

          <div className="
            mt-6 flex flex-wrap justify-end
            gap-3 border-t border-white/60 pt-5
          ">
            <Button
              variant="outline"
              onClick={onCancel}
              disabled={loading}
            >
              {cancelLabel}
            </Button>

            <Button
              variant={confirmVariant}
              onClick={onConfirm}
              loading={loading}
              disabled={loading}
            >
              {confirmLabel}
            </Button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default ConfirmDialog;
