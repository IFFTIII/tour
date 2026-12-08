
import { useState } from "react";
import { useLocation, useNavigate, useParams } from "react-router-dom";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";

import ImageGallery, {
  type GalleryImage,
} from "../../features/packages/components/ImageGallery";
import PackageSummary, {
  type PackageSummaryData,
} from "../../features/packages/components/PackageSummary";
import Itinerary, {
  type ItineraryDay,
} from "../../features/packages/components/Itinerary";
import InclusionsList from "../../features/packages/components/InclusionsList";
import ExclusionsList from "../../features/packages/components/ExclusionsList";
import Availability, {
  type DepartureOption,
} from "../../features/packages/components/Availability";

import BookingPanel from "../../features/bookings/components/BookingPanel";
import useCreateBooking from "../../features/bookings/hooks/useCreateBooking";

const galleryImages: GalleryImage[] = [
  {
    id: "hunza-image-1",
    url: "https://images.unsplash.com/photo-1595658658481-d53d3f999875?w=1200",
    alt: "Mountain landscape in northern Pakistan",
  },
  {
    id: "hunza-image-2",
    url: "https://images.unsplash.com/photo-1519681393784-d120267933ba?w=1200",
    alt: "Snow-covered mountain peaks",
  },
  {
    id: "hunza-image-3",
    url: "https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200",
    alt: "Mountain valley scenery",
  },
];

const itineraryDays: ItineraryDay[] = [
  {
    id: "day-1",
    day: 1,
    title: "Arrival in Gilgit",
    description:
      "Arrive in Gilgit, meet your tour representative, and transfer to your hotel.",
    activities: ["Airport or bus station pickup", "Hotel check-in", "Local sightseeing"],
    overnight: "Gilgit",
  },
  {
    id: "day-2",
    day: 2,
    title: "Gilgit to Hunza",
    description:
      "Travel along the Karakoram Highway and enjoy the mountain scenery on your way to Hunza.",
    activities: ["Rakaposhi viewpoint", "Scenic photography", "Visit Karimabad"],
    overnight: "Hunza",
  },
  {
    id: "day-3",
    day: 3,
    title: "Explore Hunza Valley",
    description:
      "Discover the cultural heritage and beautiful landscapes of Hunza.",
    activities: ["Altit Fort", "Baltit Fort", "Eagle's Nest viewpoint"],
    overnight: "Hunza",
  },
  {
    id: "day-4",
    day: 4,
    title: "Attabad Lake and Passu",
    description:
      "Explore the turquoise waters of Attabad Lake and the iconic Passu landscape.",
    activities: ["Attabad Lake", "Boating opportunity", "Passu Cones viewpoint"],
    overnight: "Hunza",
  },
  {
    id: "day-5",
    day: 5,
    title: "Departure",
    description:
      "Enjoy breakfast and transfer for your onward journey.",
    activities: ["Breakfast", "Hotel checkout", "Departure transfer"],
  },
];

const inclusions = [
  "Accommodation on twin-sharing basis",
  "Private transport as per itinerary",
  "Professional local tour guide",
  "Daily breakfast",
  "All planned sightseeing",
];

const exclusions = [
  "Airfare and domestic flight tickets",
  "Lunch and dinner",
  "Personal expenses",
  "Travel insurance",
  "Activities not mentioned in the itinerary",
];

const departures: DepartureOption[] = [
  {
    id: "departure-2027-05-15",
    date: "2027-05-15",
    availableSeats: 10,
  },
  {
    id: "departure-2027-06-10",
    date: "2027-06-10",
    availableSeats: 8,
  },
  {
    id: "departure-2027-07-05",
    date: "2027-07-05",
    availableSeats: 12,
  },
];

