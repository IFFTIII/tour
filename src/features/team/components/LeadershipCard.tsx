
import type { Leadership } from "../types/leadership.types";

import ProfilePhoto from "./ProfilePhoto";
import SocialLinks from "./SocialLinks";

interface LeadershipCardProps {
  leadership: Leadership;
  className?: string;
}

export default function LeadershipCard({
  leadership,
  className = "",
}: LeadershipCardProps) {
  return (
    <article
      className={[
        "overflow-hidden rounded-3xl border border-[#367F91]/15",
        "bg-white shadow-lg shadow-slate-900/5",
        "dark:border-slate-700 dark:bg-[#111d2e] dark:shadow-black/20",
        className,
      ].join(" ")}
    >
      {/* Leadership Header */}
      <div className="grid items-center gap-8 bg-linear-to-br from-[#367F91]/10 via-white to-white p-6 sm:p-8 md:grid-cols-[auto_1fr] md:p-10 dark:from-[#367F91]/20 dark:via-[#111d2e] dark:to-[#111d2e]">
        <div className="flex justify-center md:justify-start">
          <ProfilePhoto
            name={leadership.name}
            photoUrl={leadership.photoUrl}
            size="xl"
            className="border-4 border-white shadow-xl dark:border-slate-700"
          />
        </div>

        <div className="min-w-0 text-center md:text-left">
          <span className="inline-flex rounded-full bg-[#367F91]/10 px-4 py-1.5 text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#9bd5df]">
            Leadership
          </span>

          <h2 className="mt-4 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl dark:text-white">
            {leadership.name}
          </h2>

          <p className="mt-2 text-base font-semibold text-[#367F91] dark:text-[#78B5C0]">
            {leadership.designation}
          </p>

          {leadership.email && (
            <a
              href={`mailto:${leadership.email}`}
              className="mt-3 inline-block break-all text-sm text-slate-600 transition hover:text-[#367F91] dark:text-slate-300 dark:hover:text-[#9bd5df]"
            >
              {leadership.email}
            </a>
          )}

          {leadership.phone && (
            <a
              href={`tel:${leadership.phone}`}
              className="mt-1 block text-sm text-slate-600 transition hover:text-[#367F91] dark:text-slate-300 dark:hover:text-[#9bd5df]"
            >
              {leadership.phone}
            </a>
          )}

          <SocialLinks
            links={leadership.socialLinks}
            className="mt-5 justify-center md:justify-start"
          />
        </div>
      </div>

      {/* Biography and Founder Message */}
      <div className="space-y-6 p-6 sm:p-8 md:p-10">
        <section>
          <h3 className="text-sm font-bold uppercase tracking-wider text-[#367F91] dark:text-[#78B5C0]">
            About the Founder
          </h3>

          <p className="mt-3 whitespace-pre-line text-sm leading-7 text-slate-600 sm:text-base dark:text-slate-300">
            {leadership.biography}
          </p>
        </section>

        {leadership.message && (
          <section className="rounded-2xl border-l-4 border-[#367F91] bg-slate-50 p-5 sm:p-6 dark:border-[#78B5C0] dark:bg-slate-800/70">
            <h3 className="text-sm font-bold uppercase tracking-wider text-[#367F91] dark:text-[#78B5C0]">
              A Message from Our Founder
            </h3>

            <p className="mt-3 whitespace-pre-line text-sm italic leading-7 text-slate-700 sm:text-base dark:text-slate-200">
              {leadership.message}
            </p>
          </section>
        )}
      </div>
    </article>
  );
}
