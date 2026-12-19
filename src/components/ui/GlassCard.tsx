
import { type ReactNode, type ElementType } from "react";

type CardPadding = "none" | "sm" | "md" | "lg";
type CardVariant = "glass" | "solid";
type CardElement = "div" | "section" | "article";

interface GlassCardProps {
  children: ReactNode;
  className?: string;
  padding?: CardPadding;
  as?: CardElement;
  variant?: CardVariant;
}

const paddingStyles: Record<CardPadding, string> = {
  none: "p-0",
  sm: "p-3",
  md: "p-4 sm:p-5",
  lg: "p-5 sm:p-6 lg:p-8",
};

const variantStyles: Record<CardVariant, string> = {
  glass: [
    "border border-white/70",
    "bg-white/45",
    "backdrop-blur-2xl",
    "shadow-lg shadow-slate-900/5",
    "hover:bg-white/55",
    "hover:shadow-xl hover:shadow-slate-900/10",
    "dark:border-slate-600/60",
    "dark:bg-slate-900/55",
    "dark:shadow-black/20",
    "dark:hover:border-slate-500/70",
    "dark:hover:bg-slate-800/70",
    "dark:hover:shadow-black/30",
  ].join(" "),

  solid: [
    "border border-slate-200/80",
    "bg-white",
    "shadow-sm shadow-slate-900/5",
    "dark:border-slate-700",
    "dark:bg-slate-900",
    "dark:shadow-black/20",
  ].join(" "),
};

function GlassCard({
  children,
  className = "",
  padding = "md",
  as = "div",
  variant = "glass",
}: GlassCardProps) {
  const Component: ElementType = as;

  return (
    <Component
      className={`
        relative w-full rounded-2xl
        transition-all duration-300
        ${paddingStyles[padding]}
        ${variantStyles[variant]}
        ${className}
      `}
    >
      {children}
    </Component>
  );
}

export default GlassCard;
