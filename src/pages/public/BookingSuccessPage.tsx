
import { useNavigate, useParams } from "react-router-dom";

import Header from "../../components/layout/Header";
import Footer from "../../components/layout/Footer";
import Button from "../../components/ui/Button";
import SuccessState from "../../components/feedback/SuccessState";

import BookingReference from "../../features/bookings/components/BookingReference";
import NextSteps from "../../features/bookings/components/NextSteps";

function BookingSuccessPage() {
  const navigate = useNavigate();
  const { reference } = useParams<{ reference: string }>();

  const bookingReference = reference
    ? decodeURIComponent(reference)
    : "Not available";

  return (
    <>
      <Header activePath="/packages" />

      <main className="flex min-h-[70vh] items-center justify-center bg-[#FAF9F5] px-4 py-12 sm:py-16">
        <div className="relative isolate w-full max-w-2xl overflow-hidden rounded-3xl border border-[#DCE2E3] bg-white p-6 shadow-lg shadow-[#14243D]/5 sm:p-10">
          <div
            aria-hidden="true"
            className="pointer-events-none absolute -right-16 -top-20 h-56 w-56 rounded-full bg-[#367F91]/10 blur-3xl"
          />

          <div
            aria-hidden="true"
            className="pointer-events-none absolute -bottom-20 -left-16 h-48 w-48 rounded-full bg-[#E9E5DB]/70 blur-3xl"
          />

          <div className="relative z-10">
            {/* Success heading */}
            <div className="rounded-2xl bg-[#14243D] p-6 text-white sm:p-7">
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#78B5C0]">
                TourFlow Reservations
              </p>

              <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
                Booking Submitted
              </h1>

              <p className="mt-2 text-sm leading-6 text-[#D6E0E7]">
                Your journey starts here. Thank you for choosing TourFlow.
              </p>
            </div>

            {/* Success message */}
            <div className="mt-7">
              <SuccessState
                title="Booking Request Submitted!"
                description="Thank you for choosing TourFlow. Your booking request has been received and is currently pending confirmation. Our team will review your request and contact you with the next steps."
              />
            </div>

            {/* Booking reference */}
            <div className="mt-8 rounded-2xl border border-[#B8D9DE] bg-[#EAF2F3] p-4 sm:p-5">
              <BookingReference
                reference={bookingReference}
                label="Your Booking Reference"
              />
            </div>

            {/* Next steps */}
            <div className="mt-6 rounded-2xl border border-[#DCE2E3] bg-[#FAF9F5] p-4 sm:p-5">
              <NextSteps />
            </div>

            {/* Navigation actions */}
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              <Button
                block
                onClick={() => navigate("/packages")}
              >
                Explore More Packages
              </Button>

              <Button
                block
                variant="outline"
                onClick={() => navigate("/")}
              >
                Back to Home
              </Button>
            </div>
          </div>
        </div>
      </main>

      <Footer />
    </>
  );
}

export default BookingSuccessPage;
