import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  HeartHandshake,
  Map,
  ShieldCheck,
  Users,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PageContainer from "../../components/ui/PageContainer";
import Button from "../../components/ui/Button";

const values = [
  {
    icon: Compass,
    title: "Meaningful Exploration",
    description:
      "Discover destinations and experiences that help make every journey memorable.",
  },
  {
    icon: ShieldCheck,
    title: "Clear Information",
    description:
      "Explore package details, travel dates, pricing, and booking information before making a request.",
  },
  {
    icon: HeartHandshake,
    title: "Helpful Support",
    description:
      "Our platform provides a direct way to contact the team and discuss your travel plans.",
  },
  {
    icon: Users,
    title: "Customer Focus",
    description:
      "We aim to make discovering and requesting a tour package straightforward and convenient.",
  },
];

function AboutPage() {
  return (
    <div className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
      <Header activePath="/about" />

      <main>
        <section className="relative isolate overflow-hidden bg-[#14243D] px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-24">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#367F91]/25 blur-3xl"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-36 left-1/4 h-96 w-96 rounded-full bg-[#78B5C0]/15 blur-3xl"
          />

          <PageContainer className="relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE] backdrop-blur-md">
                <Map size={15} />
                About TourFlow
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white! sm:text-5xl lg:text-6xl">
                Making Your Next
                <span className="block text-white!">
                  Journey Easier to Explore
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#D6E0E7]! sm:text-base">
                TourFlow brings destinations, tour packages, and booking
                requests together in one convenient place. Explore your options
                and take the next step toward your journey.
              </p>

              <div className="mt-8 h-1 w-20 rounded-full bg-white!" />

              <div className="mt-8 flex flex-wrap gap-3">
                <Link to="/destinations">
                  <Button size="lg">
                    Explore Destinations
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>

                <Link to="/packages">
                  <Button
                    size="lg"
                    variant="outline"
                    className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
                  >
                    Browse Packages
                  </Button>
                </Link>
              </div>
            </div>
          </PageContainer>
        </section>

        <PageContainer className="py-10 sm:py-12 lg:py-14">
          <div className="grid gap-8 lg:grid-cols-2 lg:gap-10">
            <section className="rounded-3xl border border-white/80 bg-white/85 p-6 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                Who We Are
              </p>

              <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
                A Simpler Way to Plan Your Tour
              </h2>

              <p className="mt-5 text-sm leading-7 text-[#718087] dark:text-slate-300">
                Choosing a destination is the beginning of every great
                journey. TourFlow is designed to help travelers explore
                destinations, compare available tour packages, review
                essential travel information, and submit booking requests.
              </p>

              <p className="mt-4 text-sm leading-7 text-[#718087] dark:text-slate-300">
                Whether you are looking for inspiration or already have a
                destination in mind, TourFlow gives you a clear starting point
                for planning your next trip.
              </p>

              <Link
                to="/packages"
                className="mt-7 inline-flex items-center gap-2 text-sm font-bold text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
              >
                Explore available packages
                <ArrowRight size={16} />
              </Link>
            </section>

            <section className="relative overflow-hidden rounded-3xl bg-[#14243D] p-7 shadow-xl shadow-[#14243D]/10 dark:shadow-black/30 sm:p-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#367F91]/30 blur-3xl"
              />

              <div className="relative">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-white">
                  <Compass size={23} />
                </div>

                <p className="mt-7 text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE]">
                  Explore Beyond
                </p>

                <h2 className="mt-2 text-2xl font-bold text-white!">
                  Make Every Journey Count
                </h2>

                <p className="mt-4 text-sm leading-7 text-[#D6E0E7]!">
                  Find places to discover, experiences to consider, and tour
                  packages that help turn travel ideas into plans.
                </p>

                <div className="mt-7 h-px bg-white/20" />

                <p className="mt-5 text-sm font-semibold text-white!">
                  Explore Beyond. Travel Better.
                </p>
              </div>
            </section>
          </div>

          <section className="mt-10 rounded-3xl border border-white/80 bg-white/85 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-7 lg:p-8">
            <div className="mb-8">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                What Matters to Us
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#14243D] dark:text-slate-100 sm:text-3xl">
                The TourFlow Approach
              </h2>

              <p className="mt-3 max-w-2xl text-sm leading-7 text-[#718087] dark:text-slate-300">
                A useful travel platform should make exploring and planning
                feel clear, accessible, and convenient.
              </p>
            </div>

            <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
              {values.map((value) => {
                const Icon = value.icon;

                return (
                  <article
                    key={value.title}
                    className="rounded-2xl border border-[#E4EBEC] bg-[#F4F7F7] p-5 transition duration-300 hover:-translate-y-1 hover:border-[#367F91]/30 hover:shadow-lg dark:border-slate-700 dark:bg-slate-800/70 dark:hover:border-[#78B5C0]/40 dark:hover:bg-slate-800"
                  >
                    <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#78B5C0]/15 dark:text-[#8BCBD5]">
                      <Icon size={21} />
                    </div>

                    <h3 className="mt-5 text-base font-bold text-[#14243D] dark:text-slate-100">
                      {value.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#718087] dark:text-slate-300">
                      {value.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </section>

          <section className="relative mt-10 overflow-hidden rounded-3xl bg-[#14243D] px-6 py-10 text-center shadow-xl shadow-[#14243D]/10 dark:shadow-black/30 sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#367F91]/25 blur-3xl"
            />

            <div className="relative">
              <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE]!">
                Your Next Journey Starts Here
              </p>

              <h2 className="mt-3 text-2xl font-bold text-white! sm:text-3xl">
                Ready to Explore?
              </h2>

              <p className="mx-auto mt-3 max-w-xl text-sm leading-7 text-[#D6E0E7]!">
                Discover destinations and browse available packages to start
                planning your next journey.
              </p>

              <Link to="/destinations" className="mt-7 inline-flex">
                <Button size="lg" className="text-white">
                  Discover Destinations
                  <ArrowRight className="ml-2 size-4" />
                </Button>
              </Link>
            </div>
          </section>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}

export default AboutPage;