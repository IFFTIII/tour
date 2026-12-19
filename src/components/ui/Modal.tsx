
import {
  type ReactNode,
  useEffect,
  useId,
  useRef,
} from "react";

interface ModalProps {
  open: boolean;
  title: string;
  onClose: () => void;
  children: ReactNode;
}

function Modal({
  open,
  title,
  onClose,
  children,
}: ModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement>(null);
  const closeButtonRef = useRef<HTMLButtonElement>(null);
  const onCloseRef = useRef(onClose);

  // Keep the latest onClose callback without
  // restarting the modal's keyboard effect.
  useEffect(() => {
    onCloseRef.current = onClose;
  }, [onClose]);

  useEffect(() => {
    if (!open) return;

    const previouslyFocusedElement =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    const previousBodyOverflow = document.body.style.overflow;

    document.body.style.overflow = "hidden";
    closeButtonRef.current?.focus();

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === "Escape") {
        event.preventDefault();
        onCloseRef.current();
        return;
      }

      if (event.key !== "Tab") return;

      const focusableElements =
        dialogRef.current?.querySelectorAll<HTMLElement>(
          [
            "a[href]",
            "button:not(:disabled)",
            "input:not(:disabled)",
            "select:not(:disabled)",
            "textarea:not(:disabled)",
            '[tabindex]:not([tabindex="-1"])',
          ].join(",")
        );

      if (!focusableElements?.length) {
        event.preventDefault();
        dialogRef.current?.focus();
        return;
      }

      const firstElement = focusableElements[0];
      const lastElement =
        focusableElements[focusableElements.length - 1];

      if (
        event.shiftKey &&
        document.activeElement === firstElement
      ) {
        event.preventDefault();
        lastElement.focus();
      } else if (
        !event.shiftKey &&
        document.activeElement === lastElement
      ) {
        event.preventDefault();
        firstElement.focus();
      }
    };

    document.addEventListener("keydown", handleKeyDown);

    return () => {
      document.removeEventListener("keydown", handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;
      previouslyFocusedElement?.focus();
    };
  }, [open]);

  if (!open) return null;

  return (
    <div
      className="
        fixed inset-0 z-50
        flex items-center justify-center
        overflow-y-auto
        bg-slate-950/40
        p-4
        backdrop-blur-md
        animate-in fade-in duration-200
        dark:bg-slate-950/75
      "
      onMouseDown={(event) => {
        if (event.target === event.currentTarget) {
          onCloseRef.current();
        }
      }}
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        className="
          relative my-auto w-full max-w-lg
          overflow-hidden rounded-2xl
          border border-white/70
          bg-white/75
          p-5
          shadow-2xl shadow-slate-950/15
          backdrop-blur-2xl
          outline-none
          animate-in zoom-in-95 duration-200
          sm:p-6
          dark:border-slate-600/60
          dark:bg-slate-900/90
          dark:shadow-black/40
        "
      >
        {/* Ambient Background */}
        <div
          className="
            pointer-events-none absolute
            -right-20 -top-20
            h-48 w-48 rounded-full
            bg-blue-400/10 blur-3xl
            dark:bg-[#367F91]/20
          "
          aria-hidden="true"
        />

        <div className="relative z-10">
          {/* Modal Header */}
          <div
            className="
              mb-5 flex items-center justify-between
              gap-4 border-b border-white/60 pb-4
              dark:border-slate-700/80
            "
          >
            <h2
              id={titleId}
              className="
                text-lg font-bold text-slate-900
                sm:text-xl
                dark:text-slate-100
              "
            >
              {title}
            </h2>

            <button
              ref={closeButtonRef}
              type="button"
              onClick={() => onCloseRef.current()}
              aria-label="Close modal"
              className="
                inline-flex h-9 w-9 shrink-0
                items-center justify-center
                rounded-xl border border-white/60
                bg-white/35 text-slate-500
                backdrop-blur-md
                transition-all duration-200
                hover:bg-white/70 hover:text-slate-900
                hover:shadow-sm
                focus-visible:outline-none
                focus-visible:ring-2
                focus-visible:ring-blue-500
                dark:border-slate-600/70
                dark:bg-slate-800/60
                dark:text-slate-300
                dark:hover:border-slate-500
                dark:hover:bg-slate-700/80
                dark:hover:text-white
                dark:focus-visible:ring-[#78B5C0]
              "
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
                <path d="m18 6-12 12M6 6l12 12" />
              </svg>
            </button>
          </div>

          {/* Modal Content */}
          <div className="text-sm text-slate-600 dark:text-slate-300">
            {children}
          </div>
        </div>
      </div>
    </div>
  );
}

export default Modal;
