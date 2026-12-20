
interface SkeletonProps {
  variant?: "text" | "circular" | "rectangular" | "card";
  count?: number;
  className?: string;
}

function Skeleton({
  variant = "rectangular",
  count = 1,
  className = "",
}: SkeletonProps) {
  const variants = {
    text: "h-4 w-full rounded",
    circular: "h-12 w-12 rounded-full",
    rectangular: "h-32 w-full rounded-xl",
    card: "h-64 w-full rounded-2xl",
  };

  const safeCount = Math.max(1, Math.floor(count));

  return (
    <>
      {Array.from({ length: safeCount }).map((_, index) => (
        <div
          key={index}
          className={`
            animate-pulse
            border border-slate-200/70
            bg-slate-200/50
            shadow-sm shadow-slate-900/5
            backdrop-blur-xl
            transition-colors duration-300
            dark:border-slate-700/70
            dark:bg-slate-800/70
            dark:shadow-black/20
            motion-reduce:animate-none
            ${variants[variant]}
            ${className}
          `}
          aria-hidden="true"
        />
      ))}
    </>
  );
}

export default Skeleton;
