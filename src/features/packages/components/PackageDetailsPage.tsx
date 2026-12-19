
import { useState } from "react";
import { Link, useNavigate, useParams } from "react-router-dom";

import ImageGallery, {
  type GalleryImage,
} from "../../../features/packages/components/ImageGallery";

import PackageSummary, {
  type PackageSummaryData,
} from "../../../features/packages/components/PackageSummary";

import Itinerary, {
  type ItineraryDay,
} from "../../../features/packages/components/Itinerary";

import InclusionsList from "../../../features/packages/components/InclusionsList";
import ExclusionsList from "../../../features/packages/components/ExclusionsList";

import Availability, {
  type DepartureOption,
} from "../../../features/packages/components/Availability";

interface PackageDetailsData extends PackageSummaryData {
  category: string;
  groupSize: string;
  highlights: string[];
  images: GalleryImage[];
  itinerary: ItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  departures: DepartureOption[];
}

const samplePackage: PackageDetailsData = {
  id: "hunza-001",
  title: "Hunza Valley Adventure",
  destination: "Hunza, Gilgit-Baltistan",
  duration: "5 Days / 4 Nights",
  price: 45000,
  currency: "PKR",
  category: "Adventure Tour",
  groupSize: "2–12 People",
  description:
    "Discover the breathtaking landscapes of Hunza Valley. Experience its mountain scenery, historic forts, traditional culture, and beautiful lakes on a memorable journey through Gilgit-Baltistan.",

  highlights: [
    "Explore the historic Baltit Fort",
    "Visit Altit Fort and Altit Village",
    "Enjoy the beautiful scenery of Attabad Lake",
    "Experience the iconic Passu Cones",
    "Discover local culture and traditional cuisine",
  ],

  images: [
    {
      id: "hunza-image-1",
      url: "/images/hunza-valley.jpg",
      alt: "Mountain scenery in Hunza Valley",
    },
    {
      id: "hunza-image-2",
      url: "/images/attabad-lake.jpg",
      alt: "Attabad Lake in Hunza",
    },
    {
      id: "hunza-image-3",
      url: "/images/passu-cones.jpg",
      alt: "Passu Cones mountain peaks",
    },
  ],

  itinerary: [
    {
      id: "day-1",
      day: 1,
      title: "Arrival in Gilgit",
      description:
        "Arrive in Gilgit and transfer to your hotel. Depending on arrival time, explore the local bazaar and enjoy the surrounding mountain scenery.",
      activities: [
        "Airport pickup",
        "Hotel check-in",
        "Explore Gilgit Bazaar",
      ],
      overnight: "Gilgit",
    },
    {
      id: "day-2",
      day: 2,
      title: "Gilgit → Hunza → Karimabad",
      description:
        "Travel towards Hunza along the Karakoram Highway. Enjoy scenic stops and explore the historic heritage of Karimabad.",
      activities: [
        "Rakaposhi viewpoint",
        "Visit Baltit Fort",
        "Explore Karimabad Bazaar",
      ],
      overnight: "Karimabad, Hunza",
    },
    {
      id: "day-3",
      day: 3,
      title: "Karimabad → Attabad Lake → Passu",
      description:
        "Discover the turquoise waters of Attabad Lake and continue towards the beautiful mountain landscapes of Passu.",
      activities: [
        "Visit Attabad Lake",
        "Boating opportunity",
        "Photography at Passu Cones",
      ],
      overnight: "Hunza",
    },
    {
      id: "day-4",
      day: 4,
      title: "Explore Upper Hunza",
      description:
        "Spend the day exploring the villages and natural attractions of Upper Hunza before returning towards Karimabad.",
      activities: [
        "Visit Hussaini Suspension Bridge",
        "Explore Passu village",
        "Enjoy mountain photography",
      ],
      overnight: "Karimabad, Hunza",
    },
    {
      id: "day-5",
      day: 5,
      title: "Hunza → Gilgit Departure",
      description:
        "After breakfast, travel back to Gilgit for your onward journey.",
      activities: [
        "Breakfast at the hotel",
        "Transfer to Gilgit",
        "Departure",
      ],
      overnight: "End of tour",
    },
  ],

  inclusions: [
    "Hotel accommodation on a twin-sharing basis",
    "Private transport throughout the tour",
    "Professional local tour guide",
    "Daily breakfast",
    "All toll taxes and parking charges",
  ],

  exclusions: [
    "Domestic and international airfare",
    "Lunch and dinner",
    "Personal expenses and shopping",
    "Travel insurance",
    "Optional activities and entrance fees unless specified",
  ],

  departures: [
    {
      id: "departure-1",
      date: "2027-04-10",
      availableSeats: 8,
    },
    {
      id: "departure-2",
      date: "2027-04-20",
      availableSeats: 4,
    },
    {
      id: "departure-3",
      date: "2027-05-05",
      availableSeats: 0,
    },
  ],
};

