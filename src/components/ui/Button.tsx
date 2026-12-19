
import { type ButtonHTMLAttributes, type ReactNode } from "react";

export type ButtonVariant =
  | "primary"
  | "secondary"
  | "outline"
  | "danger";

export type ButtonSize = "sm" | "md" | "lg";

export interface ButtonProps
  extends Omit<ButtonHTMLAttributes<HTMLButtonElement>, "onClick"> {
  children: ReactNode;
  variant?: ButtonVariant;
  size?: ButtonSize;
  loading?: boolean;
  block?: boolean;
  onClick?: () => void | Promise<void>;
}

function Button({
  children,
  variant = "primary",
  size = "md",
  loading = false,
  block = false,
  disabled = false,
  type = "button",
  onClick,
  className = "",
  ...rest
}: ButtonProps) {
  const baseStyles =
    "inline-flex min-w-0 items-center justify-center gap-2 rounded-xl border font-semibold backdrop-blur-2xl transition-all duration-300 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 focus-visible:ring-offset-transparent disabled:cursor-not-allowed disabled:opacity-55 active:scale-[0.98]";

  const variants: Record<ButtonVariant, string> = {
    primary:
      "border-[#367F91]/45 bg-gradient-to-r from-[#263F59]/95 to-[#367F91]/95 text-white shadow-lg shadow-[#14243D]/15 hover:-translate-y-0.5 hover:border-[#78B5C0] hover:shadow-xl hover:shadow-[#14243D]/20",

    secondary:
      "border-white/80 bg-white/65 text-[#263F59] shadow-sm shadow-[#14243D]/5 hover:-translate-y-0.5 hover:bg-white/85 hover:shadow-md",

    outline:
      "border-[#367F91]/35 bg-white/30 text-[#263F59] shadow-sm hover:border-[#367F91]/65 hover:bg-[#367F91]/10 hover:text-[#14243D]",

    danger:
      "border-red-400/45 bg-red-500/85 text-white shadow-md shadow-red-900/10 hover:-translate-y-0.5 hover:bg-red-600 hover:shadow-lg",
  };

  const sizes: Record<ButtonSize, string> = {
    sm: "min-h-9 px-3 py-2 text-xs sm:text-sm",
    md: "min-h-10 px-4 py-2.5 text-sm",
    lg: "min-h-12 px-6 py-3 text-sm sm:text-base",
  };

  return (
    <button
      type={type}
      disabled={disabled || loading}
      onClick={onClick}
      aria-busy={loading || undefined}
      className={[
        baseStyles,
        variants[variant],
        sizes[size],
        block ? "w-full" : "",
        className,
      ]
        .filter(Boolean)
        .join(" ")}
      {...rest}
    >
      {loading && (
        <span
          className="h-4 w-4 shrink-0 animate-spin rounded-full border-2 border-current border-t-transparent"
          aria-hidden="true"
        />
      )}

      {children}
    </button>
  );
}

export default Button;
