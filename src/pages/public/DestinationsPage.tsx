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
            "We couldn't load destinations right now. Please try again.",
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
    <div className="min-h-screen bg-[#F4F7F7] transition-colors duration-300 dark:bg-[#0B1422]">
      <Header activePath="/destinations" />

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

          <div
            aria-hidden="true"
            className="pointer-events-none absolute right-1/3 top-1/2 h-48 w-48 rounded-full bg-white/5 blur-3xl"
          />

          <PageContainer className="relative">
            <div className="max-w-3xl">
              <div className="inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-4 py-2 text-xs font-bold uppercase tracking-[0.18em] text-[#B8D9DE] backdrop-blur-md">
                <Compass size={15} />
                Explore Pakistan
              </div>

              <h1 className="mt-6 text-4xl font-bold tracking-tight text-white sm:text-5xl lg:text-6xl">
                Discover Places Worth
                <span className="block text-[#78B5C0]">
                  Experiencing
                </span>
              </h1>

              <p className="mt-5 max-w-2xl text-sm leading-8 text-[#D6E0E7] sm:text-base">
                Explore remarkable destinations, discover new experiences,
                and find inspiration for your next journey across Pakistan.
              </p>

              <div className="mt-8 h-1 w-20 rounded-full bg-[#78B5C0]" />
            </div>
          </PageContainer>
        </section>

        <PageContainer className="py-10 sm:py-12 lg:py-14">
          <div className="space-y-8">
            <section className="rounded-3xl border border-white/80 bg-white/85 p-4 shadow-xl shadow-[#14243D]/5 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 sm:p-6">
              <div className="mb-4 flex items-center gap-2">
                <Search
                  size={18}
                  className="text-[#367F91] dark:text-[#8BCBD5]"
                />

                <h2 className="text-sm font-bold text-[#14243D] dark:text-slate-100">
                  Find a Destination
                </h2>
              </div>

              <form
                onSubmit={handleSearch}
                className="flex flex-col gap-3 sm:flex-row"
              >
                <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#DCE5E6] bg-white px-4 transition focus-within:border-[#367F91] focus-within:ring-4 focus-within:ring-[#367F91]/10 dark:border-slate-600 dark:bg-slate-800 dark:focus-within:border-[#78B5C0] dark:focus-within:ring-[#78B5C0]/10">
                  <MapPin
                    size={19}
                    className="shrink-0 text-[#367F91] dark:text-[#8BCBD5]"
                  />

                  <input
                    type="search"
                    value={searchInput}
                    onChange={(event) => setSearchInput(event.target.value)}
                    placeholder="Search destinations..."
                    aria-label="Search destinations"
                    className="min-w-0 flex-1 bg-transparent py-4 text-sm text-[#14243D] outline-none placeholder:text-[#89969D] dark:text-slate-100 dark:placeholder:text-slate-500"
                  />
                </div>

                <Button type="submit" size="lg">
                  Search Destinations
                  <Search className="ml-2 size-4" />
                </Button>
              </form>
            </section>

            <section>
              <div className="mb-6 flex flex-col gap-2 sm:flex-row sm:items-end sm:justify-between">
                <div>
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-[#367F91] dark:text-[#8BCBD5]">
                    Explore the collection
                  </p>

                  <h2 className="mt-2 text-xl font-bold text-[#14243D] dark:text-slate-100 sm:text-2xl">
                    Available Destinations
                  </h2>

                  <p className="mt-1 text-sm text-[#718087] dark:text-slate-400">
                    {isLoading
                      ? "Loading destinations..."
                      : `${destinations.length} destination(s) displayed`}
                  </p>
                </div>
              </div>

              {error && (
                <div
                  role="alert"
                  className="mb-6 rounded-2xl border border-red-200 bg-red-50 p-5 text-sm text-red-700 dark:border-red-500/30 dark:bg-red-500/10 dark:text-red-300"
                >
                  {error}

                  <button
                    type="button"
                    onClick={handleRetry}
                    className="ml-2 font-bold underline underline-offset-2 transition hover:text-red-900 dark:hover:text-red-200"
                  >
                    Retry
                  </button>
                </div>
              )}

              {isLoading ? (
                <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                  {Array.from({ length: 6 }).map((_, index) => (
                    <div
                      key={index}
                      className="overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-lg shadow-[#14243D]/5 dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20"
                    >
                      <div className="h-60 animate-pulse bg-[#E4EBEC] dark:bg-slate-800" />

                      <div className="space-y-3 p-5">
                        <div className="h-5 w-2/3 animate-pulse rounded bg-[#E4EBEC] dark:bg-slate-800" />
                        <div className="h-4 w-full animate-pulse rounded bg-[#E4EBEC] dark:bg-slate-800" />
                        <div className="h-4 w-4/5 animate-pulse rounded bg-[#E4EBEC] dark:bg-slate-800" />
                      </div>
                    </div>
                  ))}
                </div>
              ) : !error && destinations.length === 0 ? (
                <div className="rounded-3xl border border-white/80 bg-white/85 px-6 py-16 text-center shadow-lg shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20">
                  <div className="mx-auto flex h-14 w-14 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/15 dark:text-[#8BCBD5]">
                    <MapPin size={26} />
                  </div>

                  <h3 className="mt-5 text-lg font-bold text-[#14243D] dark:text-slate-100">
                    No destinations found
                  </h3>

                  <p className="mt-2 text-sm leading-6 text-[#718087] dark:text-slate-400">
                    Try another search term or check back later.
                  </p>
                </div>
              ) : (
                <>
                  <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
                    {destinations.map((destination) => (
                      <article
                        key={destination.id}
                        className="group overflow-hidden rounded-2xl border border-white/80 bg-white/85 shadow-lg shadow-[#14243D]/5 backdrop-blur-xl transition duration-300 hover:-translate-y-1 hover:border-[#367F91]/30 hover:shadow-xl dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20 dark:hover:border-[#78B5C0]/40"
                      >
                        <Link
                          to={`/destinations/${destination.slug}`}
                          className="block"
                        >
                          <div className="relative h-60 overflow-hidden bg-[#263F59]">
                            {destination.coverImage ? (
                              <img
                                src={destination.coverImage}
                                alt={destination.name}
                                loading="lazy"
                                className="h-full w-full object-cover transition-transform duration-500 group-hover:scale-105"
                              />
                            ) : (
                              <div className="flex h-full items-center justify-center bg-linear-to-br from-[#14243D] to-[#367F91]">
                                <Compass
                                  size={42}
                                  className="text-white/50"
                                />
                              </div>
                            )}

                            <div className="absolute inset-0 bg-linear-to-t from-[#14243D]/95 via-[#14243D]/20 to-transparent" />

                            {destination.isFeatured && (
                              <span className="absolute left-4 top-4 inline-flex items-center gap-1.5 rounded-full border border-white/20 bg-[#14243D]/75 px-3 py-1.5 text-xs font-semibold text-white backdrop-blur-md">
                                <Sparkles
                                  size={13}
                                  className="text-[#78B5C0]"
                                />
                                Featured
                              </span>
                            )}

                            <div className="absolute bottom-5 left-5 right-5">
                              <p className="flex items-center gap-1.5 text-xs font-medium text-[#D6E0E7]">
                                <MapPin
                                  size={13}
                                  className="text-[#78B5C0]"
                                />

                                {[destination.region, destination.country]
                                  .filter(Boolean)
                                  .join(", ")}
                              </p>

                              <h3 className="mt-2 text-xl font-bold text-white">
                                {destination.name}
                              </h3>
                            </div>
                          </div>

                          <div className="p-5">
                            <p className="min-h-12 text-sm leading-6 text-[#718087] dark:text-slate-300">
                              {destination.shortDescription}
                            </p>

                            <span className="mt-5 inline-flex items-center gap-2 text-sm font-bold text-[#367F91] transition-colors group-hover:text-[#14243D] dark:text-[#8BCBD5] dark:group-hover:text-white">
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

                  {totalPages > 1 && (
                    <div className="mt-9 flex flex-wrap items-center justify-center gap-4 rounded-2xl border border-white/80 bg-white/85 p-4 shadow-md shadow-[#14243D]/5 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-900/80 dark:shadow-black/20">
                      <Button
                        variant="outline"
                        disabled={page <= 1}
                        onClick={() => setPage((current) => current - 1)}
                      >
                        Previous
                      </Button>

                      <span className="text-sm font-semibold text-[#53616A] dark:text-slate-300">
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
            </section>
          </div>
        </PageContainer>
      </main>

      <Footer />
    </div>
  );
}

export default DestinationsPage;