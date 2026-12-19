
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router-dom";
import {
  ArrowLeft,
  ArrowRight,
  CalendarDays,
  CheckCircle2,
  MapPin,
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
    <div className="min-h-screen bg-[#FAF9F5]">
      <Header activePath="/destinations" />

      {isLoading ? (
        <PageContainer className="py-20">
          <div className="h-96 animate-pulse rounded-3xl bg-[#E9E5DB]" />
          <div className="mt-8 h-8 w-1/2 rounded bg-[#E9E5DB] animate-pulse" />
          <div className="mt-4 h-24 rounded bg-[#E9E5DB] animate-pulse" />
        </PageContainer>
      ) : error || !destination ? (
        <PageContainer className="py-24 text-center">
          <MapPin className="mx-auto text-[#367F91]" size={40} />

          <h1 className="mt-5 text-3xl font-bold text-[#14243D]">
            Destination unavailable
          </h1>

          <p className="mt-3 text-[#53616A]">
            {error || "We couldn't find this destination."}
          </p>

          <Link to="/destinations" className="mt-7 inline-block">
            <Button>
              <ArrowLeft size={16} />
              Back to destinations
            </Button>
          </Link>
        </PageContainer>
      ) : (
        <>
          <section className="relative isolate min-h-110 overflow-hidden bg-[#14243D]">
            {destination.coverImage && (
              <img
                src={destination.coverImage}
                alt={destination.name}
                className="absolute inset-0 h-full w-full object-cover"
              />
            )}

            <div className="absolute inset-0 bg-linear-to-r from-[#14243D]/95 via-[#14243D]/75 to-[#14243D]/30" />
            <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/65 via-transparent to-transparent" />

            <PageContainer className="relative flex min-h-110 flex-col justify-end pb-14 pt-20">
              <Link
                to="/destinations"
                className="mb-10 inline-flex w-fit items-center gap-2 text-sm font-semibold text-[#D6E0E7] transition-colors hover:text-white"
              >
                <ArrowLeft size={16} />
                All destinations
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
            </PageContainer>
          </section>

          <PageContainer className="py-12 sm:py-16">
            <div className="grid gap-10 lg:grid-cols-[1fr_320px]">
              <div className="min-w-0">
                <section>
                  <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#367F91]">
                    Discover the destination
                  </p>

                  <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D]">
                    About {destination.name}
                  </h2>

                  <div className="mt-6 whitespace-pre-line text-base leading-8 text-[#53616A]">
                    {destination.description}
                  </div>
                </section>

                {destination.highlights.length > 0 && (
                  <section className="mt-12">
                    <h2 className="text-2xl font-bold text-[#14243D]">
                      Destination Highlights
                    </h2>

                    <div className="mt-6 grid gap-4 sm:grid-cols-2">
                      {destination.highlights.map((highlight, index) => (
                        <div
                          key={`${highlight}-${index}`}
                          className="flex items-start gap-3 rounded-2xl border border-[#DCE2E3] bg-white p-5 transition-all duration-200 hover:-translate-y-0.5 hover:border-[#B8D9DE] hover:shadow-md"
                        >
                          <CheckCircle2
                            className="mt-0.5 shrink-0 text-[#367F91]"
                            size={19}
                          />

                          <span className="text-sm leading-7 text-[#53616A]">
                            {highlight}
                          </span>
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {destination.gallery.length > 0 && (
                  <section className="mt-12">
                    <h2 className="text-2xl font-bold text-[#14243D]">
                      Explore in Pictures
                    </h2>

                    <div className="mt-6 grid grid-cols-2 gap-4 md:grid-cols-3">
                      {destination.gallery.map((image, index) => (
                        <div
                          key={`${image}-${index}`}
                          className="group overflow-hidden rounded-2xl bg-[#E9E5DB]"
                        >
                          <img
                            src={image}
                            alt={`${destination.name} gallery ${index + 1}`}
                            loading="lazy"
                            className="h-44 w-full object-cover transition-transform duration-500 group-hover:scale-105 sm:h-52"
                          />
                        </div>
                      ))}
                    </div>
                  </section>
                )}

                {data.relatedPackages.length > 0 && (
                  <section className="mt-14">
                    <p className="text-sm font-bold uppercase tracking-[0.16em] text-[#367F91]">
                      Explore with us
                    </p>

                    <h2 className="mt-3 text-2xl font-bold text-[#14243D]">
                      Tour Packages for This Destination
                    </h2>

                    <div className="mt-6 grid gap-5 sm:grid-cols-2">
                      {data.relatedPackages.map((tourPackage) => (
                        <article
                          key={tourPackage.id}
                          className="overflow-hidden rounded-2xl border border-[#DCE2E3] bg-white shadow-sm transition-all duration-200 hover:-translate-y-1 hover:shadow-lg"
                        >
                          {tourPackage.image && (
                            <div className="overflow-hidden bg-[#E9E5DB]">
                              <img
                                src={tourPackage.image}
                                alt={tourPackage.name}
                                loading="lazy"
                                className="h-44 w-full object-cover transition-transform duration-500 hover:scale-105"
                              />
                            </div>
                          )}

                          <div className="p-5">
                            <h3 className="text-lg font-bold text-[#14243D]">
                              {tourPackage.name}
                            </h3>

                            <p className="mt-2 text-sm leading-7 text-[#53616A]">
                              {tourPackage.shortSummary}
                            </p>

                            <p className="mt-4 font-bold text-[#367F91]">
                              {tourPackage.currency}{" "}
                              {tourPackage.price.toLocaleString()}
                            </p>

                            <Link
                              to={`/packages/${tourPackage.id}`}
                              className="mt-4 inline-flex items-center gap-2 text-sm font-bold text-[#367F91] transition-colors hover:text-[#14243D]"
                            >
                              View package
                              <ArrowRight size={16} />
                            </Link>
                          </div>
                        </article>
                      ))}
                    </div>
                  </section>
                )}
              </div>

              <aside className="h-fit rounded-2xl border border-[#DCE2E3] bg-white p-6 shadow-sm lg:sticky lg:top-24">
                <div className="border-b border-[#DCE2E3] pb-5">
                  <p className="text-xs font-bold uppercase tracking-[0.16em] text-[#367F91]">
                    Plan your journey
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-[#14243D]">
                    Travel Information
                  </h2>
                </div>

                {destination.bestTimeToVisit && (
                  <div className="mt-6">
                    <div className="flex items-center gap-2 text-sm font-bold text-[#263F59]">
                      <CalendarDays size={17} className="text-[#367F91]" />
                      Best Time to Visit
                    </div>

                    <p className="mt-2 text-sm leading-7 text-[#53616A]">
                      {destination.bestTimeToVisit}
                    </p>
                  </div>
                )}

                {destination.travelInformation && (
                  <div className="mt-6 border-t border-[#DCE2E3] pt-5">
                    <h3 className="text-sm font-bold text-[#263F59]">
                      Before You Travel
                    </h3>

                    <p className="mt-2 whitespace-pre-line text-sm leading-7 text-[#53616A]">
                      {destination.travelInformation}
                    </p>
                  </div>
                )}

                <div className="mt-7 rounded-xl bg-[#EAF2F3] p-4">
                  <p className="text-sm leading-6 text-[#263F59]">
                    Need help planning your visit? Our team can help you explore
                    the right travel options.
                  </p>
                </div>

                <Link to="/contact" className="mt-5 block">
                  <Button block>
                    Ask About This Destination
                    <ArrowRight size={16} />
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
