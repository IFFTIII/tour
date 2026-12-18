
export type PackageCurrency = "PKR" | "USD" | "EUR";

export type PackageImageValue = File | string | null;

export interface PackageItineraryDay {
  day: number;
  title: string;
  description: string;
}

export interface TourPackage {
  id: string;
  name: string;
  destination: string;
  shortSummary: string;
  description: string;
  price: number;
  currency: PackageCurrency;
  departureDate: string;
  endDate: string;
  capacity: number;
  remainingSeats: number;
  image: string | null;
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface PackageFormValues {
  name: string;
  destination: string;
  shortSummary: string;
  description: string;
  price: number;
  currency: PackageCurrency;
  departureDate: string;
  endDate: string;
  capacity: number;
  image: PackageImageValue;
  itinerary: PackageItineraryDay[];
  inclusions: string[];
  exclusions: string[];
  isActive: boolean;
}

export interface PackageFilters {
  search?: string;
  destination?: string;
  currency?: PackageCurrency;
  minPrice?: number;
  maxPrice?: number;
  isActive?: boolean;
  page?: number;
  limit?: number;
  sortBy?: "createdAt" | "price" | "departureDate" | "name";
  sortOrder?: "asc" | "desc";
}

export interface PackagePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface PackageListResponse {
  packages: TourPackage[];
  pagination?: PackagePagination;
}

export interface PackageApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export type CreatePackagePayload = PackageFormValues;

export interface UpdatePackagePayload {
  packageId: string;
  values: PackageFormValues;
}

export interface UpdatePackageStatusPayload {
  packageId: string;
  isActive: boolean;
}
