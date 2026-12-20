import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
  Compass,
  Image as ImageIcon,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PageContainer from "../../components/ui/PageContainer";
import Button from "../../components/ui/Button";

import { getDestinationBySlug } from "../../features/destinations/services/destinationService";

import type { DestinationDetailsData } from "../../features/destinations/types/destination.types";

function DestinationDetailsPage() {
  const { slug } = useParams<{ slug: string }>();

  const [data, setData] = useState<DestinationDetailsData | null>(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let cancelled = false;

    const loadDestination = async () => {
      if (!slug) {
        setError("Destination not found.");
        setIsLoading(false);
        return;
      }

      try {
        setIsLoading(true);
        setError("");

        const result = await getDestinationBySlug(slug);

        if (!cancelled) setData(result);
      } catch {
        if (!cancelled) {
          setError("This destination could not be found or loaded.");
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void loadDestination();

    return () => {
      cancelled = true;
    };
  }, [slug]);

  const destination = data?.destination;

  return (
    <div className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
      <Header activePath="/destinations" />

      {isLoading ? (
        <PageContainer className="py-16 sm:py-20">
          <div className="animate-pulse overflow-hidden rounded-3xl border border-white bg-white/80 p-5 shadow-lg dark:border-slate-700 dark:bg-slate-900/80">
            <div className="h-80 rounded-2xl bg-[#E3EBEC] dark:bg-slate-800" />
            <div className="mt-8 h-8 w-1/2 rounded-lg bg-[#E3EBEC] dark:bg-slate-800" />
            <div className="mt-4 h-24 rounded-lg bg-[#E3EBEC] dark:bg-slate-800" />
          </div>
        </PageContainer>
      ) : error || !destination ? (
        <PageContainer className="py-24 text-center">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2F3] text-[#367F91] dark:bg-[#367F91]/15 dark:text-[#8BCBD5]">
            <MapPin size={32} />
          </div>

          <h1 className="mt-6 text-3xl font-bold text-[#14243D] dark:text-slate-100">
            Destination Unavailable
          </h1>

          <p className="mx-auto mt-3 max-w-lg text-sm leading-7 text-[#718087] dark:text-slate-300">
            {error || "We couldn't find this destination."}
          </p>

          <Link to="/destinations" className="mt-8 inline-block">
            <Button>
              <ArrowLeft className="mr-2 size-4" />
              Back to Destinations
            </Button>
          </Link>
        </PageContainer>
      ) : (
        <>
          <section className="relative isolate min-h-120 overflow-hidden bg-[#14243D]">
            {destination.coverImage && (
              <img
                src={destination.coverImage}
                alt={destination.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            <div className="absolute inset-0 bg-linear-to-r from-[#14243D]/95 via-[#14243D]/75 to-[#14243D]/30" />
            <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/80 via-transparent to-transparent" />

            <PageContainer className="relative flex min-h-120 flex-col justify-end pb-14 pt-20 sm:pb-20">
              <Link
                to="/destinations"
                className="mb-10 inline-flex w-fit items-center gap-2 rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-semibold text-[#D6E0E7] backdrop-blur-md transition hover:bg-white/20 hover:text-white"
              >
                <ArrowLeft size={16} />
                All Destinations
              </Link>

              <p className="flex items-center gap-2 text-sm font-semibold text-[#78B5C0]">
                <MapPin size={16} />
                {[destination.region, destination.country]
                  .filter(Boolean)
                  .join(", ")}
              </p>

              <h1 className="mt-4 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                {destination.name}
              </h1>

              <p className="mt-5 max-w-2xl text-base leading-8 text-[#D6E0E7] sm:text-lg">
                {destination.shortDescription}
              </p>

              <div className="mt-7 h-1 w-20 rounded-full bg-[#78B5C0]" />
            </PageContainer>
          </section>

          <PageContainer className="py-12 sm:py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_340px]">
              <div className="min-w-0">
                <section className="rounded-3xl border border-white/80 bg-white/90 p-6 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-8">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                    Discover the Destination
                  </p>

                  <h2 className="mt-3 text-2xl font-bold tracking-tight text-[#14243D] dark:text-slate-100 sm:text-3xl">
                    About {destination.name}
                  </h2>

                  <div className="mt-6 whitespace-pre-line text-sm leading-8 text-[#53616A] dark:text-slate-300 sm:text-base">
                    {destination.description}
                  </div>
                </section>

                {destination.highlights.length > 0 && (
                  <section className="mt-10">
                    <div className="mb-6">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                        What Makes It Special
                      </p>

                      <h2 className="mt-2 text-2xl font-bold text-[#14243D] dark:text-slate-100">
                        Destination Highlights
                      </h2>
                    </div>

                    <div className="grid gap-4 sm:grid-cols-2">
                      {destination.highlights.map((highlight, index) => (
                        <div
                          key={`${highlight}-${index}`}
                          className="flex items-start gap-3 rounded-2xl border border-white bg-white/90 p-5 shadow-md shadow-[#14243D]/5 transition duration-300 hover:-translate-y-1 hover:shadow-lg dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20"
                        >
                          <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91] dark:bg-[#367F91]/15 dark:text-[#8BCBD5]">
                            <CheckCircle2 size={19} />
                          </div>

                          <span className="pt-1 text-sm leading-7 text-[#53616A] dark:text-slate-300">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {destination.gallery.length > 0 && (
                  <section className="mt-12">
                    <div className="mb-6">
                      <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                        Destination Gallery
                      </p>

                      <h2 className="mt-2 flex items-center gap-2 text-2xl font-bold text-[#14243D] dark:text-slate-100">
                        <ImageIcon
                          size={23}
                          className="text-[#367F91] dark:text-[#8BCBD5]"
                        />
                        Explore in Pictures
                      </h2>
                    </div>

                    <div className="grid grid-cols-2 gap-4 md:grid-cols-3">
                      {destination.gallery.map((image, index) => (
                        <div
                          key={`${image}-${index}`}
                          className="group overflow-hidden rounded-2xl bg-[#E3EBEC] shadow-md shadow-[#14243D]/5 dark:bg-slate-800 dark:shadow-black/20"
                        >
                          <img
                            src={image}
                            alt={`${destination.name} gallery ${index + 1}`}
                            loading="lazy"
                            className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-110 sm:h-52"
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {data.relatedPackages.length > 0 && (
                  <section className="mt-14">
                    <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                      Explore with TourFlow
                    </p>

                    <h2 className="mt-2 text-2xl font-bold text-[#14243D] dark:text-slate-100">
                      Tour Packages for This Destination
                    </h2>

                    <div className="mt-7 grid gap-5 sm:grid-cols-2">
                      {data.relatedPackages.map((tourPackage) => (
                        <article
                          key={tourPackage.id}
                          className="group overflow-hidden rounded-3xl border border-white bg-white/90 shadow-lg shadow-[#14243D]/5 transition duration-300 hover:-translate-y-1 hover:shadow-xl dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20"
                        >
                          {tourPackage.image && (
                            <div className="overflow-hidden bg-[#E3EBEC] dark:bg-slate-800">
                              <img
                                src={tourPackage.image}
                                alt={tourPackage.name}
                                loading="lazy"
                                className="h-48 w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            </div>
                          )}

                          <div className="p-6">
                            <h3 className="text-lg font-bold text-[#14243D] dark:text-slate-100">
                              {tourPackage.name}
                            </h3>

                            <p className="mt-3 text-sm leading-7 text-[#718087] dark:text-slate-300">
                              {tourPackage.shortSummary}
                            </p>

                            <p className="mt-4 text-lg font-bold text-[#367F91] dark:text-[#8BCBD5]">
                              {tourPackage.currency}{" "}
                              {tourPackage.price.toLocaleString()}
                            </p>

                            <Link
                              to={`/packages/${tourPackage.id}`}
                              className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#367F91] transition hover:text-[#14243D] dark:text-[#8BCBD5] dark:hover:text-white"
                            >
                              View Package
                              <ArrowRight size={16} />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <aside className="h-fit rounded-3xl border border-white/80 bg-white/90 p-6 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 lg:sticky lg:top-24">
                <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#EAF2F3] text-[#367F91] dark:bg-[#367F91]/15 dark:text-[#8BCBD5]">
                  <Compass size={23} />
                </div>

                <p className="mt-5 text-xs font-bold uppercase tracking-[0.16em] text-[#367F91] dark:text-[#8BCBD5]">
                  Plan Your Journey
                </p>

                <h2 className="mt-2 text-xl font-bold text-[#14243D] dark:text-slate-100">
                  Travel Information
                </h2>

                {destination.bestTimeToVisit && (
                  <div className="mt-7">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#263F59] dark:text-slate-200">
                      <CalendarDays
                        size={18}
                        className="text-[#367F91] dark:text-[#8BCBD5]"
                      />
                      Best Time to Visit
                    </div>

                    <p className="mt-3 text-sm leading-7 text-[#718087] dark:text-slate-300">
                      {destination.bestTimeToVisit}
                    </p>
                  </div>
                )}

                {destination.travelInformation && (
                  <div className="mt-6 border-t border-[#E4EBEC] pt-6 dark:border-slate-700">
                    <h3 className="text-sm font-bold text-[#263F59] dark:text-slate-200">
                      Before You Travel
                    </h3>

                    <p className="mt-3 whitespace-pre-line text-sm leading-7 text-[#718087] dark:text-slate-300">
                      {destination.travelInformation}
                    </p>
                  </div>
                )}

                <div className="mt-7 rounded-2xl border border-[#B8D9DE] bg-[#EAF2F3] p-4 dark:border-[#367F91]/40 dark:bg-[#367F91]/10">
                  <p className="text-sm leading-7 text-[#263F59] dark:text-slate-200">
                    Need help planning your visit? Our team can help you explore
                    the right travel options.
                  </p>
                </div>

                <Link to="/contact" className="mt-5 block">
                  <Button block>
                    Ask About This Destination
                    <ArrowRight className="ml-2 size-4" />
                  </Button>
                </Link>
              </aside>
            </div>
          </PageContainer>
        </>
      )}

      <Footer />
    </div>
  );
}

export default DestinationDetailsPage;