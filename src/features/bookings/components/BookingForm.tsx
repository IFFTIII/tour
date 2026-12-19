
import { useState, type FormEvent } from "react";

export interface BookingFormValues {
  fullName: string;
  email: string;
  phone: string;
  travellers: number;
  specialRequests: string;
  acceptedTerms: boolean;
}

interface BookingFormProps {
  onSubmit: (values: BookingFormValues) => void | Promise<void>;
  onValuesChange?: (values: BookingFormValues) => void;
  submitting?: boolean;
  initialValues?: Partial<BookingFormValues>;
}

const defaultValues: BookingFormValues = {
  fullName: "",
  email: "",
  phone: "",
  travellers: 1,
  specialRequests: "",
  acceptedTerms: false,
};

const inputClasses =
  "w-full min-w-0 rounded-xl border border-white/70 bg-white/40 px-4 py-3 text-sm text-slate-800 shadow-sm shadow-slate-900/5 backdrop-blur-xl outline-none transition-all duration-200 placeholder:text-slate-400 hover:bg-white/55 focus:border-blue-400/70 focus:bg-white/60 focus:ring-2 focus:ring-blue-400/15 dark:border-slate-600/70 dark:bg-slate-800/55 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:bg-slate-800/75 dark:focus:border-cyan-400/70 dark:focus:bg-slate-800/80 dark:focus:ring-cyan-400/15";

