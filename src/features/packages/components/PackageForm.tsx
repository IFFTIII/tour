
import { useEffect, useState, type FormEvent } from "react";

import Button from "../../../components/ui/Button";
import TextInput from "../../../components/ui/TextInput";
import Textarea from "../../../components/ui/Textarea";
import Select from "../../../components/ui/Select";

import ImageUploader from "./ImageUploader";
import ItineraryEditor from "./ItineraryEditor";
import InclusionsEditor from "./InclusionsEditor";
import ExclusionsEditor from "./ExclusionsEditor";

import type {
  PackageFormValues,
  PackageImageValue,
} from "../types/package.types";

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
  itinerary: [""],
  inclusions: [""],
  exclusions: [""],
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

  // Update form values when editing data is loaded.
  useEffect(() => {
    setFormValues({
      ...defaultValues,
      ...initialValues,
    });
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

    if (formValues.name.trim().length < 3) {
      newErrors.name = "Package name must be at least 3 characters.";
    }

    if (!formValues.destination.trim()) {
      newErrors.destination = "Destination is required.";
    }

    if (formValues.shortSummary.trim().length < 10) {
      newErrors.shortSummary = "Summary must be at least 10 characters.";
    }

    if (formValues.description.trim().length < 20) {
      newErrors.description = "Description must be at least 20 characters.";
    }

    if (!Number.isFinite(formValues.price) || formValues.price <= 0) {
      newErrors.price = "Enter a valid package price.";
    }

    if (!formValues.departureDate) {
      newErrors.departureDate = "Departure date is required.";
    }

    if (!formValues.endDate) {
      newErrors.endDate = "End date is required.";
    } else if (
      formValues.departureDate &&
      new Date(formValues.endDate) < new Date(formValues.departureDate)
    ) {
      newErrors.endDate = "End date cannot be before departure date.";
    }

    if (
      !Number.isInteger(formValues.capacity) ||
      formValues.capacity < 1
    ) {
      newErrors.capacity = "Capacity must be at least 1.";
    }

    if (
      formValues.itinerary.length === 0 ||
      formValues.itinerary.some((item) => !item.trim())
    ) {
      newErrors.itinerary = "Complete or remove empty itinerary items.";
    }

    if (
      formValues.inclusions.some((item) => !item.trim())
    ) {
      newErrors.inclusions = "Complete or remove empty inclusion items.";
    }

    if (
      formValues.exclusions.some((item) => !item.trim())
    ) {
      newErrors.exclusions = "Complete or remove empty exclusion items.";
    }

    setErrors(newErrors);

    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    if (loading || !validateForm()) {
      return;
    }

    await onSubmit({
      ...formValues,
      name: formValues.name.trim(),
      destination: formValues.destination.trim(),
      shortSummary: formValues.shortSummary.trim(),
      description: formValues.description.trim(),
      itinerary: formValues.itinerary.map((item) => item.trim()),
      inclusions: formValues.inclusions.map((item) => item.trim()),
      exclusions: formValues.exclusions.map((item) => item.trim()),
    });
  };

  const currencyOptions = [
    { label: "PKR - Pakistani Rupee", value: "PKR" },
    { label: "USD - US Dollar", value: "USD" },
    { label: "EUR - Euro", value: "EUR" },
  ];

  return (
    <form onSubmit={handleSubmit} className="space-y-8">

      {/* Basic Information */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Basic Information
        </h2>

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
          onChange={(value) => updateField("shortSummary", value)}
          error={errors.shortSummary}
          required
          placeholder="Write a short introduction to this package"
          rows={3}
          disabled={loading}
        />

        <Textarea
          label="Package Description"
          value={formValues.description}
          onChange={(value) => updateField("description", value)}
          error={errors.description}
          required
          placeholder="Describe the tour package..."
          rows={6}
          disabled={loading}
        />
      </section>

      {/* Pricing and Capacity */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Pricing and Capacity
        </h2>

        <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
          <TextInput
            label="Package Price"
            type="number"
            value={String(formValues.price)}
            onChange={(value) =>
              updateField("price", value === "" ? 0 : Number(value))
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
            onChange={(value) => updateField("departureDate", value)}
            error={errors.departureDate}
            required
            disabled={loading}
          />

          <TextInput
            label="End Date"
            type="date"
            value={formValues.endDate}
            onChange={(value) => updateField("endDate", value)}
            error={errors.endDate}
            required
            disabled={loading}
          />

          <TextInput
            label="Total Capacity"
            type="number"
            value={String(formValues.capacity)}
            onChange={(value) =>
              updateField("capacity", value === "" ? 0 : Number(value))
            }
            error={errors.capacity}
            required
            disabled={loading}
            placeholder="Maximum travellers"
          />
        </div>
      </section>

      {/* Package Image */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Package Image
        </h2>

        <ImageUploader
          value={formValues.image as PackageImageValue}
          onChange={(value) => updateField("image", value)}
          error={errors.image}
          maxSize={5}
          acceptedTypes={["image/jpeg", "image/png", "image/webp"]}
        />
      </section>

      {/* Itinerary */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Tour Itinerary
        </h2>

        <ItineraryEditor
          value={formValues.itinerary}
          onChange={(value) => updateField("itinerary", value)}
        />

        {errors.itinerary && (
          <p className="text-sm text-red-600">
            {errors.itinerary}
          </p>
        )}
      </section>

      {/* Inclusions */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Package Inclusions
        </h2>

        <InclusionsEditor
          value={formValues.inclusions}
          onChange={(value) => updateField("inclusions", value)}
        />

        {errors.inclusions && (
          <p className="text-sm text-red-600">
            {errors.inclusions}
          </p>
        )}
      </section>

      {/* Exclusions */}
      <section className="space-y-4">
        <h2 className="text-lg font-semibold text-slate-900">
          Package Exclusions
        </h2>

        <ExclusionsEditor
          value={formValues.exclusions}
          onChange={(value) => updateField("exclusions", value)}
        />

        {errors.exclusions && (
          <p className="text-sm text-red-600">
            {errors.exclusions}
          </p>
        )}
      </section>

      {/* Package Status */}
      <section className="space-y-3">
        <h2 className="text-lg font-semibold text-slate-900">
          Package Status
        </h2>

        <label className="flex items-center gap-3">
          <input
            type="checkbox"
            checked={formValues.isActive}
            onChange={(event) =>
              updateField("isActive", event.target.checked)
            }
            disabled={loading}
            className="h-4 w-4 rounded border-slate-300"
          />

          <span className="text-sm text-slate-700">
            Make this package active
          </span>
        </label>
      </section>

      {/* Submit */}
      <div className="flex justify-end border-t border-slate-200 pt-6">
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
