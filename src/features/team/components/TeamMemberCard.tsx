
import type { TeamMember } from "../types/team.types";

import ProfilePhoto from "./ProfilePhoto";
import SocialLinks from "./SocialLinks";

interface TeamMemberCardProps {
  member: TeamMember;
  className?: string;
}

export default function TeamMemberCard({
  member,
  className = "",
}: TeamMemberCardProps) {
  return (
    <article
      className={[
        "flex h-full flex-col rounded-2xl border border-slate-200",
        "bg-white p-6 shadow-sm transition duration-300",
        "hover:-translate-y-1 hover:border-[#367F91]/40 hover:shadow-lg",
        "dark:border-slate-700 dark:bg-[#111d2e] dark:shadow-black/20",
        "dark:hover:border-[#78B5C0]/50",
        className,
      ].join(" ")}
    >
      <div className="flex flex-col items-center text-center">
        <ProfilePhoto
          name={member.name}
          photoUrl={member.photoUrl}
          size="lg"
        />

        <h3 className="mt-4 text-lg font-bold text-slate-900 dark:text-white">
          {member.name}
        </h3>

        <p className="mt-1 text-sm font-semibold text-[#367F91] dark:text-[#78B5C0]">
          {member.designation}
        </p>

        {member.department && (
          <span className="mt-2 rounded-full bg-slate-100 px-3 py-1 text-xs font-medium text-slate-600 dark:bg-slate-800 dark:text-slate-300">
            {member.department}
          </span>
        )}
      </div>

      <p className="mt-5 flex-1 whitespace-pre-line text-center text-sm leading-7 text-slate-600 dark:text-slate-300">
        {member.biography}
      </p>

      {(member.email || member.phone) && (
        <div className="mt-5 space-y-2 border-t border-slate-100 pt-4 text-center dark:border-slate-700">
          {member.email && (
            <a
              href={`mailto:${member.email}`}
              className="block break-all text-sm text-slate-600 transition hover:text-[#367F91] dark:text-slate-300 dark:hover:text-[#9bd5df]"
            >
              {member.email}
            </a>
          )}

          {member.phone && (
            <a
              href={`tel:${member.phone}`}
              className="block text-sm text-slate-600 transition hover:text-[#367F91] dark:text-slate-300 dark:hover:text-[#9bd5df]"
            >
              {member.phone}
            </a>
          )}
        </div>
      )}

      <SocialLinks
        links={member.socialLinks}
        className="mt-4 justify-center border-t border-slate-100 pt-4 dark:border-slate-700"
      />
    </article>
  );
}
