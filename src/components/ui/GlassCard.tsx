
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
    "supports-[backdrop-filter]:bg-white/75",
    "bg-white",
    "backdrop-blur-md",
    "border border-white/60",
    "shadow-lg shadow-slate-900/5",
  ].join(" "),

  solid: [
    "bg-white",
    "border border-slate-200",
    "shadow-sm",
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
        w-full
        rounded-2xl
        transition-all duration-200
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
