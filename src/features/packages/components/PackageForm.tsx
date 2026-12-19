
import { useEffect, useState, type FormEvent } from "react";

import Button from "../../../components/ui/Button";
import TextInput from "../../../components/ui/TextInput";
import Textarea from "../../../components/ui/Textarea";
import Select from "../../../components/ui/Select";

import ImageUploader from "./ImageUploader";
import ItineraryEditor from "./ItineraryEditor";
import InclusionsEditor from "./InclusionsEditor";
import ExclusionsEditor from "./ExclusionsEditor";

import type { PackageFormValues } from "../types/package.types";

export type { PackageFormValues };

interface PackageFormProps {
  initialValues?: Partial<PackageFormValues>;
  onSubmit: (values: PackageFormValues) => void | Promise<void>;
  loading?: boolean;
}

const defaultValues: PackageFormValues = {
  name: "",
  destination: "",
  shortSummary: "",
  description: "",
  price: 0,
  currency: "PKR",
  departureDate: "",
  endDate: "",
  capacity: 10,
  image: null,
  itinerary: [],
  inclusions: [],
  exclusions: [],
  isActive: true,
};

function PackageForm({
  initialValues,
  onSubmit,
  loading = false,
}: PackageFormProps) {
  const [formValues, setFormValues] = useState<PackageFormValues>({
    ...defaultValues,
    ...initialValues,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});

  useEffect(() => {
    setFormValues({
      ...defaultValues,
      ...initialValues,
      itinerary: initialValues?.itinerary ?? [],
      inclusions: initialValues?.inclusions ?? [],
      exclusions: initialValues?.exclusions ?? [],
    });

    setErrors({});
  }, [initialValues]);

  const updateField = <K extends keyof PackageFormValues>(
    field: K,
    value: PackageFormValues[K]
  ) => {
    setFormValues((previous) => ({
      ...previous,
      [field]: value,
    }));

    setErrors((previous) => ({
      ...previous,
      [field]: "",
    }));
  };

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Basic information
    const name = formValues.name.trim();
    const destination = formValues.destination.trim();
    const shortSummary = formValues.shortSummary.trim();
    const description = formValues.description.trim();

    if (name.length < 3 || name.length > 150) {
      newErrors.name =
        "Package name must contain between 3 and 150 characters.";
    }

    if (destination.length < 2 || destination.length > 150) {
      newErrors.destination =
        "Destination must contain between 2 and 150 characters.";
    }

    if (shortSummary.length < 10 || shortSummary.length > 300) {
      newErrors.shortSummary =
        "Summary must contain between 10 and 300 characters.";
    }

    if (description.length < 20 || description.length > 10000) {
      newErrors.description =
        "Description must contain between 20 and 10,000 characters.";
    }

    // Pricing
    if (
      !Number.isFinite(formValues.price) ||
      formValues.price < 0
    ) {
      newErrors.price = "Enter a valid package price.";
    }

    // Dates
    if (!formValues.departureDate) {
      newErrors.departureDate = "Departure date is required.";
    }

    if (!formValues.endDate) {
      newErrors.endDate = "End date is required.";
    }

    if (
      formValues.departureDate &&
      formValues.endDate &&
      new Date(formValues.endDate).getTime() <
        new Date(formValues.departureDate).getTime()
    ) {
      newErrors.endDate =
        "End date cannot be before departure date.";
    }

    // Capacity
    if (
      !Number.isInteger(formValues.capacity) ||
      formValues.capacity < 1
    ) {
      newErrors.capacity =
        "Capacity must be a positive whole number.";
    }

    // Itinerary
    formValues.itinerary.forEach((item, index) => {
      if (item.title.trim().length < 2) {
        newErrors.itinerary =
          `Day ${index + 1}: Title must contain at least 2 characters.`;
      } else if (item.description.trim().length < 5) {
        newErrors.itinerary =
          `Day ${index + 1}: Description must contain at least 5 characters.`;
      }
    });

    // Inclusions
    if (formValues.inclusions.some((item) => !item.trim())) {
      newErrors.inclusions =
        "Complete or remove empty inclusion items.";
    }

    // Exclusions
    if (formValues.exclusions.some((item) => !item.trim())) {
      newErrors.exclusions =
        "Complete or remove empty exclusion items.";
    }

    // Image URL
    if (formValues.image instanceof File) {
      newErrors.image =
        "Image file uploads are not supported. Please use an image URL.";
    } else if (
      typeof formValues.image === "string" &&
      formValues.image.trim()
    ) {
      try {
        const imageUrl = new URL(formValues.image.trim());

        if (
          imageUrl.protocol !== "http:" &&
          imageUrl.protocol !== "https:"
        ) {
          newErrors.image =
            "Image must be a valid HTTP or HTTPS URL.";
        }
      } catch {
        newErrors.image = "Please enter a valid image URL.";
      }
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (
    event: FormEvent<HTMLFormElement>
  ) => {
    event.preventDefault();

    if (loading || !validateForm()) {
      return;
    }

    const cleanedValues: PackageFormValues = {
      ...formValues,

      name: formValues.name.trim(),
      destination: formValues.destination.trim(),
      shortSummary: formValues.shortSummary.trim(),
      description: formValues.description.trim(),

      price: Number(formValues.price),
      capacity: Number(formValues.capacity),

      image:
        typeof formValues.image === "string" &&
        formValues.image.trim()
          ? formValues.image.trim()
          : null,

      itinerary: formValues.itinerary.map((item, index) => ({
        day: index + 1,
        title: item.title.trim(),
        description: item.description.trim(),
      })),

      inclusions: formValues.inclusions
        .map((item) => item.trim())
        .filter(Boolean),

      exclusions: formValues.exclusions
        .map((item) => item.trim())
        .filter(Boolean),
    };

    await onSubmit(cleanedValues);
  };

  const currencyOptions = [
    { label: "PKR - Pakistani Rupee", value: "PKR" },
    { label: "USD - US Dollar", value: "USD" },
    { label: "EUR - Euro", value: "EUR" },
  ];

  const sectionClass =
    "relative space-y-5 overflow-hidden rounded-2xl border border-white/70 bg-white/35 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/65 dark:shadow-black/15 sm:p-6";

  const sectionGlow =
    "pointer-events-none absolute -right-10 -top-12 h-32 w-32 rounded-full bg-[#78B5C0]/15 blur-3xl";

  const sectionHeading =
    "text-base font-bold text-[#14243D] dark:text-slate-100";

  const sectionDescription =
    "mt-1 text-xs leading-5 text-[#53616A] dark:text-slate-400";

  const validationMessageClass =
    "rounded-xl border border-red-300/40 bg-red-50/60 px-3 py-2 text-sm text-red-700 backdrop-blur-xl dark:border-red-400/20 dark:bg-red-950/30 dark:text-red-300";

  return (
    <form
      onSubmit={handleSubmit}
      className="space-y-6"
      noValidate
    >
      {/* Basic Information */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Basic Information
          </h2>

          <p className={sectionDescription}>
            Provide the essential details and description of your tour package.
          </p>
        </div>

        <div className="relative z-10 space-y-4">
          <TextInput
            label="Package Name"
            value={formValues.name}
            onChange={(value) => updateField("name", value)}
            error={errors.name}
            required
            disabled={loading}
            placeholder="Example: Hunza Valley Explorer"
          />

          <TextInput
            label="Destination"
            value={formValues.destination}
            onChange={(value) => updateField("destination", value)}
            error={errors.destination}
            required
            disabled={loading}
            placeholder="Example: Hunza, Gilgit-Baltistan"
          />

          <Textarea
            label="Short Summary"
            value={formValues.shortSummary}
            onChange={(value) =>
              updateField("shortSummary", value)
            }
            error={errors.shortSummary}
            required
            placeholder="Write a short introduction to this package"
            rows={3}
            disabled={loading}
          />

          <Textarea
            label="Package Description"
            value={formValues.description}
            onChange={(value) =>
              updateField("description", value)
            }
            error={errors.description}
            required
            placeholder="Describe the tour package..."
            rows={6}
            disabled={loading}
          />
        </div>
      </section>

      {/* Pricing and Capacity */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Pricing and Capacity
          </h2>

          <p className={sectionDescription}>
            Set the package price, travel dates, and maximum group size.
          </p>
        </div>

        <div className="relative z-10 grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextInput
            label="Package Price"
            type="number"
            value={String(formValues.price)}
            onChange={(value) =>
              updateField(
                "price",
                value === "" ? 0 : Number(value)
              )
            }
            error={errors.price}
            required
            disabled={loading}
            placeholder="Enter price"
          />

          <Select
            label="Currency"
            value={formValues.currency}
            options={currencyOptions}
            onChange={(value) =>
              updateField(
                "currency",
                value as PackageFormValues["currency"]
              )
            }
            disabled={loading}
          />

          <TextInput
            label="Departure Date"
            type="date"
            value={formValues.departureDate}
            onChange={(value) =>
              updateField("departureDate", value)
            }
            error={errors.departureDate}
            required
            disabled={loading}
          />

          <TextInput
            label="End Date"
            type="date"
            value={formValues.endDate}
            onChange={(value) =>
              updateField("endDate", value)
            }
            error={errors.endDate}
            required
            disabled={loading}
          />

          <TextInput
            label="Total Capacity"
            type="number"
            value={String(formValues.capacity)}
            onChange={(value) =>
              updateField(
                "capacity",
                value === "" ? 0 : Number(value)
              )
            }
            error={errors.capacity}
            required
            disabled={loading}
            placeholder="Maximum travellers"
          />
        </div>
      </section>

      {/* Package Image */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Package Image
          </h2>

          <p className={sectionDescription}>
            Add a publicly accessible image to represent this package.
          </p>
        </div>

        <div className="relative z-10 space-y-3">
          <ImageUploader
            value={formValues.image}
            onChange={(value) => updateField("image", value)}
            disabled={loading}
            error={errors.image}
          />

          <p className="rounded-xl border border-[#367F91]/20 bg-white/35 px-3 py-2 text-xs leading-5 text-[#53616A] backdrop-blur-xl dark:border-[#78B5C0]/20 dark:bg-white/5 dark:text-slate-400">
            Enter a publicly accessible HTTP or HTTPS image URL.
            Direct image file uploads are not currently supported.
          </p>
        </div>
      </section>

      {/* Itinerary */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Tour Itinerary
          </h2>

          <p className={sectionDescription}>
            Organize the daily schedule and activities for your tour.
          </p>
        </div>

        <div className="relative z-10">
          <ItineraryEditor
            value={formValues.itinerary}
            onChange={(value) =>
              updateField("itinerary", value)
            }
            disabled={loading}
            error={errors.itinerary}
          />
        </div>
      </section>

      {/* Inclusions */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Package Inclusions
          </h2>

          <p className={sectionDescription}>
            Specify the services and benefits included in the package price.
          </p>
        </div>

        <div className="relative z-10 space-y-3">
          <InclusionsEditor
            value={formValues.inclusions}
            onChange={(value) =>
              updateField("inclusions", value)
            }
          />

          {errors.inclusions && (
            <p
              role="alert"
              className={validationMessageClass}
            >
              {errors.inclusions}
            </p>
          )}
        </div>
      </section>

      {/* Exclusions */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Package Exclusions
          </h2>

          <p className={sectionDescription}>
            Clearly identify expenses and services not covered by the package.
          </p>
        </div>

        <div className="relative z-10 space-y-3">
          <ExclusionsEditor
            value={formValues.exclusions}
            onChange={(value) =>
              updateField("exclusions", value)
            }
          />

          {errors.exclusions && (
            <p
              role="alert"
              className={validationMessageClass}
            >
              {errors.exclusions}
            </p>
          )}
        </div>
      </section>

      {/* Package Status */}
      <section className={sectionClass}>
        <div className={sectionGlow} />

        <div className="relative z-10">
          <h2 className={sectionHeading}>
            Package Status
          </h2>

          <p className={sectionDescription}>
            Control whether this package is available to customers.
          </p>
        </div>

        <label className="relative z-10 flex cursor-pointer items-center gap-3 rounded-xl border border-white/70 bg-white/35 p-4 transition-colors hover:bg-white/55 dark:border-white/10 dark:bg-white/5 dark:hover:bg-white/10">
          <input
            type="checkbox"
            checked={formValues.isActive}
            onChange={(event) =>
              updateField("isActive", event.target.checked)
            }
            disabled={loading}
            className="h-4 w-4 shrink-0 rounded border-slate-300 accent-[#367F91] focus:ring-2 focus:ring-[#367F91]/20 disabled:cursor-not-allowed dark:border-slate-600 dark:accent-[#78B5C0]"
          />

          <span className="min-w-0">
            <span className="block text-sm font-semibold text-[#14243D] dark:text-slate-100">
              Make this package active
            </span>

            <span className="mt-0.5 block text-xs text-[#53616A] dark:text-slate-400">
              Active packages can be displayed to customers.
            </span>
          </span>
        </label>
      </section>

      {/* Submit */}
      <div className="flex flex-col-reverse gap-4 rounded-2xl border border-white/70 bg-white/40 p-5 shadow-lg shadow-[#14243D]/5 backdrop-blur-2xl dark:border-white/10 dark:bg-[#172B3C]/65 dark:shadow-black/15 sm:flex-row sm:items-center sm:justify-between sm:px-6">
        <p className="text-xs leading-5 text-[#53616A] dark:text-slate-400">
          Review all package information before saving.
        </p>

        <Button
          type="submit"
          loading={loading}
          disabled={loading}
        >
          {loading ? "Saving Package..." : "Save Package"}
        </Button>
      </div>
    </form>
  );
}

export default PackageForm;
