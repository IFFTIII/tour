
import axios from "axios";

import type {
  PackageApiResponse,
  PackageFilters,
  PackageFormValues,
  PackageListResponse,
  TourPackage,
} from "../types/package.types";

const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const packageApi = axios.create({
  baseURL: `${API_BASE_URL}/packages`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

/**
 * Normalize MongoDB package documents for the frontend.
 * MongoDB returns _id, while the frontend uses id.
 */
const normalizePackage = (value: unknown): TourPackage => {
  const item = value as Record<string, unknown>;

  const packageId = item.id ?? item._id;

  return {
    ...item,
    id: packageId ? String(packageId) : "",
  } as TourPackage;
};

/**
 * Normalize package lists returned by the backend.
 */
const normalizePackageList = (
  value: PackageListResponse
): PackageListResponse => {
  return {
    ...value,
    packages: Array.isArray(value.packages)
      ? value.packages.map(normalizePackage)
      : [],
  };
};

/**
 * Prepare package data before sending it to the backend.
 * The backend currently accepts image URLs, not uploaded files.
 */
const preparePackagePayload = (values: PackageFormValues) => {
  if (values.image instanceof File) {
    throw new Error(
      "Image file uploads are not configured yet. Please use an image URL."
    );
  }

  return {
    name: values.name.trim(),
    destination: values.destination.trim(),
    shortSummary: values.shortSummary.trim(),
    description: values.description.trim(),

    price: Number(values.price),
    currency: values.currency,

    departureDate: values.departureDate,
    endDate: values.endDate,

    capacity: Number(values.capacity),

    image:
      typeof values.image === "string" && values.image.trim()
        ? values.image.trim()
        : null,

    itinerary: values.itinerary.map((item, index) => ({
      day: index + 1,
      title: item.title.trim(),
      description: item.description.trim(),
    })),

    inclusions: values.inclusions
      .map((item) => item.trim())
      .filter(Boolean),

    exclusions: values.exclusions
      .map((item) => item.trim())
      .filter(Boolean),

    isActive: values.isActive,
  };
};

const packageService = {
  /**
   * Get public active packages.
   * GET /api/packages
   */
  async getPackages(
    filters?: PackageFilters
  ): Promise<PackageListResponse> {
    const response = await packageApi.get<
      PackageApiResponse<PackageListResponse>
    >("/", {
      params: filters,
    });

    return normalizePackageList(response.data.data);
  },

  /**
   * Get all packages for admin management.
   * Includes active and inactive packages.
   * GET /api/packages/admin/all
   */
  async getAdminPackages(
    filters?: PackageFilters
  ): Promise<PackageListResponse> {
    const response = await packageApi.get<
      PackageApiResponse<PackageListResponse>
    >("/admin/all", {
      params: filters,
    });

    return normalizePackageList(response.data.data);
  },

  /**
   * Get a single public package.
   * GET /api/packages/:packageId
   */
  async getPackage(packageId: string): Promise<TourPackage> {
    const response = await packageApi.get<
      PackageApiResponse<TourPackage>
    >(`/${packageId}`);

    return normalizePackage(response.data.data);
  },

  /**
   * Get a single package for admin editing.
   * Includes inactive packages.
   * GET /api/packages/admin/:packageId
   */
  async getAdminPackage(packageId: string): Promise<TourPackage> {
    const response = await packageApi.get<
      PackageApiResponse<TourPackage>
    >(`/admin/${packageId}`);

    return normalizePackage(response.data.data);
  },

  /**
   * Create a package.
   * POST /api/packages
   */
  async createPackage(
    values: PackageFormValues
  ): Promise<TourPackage> {
    const payload = preparePackagePayload(values);

    const response = await packageApi.post<
      PackageApiResponse<TourPackage>
    >("/", payload);

    return normalizePackage(response.data.data);
  },

  /**
   * Update an existing package.
   * PATCH /api/packages/:packageId
   */
  async updatePackage(
    packageId: string,
    values: PackageFormValues
  ): Promise<TourPackage> {
    const payload = preparePackagePayload(values);

    const response = await packageApi.patch<
      PackageApiResponse<TourPackage>
    >(`/${packageId}`, payload);

    return normalizePackage(response.data.data);
  },

  /**
   * Activate or deactivate a package.
   * PATCH /api/packages/:packageId/status
   */
  async updatePackageStatus(
    packageId: string,
    isActive: boolean
  ): Promise<TourPackage> {
    const response = await packageApi.patch<
      PackageApiResponse<TourPackage>
    >(`/${packageId}/status`, {
      isActive,
    });

    return normalizePackage(response.data.data);
  },
};

export default packageService;
