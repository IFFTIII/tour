
import { useEffect, useMemo, useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  MapPin,
  Search,
  ShieldCheck,
  Sparkles,
  Star,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Button from "../../components/ui/Button";
import ErrorState from "../../components/feedback/ErrorState";

import FeaturedPackages from "../../features/packages/components/FeaturedPackages";
import usePackages from "../../features/packages/hooks/usePackages";
import { getDestinations } from "../../features/destinations/services/destinationService";
import testimonialService from "../../features/testimonials/services/testimonialService";

import type { TourPackage as CardPackage } from "../../features/packages/components/TourPackageCard";
import type { TourPackage as ApiPackage } from "../../features/packages/types/package.types";
import type { PublicTestimonial } from "../../features/testimonials/types/testimonial.types";

type ApiPackageWithMongoId = ApiPackage & { _id?: string };

type HomeDestination = Awaited<
  ReturnType<typeof getDestinations>
>["destinations"][number];

/* -------------------------------------------------------------------------- */
/*                                  CONTENT                                   */
/* -------------------------------------------------------------------------- */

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

/* -------------------------------------------------------------------------- */
/*                              PACKAGE HELPERS                               */
/* -------------------------------------------------------------------------- */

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
    (endDate.getTime() - startDate.getTime()) / (1000 * 60 * 60 * 24),
  );

  const days = Math.max(1, difference + 1);

  return `${days} Days / ${Math.max(0, days - 1)} Nights`;
}

function mapPackageToCard(item: ApiPackage): CardPackage | null {
  const packageData = item as ApiPackageWithMongoId;

  const packageId =
    typeof packageData.id === "string" && packageData.id.trim()
      ? packageData.id
      : typeof packageData._id === "string" && packageData._id.trim()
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
    duration: getPackageDuration(item.departureDate, item.endDate),
    price: item.price,
    currency: item.currency,
    description: item.shortSummary,
  };
}

/* -------------------------------------------------------------------------- */
/*                              SECTION HEADING                               */
/* -------------------------------------------------------------------------- */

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
    <div className="mb-8">
      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#78B5C0]">
        {eyebrow}
      </p>

      <h2 className="mt-2 text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
        {title}
      </h2>

      <p className="mt-3 max-w-2xl text-sm leading-7 text-[#718087] dark:text-slate-400 sm:text-base">
        {description}
      </p>
    </div>
  );
}

/* -------------------------------------------------------------------------- */
/*                                HERO SECTION                                */
/* -------------------------------------------------------------------------- */

