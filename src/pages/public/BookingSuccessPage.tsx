import { useNavigate, useParams } from "react-router-dom";
import {
  ArrowRight,
  CheckCircle2,
  ClipboardCheck,
  ShieldCheck,
} from "lucide-react";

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

      <main className="relative isolate flex min-h-[75vh] items-center justify-center overflow-hidden bg-[#F4F7F7] px-4 py-12 transition-colors duration-300 dark:bg-[#0B1422] sm:py-16">
        <div
          aria-hidden="true"
          className="pointer-events-none absolute -left-24 top-10 h-80 w-80 rounded-full bg-[#367F91]/10 blur-3xl dark:bg-[#367F91]/15"
        />

        <div
          aria-hidden="true"
          className="pointer-events-none absolute -right-24 bottom-0 h-80 w-80 rounded-full bg-[#78B5C0]/15 blur-3xl dark:bg-[#78B5C0]/10"
        />

        <div className="relative w-full max-w-2xl overflow-hidden rounded-3xl border border-white/80 bg-white/90 p-5 shadow-2xl shadow-[#14243D]/10 backdrop-blur-xl transition-colors duration-300 dark:border-slate-700/70 dark:bg-slate-900/85 dark:shadow-black/30 sm:p-10">
          <div className="rounded-2xl bg-[#14243D] p-6 text-white dark:bg-[#172B46] sm:p-8">
            <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-white/15 bg-white/10 text-[#78B5C0]">
              <CheckCircle2 size={30} />
            </div>

            <p className="mt-6 text-xs font-bold uppercase tracking-[0.2em] text-[#78B5C0]">
              TourFlow Reservations
            </p>

            <h1 className="mt-3 text-2xl font-bold tracking-tight text-white sm:text-3xl">
              Booking Submitted
            </h1>

            <p className="mt-3 text-sm leading-7 text-[#D6E0E7]">
              Your journey starts here. Thank you for choosing TourFlow.
            </p>
          </div>

          <div className="mt-8">
            <SuccessState
              title="Booking Request Submitted!"
              description="Thank you for choosing TourFlow. Your booking request has been received and is currently pending confirmation. Our team will review your request and contact you with the next steps."
            />
          </div>

          <div className="mt-8 rounded-2xl border border-[#B8D9DE] bg-[#EAF2F3] p-5 transition-colors duration-300 dark:border-[#367F91]/40 dark:bg-[#367F91]/15 sm:p-6">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#14243D] dark:text-slate-100">
              <ClipboardCheck
                size={19}
                className="text-[#367F91] dark:text-[#8BCBD5]"
              />
              Your Booking Reference
            </div>

            <BookingReference
              reference={bookingReference}
              label="Keep this reference for future communication"
            />
          </div>

          <div className="mt-6 rounded-2xl border border-[#E4EBEC] bg-[#F7F9F9] p-5 transition-colors duration-300 dark:border-slate-700 dark:bg-slate-800/70 sm:p-6">
            <div className="mb-4 flex items-center gap-2 text-sm font-bold text-[#14243D] dark:text-slate-100">
              <ShieldCheck
                size={19}
                className="text-[#367F91] dark:text-[#8BCBD5]"
              />
              What Happens Next?
            </div>

            <NextSteps />
          </div>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <Button block onClick={() => navigate("/packages")}>
              Explore More Packages
              <ArrowRight className="ml-2 size-4" />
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