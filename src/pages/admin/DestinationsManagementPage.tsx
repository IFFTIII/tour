
import {
  useCallback,
  useEffect,
  useState,
  type FormEvent,
} from "react";

import axios from "axios";

import {
  MapPin,
  Plus,
  Search,
  RefreshCw,
  Pencil,
  Trash2,
  ChevronLeft,
  ChevronRight,
  Star,
  Image as ImageIcon,
  X,
  Save,
  Eye,
} from "lucide-react";

import {
  type Destination,
  type DestinationPayload,
  getAdminDestinations,
  getAdminDestination,
  createDestination,
  updateDestination,
  deactivateDestination,
} from "../../features/destinations/services/destinationService";

import AdminPageHeader from "../../layouts/AdminPageHeader";

interface DestinationFormState {
  name: string;
  slug: string;
  region: string;
  shortDescription: string;
  description: string;
  image: string;
  gallery: string;
  highlights: string;
  bestTimeToVisit: string;
  isFeatured: boolean;
  isActive: boolean;
}

const initialForm: DestinationFormState = {
  name: "",
  slug: "",
  region: "",
  shortDescription: "",
  description: "",
  image: "",
  gallery: "",
  highlights: "",
  bestTimeToVisit: "",
  isFeatured: false,
  isActive: true,
};

const getErrorMessage = (
  error: unknown,
  fallback: string,
): string => {
  if (axios.isAxiosError(error)) {
    return (
      error.response?.data?.message ||
      error.message ||
      fallback
    );
  }

  if (error instanceof Error) {
    return error.message;
  }

  return fallback;
};

const createSlug = (value: string): string => {
  return value
    .toLowerCase()
    .trim()
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-|-$/g, "");
};

const splitLines = (value: string): string[] => {
  return value
    .split("\n")
    .map((item) => item.trim())
    .filter(Boolean);
};