function PackageDetailsPage() {
  const { packageId } = useParams<{ packageId: string }>();
  const navigate = useNavigate();
  const location = useLocation();

  const [selectedDepartureId, setSelectedDepartureId] = useState(
    departures[0].id
  );

  const [bookingExpanded, setBookingExpanded] = useState(
    Boolean(
      (location.state as { openBooking?: boolean } | null)?.openBooking
    )
  );

  const { createBooking, isCreating, error } = useCreateBooking();

  // Sample package data until the package API hook is connected.
  const tourPackage: PackageSummaryData = {
    id: packageId ?? "hunza-001",
    title: "Hunza Valley Adventure",
    destination: "Hunza, Gilgit-Baltistan",
    duration: "5 Days / 4 Nights",
    price: 45000,
    currency: "PKR",
    category: "Adventure Tour",
    groupSize: "2–12 People",
    description:
      "Discover the breathtaking beauty of Hunza Valley, explore historic forts, enjoy spectacular mountain views, and experience the hospitality and culture of northern Pakistan.",
    highlights: [
      "Explore the historic Baltit and Altit Forts",
      "Enjoy panoramic views from Eagle's Nest",
      "Visit Attabad Lake and Passu",
      "Experience the culture of Hunza Valley",
    ],
  };

  const selectedDeparture = departures.find(
    (departure) => departure.id === selectedDepartureId
  ) ?? departures[0];

  const handleBook = () => {
    setBookingExpanded(true);
  };

  const handleSubmitBooking = async (booking: {
    packageId: string;
    departureDate: string;
    fullName: string;
    email: string;
    phone: string;
    travellers: number;
    specialRequests?: string;
  }) => {
    try {
      const createdBooking = await createBooking({
        packageId: booking.packageId,
        departureDate: booking.departureDate,
        fullName: booking.fullName,
        email: booking.email,
        phone: booking.phone,
        travellers: booking.travellers,
        specialRequests: booking.specialRequests,
      });

      navigate(
        `/booking/success/${encodeURIComponent(createdBooking.reference)}`
      );
    } catch {
      // The mutation exposes its error through the hook.
      // Keep the form open so the visitor can retry.
    }
  };

  return (
    <>
      <Header activePath="/packages" />

      <main className="min-h-screen bg-slate-50">
        <div className="mx-auto max-w-7xl px-4 py-8 sm:px-6 lg:px-8">
          <button
            type="button"
            onClick={() => navigate("/packages")}
            className="mb-6 text-sm font-medium text-blue-700 hover:text-blue-900"
          >
            ← Back to Packages
          </button>

          <ImageGallery
            images={galleryImages}
            title={tourPackage.title}
          />

          <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_360px]">
            <div className="min-w-0 space-y-8">
              <PackageSummary
                package={tourPackage}
                onBook={handleBook}
              />

              <Itinerary
                days={itineraryDays}
                title="Tour Itinerary"
                initiallyExpanded
              />

              <div className="grid gap-6 md:grid-cols-2">
                <InclusionsList
                  items={inclusions}
                  title="What's Included"
                />

                <ExclusionsList
                  items={exclusions}
                  title="What's Not Included"
                />
              </div>

              <Availability
                departures={departures}
                selectedDepartureId={selectedDepartureId}
                onDepartureChange={setSelectedDepartureId}
                onBook={(departure) => {
                  setSelectedDepartureId(departure.id);
                  setBookingExpanded(true);
                }}
                loading={isCreating}
              />
            </div>

            <aside className="space-y-5">
              <div className="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm">
                <p className="text-sm text-slate-500">
                  Starting price per person
                </p>

                <p className="mt-2 text-3xl font-bold text-slate-900">
                  {tourPackage.currency}{" "}
                  {tourPackage.price.toLocaleString("en-PK")}
                </p>

                <p className="mt-2 text-sm text-slate-500">
                  {tourPackage.duration}
                </p>

                <button
                  type="button"
                  onClick={handleBook}
                  className="mt-5 w-full rounded-xl bg-blue-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-blue-700"
                >
                  Request Booking
                </button>
              </div>

              {bookingExpanded && (
                <div id="booking-panel">
                  <BookingPanel
                    packageId={tourPackage.id}
                    packageTitle={tourPackage.title}
                    departureDate={selectedDeparture.date}
                    pricePerPerson={tourPackage.price}
                    currency={tourPackage.currency}
                    submitting={isCreating}
                    onSubmit={handleSubmitBooking}
                  />

                  {error && (
                    <p className="mt-3 rounded-lg bg-red-50 p-3 text-sm text-red-700">
                      Unable to submit your booking. Please check your
                      connection and try again.
                    </p>
                  )}
                </div>
              )}
            </aside>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default PackageDetailsPage;
