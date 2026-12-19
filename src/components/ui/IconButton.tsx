
import { type ReactNode } from "react";

type IconButtonSize = "sm" | "md" | "lg";

interface IconButtonProps {
  icon: ReactNode;
  label: string;
  size?: IconButtonSize;
  onClick: () => void;
  disabled?: boolean;
  className?: string;
}

const sizeStyles: Record<IconButtonSize, string> = {
  sm: "h-8 w-8",
  md: "h-10 w-10",
  lg: "h-12 w-12",
};

function IconButton({
  icon,
  label,
  size = "md",
  onClick,
  disabled = false,
  className = "",
}: IconButtonProps) {
  return (
    <button
      type="button"
      aria-label={label}
      title={label}
      onClick={onClick}
      disabled={disabled}
      className={`
        inline-flex shrink-0 items-center justify-center
        rounded-xl border border-white/70
        bg-white/35 text-slate-600
        shadow-sm backdrop-blur-xl
        transition-all duration-300
        hover:border-white/90
        hover:bg-white/65 hover:text-slate-900
        hover:shadow-md hover:shadow-slate-900/5
        active:scale-95
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-blue-500/60
        focus-visible:ring-offset-2
        disabled:cursor-not-allowed
        disabled:opacity-50
        disabled:hover:bg-white/35
        disabled:hover:shadow-sm
        disabled:active:scale-100

        dark:border-slate-600/70
        dark:bg-slate-800/60
        dark:text-slate-300
        dark:hover:border-slate-500
        dark:hover:bg-slate-700/80
        dark:hover:text-white
        dark:hover:shadow-black/20
        dark:focus-visible:ring-[#78B5C0]
        dark:focus-visible:ring-offset-slate-900
        dark:disabled:hover:bg-slate-800/60

        ${sizeStyles[size]}
        ${className}
      `}
    >
      {icon}
    </button>
  );
}

export default IconButton;
