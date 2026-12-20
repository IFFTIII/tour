
import { useCallback, useEffect, useState } from "react";
import { useLocation } from "react-router-dom";

import {
  AlertCircle,
  LoaderCircle,
  RefreshCw,
  Users,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import leadershipService from "../../features/team/services/leadershipService";
import teamService from "../../features/team/services/teamService";

import LeadershipCard from "../../features/team/components/LeadershipCard";
import TeamMemberCard from "../../features/team/components/TeamMemberCard";

import type { Leadership } from "../../features/team/types/leadership.types";
import type { TeamMember } from "../../features/team/types/team.types";

export default function TeamPage() {
  const location = useLocation();

  const [leadership, setLeadership] = useState<Leadership | null>(null);
  const [teamMembers, setTeamMembers] = useState<TeamMember[]>([]);

  const [loading, setLoading] = useState(true);
  const [leadershipError, setLeadershipError] = useState("");
  const [teamError, setTeamError] = useState("");

  const loadTeamData = useCallback(async () => {
    setLoading(true);
    setLeadershipError("");
    setTeamError("");

    const [leadershipResult, teamResult] = await Promise.allSettled([
      leadershipService.getPublicLeadership(),
      teamService.getPublicTeamMembers(),
    ]);

    if (leadershipResult.status === "fulfilled") {
      setLeadership(leadershipResult.value);
    } else {
      console.error(
        "Failed to load public leadership profile:",
        leadershipResult.reason
      );

      setLeadership(null);
      setLeadershipError(
        "We couldn't load the leadership profile at this time."
      );
    }

    if (teamResult.status === "fulfilled") {
      const publishedMembers = teamResult.value
        .filter((member) => member.isPublished)
        .sort((a, b) => a.displayOrder - b.displayOrder);

      setTeamMembers(publishedMembers);
    } else {
      console.error(
        "Failed to load public team members:",
        teamResult.reason
      );

      setTeamMembers([]);
      setTeamError(
        "We couldn't load the team members at this time."
      );
    }

    setLoading(false);
  }, []);

  useEffect(() => {
    void loadTeamData();
  }, [loadTeamData]);

  if (loading) {
    return (
      <>
        <Header activePath={location.pathname} />

        <main className="flex min-h-[60vh] items-center justify-center bg-slate-50 px-4 dark:bg-[#0b1422]">
          <div className="flex flex-col items-center gap-3 text-[#367F91]">
            <LoaderCircle className="h-10 w-10 animate-spin" />

            <p className="text-sm font-medium text-slate-600 dark:text-slate-300">
              Loading our team...
            </p>
          </div>
        </main>

        <Footer />
      </>
    );
  }

  const hasErrors = Boolean(leadershipError || teamError);

  return (
    <>
      <Header activePath={location.pathname} />

      <main className="min-h-screen bg-slate-50 dark:bg-[#0b1422]">
        {/* Hero section */}
        <section className="relative overflow-hidden bg-linear-to-br from-[#245C6B] via-[#367F91] to-[#4A94A4] px-4 py-20 text-white sm:py-24">
          <div className="pointer-events-none absolute -right-20 -top-24 h-80 w-80 rounded-full border border-white/10" />

          <div className="pointer-events-none absolute -bottom-32 -left-20 h-96 w-96 rounded-full border border-white/10" />

          <div className="relative mx-auto max-w-5xl text-center">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/25 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.2em] text-white/90">
              <Users className="h-4 w-4" />
              The People Behind TourFlow
            </span>

            <h1 className="mt-6 text-4xl font-bold tracking-tight sm:text-5xl lg:text-6xl">
              Meet Our Team
            </h1>

            <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-white/85 sm:text-lg">
              Our people are at the heart of every journey. Meet the
              leadership and dedicated professionals working to make
              every travel experience meaningful and memorable.
            </p>
          </div>
        </section>

        <div className="mx-auto max-w-7xl space-y-16 px-4 py-14 sm:px-6 sm:py-20 lg:px-8">
          {/* Partial loading errors */}
          {hasErrors && (
            <div
              role="alert"
              className="flex flex-col gap-4 rounded-xl border border-amber-200 bg-amber-50 p-5 dark:border-amber-900/60 dark:bg-amber-950/30 sm:flex-row sm:items-center sm:justify-between"
            >
              <div className="flex items-start gap-3">
                <AlertCircle className="mt-0.5 h-5 w-5 shrink-0 text-amber-700 dark:text-amber-400" />

                <div>
                  <p className="font-semibold text-amber-900 dark:text-amber-200">
                    Some team information is unavailable.
                  </p>

                  {leadershipError && (
                    <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
                      {leadershipError}
                    </p>
                  )}

                  {teamError && (
                    <p className="mt-1 text-sm text-amber-800 dark:text-amber-300">
                      {teamError}
                    </p>
                  )}
                </div>
              </div>

              <button
                type="button"
                onClick={() => void loadTeamData()}
                className="inline-flex shrink-0 items-center justify-center gap-2 rounded-lg border border-amber-300 bg-white px-4 py-2.5 text-sm font-semibold text-amber-900 transition hover:bg-amber-100 focus:outline-none focus:ring-2 focus:ring-amber-500 focus:ring-offset-2 dark:border-amber-800 dark:bg-amber-950/50 dark:text-amber-200 dark:hover:bg-amber-900/50 dark:focus:ring-offset-[#0b1422]"
              >
                <RefreshCw className="h-4 w-4" />
                Try Again
              </button>
            </div>
          )}

          {/* CEO and Founder */}
          {!leadershipError && leadership && (
            <section aria-labelledby="leadership-heading">
              <div className="mb-8 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#367F91] dark:text-[#6bb5c4]">
                  Our Leadership
                </p>

                <h2
                  id="leadership-heading"
                  className="mt-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
                >
                  Meet Our Founder
                </h2>

                <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                  The vision and leadership guiding our commitment
                  to exceptional travel experiences.
                </p>
              </div>

              <div className="mx-auto max-w-5xl">
                <LeadershipCard leadership={leadership} />
              </div>
            </section>
          )}

          {/* Team members */}
          {!teamError && (
            <section aria-labelledby="team-members-heading">
              <div className="mb-8 text-center">
                <p className="text-xs font-bold uppercase tracking-[0.2em] text-[#367F91] dark:text-[#6bb5c4]">
                  The People Behind Our Work
                </p>

                <h2
                  id="team-members-heading"
                  className="mt-3 text-2xl font-bold text-slate-900 dark:text-white sm:text-3xl"
                >
                  Our Dedicated Team
                </h2>

                <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-slate-600 dark:text-slate-400 sm:text-base">
                  Meet the people whose experience, dedication and
                  passion help bring every journey together.
                </p>
              </div>

              {teamMembers.length > 0 ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {teamMembers.map((member) => (
                    <TeamMemberCard
                      key={member.id}
                      member={member}
                    />
                  ))}
                </div>
              ) : (
                <div className="rounded-2xl border border-dashed border-slate-300 bg-white px-6 py-14 text-center dark:border-slate-700 dark:bg-[#111d2e]">
                  <Users className="mx-auto h-10 w-10 text-[#367F91]/60 dark:text-[#6bb5c4]" />

                  <h3 className="mt-4 text-lg font-semibold text-slate-800 dark:text-slate-100">
                    Our team profiles are coming soon
                  </h3>

                  <p className="mx-auto mt-2 max-w-md text-sm leading-6 text-slate-500 dark:text-slate-400">
                    We're preparing our team profiles. Please check
                    back soon to meet the people behind our work.
                  </p>
                </div>
              )}
            </section>
          )}

          {/* Closing section */}
          <section className="rounded-3xl bg-linear-to-r from-[#245C6B] to-[#367F91] px-6 py-10 text-center text-white sm:px-10 sm:py-12">
            <h2 className="text-2xl font-bold sm:text-3xl">
              Every Great Journey Starts with Great People
            </h2>

            <p className="mx-auto mt-4 max-w-2xl text-sm leading-7 text-white/85 sm:text-base">
              We believe that genuine hospitality, local knowledge
              and a shared passion for travel make all the difference.
              Our team is here to help make your next journey special.
            </p>
          </section>
        </div>
      </main>

      <Footer />
    </>
  );
}
