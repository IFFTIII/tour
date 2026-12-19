
import { useEffect, useState, type FormEvent } from "react";
import { Link } from "react-router-dom";
import {
  ArrowRight,
  Compass,
  MapPin,
  Search,
  Sparkles,
} from "lucide-react";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import PageContainer from "../../components/ui/PageContainer";
import Button from "../../components/ui/Button";

import { getDestinations } from "../../features/destinations/services/destinationService";

import type { Destination } from "../../features/destinations/types/destination.types";

function DestinationsPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [search, setSearch] = useState("");
  const [searchInput, setSearchInput] = useState("");
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState("");
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [retryKey, setRetryKey] = useState(0);

  useEffect(() => {
    let cancelled = false;

    const loadDestinations = async () => {
      try {
        setIsLoading(true);
        setError("");

        const result = await getDestinations({
          search,
          page,
          limit: 9,
        });

        if (cancelled) return;

        setDestinations(result.destinations);
        setTotalPages(result.pagination?.totalPages || 1);
      } catch {
        if (!cancelled) {
          setError(
            "We couldn't load destinations right now. Please try again."
          );
        }
      } finally {
        if (!cancelled) setIsLoading(false);
      }
    };

    void loadDestinations();

    return () => {
      cancelled = true;
    };
  }, [search, page, retryKey]);

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();
    setPage(1);
    setSearch(searchInput.trim());
  };

  const handleRetry = () => {
    setRetryKey((current) => current + 1);
  };

  return (
    <div className="min-h-screen bg-[#FAF9F5]">
      <Header activePath="/destinations" />

      {/* Hero */}
      <section className="relative isolate overflow-hidden bg-[#14243D]">
        <div className="pointer-events-none absolute -left-24 top-0 h-80 w-80 rounded-full bg-[#367F91]/15 blur-3xl" />
        <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#78B5C0]/10 blur-3xl" />

        <PageContainer className="relative py-20 text-center sm:py-24">
          <span className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-semibold uppercase tracking-[0.18em] text-[#B8D9DE]">
            <Compass size={15} />
            Explore the world with TourFlow
          </span>

          <h1 className="mx-auto mt-6 max-w-4xl text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
            Discover Places Worth
            <span className="block text-[#78B5C0]">
              Experiencing
            </span>
          </h1>

          <p className="mx-auto mt-6 max-w-2xl text-base leading-8 text-[#D6E0E7] sm:text-lg">
            Explore remarkable destinations, discover new experiences,
            and find inspiration for your next journey.
          </p>

          <div className="mx-auto mt-8 h-1 w-16 rounded-full bg-[#367F91]" />
        </PageContainer>
      </section>

      {/* Destinations */}
      <PageContainer className="py-12 sm:py-16">
        <div className="mx-auto mb-10 max-w-2xl text-center">
          <p className="text-sm font-bold uppercase tracking-[0.18em] text-[#367F91]">
            Find your next adventure
          </p>

          <h2 className="mt-3 text-3xl font-bold tracking-tight text-[#14243D] sm:text-4xl">
            Explore Destinations
          </h2>

          <p className="mt-4 leading-7 text-[#53616A]">
            Search our destination collection and explore the places
            available through TourFlow.
          </p>
        </div>

        {/* Search */}
        <form
          onSubmit={handleSearch}
          className="mx-auto mb-10 flex max-w-2xl flex-col gap-3 rounded-2xl border border-[#DCE2E3] bg-white p-3 shadow-sm sm:flex-row"
        >
          <div className="flex min-w-0 flex-1 items-center gap-3 px-3">
            <Search className="shrink-0 text-[#367F91]" size={20} />

            <input
              type="search"
              value={searchInput}
              onChange={(event) => setSearchInput(event.target.value)}
              placeholder="Search destinations..."
              aria-label="Search destinations"
              className="min-w-0 flex-1 bg-transparent py-2 text-sm text-[#14243D] outline-none placeholder:text-[#8A969C]"
            />
          </div>

          <Button type="submit" size="lg">
            Search Destinations
          </Button>
        </form>

        {/* Error */}
        {error && (
          <div
            role="alert"
            className="mb-8 rounded-2xl border border-red-200 bg-red-50 p-5 text-center text-sm text-red-700"
          >
            {error}

            <button
              type="button"
              onClick={handleRetry}
              className="ml-2 font-bold underline underline-offset-2"
            >
              Retry
            </button>
          </div>
        )}

        {/* Loading */}
        {isLoading ? (
          <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
            {Array.from({ length: 6 }).map((_, index) => (
              <div
                key={index}
                className="overflow-hidden rounded-2xl border border-[#DCE2E3] bg-white shadow-sm"
              >
                <div className="h-64 animate-pulse bg-[#E9E5DB]" />

                <div className="space-y-3 p-5">
                  <div className="h-5 w-2/3 animate-pulse rounded bg-[#E9E5DB]" />
                  <div className="h-4 w-full animate-pulse rounded bg-[#E9E5DB]" />
                  <div className="h-4 w-4/5 animate-pulse rounded bg-[#E9E5DB]" />
                </div>
              </div>
            ))}
          </div>
        ) : !error && destinations.length === 0 ? (
          /* Empty state */
          <div className="rounded-3xl border border-[#DCE2E3] bg-white px-6 py-16 text-center shadow-sm">
            <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl bg-[#EAF2F3]">
              <MapPin className="text-[#367F91]" size={32} />
            </div>

            <h3 className="mt-5 text-xl font-bold text-[#14243D]">
              No destinations found
            </h3>

            <p className="mt-2 text-sm leading-6 text-[#53616A]">
              Try another search term or check back later.
            </p>
          </div>
        ) : (
          <>
            {/* Destination cards */}
            <div className="grid gap-7 sm:grid-cols-2 lg:grid-cols-3">
              {destinations.map((destination) => (
                <article
                  key={destination.id}
                  className="group overflow-hidden rounded-2xl border border-[#DCE2E3] bg-white shadow-sm transition-all duration-300 hover:-translate-y-1 hover:shadow-xl"
                >
                  <Link
                    to={`/destinations/${destination.slug}`}
                    className="block"
                  >
                    <div className="relative h-64 overflow-hidden bg-[#263F59]">
                      {destination.coverImage && (
                        <img
                          src={destination.coverImage}
                          alt={destination.name}
                          loading="lazy"
                          className="h-full w-full object-cover transition-transform duration-700 group-hover:scale-105"
                        />
                      )}

                      <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/90 via-[#14243D]/15 to-transparent" />

                      {destination.isFeatured && (
                        <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#14243D]/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                          <Sparkles size={13} className="text-[#78B5C0]" />
                          Featured
                        </span>
                      )}

                      <div className="absolute bottom-5 left-5 right-5">
                        <p className="flex items-center gap-1.5 text-xs font-medium text-[#D6E0E7]">
                          <MapPin size={14} className="text-[#78B5C0]" />
                          {[destination.region, destination.country]
                            .filter(Boolean)
                            .join(", ")}
                        </p>

                        <h3 className="mt-2 text-2xl font-bold text-white">
                          {destination.name}
                        </h3>
                      </div>
                    </div>

                    <div className="p-5">
                      <p className="min-h-12 text-sm leading-6 text-[#53616A]">
                        {destination.shortDescription}
                      </p>

                      <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#367F91] transition-colors group-hover:text-[#14243D]">
                        Explore destination

                        <ArrowRight
                          size={16}
                          className="transition-transform group-hover:translate-x-1"
                        />
                      </span>
                    </div>
                  </Link>
                </article>
              ))}
            </div>

            {/* Pagination */}
            {totalPages > 1 && (
              <div className="mt-12 flex flex-wrap items-center justify-center gap-4">
                <Button
                  variant="outline"
                  disabled={page <= 1}
                  onClick={() => setPage((current) => current - 1)}
                >
                  Previous
                </Button>

                <span className="text-sm font-semibold text-[#53616A]">
                  Page {page} of {totalPages}
                </span>

                <Button
                  variant="outline"
                  disabled={page >= totalPages}
                  onClick={() => setPage((current) => current + 1)}
                >
                  Next
                </Button>
              </div>
            )}
          </>
        )}
      </PageContainer>

      <Footer />
    </div>
  );
}

export default DestinationsPage;
