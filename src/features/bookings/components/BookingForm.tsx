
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
    <form onSubmit={handleSubmit} className="space-y-5">
      <div>
        <h2 className="text-xl font-bold text-slate-900">
          Booking Information
        </h2>
        <p className="mt-1 text-sm text-slate-500">
          Enter your details to submit a booking request.
        </p>
      </div>

      {/* Guest Name */}
      <div>
        <label
          htmlFor="booking-full-name"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Full Name <span className="text-red-600">*</span>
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
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />
      </div>

      {/* Email and Phone */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
        <div>
          <label
            htmlFor="booking-email"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Email Address <span className="text-red-600">*</span>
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
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>

        <div>
          <label
            htmlFor="booking-phone"
            className="mb-2 block text-sm font-medium text-slate-700"
          >
            Phone Number <span className="text-red-600">*</span>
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
            className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
          />
        </div>
      </div>

      {/* Number of Travellers */}
      <div>
        <label
          htmlFor="booking-travellers"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Number of Travellers <span className="text-red-600">*</span>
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
          className="w-full rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <p className="mt-1 text-xs text-slate-500">
          Maximum 50 travellers per booking request. Actual capacity is
          confirmed by the booking team.
        </p>
      </div>

      {/* Special Requests */}
      <div>
        <label
          htmlFor="booking-special-requests"
          className="mb-2 block text-sm font-medium text-slate-700"
        >
          Special Requests
          <span className="ml-1 font-normal text-slate-400">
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
          className="w-full resize-y rounded-xl border border-slate-300 px-4 py-3 text-sm outline-none transition placeholder:text-slate-400 focus:border-blue-500 focus:ring-2 focus:ring-blue-100"
        />

        <p className="mt-1 text-right text-xs text-slate-400">
          {values.specialRequests.length}/1000
        </p>
      </div>

      {/* Terms */}
      <div className="flex items-start gap-3">
        <input
          id="booking-terms"
          type="checkbox"
          checked={values.acceptedTerms}
          onChange={(event) =>
            updateField("acceptedTerms", event.target.checked)
          }
          className="mt-1 h-4 w-4 rounded border-slate-300 text-blue-600 focus:ring-blue-500"
        />

        <label
          htmlFor="booking-terms"
          className="text-sm leading-6 text-slate-600"
        >
          I confirm that the information provided is correct and agree to
          the booking terms and conditions.
          <span className="text-red-600"> *</span>
        </label>
      </div>

      {error && (
        <p role="alert" className="text-sm font-medium text-red-600">
          {error}
        </p>
      )}

      <button
        type="submit"
        disabled={submitting}
        className="flex w-full items-center justify-center rounded-xl bg-blue-600 px-5 py-3 font-semibold text-white transition hover:bg-blue-700 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-blue-500 focus-visible:ring-offset-2 disabled:cursor-not-allowed disabled:opacity-60"
      >
        {submitting ? "Submitting Request..." : "Submit Booking Request"}
      </button>

      <p className="text-center text-xs leading-5 text-slate-500">
        Your booking will remain pending until reviewed and confirmed by
        our team. No online payment is collected at this stage.
      </p>
    </form>
  );
}

export default BookingForm;
