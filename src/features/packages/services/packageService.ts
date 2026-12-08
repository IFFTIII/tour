
import axios from "axios";

import type {
  PackageApiResponse,
  PackageFilters,
  PackageFormValues,
  PackageListResponse,
  TourPackage,
} from "../types/package.types";

const API_BASE_URL =
  `${import.meta.env.VITE_API_URL || "http://localhost:5000/api"}/packages`;

const packageApi = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const createPackageFormData = (
  values: PackageFormValues
): FormData => {
  const formData = new FormData();

  formData.append("name", values.name);
  formData.append("destination", values.destination);
  formData.append("shortSummary", values.shortSummary);
  formData.append("description", values.description);
  formData.append("price", String(values.price));
  formData.append("currency", values.currency);
  formData.append("departureDate", values.departureDate);
  formData.append("endDate", values.endDate);
  formData.append("capacity", String(values.capacity));
  formData.append("itinerary", JSON.stringify(values.itinerary));
  formData.append("inclusions", JSON.stringify(values.inclusions));
  formData.append("exclusions", JSON.stringify(values.exclusions));
  formData.append("isActive", String(values.isActive));

  if (values.image instanceof File) {
    formData.append("image", values.image);
  }

  return formData;
};

const packageService = {
  // Get all packages with optional filters
  async getPackages(
    filters?: PackageFilters
  ): Promise<PackageListResponse> {
    const response = await packageApi.get<
      PackageApiResponse<PackageListResponse>
    >("/", {
      params: filters,
    });

    return response.data.data;
  },

  // Get a single package
  async getPackage(packageId: string): Promise<TourPackage> {
    const response = await packageApi.get<
      PackageApiResponse<TourPackage>
    >(`/${packageId}`);

    return response.data.data;
  },

  // Create a package
  async createPackage(
    values: PackageFormValues
  ): Promise<TourPackage> {
    const formData = createPackageFormData(values);

    const response = await packageApi.post<
      PackageApiResponse<TourPackage>
    >("/", formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.data;
  },

  // Update a package
  async updatePackage(
    packageId: string,
    values: PackageFormValues
  ): Promise<TourPackage> {
    const formData = createPackageFormData(values);

    const response = await packageApi.patch<
      PackageApiResponse<TourPackage>
    >(`/${packageId}`, formData, {
      headers: {
        "Content-Type": "multipart/form-data",
      },
    });

    return response.data.data;
  },

  // Activate or deactivate a package
  async updatePackageStatus(
    packageId: string,
    isActive: boolean
  ): Promise<TourPackage> {
    const response = await packageApi.patch<
      PackageApiResponse<TourPackage>
    >(`/${packageId}/status`, {
      isActive,
    });

    return response.data.data;
  },
};

export default packageService;
