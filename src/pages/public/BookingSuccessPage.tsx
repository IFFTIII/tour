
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

      <main className="flex min-h-[70vh] items-center justify-center bg-slate-50 px-4 py-16">
        <div className="w-full max-w-2xl rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-10">
          <SuccessState
            title="Booking Request Submitted!"
            description="Thank you for choosing TourFlow. Your booking request has been received and is currently pending confirmation. Our team will review your request and contact you with the next steps."
          />

          <div className="mt-8">
            <BookingReference
              reference={bookingReference}
              label="Your Booking Reference"
            />
          </div>

          <div className="mt-8">
            <NextSteps />
          </div>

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
      </main>

      <Footer />
    </>
  );
}

export default BookingSuccessPage;
