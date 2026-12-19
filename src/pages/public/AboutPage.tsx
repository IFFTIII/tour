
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
    <div className="min-h-screen bg-[#FAF9F5]">
      <Header activePath="/about" />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#14243D]">
        <div className="pointer-events-none absolute -right-24 -top-24 h-80 w-80 rounded-full bg-[#367F91]/15 blur-3xl" />
        <div className="pointer-events-none absolute -bottom-32 left-1/3 h-72 w-72 rounded-full bg-[#263F59]/50 blur-3xl" />

        <PageContainer className="relative py-20 sm:py-28">
          <div className="max-w-3xl">
            <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B8D9DE]">
              <Map size={15} />
              About TourFlow
            </span>

            <h1 className="mt-7 text-4xl font-bold tracking-tight text-[#FAF9F5] sm:text-5xl lg:text-6xl">
              Making Your Next
              <span className="block text-[#78B5C0]">
                Journey Easier to Explore
              </span>
            </h1>

            <p className="mt-6 max-w-2xl text-base leading-8 text-[#D6E0E7] sm:text-lg">
              TourFlow brings destinations, tour packages, and booking
              requests together in one convenient place. Explore your
              options and take the next step toward your journey.
            </p>

            <div className="mt-9 flex flex-wrap gap-3">
              <Link to="/destinations">
                <Button size="lg">
                  Explore Destinations
                  <ArrowRight size={17} />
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

      <PageContainer className="py-14 sm:py-20">
        {/* Who We Are */}
        <section className="grid items-center gap-10 lg:grid-cols-2 lg:gap-16">
          <div>
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#367F91]">
              Who We Are
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
              A Simpler Way to Plan Your Tour
            </h2>

            <p className="mt-6 text-base leading-8 text-[#53616A]">
              Choosing a destination is the beginning of every great
              journey. TourFlow is designed to help travelers explore
              destinations, compare available tour packages, review
              essential travel information, and submit booking requests.
            </p>

            <p className="mt-4 text-base leading-8 text-[#53616A]">
              Whether you are looking for inspiration or already have
              a destination in mind, TourFlow gives you a clear starting
              point for planning your next trip.
            </p>
          </div>

          <div className="relative overflow-hidden rounded-3xl border border-[#DCE2E3] bg-[#14243D] p-8 shadow-lg shadow-[#14243D]/10 sm:p-10">
            <div className="pointer-events-none absolute -right-16 -top-16 h-56 w-56 rounded-full bg-[#367F91]/20 blur-3xl" />

            <div className="relative">
              <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#78B5C0]">
                <Compass size={28} />
              </div>

              <h3 className="mt-8 text-2xl font-bold text-[#FAF9F5]">
                Explore Beyond
              </h3>

              <p className="mt-4 text-sm leading-7 text-[#D6E0E7]">
                Find places to discover, experiences to consider, and
                tour packages that help turn travel ideas into plans.
              </p>

              <div className="mt-8 h-px bg-white/15" />

              <p className="mt-6 text-sm font-semibold tracking-wide text-[#78B5C0]">
                Explore Beyond. Travel Better.
              </p>
            </div>
          </div>
        </section>

        {/* Values */}
        <section className="mt-20 sm:mt-24">
          <div className="mx-auto max-w-2xl text-center">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#367F91]">
              What Matters to Us
            </p>

            <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
              The TourFlow Approach
            </h2>

            <p className="mt-4 leading-7 text-[#53616A]">
              A useful travel platform should make exploring and
              planning feel clear, accessible, and convenient.
            </p>
          </div>

          <div className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {values.map((value) => {
              const Icon = value.icon;

              return (
                <article
                  key={value.title}
                  className="group rounded-2xl border border-[#DCE2E3] bg-white p-6 shadow-sm transition-all duration-300 hover:-translate-y-1 hover:border-[#367F91]/40 hover:shadow-lg hover:shadow-[#14243D]/5"
                >
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#E9F1F2] text-[#367F91] transition-colors duration-300 group-hover:bg-[#367F91] group-hover:text-white">
                    <Icon size={23} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#14243D]">
                    {value.title}
                  </h3>

                  <p className="mt-3 text-sm leading-7 text-[#53616A]">
                    {value.description}
                  </p>
                </article>
              );
            })}
          </div>
        </section>

        {/* Call to Action */}
        <section className="relative mt-20 overflow-hidden rounded-3xl bg-[#14243D] px-6 py-12 text-center shadow-lg shadow-[#14243D]/10 sm:mt-24 sm:px-12 sm:py-16">
          <div className="pointer-events-none absolute -right-20 -top-24 h-64 w-64 rounded-full bg-[#367F91]/20 blur-3xl" />
          <div className="pointer-events-none absolute -bottom-28 -left-20 h-64 w-64 rounded-full bg-[#263F59]/50 blur-3xl" />

          <div className="relative">
            <p className="text-sm font-semibold uppercase tracking-[0.18em] text-[#78B5C0]">
              Your Next Journey Starts Here
            </p>

            <h2 className="mt-3 text-3xl font-bold text-[#FAF9F5] sm:text-4xl">
              Ready to Explore?
            </h2>

            <p className="mx-auto mt-4 max-w-xl leading-7 text-[#D6E0E7]">
              Discover destinations and browse available packages to
              start planning your next journey.
            </p>

            <Link to="/destinations" className="mt-7 inline-flex">
              <Button size="lg">
                Discover Destinations
                <ArrowRight size={17} />
              </Button>
            </Link>
          </div>
        </section>
      </PageContainer>

      <Footer />
    </div>
  );
}

export default AboutPage;
