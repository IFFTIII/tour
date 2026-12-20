
import type { SocialLinks as SocialLinksType } from "../types/leadership.types";

interface SocialLinksProps {
  links?: SocialLinksType | null;
  className?: string;
}

const socialPlatforms: {
  key: keyof SocialLinksType;
  label: string;
}[] = [
  { key: "facebook", label: "Facebook" },
  { key: "instagram", label: "Instagram" },
  { key: "linkedin", label: "LinkedIn" },
  { key: "twitter", label: "Twitter" },
  { key: "youtube", label: "YouTube" },
  { key: "whatsapp", label: "WhatsApp" },
  { key: "website", label: "Website" },
];

export default function SocialLinks({
  links,
  className = "",
}: SocialLinksProps) {
  const availableLinks = socialPlatforms.filter((platform) => {
    const value = links?.[platform.key];
    return typeof value === "string" && value.trim().length > 0;
  });

  if (availableLinks.length === 0) {
    return null;
  }

  return (
    <div className={`flex flex-wrap gap-2 ${className}`}>
      {availableLinks.map((platform) => {
        const url = links?.[platform.key];

        if (typeof url !== "string") {
          return null;
        }

        return (
          <a
            key={platform.key}
            href={url}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={platform.label}
            title={platform.label}
            className={[
              "inline-flex items-center rounded-full border",
              "border-[#367F91]/20 px-3 py-1.5",
              "text-xs font-medium text-[#367F91]",
              "transition hover:border-[#367F91]",
              "hover:bg-[#367F91] hover:text-white",
              "focus:outline-none focus:ring-2",
              "focus:ring-[#367F91] focus:ring-offset-2",
              "dark:border-[#78B5C0]/30",
              "dark:text-[#9bd5df]",
              "dark:hover:border-[#367F91]",
              "dark:hover:bg-[#367F91] dark:hover:text-white",
              "dark:focus:ring-offset-slate-900",
            ].join(" ")}
          >
            {platform.label}
          </a>
        );
      })}
    </div>
  );
}