function HeroSection() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = destination.trim();

    navigate(
      query ? `/packages?search=${encodeURIComponent(query)}` : "/packages",
    );
  };

  return (
    <section className="relative isolate overflow-hidden bg-[#14243D] px-4 py-16 text-white sm:px-6 sm:py-20 lg:py-24">
      <div
        aria-hidden="true"
        className="pointer-events-none absolute -right-24 -top-28 h-96 w-96 rounded-full bg-[#367F91]/25 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute -bottom-36 left-1/4 h-96 w-96 rounded-full bg-[#78B5C0]/15 blur-3xl"
      />

      <div
        aria-hidden="true"
        className="pointer-events-none absolute right-1/3 top-1/2 h-48 w-48 rounded-full bg-white/5 blur-3xl"
      />

      <div className="relative mx-auto grid w-full max-w-7xl items-center gap-10 lg:grid-cols-[1.1fr_0.9fr] lg:gap-14">
        <div className="max-w-3xl">
          <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE] backdrop-blur-md">
            <Compass size={15} />
            Discover Pakistan
          </div>

          <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Your Journey to
            <span className="block text-[#78B5C0]">
              Extraordinary Places
            </span>
          </h1>

          <p className="mt-5 max-w-2xl text-sm leading-8 text-[#D6E0E7] sm:text-base">
            Explore breathtaking valleys, majestic mountain landscapes, and
            cultural destinations across Pakistan. Discover a tour that fits
            your interests and travel plans.
          </p>

          <div className="mt-8 h-1 w-20 rounded-full bg-[#78B5C0]" />

          <div className="mt-8 flex flex-wrap gap-3">
            <Button size="lg" onClick={() => navigate("/packages")}>
              Explore Packages
              <ArrowRight className="ml-2 size-4" />
            </Button>

            <Button
              size="lg"
              variant="outline"
              onClick={() => navigate("/contact")}
              className="border-white/30 bg-white/10 text-white hover:bg-white/20 hover:text-white"
            >
              Plan Your Trip
            </Button>
          </div>

          <div className="mt-10 grid max-w-lg grid-cols-3 border-t border-white/15 pt-6">
            <div className="pr-3">
              <p className="text-lg font-bold text-white sm:text-xl">
                Northern
              </p>
              <p className="mt-1 text-xs leading-5 text-[#D6E0E7]">
                Pakistan journeys
              </p>
            </div>

            <div className="border-l border-white/15 px-4">
              <p className="text-lg font-bold text-white sm:text-xl">
                Flexible
              </p>
              <p className="mt-1 text-xs leading-5 text-[#D6E0E7]">
                Travel experiences
              </p>
            </div>

            <div className="border-l border-white/15 pl-4">
              <p className="text-lg font-bold text-white sm:text-xl">
                Local
              </p>
              <p className="mt-1 text-xs leading-5 text-[#D6E0E7]">
                Destination guidance
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-3xl border border-white/15 bg-white/10 p-5 shadow-2xl shadow-black/10 backdrop-blur-xl sm:p-7">
          <div className="mb-5 flex h-11 w-11 items-center justify-center rounded-xl border border-white/15 bg-white/10 text-[#78B5C0]">
            <Search size={20} />
          </div>

          <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#78B5C0]">
            Start exploring
          </p>

          <h2 className="mt-2 text-2xl font-bold text-white">
            Find Your Next Tour
          </h2>

          <p className="mt-3 text-sm leading-7 text-[#D6E0E7]">
            Search by destination and explore available travel packages.
          </p>

          <form onSubmit={handleSearch} className="mt-7 space-y-4">
            <label
              htmlFor="home-destination"
              className="block text-sm font-semibold text-white"
            >
              Destination
            </label>

            <div className="flex items-center gap-3 rounded-xl border border-white/15 bg-white px-4 transition focus-within:border-[#78B5C0] focus-within:ring-4 focus-within:ring-[#78B5C0]/15">
              <MapPin size={19} className="shrink-0 text-[#367F91]" />

              <input
                id="home-destination"
                type="search"
                value={destination}
                onChange={(event) => setDestination(event.target.value)}
                placeholder="Hunza, Skardu, Fairy Meadows..."
                className="min-w-0 flex-1 bg-transparent py-4 text-sm text-[#14243D] outline-none placeholder:text-[#89969D]"
              />
            </div>

            <Button type="submit" block size="lg">
              Search Packages
              <ArrowRight className="ml-2 size-4" />
            </Button>
          </form>

          <div className="mt-6 border-t border-white/15 pt-5">
            <p className="text-xs font-bold uppercase tracking-wider text-[#D6E0E7]">
              Popular destinations
            </p>

            <div className="mt-3 flex flex-wrap gap-2">
              {["Hunza", "Skardu", "Fairy Meadows"].map((place) => (
                <button
                  key={place}
                  type="button"
                  onClick={() =>
                    navigate(`/packages?search=${encodeURIComponent(place)}`)
                  }
                  className="rounded-full border border-white/20 bg-white/10 px-3 py-2 text-xs font-semibold text-white transition hover:border-[#78B5C0]/60 hover:bg-[#367F91]/30"
                >
                  {place}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                            CUSTOMER REVIEWS                                */
/* -------------------------------------------------------------------------- */

function TestimonialsSection() {
  const [testimonials, setTestimonials] = useState<PublicTestimonial[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(false);
  const [reloadKey, setReloadKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    const loadTestimonials = async () => {
      setLoading(true);
      setError(false);

      try {
        const response = await testimonialService.getPublicTestimonials();

        if (!isCurrent) return;

        const validReviews = response
          .filter(
            (review) =>
              typeof review.message === "string" &&
              review.message.trim().length > 0 &&
              typeof review.customerName === "string" &&
              review.customerName.trim().length > 0,
          )
          .sort((a, b) => a.displayOrder - b.displayOrder);

        setTestimonials(validReviews.slice(0, 6));
      } catch (reviewError) {
        console.error(
          "Failed to load approved customer reviews:",
          reviewError,
        );

        if (isCurrent) {
          setTestimonials([]);
          setError(true);
        }
      } finally {
        if (isCurrent) {
          setLoading(false);
        }
      }
    };

    void loadTestimonials();

    return () => {
      isCurrent = false;
    };
  }, [reloadKey]);

  return (
    <section className="px-4 pb-10 dark:bg-[#0B1422] sm:px-6 sm:pb-12 lg:pb-14">
      <div className="mx-auto max-w-7xl rounded-3xl border border-white/80 bg-white/85 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-black/20 sm:p-7 lg:p-8">
        <SectionHeading
          eyebrow="Customer reviews"
          title="Experiences Worth Remembering"
          description="Read about the experiences shared by customers who have travelled with us."
        />

        {loading ? (
          <div className="grid gap-5 md:grid-cols-3">
            {Array.from({ length: 3 }).map((_, index) => (
              <div
                key={index}
                className="animate-pulse rounded-2xl border border-[#E4EBEC] bg-[#F4F7F7] p-6 dark:border-slate-700 dark:bg-slate-800/70"
              >
                <div className="h-4 w-28 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="mt-6 h-3 w-full rounded bg-slate-200 dark:bg-slate-700" />
                <div className="mt-3 h-3 w-5/6 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="mt-3 h-3 w-2/3 rounded bg-slate-200 dark:bg-slate-700" />
                <div className="mt-7 h-4 w-32 rounded bg-slate-200 dark:bg-slate-700" />
              </div>
            ))}
          </div>
        ) : error ? (
          <ErrorState
            title="Unable to load customer reviews"
            description="We couldn't retrieve approved customer reviews. Please try again."
            retry={() => setReloadKey((current) => current + 1)}
          />
        ) : testimonials.length === 0 ? (
          <div className="rounded-2xl border border-dashed border-[#DCE5E6] bg-[#F8FAFA] px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-800/60">
            <Star className="mx-auto size-9 text-[#367F91] dark:text-[#78B5C0]" />

            <h3 className="mt-4 text-lg font-bold text-[#14243D] dark:text-slate-100">
              Customer reviews coming soon
            </h3>

            <p className="mx-auto mt-2 max-w-xl text-sm leading-6 text-[#718087] dark:text-slate-400">
              Approved customer reviews will appear here once they have been
              reviewed by our team.
            </p>
          </div>
        ) : (
          <div className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {testimonials.map((testimonial) => {
              const rating = Math.min(
                5,
                Math.max(0, Math.round(testimonial.rating || 0)),
              );

              return (
                <article
                  key={testimonial.id}
                  className="flex flex-col rounded-2xl border border-[#E4EBEC] bg-[#F4F7F7] p-6 dark:border-slate-700 dark:bg-slate-800/70"
                >
                  <div
                    className="flex gap-1 text-[#B58B5A]"
                    aria-label={`${rating} out of 5 stars`}
                  >
                    {Array.from({ length: 5 }).map((_, index) => (
                      <Star
                        key={index}
                        size={15}
                        className={
                          index < rating
                            ? "fill-current"
                            : "fill-none opacity-40"
                        }
                        aria-hidden="true"
                      />
                    ))}
                  </div>

                  <p className="mt-5 flex-1 text-sm leading-7 text-[#53616A] dark:text-slate-300">
                    “{testimonial.message}”
                  </p>

                  <div className="mt-5 border-t border-[#DCE5E6] pt-4 dark:border-slate-700">
                    <h3 className="text-sm font-bold text-[#14243D] dark:text-slate-100">
                      {testimonial.customerName}
                    </h3>

                    {testimonial.tourName && (
                      <p className="mt-1 text-xs font-medium text-[#367F91] dark:text-[#78B5C0]">
                        {testimonial.tourName}
                      </p>
                    )}

                    {testimonial.customerLocation && (
                      <p className="mt-2 flex items-center gap-2 text-xs text-[#718087] dark:text-slate-400">
                        <MapPin
                          size={13}
                          className="shrink-0 text-[#367F91] dark:text-[#78B5C0]"
                        />
                        {testimonial.customerLocation}
                      </p>
                    )}
                  </div>
                </article>
              );
            })}
          </div>
        )}
      </div>
    </section>
  );
}

/* -------------------------------------------------------------------------- */
/*                                 HOME PAGE                                  */
/* -------------------------------------------------------------------------- */

function HomePage() {
  const navigate = useNavigate();

  /* -------------------------- DESTINATIONS STATE ------------------------- */

  const [destinations, setDestinations] = useState<HomeDestination[]>([]);
  const [destinationsLoading, setDestinationsLoading] = useState(true);
  const [destinationsError, setDestinationsError] = useState(false);
  const [destinationReloadKey, setDestinationReloadKey] = useState(0);

  useEffect(() => {
    let isCurrent = true;

    const loadDestinations = async () => {
      setDestinationsLoading(true);
      setDestinationsError(false);

      try {
        const response = await getDestinations({
          page: 1,
          limit: 4,
        });

        if (isCurrent) {
          setDestinations((response.destinations ?? []).slice(0, 4));
        }
      } catch (error) {
        console.error("Failed to load homepage destinations:", error);

        if (isCurrent) {
          setDestinationsError(true);
          setDestinations([]);
        }
      } finally {
        if (isCurrent) {
          setDestinationsLoading(false);
        }
      }
    };

    void loadDestinations();

    return () => {
      isCurrent = false;
    };
  }, [destinationReloadKey]);

  /* ---------------------------- PACKAGES STATE -------------------------- */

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
    <div className="min-h-screen bg-[#F4F7F7] dark:bg-[#0B1422]">
      <Header activePath="/" />

      <main>
        <HeroSection />

        {/* FEATURED PACKAGES */}

        <section className="px-4 py-10 dark:bg-[#0B1422] sm:px-6 sm:py-12 lg:py-14">
          <div className="mx-auto max-w-7xl rounded-3xl border border-white/80 bg-white/85 p-5 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-black/20 sm:p-7 lg:p-8">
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

        {/* DESTINATIONS */}

        <section className="px-4 pb-10 dark:bg-[#0B1422] sm:px-6 sm:pb-12 lg:pb-14">
          <div className="mx-auto max-w-7xl rounded-3xl border border-white/80 bg-white/85 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-black/20 sm:p-7 lg:p-8">
            <SectionHeading
              eyebrow="Explore Pakistan"
              title="Popular Destinations"
              description="Discover remarkable valleys, lakes, and mountain destinations across northern Pakistan."
            />

            {destinationsLoading ? (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {Array.from({ length: 4 }).map((_, index) => (
                  <div
                    key={index}
                    className="overflow-hidden rounded-2xl border border-[#E4EBEC] bg-white dark:border-slate-700 dark:bg-slate-800"
                  >
                    <div className="h-44 animate-pulse bg-[#E7EEEE] dark:bg-slate-700" />

                    <div className="space-y-3 p-5">
                      <div className="h-3 w-1/3 animate-pulse rounded bg-[#E7EEEE] dark:bg-slate-700" />
                      <div className="h-5 w-2/3 animate-pulse rounded bg-[#E7EEEE] dark:bg-slate-700" />
                      <div className="h-3 w-full animate-pulse rounded bg-[#E7EEEE] dark:bg-slate-700" />
                      <div className="h-3 w-4/5 animate-pulse rounded bg-[#E7EEEE] dark:bg-slate-700" />
                    </div>
                  </div>
                ))}
              </div>
            ) : destinationsError && destinations.length === 0 ? (
              <ErrorState
                title="Unable to load destinations"
                description="We couldn't retrieve destinations from the server. Please try again."
                retry={() => setDestinationReloadKey((current) => current + 1)}
              />
            ) : destinations.length === 0 ? (
              <div className="rounded-2xl border border-dashed border-[#DCE5E6] bg-[#F8FAFA] px-6 py-10 text-center dark:border-slate-700 dark:bg-slate-800/60">
                <Compass className="mx-auto size-9 text-[#367F91] dark:text-[#78B5C0]" />

                <h3 className="mt-4 text-lg font-bold text-[#14243D] dark:text-slate-100">
                  No destinations available yet
                </h3>

                <p className="mt-2 text-sm leading-6 text-[#718087] dark:text-slate-400">
                  Published destinations from your dashboard will appear here.
                </p>
              </div>
            ) : (
              <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
                {destinations.map((destination) => {
                  const image =
                    destination.coverImage ||
                    destination.gallery?.[0] ||
                    null;

                  return (
                    <button
                      key={destination.id || destination._id}
                      type="button"
                      onClick={() =>
                        navigate(
                          destination.slug
                            ? `/destinations/${encodeURIComponent(destination.slug)}`
                            : "/destinations",
                        )
                      }
                      className="group overflow-hidden rounded-2xl border border-[#E4EBEC] bg-white text-left shadow-sm transition duration-300 hover:-translate-y-1 hover:shadow-xl focus:outline-none focus-visible:ring-4 focus-visible:ring-[#367F91]/25 dark:border-slate-700 dark:bg-slate-800 dark:hover:border-slate-600 dark:hover:bg-slate-800/90"
                    >
                      <div className="relative h-48 overflow-hidden bg-[#E7EEEE] dark:bg-slate-700">
                        {image ? (
                          <img
                            src={image}
                            alt={destination.name}
                            loading="lazy"
                            className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                          />
                        ) : (
                          <div className="flex h-full items-center justify-center bg-linear-to-br from-[#14243D] to-[#367F91]">
                            <Compass className="size-12 text-white/80" />
                          </div>
                        )}

                        <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/65 via-transparent to-transparent" />

                        <span className="absolute bottom-4 left-4 rounded-full border border-white/25 bg-[#14243D]/65 px-3 py-1 text-xs font-semibold text-white backdrop-blur-sm">
                          {destination.region || "Pakistan"}
                        </span>
                      </div>

                      <div className="p-5">
                        <h3 className="text-lg font-bold text-[#14243D] transition group-hover:text-[#367F91] dark:text-slate-100 dark:group-hover:text-[#78B5C0]">
                          {destination.name}
                        </h3>

                        <p className="mt-2 min-h-14 text-sm leading-6 text-[#718087] dark:text-slate-400">
                          {destination.shortDescription ||
                            "Discover this destination and explore its unique travel experiences."}
                        </p>

                        <span className="mt-4 inline-flex items-center text-sm font-bold text-[#367F91] dark:text-[#78B5C0]">
                          Explore destination
                          <ArrowRight className="ml-2 size-4 transition group-hover:translate-x-1" />
                        </span>
                      </div>
                    </button>
                  );
                })}
              </div>
            )}

            <div className="mt-7 flex justify-center">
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

        {/* BENEFITS */}

        <section className="px-4 pb-10 dark:bg-[#0B1422] sm:px-6 sm:pb-12 lg:pb-14">
          <div className="mx-auto max-w-7xl">
            <SectionHeading
              eyebrow="Why TourFlow"
              title="Travel with Confidence"
              description="Explore travel options with useful destination information and practical support for planning your journey."
            />

            <div className="grid gap-5 md:grid-cols-3">
              {benefits.map((benefit, index) => {
                const Icon = benefit.icon;

                return (
                  <article
                    key={benefit.title}
                    className="rounded-2xl border border-white/80 bg-white/85 p-6 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700/70 dark:bg-slate-900/75 dark:shadow-black/20"
                  >
                    <div className="flex items-center justify-between">
                      <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#78B5C0]">
                        <Icon size={21} />
                      </div>

                      <span className="text-xs font-bold tracking-wider text-[#AAB7BC] dark:text-slate-500">
                        0{index + 1}
                      </span>
                    </div>

                    <h3 className="mt-5 text-lg font-bold text-[#14243D] dark:text-slate-100">
                      {benefit.title}
                    </h3>

                    <p className="mt-3 text-sm leading-7 text-[#718087] dark:text-slate-400">
                      {benefit.description}
                    </p>
                  </article>
                );
              })}
            </div>
          </div>
        </section>

        {/* ACTUAL APPROVED CUSTOMER REVIEWS */}

        <TestimonialsSection />

        {/* CALL TO ACTION */}

        <section className="px-4 pb-12 sm:px-6 lg:pb-16">
          <div className="relative mx-auto max-w-7xl overflow-hidden rounded-3xl bg-[#14243D] px-6 py-10 shadow-xl shadow-[#14243D]/10 sm:px-10 sm:py-12">
            <div
              aria-hidden="true"
              className="pointer-events-none absolute -right-24 -top-28 h-80 w-80 rounded-full bg-[#367F91]/25 blur-3xl"
            />

            <div className="relative flex flex-col gap-7 md:flex-row md:items-center md:justify-between">
              <div className="max-w-2xl">
                <p className="text-xs font-bold uppercase tracking-[0.18em] text-white!">
                  Your next adventure starts here
                </p>

                <h2 className="mt-3 text-2xl font-bold text-white! sm:text-3xl">
                  Ready to Explore Pakistan?
                </h2>

                <p className="mt-3 text-sm leading-7 text-[#D6E0E7]!">
                  Browse available tour packages or contact our team to discuss
                  your travel plans.
                </p>
              </div>

              <div className="flex shrink-0 flex-wrap gap-3">
                <Button
                  size="lg"
                  onClick={() => navigate("/packages")}
                  className="text-white"
                >
                  Explore Tours
                  <ArrowRight className="ml-2 size-4" />
                </Button>

                <Button
                  size="lg"
                  variant="outline"
                  onClick={() => navigate("/contact")}
                  className="border-white/40 bg-white/10 text-white hover:bg-white/20 hover:text-white"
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
