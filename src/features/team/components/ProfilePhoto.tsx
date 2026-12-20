import { useEffect, useState } from "react";
import { getApiAssetUrl } from "../../../services/apiClient";

interface ProfilePhotoProps {
  name: string;
  photoUrl?: string | null;
  size?: "sm" | "md" | "lg" | "xl";
  className?: string;
}

const sizeClasses = {
  sm: "h-10 w-10 text-sm",
  md: "h-16 w-16 text-lg",
  lg: "h-24 w-24 text-2xl",
  xl: "h-36 w-36 text-4xl",
};

function getInitials(name: string): string {
  return (
    name
      .trim()
      .split(/\s+/)
      .filter(Boolean)
      .slice(0, 2)
      .map((part) => part.charAt(0).toUpperCase())
      .join("") || "?"
  );
}

export default function ProfilePhoto({
  name,
  photoUrl,
  size = "md",
  className = "",
}: ProfilePhotoProps) {
  const [imageError, setImageError] = useState(false);

  useEffect(() => {
    setImageError(false);
  }, [photoUrl]);

  const imageSrc = photoUrl
    ? getApiAssetUrl(photoUrl)
    : undefined;

  return (
    <div
      className={[
        "relative flex shrink-0 items-center justify-center overflow-hidden",
        "rounded-full border-2 border-white bg-[#367F91]/10",
        "font-semibold text-[#367F91] shadow-sm",
        "dark:border-slate-700 dark:bg-[#367F91]/20",
        "dark:text-[#9bd5df] dark:shadow-black/20",
        sizeClasses[size],
        className,
      ].join(" ")}
      role="img"
      aria-label={`${name}'s profile photo`}
    >
      {imageSrc && !imageError ? (
        <img
          src={imageSrc}
          alt={name}
          className="h-full w-full object-cover"
          loading="lazy"
          onError={() => setImageError(true)}
        />
      ) : (
        <span aria-hidden="true">{getInitials(name)}</span>
      )}
    </div>
  );
}