function PackageDetailsPage() {
  const { packageId } = useParams<{ packageId: string }>();
  const navigate = useNavigate();

  const [selectedDepartureId, setSelectedDepartureId] = useState(
    samplePackage.departures.find(
      (departure) => departure.availableSeats > 0
    )?.id ?? ""
  );

  const [bookingMessage, setBookingMessage] = useState("");

  // Temporary sample-data lookup.
  // Replace this with an API request when the package service is ready.
  const tourPackage =
    packageId === samplePackage.id ? samplePackage : null;

  if (!tourPackage) {
    return (
      <main className="relative flex min-h-[70vh] items-center justify-center overflow-hidden bg-linear-to-br from-slate-100 via-blue-50/70 to-indigo-50/50 px-4 py-20">
        <div className="pointer-events-none absolute -right-20 -top-20 h-72 w-72 rounded-full bg-blue-400/10 blur-3xl" />

        <div className="relative w-full max-w-3xl rounded-2xl border border-white/70 bg-white/45 p-8 text-center shadow-xl shadow-slate-900/5 backdrop-blur-2xl sm:p-12">
          <div className="mx-auto flex h-16 w-16 items-center justify-center rounded-2xl border border-blue-400/20 bg-blue-400/10">
            <svg
              className="h-8 w-8 text-blue-600"
              viewBox="0 0 24 24"
              fill="none"
              stroke="currentColor"
              strokeWidth="1.7"
              aria-hidden="true"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                d="M9.5 9.5a3 3 0 0 1 5.7 1.2c0 2-3.2 2.3-3.2 4.3m0 3h.01M12 2.75a9.25 9.25 0 1 0 0 18.5 9.25 9.25 0 0 0 0-18.5Z"
              />
            </svg>
          </div>

          <h1 className="mt-5 text-2xl font-bold text-slate-900">
            Tour Package Not Found
          </h1>

          <p className="mt-3 text-sm leading-6 text-slate-500">
            This package may have been removed or is no longer available.
          </p>

          <Link
            to="/packages"
            className="mt-6 inline-flex items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-blue-700 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-blue-600/20 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-xl"
          >
            Browse Tour Packages
          </Link>
        </div>
      </main>
    );
  }

  const handleBooking = (departure: DepartureOption) => {
    setBookingMessage(
      `You selected ${departure.date}. The booking form will be connected here in the next integration step.`
    );
  };

  return (
    <main className="relative min-h-screen overflow-hidden bg-linear-to-br from-slate-100 via-blue-50/60 to-indigo-50/40">
      <div className="pointer-events-none absolute -left-32 top-40 h-96 w-96 rounded-full bg-blue-400/10 blur-3xl" />
      <div className="pointer-events-none absolute -right-32 top-175 h-96 w-96 rounded-full bg-indigo-400/10 blur-3xl" />

      {/* Breadcrumb */}
      <div className="relative z-10 mx-auto max-w-7xl px-4 pt-6 sm:px-6 lg:px-8">
        <nav
          aria-label="Breadcrumb"
          className="flex flex-wrap items-center gap-2 rounded-xl border border-white/60 bg-white/30 px-4 py-3 text-sm text-slate-500 shadow-sm shadow-slate-900/5 backdrop-blur-xl"
        >
          <Link
            to="/"
            className="font-medium transition-colors hover:text-blue-600"
          >
            Home
          </Link>

          <span aria-hidden="true" className="text-slate-300">
            /
          </span>

          <Link
            to="/packages"
            className="font-medium transition-colors hover:text-blue-600"
          >
            Packages
          </Link>

          <span aria-hidden="true" className="text-slate-300">
            /
          </span>

          <span className="min-w-0 wrap-break-words font-semibold text-slate-800">
            {tourPackage.title}
          </span>
        </nav>
      </div>

      <div className="relative z-10 mx-auto max-w-7xl px-4 py-6 sm:px-6 lg:px-8">
        {/* Gallery */}
        <ImageGallery
          images={tourPackage.images}
          title={`${tourPackage.title} gallery`}
        />

        {/* Main Content */}
        <div className="mt-8 grid min-w-0 grid-cols-1 items-start gap-8 lg:grid-cols-3">
          <div className="min-w-0 space-y-8 lg:col-span-2">
            <PackageSummary
              package={tourPackage}
              onBook={() => {
                document
                  .getElementById("package-availability")
                  ?.scrollIntoView({ behavior: "smooth" });
              }}
            />

            <Itinerary days={tourPackage.itinerary} />

            <div className="grid min-w-0 grid-cols-1 gap-6 md:grid-cols-2">
              <InclusionsList items={tourPackage.inclusions} />
              <ExclusionsList items={tourPackage.exclusions} />
            </div>
          </div>

          {/* Booking / Availability Sidebar */}
          <aside
            id="package-availability"
            className="min-w-0 space-y-4 lg:sticky lg:top-6"
          >
            <Availability
              departures={tourPackage.departures}
              selectedDepartureId={selectedDepartureId}
              onDepartureChange={setSelectedDepartureId}
              onBook={handleBooking}
            />

            {bookingMessage && (
              <div
                className="relative overflow-hidden rounded-xl border border-blue-300/30 bg-blue-50/50 p-4 text-sm leading-6 text-blue-800 shadow-sm shadow-blue-900/5 backdrop-blur-xl"
                role="status"
              >
                <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-400/10 blur-2xl" />

                <p className="relative z-10">
                  {bookingMessage}
                </p>
              </div>
            )}

            <div className="relative overflow-hidden rounded-2xl border border-white/70 bg-white/45 p-5 shadow-lg shadow-slate-900/5 backdrop-blur-2xl transition-all duration-300 hover:bg-white/55 hover:shadow-xl hover:shadow-slate-900/10">
              <div className="pointer-events-none absolute -right-8 -top-8 h-24 w-24 rounded-full bg-blue-400/10 blur-3xl" />

              <div className="relative z-10">
                <div className="flex items-center gap-3">
                  <span className="flex h-10 w-10 items-center justify-center rounded-xl border border-blue-400/20 bg-blue-400/10">
                    <svg
                      className="h-5 w-5 text-blue-600"
                      viewBox="0 0 24 24"
                      fill="none"
                      stroke="currentColor"
                      strokeWidth="1.7"
                      aria-hidden="true"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        d="M21 10c0 7-9 12-9 12S3 17 3 10a9 9 0 1 1 18 0Z"
                      />
                      <circle cx="12" cy="10" r="3" />
                    </svg>
                  </span>

                  <p className="text-sm font-bold text-slate-900">
                    Need assistance?
                  </p>
                </div>

                <p className="mt-3 text-sm leading-6 text-slate-500">
                  Contact our team for customized tour arrangements and
                  departure information.
                </p>

                <button
                  type="button"
                  onClick={() => navigate("/packages")}
                  className="mt-4 inline-flex items-center gap-2 text-sm font-semibold text-blue-700 transition-colors hover:text-blue-800"
                >
                  Explore more packages

                  <svg
                    className="h-4 w-4 transition-transform duration-200"
                    viewBox="0 0 24 24"
                    fill="none"
                    stroke="currentColor"
                    strokeWidth="2"
                    aria-hidden="true"
                  >
                    <path
                      strokeLinecap="round"
                      strokeLinejoin="round"
                      d="M5 12h14m-6-6 6 6-6 6"
                    />
                  </svg>
                </button>
              </div>
            </div>
          </aside>
        </div>
      </div>
    </main>
  );
}

export default PackageDetailsPage;