function DestinationsManagementPage() {
  const [destinations, setDestinations] = useState<Destination[]>([]);
  const [search, setSearch] = useState("");
  const [page, setPage] = useState(1);

  const [totalPages, setTotalPages] = useState(1);
  const [totalItems, setTotalItems] = useState(0);

  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [formLoading, setFormLoading] = useState(false);
  const [processingId, setProcessingId] = useState<string | null>(null);

  const [formOpen, setFormOpen] = useState(false);
  const [editingId, setEditingId] = useState<string | null>(null);

  const [form, setForm] = useState<DestinationFormState>(initialForm);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");

  const loadDestinations = useCallback(
    async (requestedPage: number, searchTerm: string) => {
      setLoading(true);
      setError("");

      try {
        const result = await getAdminDestinations({
          page: requestedPage,
          limit: 10,
          search: searchTerm.trim() || undefined,
        });

        setDestinations(result.destinations);
        setTotalPages(Math.max(1, result.pagination.totalPages));
        setTotalItems(result.pagination.totalItems);
      } catch (err) {
        setError(
          getErrorMessage(err, "Unable to load destinations."),
        );
      } finally {
        setLoading(false);
      }
    },
    [],
  );

  useEffect(() => {
    const timer = window.setTimeout(() => {
      void loadDestinations(page, search);
    }, 300);

    return () => window.clearTimeout(timer);
  }, [page, search, loadDestinations]);

  const openCreateForm = () => {
    setEditingId(null);
    setForm(initialForm);
    setError("");
    setSuccess("");
    setFormOpen(true);
  };

  const openEditForm = async (destinationId: string) => {
    setFormLoading(true);
    setError("");
    setSuccess("");

    try {
      const destination = await getAdminDestination(destinationId);

      setEditingId(destinationId);

      setForm({
        name: destination.name,
        slug: destination.slug,
        region: destination.region,
        shortDescription: destination.shortDescription,
        description: destination.description,
        image: destination.image ?? "",
        gallery: destination.gallery.join("\n"),
        highlights: destination.highlights.join("\n"),
        bestTimeToVisit: destination.bestTimeToVisit,
        isFeatured: destination.isFeatured,
        isActive: destination.isActive,
      });

      setFormOpen(true);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to load destination details.",
        ),
      );
    } finally {
      setFormLoading(false);
    }
  };

  const closeForm = () => {
    if (saving) return;

    setFormOpen(false);
    setEditingId(null);
    setForm(initialForm);
  };

  const handleFieldChange = (
    field: keyof DestinationFormState,
    value: string | boolean,
  ) => {
    setForm((previous) => {
      const updated = {
        ...previous,
        [field]: value,
      };

      if (field === "name" && !editingId) {
        updated.slug = createSlug(String(value));
      }

      return updated;
    });
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    event.preventDefault();

    setError("");
    setSuccess("");

    const gallery = splitLines(form.gallery);
    const highlights = splitLines(form.highlights);

    if (gallery.length > 20) {
      setError("Gallery cannot contain more than 20 images.");
      return;
    }

    if (highlights.length > 30) {
      setError("Highlights cannot contain more than 30 items.");
      return;
    }

    const payload: DestinationPayload = {
      name: form.name.trim(),
      slug: createSlug(form.slug),
      region: form.region.trim(),
      shortDescription: form.shortDescription.trim(),
      description: form.description.trim(),
      image: form.image.trim() || null,
      gallery,
      highlights,
      bestTimeToVisit: form.bestTimeToVisit.trim(),
      isFeatured: form.isFeatured,
      isActive: form.isActive,
    };

    if (!payload.slug) {
      setError("Please provide a valid destination slug.");
      return;
    }

    setSaving(true);

    try {
      if (editingId) {
        await updateDestination(editingId, payload);
        setSuccess("Destination updated successfully.");
      } else {
        await createDestination(payload);
        setSuccess("Destination created successfully.");
      }

      setFormOpen(false);
      setEditingId(null);
      setForm(initialForm);

      await loadDestinations(page, search);
    } catch (err) {
      setError(
        getErrorMessage(err, "Unable to save destination."),
      );
    } finally {
      setSaving(false);
    }
  };

  const handleToggleActive = async (destination: Destination) => {
    setProcessingId(destination._id);
    setError("");
    setSuccess("");

    try {
      await updateDestination(destination._id, {
        isActive: !destination.isActive,
      });

      setSuccess(
        destination.isActive
          ? "Destination deactivated successfully."
          : "Destination activated successfully.",
      );

      await loadDestinations(page, search);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to update destination status.",
        ),
      );
    } finally {
      setProcessingId(null);
    }
  };

  const handleDeactivate = async (destination: Destination) => {
    const confirmed = window.confirm(
      `Are you sure you want to deactivate "${destination.name}"? It will no longer appear on the public website.`,
    );

    if (!confirmed) return;

    setProcessingId(destination._id);
    setError("");
    setSuccess("");

    try {
      await deactivateDestination(destination._id);

      setSuccess("Destination deactivated successfully.");

      const nextPage =
        destinations.length === 1 && page > 1
          ? page - 1
          : page;

      setPage(nextPage);

      await loadDestinations(nextPage, search);
    } catch (err) {
      setError(
        getErrorMessage(
          err,
          "Unable to deactivate destination.",
        ),
      );
    } finally {
      setProcessingId(null);
    }
  };

  const inputClass =
    "mt-2 w-full rounded-xl border border-[#DCE5E8] bg-white/80 px-4 py-3 text-sm text-[#14243D] outline-none transition placeholder:text-[#98A6AE] focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:hover:border-[#78B5C0]/40 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/15";

  const labelClass =
    "text-sm font-semibold text-[#263F59] dark:text-slate-300";

  const cardClass =
    "rounded-3xl border border-white/80 bg-white/80 shadow-[0_12px_40px_rgba(20,36,61,0.06)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)]";

  const secondaryButtonClass =
    "inline-flex items-center justify-center gap-2 rounded-xl border border-[#DCE5E8] px-4 py-2.5 text-sm font-semibold text-[#53616A] transition hover:bg-[#F4F7F7] disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:text-slate-300 dark:hover:border-[#78B5C0]/30 dark:hover:bg-slate-800";

  const editButtonClass =
    "rounded-lg border border-[#DCE5E8] p-2 text-[#367F91] transition hover:bg-[#367F91]/10 disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:text-[#9BD4DE] dark:hover:border-[#78B5C0]/30 dark:hover:bg-[#367F91]/20";

  const toggleButtonClass =
    "rounded-lg border border-[#DCE5E8] px-3 py-2 text-xs font-bold text-[#53616A] transition hover:bg-[#F4F7F7] disabled:cursor-not-allowed disabled:opacity-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800";

  const statusClass = (isActive: boolean) =>
    isActive
      ? "bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300"
      : "bg-slate-100 text-slate-600 dark:bg-slate-700/60 dark:text-slate-300";

  return (
    <div className="min-w-0 space-y-6 bg-transparent sm:space-y-7">
      <AdminPageHeader
        title="Destinations Management"
        description="Manage your travel destinations, destination information, images, highlights, and featured locations."
      />

      {/* Page actions */}
      <div className="flex flex-col justify-end gap-3 sm:flex-row">
        <button
          type="button"
          onClick={() => void loadDestinations(page, search)}
          disabled={loading}
          className={secondaryButtonClass}
        >
          <RefreshCw
            size={16}
            className={loading ? "animate-spin" : ""}
          />
          Refresh
        </button>

        <button
          type="button"
          onClick={openCreateForm}
          className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#14243D] to-[#367F91] px-5 py-2.5 text-sm font-bold text-white shadow-md shadow-[#367F91]/15 transition hover:-translate-y-0.5 hover:shadow-lg focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#367F91] focus-visible:ring-offset-2 dark:focus-visible:ring-offset-slate-950"
        >
          <Plus size={18} />
          Add Destination
        </button>
      </div>

      {/* Feedback */}
      {error && (
        <div
          role="alert"
          className="flex items-start justify-between gap-3 rounded-xl border border-red-200 bg-red-50 px-4 py-3 text-sm text-red-700 dark:border-rose-400/20 dark:bg-rose-950/40 dark:text-rose-300"
        >
          <span>{error}</span>

          <button
            type="button"
            onClick={() => setError("")}
            aria-label="Dismiss error"
            className="shrink-0 rounded-lg p-1 transition hover:bg-red-100 dark:hover:bg-rose-900/50"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {success && (
        <div
          role="status"
          className="flex items-start justify-between gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-4 py-3 text-sm text-emerald-700 dark:border-emerald-400/20 dark:bg-emerald-950/40 dark:text-emerald-300"
        >
          <span>{success}</span>

          <button
            type="button"
            onClick={() => setSuccess("")}
            aria-label="Dismiss success message"
            className="shrink-0 rounded-lg p-1 transition hover:bg-emerald-100 dark:hover:bg-emerald-900/50"
          >
            <X size={17} />
          </button>
        </div>
      )}

      {/* Statistics */}
      <section className="grid grid-cols-1 gap-4 sm:grid-cols-3">
        <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_8px_25px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
              <MapPin size={21} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71818B] dark:text-slate-400">
                Total Destinations
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#14243D] dark:text-slate-100">
                {totalItems.toLocaleString()}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_8px_25px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-emerald-50 text-emerald-700 dark:bg-emerald-950/50 dark:text-emerald-300">
              <Eye size={21} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71818B] dark:text-slate-400">
                Active on Current Page
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#14243D] dark:text-slate-100">
                {destinations.filter((item) => item.isActive).length}
              </p>
            </div>
          </div>
        </div>

        <div className="rounded-2xl border border-white/80 bg-white/75 p-5 shadow-sm backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/65 dark:shadow-[0_8px_25px_rgba(0,0,0,0.2)]">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-amber-50 text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
              <Star size={21} />
            </div>

            <div>
              <p className="text-xs font-semibold uppercase tracking-wider text-[#71818B] dark:text-slate-400">
                Featured on Current Page
              </p>
              <p className="mt-1 text-2xl font-extrabold text-[#14243D] dark:text-slate-100">
                {destinations.filter((item) => item.isFeatured).length}
              </p>
            </div>
          </div>
        </div>
      </section>

      {/* Destination Form */}
      {formOpen && (
        <section className="overflow-hidden rounded-3xl border border-white/80 bg-white/85 shadow-[0_12px_40px_rgba(20,36,61,0.07)] backdrop-blur-xl dark:border-white/10 dark:bg-slate-900/75 dark:shadow-[0_12px_40px_rgba(0,0,0,0.25)]">
          <div className="flex items-center justify-between border-b border-[#E5EBED] px-5 py-5 dark:border-white/10 sm:px-7">
            <div>
              <h2 className="text-lg font-extrabold text-[#14243D] dark:text-slate-100">
                {editingId ? "Edit Destination" : "Create Destination"}
              </h2>

              <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                Enter destination details below.
              </p>
            </div>

            <button
              type="button"
              onClick={closeForm}
              disabled={saving}
              aria-label="Close form"
              className="rounded-xl p-2 text-[#71818B] transition hover:bg-[#F1F5F5] hover:text-[#14243D] disabled:opacity-50 dark:text-slate-400 dark:hover:bg-slate-800 dark:hover:text-slate-100"
            >
              <X size={20} />
            </button>
          </div>

          <form
            onSubmit={handleSubmit}
            className="space-y-6 p-5 sm:p-7"
          >
            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="destination-name" className={labelClass}>
                  Destination Name *
                </label>

                <input
                  id="destination-name"
                  required
                  minLength={2}
                  maxLength={150}
                  value={form.name}
                  onChange={(event) =>
                    handleFieldChange("name", event.target.value)
                  }
                  placeholder="e.g. Hunza Valley"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="destination-slug" className={labelClass}>
                  Destination Slug *
                </label>

                <input
                  id="destination-slug"
                  required
                  minLength={2}
                  maxLength={170}
                  value={form.slug}
                  onChange={(event) =>
                    handleFieldChange("slug", event.target.value)
                  }
                  placeholder="hunza-valley"
                  className={inputClass}
                />

                <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                  URL: /destinations/{createSlug(form.slug) || "destination"}
                </p>
              </div>

              <div>
                <label htmlFor="destination-region" className={labelClass}>
                  Region *
                </label>

                <input
                  id="destination-region"
                  required
                  minLength={2}
                  maxLength={150}
                  value={form.region}
                  onChange={(event) =>
                    handleFieldChange("region", event.target.value)
                  }
                  placeholder="e.g. Gilgit-Baltistan"
                  className={inputClass}
                />
              </div>

              <div>
                <label htmlFor="destination-best-time" className={labelClass}>
                  Best Time to Visit
                </label>

                <input
                  id="destination-best-time"
                  maxLength={300}
                  value={form.bestTimeToVisit}
                  onChange={(event) =>
                    handleFieldChange("bestTimeToVisit", event.target.value)
                  }
                  placeholder="e.g. May to October"
                  className={inputClass}
                />
              </div>
            </div>

            <div>
              <label htmlFor="destination-short-description" className={labelClass}>
                Short Description *
              </label>

              <textarea
                id="destination-short-description"
                required
                minLength={10}
                maxLength={300}
                rows={3}
                value={form.shortDescription}
                onChange={(event) =>
                  handleFieldChange("shortDescription", event.target.value)
                }
                placeholder="Write a short introduction for this destination..."
                className={inputClass}
              />

              <p className="mt-1 text-right text-xs text-[#71818B] dark:text-slate-400">
                {form.shortDescription.length}/300
              </p>
            </div>

            <div>
              <label htmlFor="destination-description" className={labelClass}>
                Full Description *
              </label>

              <textarea
                id="destination-description"
                required
                minLength={20}
                maxLength={10000}
                rows={6}
                value={form.description}
                onChange={(event) =>
                  handleFieldChange("description", event.target.value)
                }
                placeholder="Describe the destination, attractions, experiences, and travel information..."
                className={inputClass}
              />
            </div>

            <div>
              <label htmlFor="destination-image" className={labelClass}>
                Main Image URL
              </label>

              <input
                id="destination-image"
                type="url"
                value={form.image}
                onChange={(event) =>
                  handleFieldChange("image", event.target.value)
                }
                placeholder="https://example.com/destination.jpg"
                className={inputClass}
              />

              {form.image.trim() && (
                <div className="mt-3 overflow-hidden rounded-xl border border-[#E5EBED] dark:border-white/10">
                  <img
                    src={form.image}
                    alt="Destination preview"
                    className="h-48 w-full object-cover"
                    onError={(event) => {
                      event.currentTarget.style.display = "none";
                    }}
                  />
                </div>
              )}
            </div>

            <div className="grid grid-cols-1 gap-5 md:grid-cols-2">
              <div>
                <label htmlFor="destination-gallery" className={labelClass}>
                  Gallery Image URLs
                </label>

                <textarea
                  id="destination-gallery"
                  rows={5}
                  value={form.gallery}
                  onChange={(event) =>
                    handleFieldChange("gallery", event.target.value)
                  }
                  placeholder={"https://example.com/image-1.jpg\nhttps://example.com/image-2.jpg"}
                  className={inputClass}
                />

                <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                  Enter one valid HTTP or HTTPS image URL per line. Maximum 20 images.
                </p>
              </div>

              <div>
                <label htmlFor="destination-highlights" className={labelClass}>
                  Destination Highlights
                </label>

                <textarea
                  id="destination-highlights"
                  rows={5}
                  value={form.highlights}
                  onChange={(event) =>
                    handleFieldChange("highlights", event.target.value)
                  }
                  placeholder={"Mountain views\nLocal culture\nAdventure activities"}
                  className={inputClass}
                />

                <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                  Enter one highlight per line. Maximum 30 highlights.
                </p>
              </div>
            </div>

            <div className="grid grid-cols-1 gap-4 rounded-2xl border border-[#E5EBED] bg-[#F7FAFA] p-4 dark:border-white/10 dark:bg-slate-800/60 sm:grid-cols-2">
              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={form.isFeatured}
                  onChange={(event) =>
                    handleFieldChange("isFeatured", event.target.checked)
                  }
                  className="h-4 w-4 accent-[#367F91]"
                />

                <span>
                  <span className="block text-sm font-bold text-[#14243D] dark:text-slate-100">
                    Featured Destination
                  </span>
                  <span className="mt-0.5 block text-xs text-[#71818B] dark:text-slate-400">
                    Highlight this destination.
                  </span>
                </span>
              </label>

              <label className="flex cursor-pointer items-center gap-3">
                <input
                  type="checkbox"
                  checked={form.isActive}
                  onChange={(event) =>
                    handleFieldChange("isActive", event.target.checked)
                  }
                  className="h-4 w-4 accent-[#367F91]"
                />

                <span>
                  <span className="block text-sm font-bold text-[#14243D] dark:text-slate-100">
                    Active Destination
                  </span>
                  <span className="mt-0.5 block text-xs text-[#71818B] dark:text-slate-400">
                    Allow visitors to see this destination.
                  </span>
                </span>
              </label>
            </div>

            <div className="flex flex-col-reverse justify-end gap-3 border-t border-[#E5EBED] pt-5 dark:border-white/10 sm:flex-row">
              <button
                type="button"
                onClick={closeForm}
                disabled={saving}
                className="rounded-xl border border-[#DCE5E8] px-5 py-3 text-sm font-semibold text-[#53616A] transition hover:bg-[#F4F7F7] disabled:opacity-50 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800"
              >
                Cancel
              </button>

              <button
                type="submit"
                disabled={saving}
                className="inline-flex items-center justify-center gap-2 rounded-xl bg-linear-to-r from-[#14243D] to-[#367F91] px-6 py-3 text-sm font-bold text-white shadow-lg shadow-[#367F91]/15 transition hover:-translate-y-0.5 disabled:cursor-not-allowed disabled:opacity-60"
              >
                {saving ? (
                  <>
                    <RefreshCw size={17} className="animate-spin" />
                    Saving...
                  </>
                ) : (
                  <>
                    <Save size={17} />
                    {editingId ? "Update Destination" : "Create Destination"}
                  </>
                )}
              </button>
            </div>
          </form>
        </section>
      )}

      {/* Search and Listing */}
      <section className={`overflow-hidden ${cardClass}`}>
        <div className="flex flex-col justify-between gap-4 border-b border-[#E5EBED] p-5 dark:border-white/10 sm:flex-row sm:items-center sm:px-6">
          <div>
            <h2 className="text-lg font-extrabold text-[#14243D] dark:text-slate-100">
              All Destinations
            </h2>

            <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
              Manage your destination listings.
            </p>
          </div>

          <div className="flex flex-col gap-2 sm:flex-row">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#82929B] dark:text-slate-500"
              />

              <input
                type="search"
                value={search}
                onChange={(event) => {
                  setSearch(event.target.value);
                  setPage(1);
                }}
                placeholder="Search destinations..."
                className="w-full rounded-xl border border-[#DCE5E8] bg-white py-2.5 pl-10 pr-4 text-sm text-[#14243D] outline-none transition placeholder:text-[#98A6AE] focus:border-[#367F91] focus:ring-4 focus:ring-[#367F91]/10 dark:border-white/10 dark:bg-slate-800/80 dark:text-slate-100 dark:placeholder:text-slate-500 dark:focus:border-[#78B5C0] dark:focus:ring-[#78B5C0]/15 sm:w-64"
              />
            </div>

            <button
              type="button"
              onClick={() => void loadDestinations(page, search)}
              disabled={loading}
              title="Refresh destinations"
              className={secondaryButtonClass}
            >
              <RefreshCw
                size={16}
                className={loading ? "animate-spin" : ""}
              />
              Refresh
            </button>
          </div>
        </div>

        {loading ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 py-12 text-center">
            <RefreshCw
              size={30}
              className="animate-spin text-[#367F91] dark:text-[#78B5C0]"
            />

            <p className="mt-4 text-sm font-semibold text-[#14243D] dark:text-slate-200">
              Loading destinations...
            </p>
          </div>
        ) : destinations.length === 0 ? (
          <div className="flex min-h-64 flex-col items-center justify-center px-5 py-12 text-center">
            <div className="flex h-16 w-16 items-center justify-center rounded-2xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
              <ImageIcon size={28} />
            </div>

            <h3 className="mt-4 text-base font-bold text-[#14243D] dark:text-slate-100">
              No destinations found
            </h3>

            <p className="mt-1 max-w-sm text-sm text-[#71818B] dark:text-slate-400">
              {search
                ? "Try another search term."
                : "You haven't created any destinations yet."}
            </p>

            {!search && (
              <button
                type="button"
                onClick={openCreateForm}
                className="mt-5 inline-flex items-center gap-2 rounded-xl bg-[#367F91] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#286C7D]"
              >
                <Plus size={17} />
                Create Destination
              </button>
            )}
          </div>
        ) : (
          <>
            {/* Desktop Table */}
            <div className="hidden overflow-x-auto md:block">
              <table className="w-full min-w-212.5 text-left">
                <thead className="bg-[#F4F7F7] text-[11px] uppercase tracking-wider text-[#71818B] dark:bg-slate-800/80 dark:text-slate-400">
                  <tr>
                    <th className="px-6 py-4 font-bold">
                      Destination
                    </th>
                    <th className="px-5 py-4 font-bold">
                      Region
                    </th>
                    <th className="px-5 py-4 font-bold">
                      Featured
                    </th>
                    <th className="px-5 py-4 font-bold">
                      Status
                    </th>
                    <th className="px-6 py-4 text-right font-bold">
                      Actions
                    </th>
                  </tr>
                </thead>

                <tbody className="divide-y divide-[#E9EFF0] dark:divide-white/10">
                  {destinations.map((destination) => (
                    <tr
                      key={destination._id}
                      className="transition hover:bg-[#F8FAFA] dark:hover:bg-slate-800/50"
                    >
                      <td className="px-6 py-4">
                        <div className="flex items-center gap-3">
                          {destination.image ? (
                            <img
                              src={destination.image}
                              alt={destination.name}
                              className="h-12 w-16 shrink-0 rounded-xl object-cover"
                            />
                          ) : (
                            <div className="flex h-12 w-16 shrink-0 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
                              <MapPin size={20} />
                            </div>
                          )}

                          <div className="min-w-0">
                            <p className="truncate text-sm font-bold text-[#14243D] dark:text-slate-100">
                              {destination.name}
                            </p>

                            <p className="mt-1 truncate text-xs text-[#82929B] dark:text-slate-500">
                              /{destination.slug}
                            </p>
                          </div>
                        </div>
                      </td>

                      <td className="px-5 py-4">
                        <span className="text-sm font-medium text-[#53616A] dark:text-slate-300">
                          {destination.region}
                        </span>
                      </td>

                      <td className="px-5 py-4">
                        {destination.isFeatured ? (
                          <span className="inline-flex items-center gap-1.5 rounded-full bg-amber-50 px-3 py-1.5 text-xs font-bold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                            <Star size={13} fill="currentColor" />
                            Featured
                          </span>
                        ) : (
                          <span className="text-xs text-[#82929B] dark:text-slate-500">
                            Standard
                          </span>
                        )}
                      </td>

                      <td className="px-5 py-4">
                        <span
                          className={`inline-flex items-center rounded-full px-3 py-1.5 text-xs font-bold ${statusClass(destination.isActive)}`}
                        >
                          {destination.isActive ? "Active" : "Inactive"}
                        </span>
                      </td>

                      <td className="px-6 py-4">
                        <div className="flex items-center justify-end gap-2">
                          <button
                            type="button"
                            onClick={() =>
                              void openEditForm(destination._id)
                            }
                            disabled={
                              formLoading ||
                              processingId === destination._id
                            }
                            title="Edit destination"
                            className={editButtonClass}
                          >
                            <Pencil size={16} />
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              void handleToggleActive(destination)
                            }
                            disabled={processingId === destination._id}
                            title={
                              destination.isActive
                                ? "Deactivate destination"
                                : "Activate destination"
                            }
                            className={toggleButtonClass}
                          >
                            {processingId === destination._id
                              ? "Working..."
                              : destination.isActive
                                ? "Deactivate"
                                : "Activate"}
                          </button>

                          <button
                            type="button"
                            onClick={() =>
                              void handleDeactivate(destination)
                            }
                            disabled={
                              processingId === destination._id ||
                              !destination.isActive
                            }
                            title="Deactivate destination"
                            className="rounded-lg border border-red-100 p-2 text-red-600 transition hover:bg-red-50 disabled:cursor-not-allowed disabled:opacity-40 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-950/50"
                          >
                            <Trash2 size={16} />
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Mobile Cards */}
            <div className="space-y-3 p-4 md:hidden">
              {destinations.map((destination) => (
                <article
                  key={destination._id}
                  className="rounded-2xl border border-[#E5EBED] bg-white p-4 dark:border-white/10 dark:bg-slate-800/60"
                >
                  <div className="flex gap-3">
                    {destination.image ? (
                      <img
                        src={destination.image}
                        alt={destination.name}
                        className="h-20 w-24 shrink-0 rounded-xl object-cover"
                      />
                    ) : (
                      <div className="flex h-20 w-24 shrink-0 items-center justify-center rounded-xl bg-[#367F91]/10 text-[#367F91] dark:bg-[#367F91]/20 dark:text-[#9BD4DE]">
                        <MapPin size={25} />
                      </div>
                    )}

                    <div className="min-w-0 flex-1">
                      <h3 className="truncate text-sm font-bold text-[#14243D] dark:text-slate-100">
                        {destination.name}
                      </h3>

                      <p className="mt-1 text-xs text-[#71818B] dark:text-slate-400">
                        {destination.region}
                      </p>

                      <div className="mt-2 flex flex-wrap gap-2">
                        <span
                          className={`rounded-full px-2.5 py-1 text-[10px] font-bold ${statusClass(destination.isActive)}`}
                        >
                          {destination.isActive ? "Active" : "Inactive"}
                        </span>

                        {destination.isFeatured && (
                          <span className="rounded-full bg-amber-50 px-2.5 py-1 text-[10px] font-bold text-amber-700 dark:bg-amber-950/50 dark:text-amber-300">
                            Featured
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex flex-wrap gap-2 border-t border-[#E9EFF0] pt-3 dark:border-white/10">
                    <button
                      type="button"
                      onClick={() =>
                        void openEditForm(destination._id)
                      }
                      disabled={
                        formLoading ||
                        processingId === destination._id
                      }
                      className={`inline-flex items-center gap-1.5 rounded-lg px-3 py-2 text-xs font-bold ${editButtonClass}`}
                    >
                      <Pencil size={14} />
                      Edit
                    </button>

                    <button
                      type="button"
                      onClick={() =>
                        void handleToggleActive(destination)
                      }
                      disabled={processingId === destination._id}
                      className={toggleButtonClass}
                    >
                      {processingId === destination._id
                        ? "Working..."
                        : destination.isActive
                          ? "Deactivate"
                          : "Activate"}
                    </button>

                    {destination.isActive && (
                      <button
                        type="button"
                        onClick={() =>
                          void handleDeactivate(destination)
                        }
                        disabled={processingId === destination._id}
                        className="inline-flex items-center gap-1.5 rounded-lg border border-red-100 px-3 py-2 text-xs font-bold text-red-600 transition hover:bg-red-50 disabled:opacity-50 dark:border-rose-400/20 dark:text-rose-300 dark:hover:bg-rose-950/50"
                      >
                        <Trash2 size={14} />
                        Deactivate
                      </button>
                    )}
                  </div>
                </article>
              ))}
            </div>
          </>
        )}

        {/* Pagination */}
        {!loading && destinations.length > 0 && (
          <div className="flex flex-col items-center justify-between gap-3 border-t border-[#E5EBED] px-5 py-4 dark:border-white/10 sm:flex-row sm:px-6">
            <p className="text-xs font-medium text-[#71818B] dark:text-slate-400">
              Showing {destinations.length} of {totalItems} destinations
            </p>

            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() =>
                  setPage((previous) => Math.max(1, previous - 1))
                }
                disabled={page <= 1}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E8] text-[#53616A] transition hover:bg-[#F4F7F7] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Previous page"
              >
                <ChevronLeft size={17} />
              </button>

              <span className="min-w-24 text-center text-xs font-bold text-[#14243D] dark:text-slate-200">
                Page {page} of {totalPages}
              </span>

              <button
                type="button"
                onClick={() =>
                  setPage((previous) =>
                    Math.min(totalPages, previous + 1),
                  )
                }
                disabled={page >= totalPages}
                className="flex h-9 w-9 items-center justify-center rounded-lg border border-[#DCE5E8] text-[#53616A] transition hover:bg-[#F4F7F7] disabled:cursor-not-allowed disabled:opacity-40 dark:border-white/10 dark:text-slate-300 dark:hover:bg-slate-800"
                aria-label="Next page"
              >
                <ChevronRight size={17} />
              </button>
            </div>
          </div>
        )}
      </section>
    </div>
  );
}

export default DestinationsManagementPage;
