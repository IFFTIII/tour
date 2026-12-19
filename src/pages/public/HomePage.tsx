
import { useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  MapPin,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Button from "../../components/ui/Button";
import ErrorState from "../../components/feedback/ErrorState";

import FeaturedPackages from "../../features/packages/components/FeaturedPackages";
import DestinationStrip from "../../features/packages/components/DestinationStrip";
import usePackages from "../../features/packages/hooks/usePackages";

import type { TourPackage as CardPackage } from "../../features/packages/components/TourPackageCard";
import type { TourPackage as ApiPackage } from "../../features/packages/types/package.types";

const destinations = [
  { id: "hunza", name: "Hunza Valley", packageCount: 8 },
  { id: "skardu", name: "Skardu", packageCount: 6 },
  { id: "fairy-meadows", name: "Fairy Meadows", packageCount: 3 },
  { id: "ghizer", name: "Ghizer Valley", packageCount: 4 },
];

const benefits = [
  {
    title: "Local Destination Expertise",
    description:
      "Explore Pakistan with destination knowledge and practical local guidance.",
    icon: Compass,
  },
  {
    title: "Customized Tour Packages",
    description:
      "Choose travel experiences that suit your interests, schedule, and budget.",
    icon: Sparkles,
  },
  {
    title: "Professional Tour Support",
    description:
      "Get assistance with tour planning, transport, accommodation, and travel arrangements.",
    icon: ShieldCheck,
  },
];

const testimonials = [
  {
    name: "A Memorable Journey",
    location: "Hunza Valley",
    message:
      "The mountain scenery, local hospitality, and well-planned travel experience made the journey memorable.",
  },
  {
    name: "Beautiful Northern Pakistan",
    location: "Skardu",
    message:
      "A wonderful opportunity to experience the landscapes and culture of northern Pakistan.",
  },
  {
    name: "A Great Travel Experience",
    location: "Gilgit-Baltistan",
    message:
      "The trip was enjoyable, and the local guidance made exploring the region easier.",
  },
];

type ApiPackageWithMongoId = ApiPackage & {
  _id?: string;
};

function getPackageDuration(start: string, end: string): string {
  const startDate = new Date(`${start.slice(0, 10)}T00:00:00Z`);
  const endDate = new Date(`${end.slice(0, 10)}T00:00:00Z`);

  if (
    Number.isNaN(startDate.getTime()) ||
    Number.isNaN(endDate.getTime())
  ) {
    return "Duration not specified";
  }

  const difference = Math.round(
    (endDate.getTime() - startDate.getTime()) /
      (1000 * 60 * 60 * 24),
  );

  const days = Math.max(1, difference + 1);

  return `${days} Days / ${Math.max(0, days - 1)} Nights`;
}

function mapPackageToCard(
  item: ApiPackage,
): CardPackage | null {
  const packageData = item as ApiPackageWithMongoId;

  const packageId =
    typeof packageData.id === "string" && packageData.id.trim()
      ? packageData.id
      : typeof packageData._id === "string" &&
          packageData._id.trim()
        ? packageData._id
        : "";

  if (!packageId) {
    console.error(
      "Homepage package is missing its MongoDB ID:",
      packageData,
    );

    return null;
  }

  return {
    id: packageId,
    title: item.name,
    destination: item.destination,
    duration: getPackageDuration(
      item.departureDate,
      item.endDate,
    ),
    price: item.price,
    currency: item.currency,
    description: item.shortSummary,
  };
}

function SectionHeading({
  eyebrow,
  title,
  description,
}: {
  eyebrow: string;
  title: string;
  description: string;
}) {
  return (
    <div className="mx-auto max-w-2xl text-center">
      <span className="inline-flex items-center rounded-full border border-[#367F91]/20 bg-[#367F91]/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#263F59]">
        {eyebrow}
      </span>

      <h2 className="mt-5 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
        {title}
      </h2>

      <p className="mt-4 text-sm leading-7 text-[#53616A] sm:text-base">
        {description}
      </p>
    </div>
  );
}

function HeroSection() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = destination.trim();

    navigate(
      query
        ? `/packages?search=${encodeURIComponent(query)}`
        : "/packages",
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#14243D]">
      <div className="pointer-events-none absolute inset-0 bg-linear-to-br from-[#14243D] via-[#1B344F] to-[#263F59]" />
      <div className="pointer-events-none absolute -right-40 -top-40 size-120 rounded-full bg-[#367F91]/15 blur-3xl" />
      <div className="pointer-events-none absolute -bottom-48 left-1/4 size-120 rounded-full bg-[#A77E5A]/10 blur-3xl" />

      <div className="relative mx-auto grid max-w-7xl items-center gap-14 px-4 py-16 sm:px-6 sm:py-20 lg:grid-cols-[1.1fr_0.9fr] lg:gap-20 lg:px-8 lg:py-24">
        <div className="max-w-2xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold tracking-wide text-[#E9E5DB] backdrop-blur-md sm:text-sm">
            <Sparkles className="size-4 text-[#8FC5CE]" />
            Discover the beauty of Pakistan
          </div>

          <h1 className="mt-7 text-4xl font-bold leading-[1.12] tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your Journey to
            <span className="mt-2 block text-[#8FC5CE]">
              Extraordinary Places.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-8 text-[#E9E5DB]/80 sm:text-lg">
            Explore breathtaking valleys, majestic mountain landscapes,
            cultural heritage, and unforgettable travel experiences with
            TourFlow.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button onClick={() => navigate("/packages")} size="lg">
              Explore Packages
              <ArrowRight className="ml-2 size-4" />
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/contact")}
            >
              Plan Your Trip
            </Button>
          </div>

          <div className="mt-11 grid max-w-lg grid-cols-3 border-t border-white/15 pt-7">
            <div className="pr-3">
              <p className="text-lg font-bold text-white sm:text-xl">
                Northern
              </p>
              <p className="mt-1 text-xs leading-5 text-[#E9E5DB]/65">
                Pakistan journeys
              </p>
            </div>

            <div className="border-l border-white/15 px-4">
              <p className="text-lg font-bold text-white sm:text-xl">
                Flexible
              </p>
              <p className="mt-1 text-xs leading-5 text-[#E9E5DB]/65">
                Travel experiences
              </p>
            </div>

            <div className="border-l border-white/15 pl-4">
              <p className="text-lg font-bold text-white sm:text-xl">
                Local
              </p>
              <p className="mt-1 text-xs leading-5 text-[#E9E5DB]/65">
                Destination guidance
              </p>
            </div>
          </div>
        </div>

        <div className="relative mx-auto w-full max-w-md lg:max-w-none">
          <div className="rounded-3xl border border-white/15 bg-white/8 p-6 shadow-2xl shadow-[#101C30]/20 backdrop-blur-xl sm:p-8">
            <div className="flex size-12 items-center justify-center rounded-2xl bg-[#367F91]/20 text-[#A9D5DA]">
              <Compass className="size-6" />
            </div>

            <h2 className="mt-6 text-2xl font-bold text-white sm:text-3xl">
              Find Your Next Adventure
            </h2>

            <p className="mt-3 text-sm leading-7 text-[#E9E5DB]/75">
              Discover destinations and find a tour experience that matches
              your travel plans.
            </p>

            <form onSubmit={handleSearch} className="mt-8 space-y-4">
              <label
                htmlFor="hero-destination"
                className="block text-sm font-semibold text-white"
              >
                Where would you like to go?
              </label>

              <div className="relative">
                <MapPin className="pointer-events-none absolute left-4 top-1/2 size-5 -translate-y-1/2 text-[#367F91]" />

                <input
                  id="hero-destination"
                  type="search"
                  value={destination}
                  onChange={(event) => setDestination(event.target.value)}
                  placeholder="Search Hunza, Skardu, Fairy Meadows..."
                  className="w-full rounded-xl border border-[#E9E5DB] bg-[#FAF9F5] py-4 pl-12 pr-4 text-sm text-[#14243D] outline-none transition placeholder:text-slate-400 focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/20"
                />
              </div>

              <Button type="submit" block size="lg">
                Search Packages
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </form>

            <div className="mt-7 border-t border-white/15 pt-5">
              <p className="text-xs font-semibold uppercase tracking-wider text-[#E9E5DB]/60">
                Popular searches
              </p>

              <div className="mt-3 flex flex-wrap gap-2">
                {["Hunza", "Skardu", "Fairy Meadows"].map((place) => (
                  <button
                    key={place}
                    type="button"
                    onClick={() =>
                      navigate(
                        `/packages?search=${encodeURIComponent(place)}`,
                      )
                    }
                    className="rounded-full border border-white/15 bg-white/5 px-3.5 py-2 text-xs font-medium text-white transition hover:border-[#8FC5CE]/60 hover:bg-[#367F91]/20"
                  >
                    {place}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="pointer-events-none absolute -bottom-5 -right-4 -z-10 size-32 rounded-full border border-[#367F91]/30" />
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-[#FAF9F5] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <SectionHeading
          eyebrow="Why travel with us"
          title="Travel with Confidence"
          description="Enjoy thoughtfully planned journeys with reliable local travel support and experiences designed around your interests."
        />

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {benefits.map((benefit, index) => {
            const Icon = benefit.icon;

            return (
              <article
                key={benefit.title}
                className="group rounded-2xl border border-[#DCE2E3] bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-[#367F91]/40 hover:shadow-xl hover:shadow-[#14243D]/5"
              >
                <div className="flex items-center justify-between">
                  <div className="flex size-12 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] transition group-hover:bg-[#367F91] group-hover:text-white">
                    <Icon className="size-5" />
                  </div>

                  <span className="text-sm font-semibold tracking-wider text-[#AAB7BC]">
                    0{index + 1}
                  </span>
                </div>

                <h3 className="mt-7 text-lg font-bold text-[#14243D]">
                  {benefit.title}
                </h3>

                <p className="mt-3 text-sm leading-7 text-[#53616A]">
                  {benefit.description}
                </p>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="bg-[#14243D] px-4 py-20 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <span className="inline-flex rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.16em] text-[#8FC5CE]">
            Travel stories
          </span>

          <h2 className="mt-5 text-3xl font-bold tracking-tight text-white sm:text-4xl">
            Experiences Worth Remembering
          </h2>

          <p className="mt-4 text-sm leading-7 text-[#E9E5DB]/70 sm:text-base">
            Every destination has a story. Discover the experiences that make
            travelling through northern Pakistan special.
          </p>
        </div>

        <div className="mt-12 grid gap-5 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-2xl border border-white/10 bg-white/[0.07] p-7 transition duration-300 hover:border-[#367F91]/50 hover:bg-white/10"
            >
              <div className="flex gap-1 text-[#D6B995]">
                {Array.from({ length: 5 }).map((_, index) => (
                  <Star
                    key={index}
                    className="size-4 fill-current"
                    aria-hidden="true"
                  />
                ))}
              </div>

              <div className="mt-6 font-serif text-4xl leading-none text-[#8FC5CE]">
                “
              </div>

              <p className="mt-2 min-h-28 text-sm leading-7 text-[#E9E5DB]/85">
                {testimonial.message}
              </p>

              <div className="mt-6 border-t border-white/10 pt-5">
                <h3 className="font-semibold text-white">
                  {testimonial.name}
                </h3>

                <p className="mt-2 flex items-center gap-2 text-sm text-[#E9E5DB]/60">
                  <MapPin className="size-3.5 text-[#8FC5CE]" />
                  {testimonial.location}
                </p>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function HomePage() {
  const navigate = useNavigate();

  // Fetch only the first 3 active public packages for the homepage.
  const {
    packages: apiPackages,
    isLoading,
    isError,
    refetch,
  } = usePackages({
    isActive: true,
    page: 1,
    limit: 3,
  });

  // Convert API packages into the format used by the package cards.
  const featuredPackages = useMemo(
    () =>
      apiPackages
        .map(mapPackageToCard)
        .filter((item): item is CardPackage => item !== null),
    [apiPackages],
  );

  const handleOpenPackage = (packageId: string) => {
    if (!packageId?.trim()) return;

    navigate(`/packages/${encodeURIComponent(packageId)}`);
  };

  const handleBookPackage = (packageId: string) => {
    if (!packageId?.trim()) return;

    navigate(`/packages/${encodeURIComponent(packageId)}`, {
      state: { openBooking: true },
    });
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <Header activePath="/" />

      <main>
        <HeroSection />

        <section className="bg-white px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="mx-auto max-w-7xl">
            {isError && featuredPackages.length === 0 ? (
              <ErrorState
                title="Unable to load featured packages"
                description="We couldn't retrieve tour packages from the server. Please try again."
                retry={() => {
                  void refetch();
                }}
              />
            ) : (
              <FeaturedPackages
                packages={featuredPackages}
                loading={isLoading}
                title="Featured Tour Packages"
                description="Explore our latest available travel experiences across Pakistan."
                viewAllHref="/packages"
                onOpen={handleOpenPackage}
                onBook={handleBookPackage}
              />
            )}
          </div>
        </section>

        <section className="bg-[#E9E5DB]/50 px-4 py-16 sm:py-20">
          <div className="mx-auto max-w-7xl sm:px-2 lg:px-4">
            <DestinationStrip
              destinations={destinations}
              title="Explore Popular Destinations"
              description="Discover remarkable valleys, lakes, and mountain destinations across northern Pakistan."
              onSelect={(destination) =>
                navigate(
                  `/packages?destination=${encodeURIComponent(destination)}`,
                )
              }
            />

            <div className="mt-9 flex justify-center">
              <Button
                variant="outline"
                onClick={() => navigate("/destinations")}
              >
                Discover All Destinations
                <ArrowRight className="ml-2 size-4" />
              </Button>
            </div>
          </div>
        </section>

        <BenefitsSection />
        <TestimonialsSection />

        <section className="bg-[#FAF9F5] px-4 py-16 sm:px-6 sm:py-20 lg:px-8">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-linear-to-r from-[#14243D] to-[#263F59] px-6 py-12 sm:px-10 sm:py-14 lg:px-14">
            <div className="pointer-events-none absolute -right-20 -top-28 size-72 rounded-full bg-[#367F91]/15 blur-3xl" />

            <div className="relative flex flex-col items-start justify-between gap-8 md:flex-row md:items-center">
              <div className="max-w-2xl">
                <span className="text-xs font-bold uppercase tracking-[0.16em] text-[#8FC5CE]">
                  Your next adventure starts here
                </span>

                <h2 className="mt-4 text-3xl font-bold leading-tight text-white sm:text-4xl">
                  Ready to Explore Pakistan?
                </h2>

                <p className="mt-4 max-w-xl text-sm leading-7 text-[#E9E5DB]/75 sm:text-base">
                  Find your next destination, explore available tour packages,
                  and start planning a journey worth remembering.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => navigate("/packages")}
                >
                  Explore Tours
                  <ArrowRight className="ml-2 size-4" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/contact")}
                >
                  Contact Us
                </Button>
              </div>
            </div>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}

export default HomePage;
