import AdminPageHeader from "../../layouts/AdminPageHeader";

function SettingsPage() {
  const cardClass =
    "rounded-3xl border border-white/80 bg-white/75 p-5 shadow-[0_12px_40px_rgba(20,36,61,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-[#172A40]/80 dark:shadow-black/10 sm:p-7";

  const headingClass =
    "text-lg font-extrabold text-[#14243D] dark:text-slate-100";

  const descriptionClass =
    "mt-2 text-sm leading-6 text-[#53616A] dark:text-slate-300";

  const mutedClass =
    "mt-3 text-sm leading-6 text-[#71818B] dark:text-slate-400";

  return (
    <div className="space-y-6">
      <AdminPageHeader
        title="Settings"
        description="Review application preferences and security information for your TourFlow account."
      />

      {/* Application Settings */}
      <section className={cardClass}>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <circle cx="12" cy="12" r="3" />
              <path d="M19.4 15a1.7 1.7 0 0 0 .34 1.88l.06.06-1.8 1.8-.06-.06a1.7 1.7 0 0 0-1.88-.34 1.7 1.7 0 0 0-1.03 1.56V20h-2.56v-.1a1.7 1.7 0 0 0-1.03-1.56 1.7 1.7 0 0 0-1.88.34l-.06.06-1.8-1.8.06-.06A1.7 1.7 0 0 0 8.1 15a1.7 1.7 0 0 0-1.56-1.03H6v-2.56h.54A1.7 1.7 0 0 0 8.1 10a1.7 1.7 0 0 0-.34-1.88L7.7 8.06l1.8-1.8.06.06a1.7 1.7 0 0 0 1.88.34A1.7 1.7 0 0 0 12.47 5.1V5h2.56v.1a1.7 1.7 0 0 0 1.03 1.56 1.7 1.7 0 0 0 1.88-.34L18 6.26l1.8 1.8-.06.06A1.7 1.7 0 0 0 19.4 10a1.7 1.7 0 0 0 1.56 1.03h.1v2.56h-.1A1.7 1.7 0 0 0 19.4 15Z" />
            </svg>
          </div>

          <div className="min-w-0">
            <h2 className={headingClass}>Application Preferences</h2>

            <p className={descriptionClass}>
              Application-level preferences are not currently configurable
              through this interface.
            </p>

            <p className={mutedClass}>
              Additional preferences can be introduced when their
              functionality and backend support are available.
            </p>
          </div>
        </div>
      </section>

      {/* Account Security */}
      <section className={cardClass}>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-emerald-500/10 text-emerald-600 dark:bg-emerald-400/15 dark:text-emerald-400">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <rect x="4" y="11" width="16" height="10" rx="2" />
              <path d="M8 11V7a4 4 0 1 1 8 0v4" />
              <path d="M12 15v2" />
            </svg>
          </div>

          <div className="min-w-0 flex-1">
            <div className="flex flex-wrap items-center gap-2">
              <h2 className={headingClass}>Account Security</h2>

              <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-bold text-emerald-700 dark:bg-emerald-400/10 dark:text-emerald-300">
                Enabled
              </span>
            </div>

            <p className={descriptionClass}>
              TourFlow automatically signs you out after 15 minutes of
              inactivity to help protect your account.
            </p>

            <div className="mt-5 rounded-2xl border border-[#367F91]/15 bg-[#367F91]/5 p-4 dark:border-[#78B5C0]/15 dark:bg-[#367F91]/10">
              <div className="flex items-center justify-between gap-4">
                <div>
                  <p className="text-xs font-bold uppercase tracking-wider text-[#71818B] dark:text-slate-400">
                    Automatic sign-out
                  </p>

                  <p className="mt-1 text-sm font-bold text-[#14243D] dark:text-slate-100">
                    15 minutes of inactivity
                  </p>
                </div>

                <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-white text-[#367F91] shadow-sm dark:bg-[#263F59] dark:text-[#78B5C0]">
                  <svg
                    xmlns="http://www.w3.org/2000/svg"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="1.8"
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    className="h-5 w-5"
                    aria-hidden="true"
                  >
                    <circle cx="12" cy="12" r="9" />
                    <path d="M12 7v5l3 2" />
                  </svg>
                </div>
              </div>
            </div>

            <p className="mt-4 text-xs leading-5 text-[#71818B] dark:text-slate-400">
              This security policy is currently managed by TourFlow and cannot
              be changed from the settings page.
            </p>
          </div>
        </div>
      </section>

      {/* Account Information */}
      <section className={cardClass}>
        <div className="flex items-start gap-4">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.8"
              strokeLinecap="round"
              strokeLinejoin="round"
              className="h-6 w-6"
              aria-hidden="true"
            >
              <circle cx="12" cy="8" r="4" />
              <path d="M5 21a7 7 0 0 1 14 0" />
            </svg>
          </div>

          <div className="min-w-0">
            <h2 className={headingClass}>Personal Account Details</h2>

            <p className={descriptionClass}>
              Manage your personal information, contact details, and profile
              from the Account page.
            </p>

            <p className="mt-3 text-sm font-semibold text-[#367F91] dark:text-[#78B5C0]">
              Use the Account section in the dashboard navigation to update
              your profile.
            </p>
          </div>
        </div>
      </section>
    </div>
  );
}

export default SettingsPage;