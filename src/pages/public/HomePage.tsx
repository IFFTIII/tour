
import { useState, type FormEvent } from "react";
import { useNavigate } from "react-router-dom";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Button from "../../components/ui/Button";

import FeaturedPackages from "../../features/packages/components/FeaturedPackages";
import DestinationStrip from "../../features/packages/components/DestinationStrip";
import type { TourPackage } from "../../features/packages/components/TourPackageCard";

const featuredPackages: TourPackage[] = [
  {
    id: "hunza-001",
    title: "Hunza Valley Adventure",
    destination: "Hunza, Gilgit-Baltistan",
    duration: "5 Days / 4 Nights",
    price: 45000,
    currency: "PKR",
    description:
      "Discover the beautiful landscapes, historic forts, and mountain views of Hunza.",
  },
  {
    id: "skardu-001",
    title: "Skardu & Shangrila Escape",
    destination: "Skardu, Gilgit-Baltistan",
    duration: "6 Days / 5 Nights",
    price: 55000,
    currency: "PKR",
    description:
      "Explore lakes, valleys, mountain scenery, and the culture of Baltistan.",
  },
  {
    id: "fairy-001",
    title: "Fairy Meadows Experience",
    destination: "Fairy Meadows, Gilgit-Baltistan",
    duration: "4 Days / 3 Nights",
    price: 38000,
    currency: "PKR",
    description:
      "Experience alpine meadows and spectacular views of Nanga Parbat.",
  },
];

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
  },
  {
    title: "Customized Tour Packages",
    description:
      "Choose travel experiences that suit your interests, schedule, and budget.",
  },
  {
    title: "Professional Tour Support",
    description:
      "Get assistance with tour planning, transport, accommodation, and travel arrangements.",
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

function HeroSection() {
  const navigate = useNavigate();
  const [destination, setDestination] = useState("");

  const handleSearch = (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    const query = destination.trim();
    navigate(
      query
        ? `/packages?search=${encodeURIComponent(query)}`
        : "/packages"
    );
  };

  return (
    <section className="relative overflow-hidden bg-linear-to-br from-blue-950 via-blue-900 to-teal-800">
      <div className="mx-auto grid max-w-7xl items-center gap-10 px-4 py-20 sm:px-6 lg:grid-cols-2 lg:px-8 lg:py-28">
        <div className="max-w-2xl">
          <span className="inline-flex rounded-full border border-white/20 bg-white/10 px-4 py-2 text-sm font-medium text-blue-100">
            Discover the beauty of Pakistan
          </span>

          <h1 className="mt-6 text-4xl font-bold leading-tight text-white sm:text-5xl lg:text-6xl">
            Your Journey to
            <span className="block text-teal-300">
              Extraordinary Places
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-base leading-7 text-blue-100 sm:text-lg">
            Explore breathtaking valleys, mountain landscapes, cultural
            heritage, and unforgettable travel experiences with TourFlow.
          </p>

          <div className="mt-8 flex flex-wrap gap-3">
            <Button
              onClick={() => navigate("/packages")}
              size="lg"
            >
              Explore Packages
            </Button>

            <Button
              variant="outline"
              size="lg"
              onClick={() => navigate("/packages")}
            >
              Plan Your Trip
            </Button>
          </div>
        </div>

        <div className="rounded-3xl border border-white/20 bg-white/10 p-6 shadow-2xl backdrop-blur-md sm:p-8">
          <h2 className="text-2xl font-semibold text-white">
            Find Your Next Adventure
          </h2>

          <p className="mt-2 text-sm text-blue-100">
            Search destinations and discover available tour packages.
          </p>

          <form onSubmit={handleSearch} className="mt-6 space-y-4">
            <label
              htmlFor="hero-destination"
              className="block text-sm font-medium text-white"
            >
              Where would you like to go?
            </label>

            <input
              id="hero-destination"
              type="search"
              value={destination}
              onChange={(event) => setDestination(event.target.value)}
              placeholder="Search Hunza, Skardu, Fairy Meadows..."
              className="w-full rounded-xl border border-white/20 bg-white px-4 py-3 text-sm text-slate-900 outline-none placeholder:text-slate-400 focus:ring-2 focus:ring-teal-400"
            />

            <Button type="submit" block>
              Search Packages
            </Button>
          </form>
        </div>
      </div>
    </section>
  );
}

function BenefitsSection() {
  return (
    <section className="bg-slate-50 px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Why travel with us
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Travel with Confidence
          </h2>
          <p className="mt-4 text-slate-600">
            Enjoy thoughtfully planned journeys with reliable local travel
            support.
          </p>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {benefits.map((benefit, index) => (
            <article
              key={benefit.title}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="flex size-11 items-center justify-center rounded-xl bg-blue-50 text-lg font-bold text-blue-700">
                0{index + 1}
              </div>
              <h3 className="mt-5 text-lg font-semibold text-slate-900">
                {benefit.title}
              </h3>
              <p className="mt-3 text-sm leading-6 text-slate-600">
                {benefit.description}
              </p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function TestimonialsSection() {
  return (
    <section className="px-4 py-16 sm:px-6 lg:px-8">
      <div className="mx-auto max-w-7xl">
        <div className="text-center">
          <p className="text-sm font-semibold uppercase tracking-wider text-teal-700">
            Travel stories
          </p>
          <h2 className="mt-3 text-3xl font-bold text-slate-900">
            Experiences Worth Remembering
          </h2>
        </div>

        <div className="mt-10 grid gap-6 md:grid-cols-3">
          {testimonials.map((testimonial) => (
            <article
              key={testimonial.name}
              className="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm"
            >
              <div className="text-2xl text-teal-600" aria-hidden="true">
                “
              </div>
              <p className="mt-2 leading-7 text-slate-600">
                {testimonial.message}
              </p>
              <div className="mt-6 border-t border-slate-100 pt-4">
                <h3 className="font-semibold text-slate-900">
                  {testimonial.name}
                </h3>
                <p className="mt-1 text-sm text-slate-500">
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

  const handleOpenPackage = (packageId: string) => {
    navigate(`/packages/${packageId}`);
  };

  const handleBookPackage = (packageId: string) => {
    navigate(`/packages/${packageId}`, {
      state: { openBooking: true },
    });
  };

  return (
    <>
      <Header activePath="/" />

      <main>
        <HeroSection />

        <section className="mx-auto max-w-7xl px-4 py-16 sm:px-6 lg:px-8">
          <FeaturedPackages
            packages={featuredPackages}
            title="Featured Tour Packages"
            description="Explore some of our popular travel experiences across Pakistan."
            viewAllHref="/packages"
            onOpen={handleOpenPackage}
            onBook={handleBookPackage}
          />
        </section>

        <section className="bg-slate-50 py-16">
          <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
            <DestinationStrip
              destinations={destinations}
              title="Explore Popular Destinations"
              description="Discover the remarkable destinations waiting for you."
              onSelect={(destination) =>
                navigate(
                  `/packages?destination=${encodeURIComponent(destination)}`
                )
              }
            />
          </div>
        </section>

        <BenefitsSection />
        <TestimonialsSection />
      </main>

      <Footer />
    </>
  );
}

export default HomePage;