function BookingForm({
  onSubmit,
  onValuesChange,
  submitting = false,
  initialValues,
}: BookingFormProps) {
  const [values, setValues] = useState<BookingFormValues>({
    ...defaultValues,
    ...initialValues,
  });

  const [error, setError] = useState("");

  const updateField = <K extends keyof BookingFormValues>(
    field: K,
    value: BookingFormValues[K]
  ) => {
    setValues((current) => {
      const updated = { ...current, [field]: value };
      onValuesChange?.(updated);
      return updated;
    });

    setError("");
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (!values.acceptedTerms) {
      setError("Please accept the booking terms before continuing.");
      return;
    }

    if (values.travellers < 1 || !Number.isInteger(values.travellers)) {
      setError("Please enter a valid number of travellers.");
      return;
    }

    setError("");
    await onSubmit(values);
  };

  return (
    <form onSubmit={handleSubmit} className="space-y-6">
      <div className="border-b border-white/60 pb-4 dark:border-slate-700/70">
        <h2 className="text-xl font-bold text-slate-900 dark:text-slate-100">
          Booking Information
        </h2>

        <p className="mt-1 text-sm text-slate-500 dark:text-slate-400">
          Enter your details to submit a booking request.
        </p>
      </div>

      {/* Guest Name */}
      <div>
        <label
          htmlFor="booking-full-name"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Full Name <span className="text-red-600 dark:text-red-400">*</span>
        </label>

        <input
          id="booking-full-name"
          type="text"
          autoComplete="name"
          required
          maxLength={100}
          value={values.fullName}
          onChange={(event) =>
            updateField("fullName", event.target.value)
          }
          placeholder="Enter your full name"
          className={inputClasses}
        />
      </div>

      {/* Email and Phone */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div className="min-w-0">
          <label
            htmlFor="booking-email"
            className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Email Address <span className="text-red-600 dark:text-red-400">*</span>
          </label>

          <input
            id="booking-email"
            type="email"
            autoComplete="email"
            required
            maxLength={254}
            value={values.email}
            onChange={(event) =>
              updateField("email", event.target.value)
            }
            placeholder="you@example.com"
            className={inputClasses}
          />
        </div>

        <div className="min-w-0">
          <label
            htmlFor="booking-phone"
            className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
          >
            Phone Number <span className="text-red-600 dark:text-red-400">*</span>
          </label>

          <input
            id="booking-phone"
            type="tel"
            autoComplete="tel"
            required
            maxLength={30}
            value={values.phone}
            onChange={(event) =>
              updateField("phone", event.target.value)
            }
            placeholder="+92 300 1234567"
            className={inputClasses}
          />
        </div>
      </div>

      {/* Number of Travellers */}
      <div>
        <label
          htmlFor="booking-travellers"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Number of Travellers <span className="text-red-600 dark:text-red-400">*</span>
        </label>

        <input
          id="booking-travellers"
          type="number"
          min={1}
          max={50}
          step={1}
          required
          value={values.travellers}
          onChange={(event) =>
            updateField(
              "travellers",
              event.target.value === ""
                ? 1
                : Number(event.target.value)
            )
          }
          className={inputClasses}
        />

        <p className="mt-2 text-xs leading-5 text-slate-500 dark:text-slate-400">
          Maximum 50 travellers per booking request. Actual capacity is
          confirmed by the booking team.
        </p>
      </div>

      {/* Special Requests */}
      <div>
        <label
          htmlFor="booking-special-requests"
          className="mb-2 block text-sm font-medium text-slate-700 dark:text-slate-200"
        >
          Special Requests
          <span className="ml-1 font-normal text-slate-400 dark:text-slate-500">
            (Optional)
          </span>
        </label>

        <textarea
          id="booking-special-requests"
          rows={4}
          maxLength={1000}
          value={values.specialRequests}
          onChange={(event) =>
            updateField("specialRequests", event.target.value)
          }
          placeholder="Mention any special requirements or additional information..."
          className={`${inputClasses} resize-y`}
        />

        <p className="mt-2 text-right text-xs text-slate-400 dark:text-slate-500">
          {values.specialRequests.length}/1000
        </p>
      </div>

      {/* Terms */}
      <div className="flex items-start gap-3 rounded-xl border border-white/60 bg-white/25 p-4 backdrop-blur-xl dark:border-slate-700/70 dark:bg-slate-800/45">
        <input
          id="booking-terms"
          type="checkbox"
          checked={values.acceptedTerms}
          onChange={(event) =>
            updateField("acceptedTerms", event.target.checked)
          }
          className="mt-1 h-4 w-4 shrink-0 cursor-pointer rounded border-slate-300 bg-white/70 text-blue-600 accent-blue-600 focus:ring-2 focus:ring-blue-500/30 dark:border-slate-500 dark:bg-slate-700 dark:accent-cyan-500 dark:focus:ring-cyan-400/30"
        />

        <label
          htmlFor="booking-terms"
          className="cursor-pointer text-sm leading-6 text-slate-600 dark:text-slate-300"
        >
          I confirm that the information provided is correct and agree to
          the booking terms and conditions.
          <span className="text-red-600 dark:text-red-400"> *</span>
        </label>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-xl border border-red-200/70 bg-red-50/50 px-4 py-3 text-sm font-medium text-red-700 backdrop-blur-xl dark:border-red-900/60 dark:bg-red-950/40 dark:text-red-300"
        >
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center rounded-xl bg-linear-to-r from-blue-600 to-blue-700 px-5 py-3 font-semibold text-white shadow-md shadow-blue-900/15 transition-all duration-200 hover:-translate-y-0.5 hover:from-blue-700 hover:to-blue-800 hover:shadow-lg hover:shadow-blue-900/20 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 focus-visible:ring-offset-white disabled:cursor-not-allowed disabled:opacity-60 disabled:hover:translate-y-0 dark:from-cyan-700 dark:to-blue-800 dark:shadow-black/25 dark:hover:from-cyan-600 dark:hover:to-blue-700 dark:focus-visible:ring-offset-slate-900"
      >
        {submitting ? "Submitting Request..." : "Submit Booking Request"}
      </button>

      <p className="text-center text-xs leading-5 text-slate-500 dark:text-slate-400">
        Your booking will remain pending until reviewed and confirmed by
        our team. No online payment is collected at this stage.
      </p>
    </form>
  );
}

export default BookingForm;
