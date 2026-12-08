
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
        rounded-xl text-slate-600
        transition-colors duration-200
        hover:bg-slate-100 hover:text-slate-900
        focus-visible:outline-none
        focus-visible:ring-2 focus-visible:ring-blue-500
        focus-visible:ring-offset-2
        disabled:cursor-not-allowed disabled:opacity-50
        ${sizeStyles[size]}
        ${className}
      `}
    >
      {icon}
    </button>
  );
}

export default IconButton;
