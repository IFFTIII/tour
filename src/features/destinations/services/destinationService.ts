
import apiClient from "../../../services/apiClient";

import type {
  Destination as PublicDestination,
  DestinationListData,
  DestinationPagination,
  DestinationDetailsData,
  RelatedPackage,
} from "../types/destination.types";

/* -------------------------------------------------------------------------- */
/*                                  API TYPES                                 */
/* -------------------------------------------------------------------------- */

export interface Destination {
  _id: string;
  name: string;
  slug: string;
  region: string;
  shortDescription: string;
  description: string;
  image: string | null;
  gallery: string[];
  highlights: string[];
  bestTimeToVisit: string;
  isFeatured: boolean;
  isActive: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface DestinationPayload {
  name: string;
  slug: string;
  region: string;
  shortDescription: string;
  description: string;
  image: string | null;
  gallery: string[];
  highlights: string[];
  bestTimeToVisit: string;
  isFeatured: boolean;
  isActive: boolean;
}

export interface DestinationListResponse {
  destinations: Destination[];
  pagination: DestinationPagination;
}

interface ApiResponse<T> {
  success: boolean;
  message: string;
  data: T;
}

export interface DestinationQueryParams {
  page?: number;
  limit?: number;
  search?: string;
  featured?: boolean;
}

/* -------------------------------------------------------------------------- */
/*                              RESPONSE TYPES                                */
/* -------------------------------------------------------------------------- */

type RawDestination = Partial<Destination> & {
  id?: string;
  _id?: string;
  coverImage?: string | null;
  country?: string;
  travelInformation?: string;
};

type RawRelatedPackage = Partial<RelatedPackage> & {
  id?: string;
  _id?: string;
};

/**
 * Supports both API response structures:
 *
 * 1. { destination: {...}, relatedPackages: [...] }
 * 2. { ...destination, relatedPackages: [...] }
 *
 * The intersection ensures destination is safely accessible
 * without TypeScript union narrowing problems.
 */
type RawDestinationDetailsResponse = RawDestination & {
  destination?: RawDestination | null;
  relatedPackages?: RawRelatedPackage[];
};

/* -------------------------------------------------------------------------- */
/*                              NORMALIZERS                                   */
/* -------------------------------------------------------------------------- */

const normalizeDestination = (
  raw: RawDestination
): PublicDestination => {
  const id = String(raw._id ?? raw.id ?? "");

  return {
    id,
    _id: raw._id ?? id,
    name: raw.name ?? "",
    slug: raw.slug ?? "",
    region: raw.region ?? "",
    country: raw.country,
    shortDescription: raw.shortDescription ?? "",
    description: raw.description ?? "",
    coverImage: raw.image ?? raw.coverImage ?? null,
    gallery: Array.isArray(raw.gallery) ? raw.gallery : [],
    highlights: Array.isArray(raw.highlights) ? raw.highlights : [],
    bestTimeToVisit: raw.bestTimeToVisit ?? "",
    travelInformation: raw.travelInformation,
    isFeatured: Boolean(raw.isFeatured),
    isActive: Boolean(raw.isActive),
    createdAt: raw.createdAt,
    updatedAt: raw.updatedAt,
  };
};

const normalizeRelatedPackage = (
  raw: RawRelatedPackage
): RelatedPackage => {
  const id = String(raw._id ?? raw.id ?? "");

  return {
    id,
    _id: raw._id ?? id,
    name: raw.name ?? "",
    destination: raw.destination ?? "",
    shortSummary: raw.shortSummary ?? "",
    price: Number(raw.price ?? 0),
    currency: raw.currency ?? "PKR",
    image: raw.image ?? null,
    departureDate: raw.departureDate ?? "",
    endDate: raw.endDate ?? "",
    isActive: Boolean(raw.isActive),
  };
};

/* -------------------------------------------------------------------------- */
/*                          PUBLIC DESTINATIONS                               */
/* -------------------------------------------------------------------------- */

export const getDestinations = async (
  params: DestinationQueryParams = {}
): Promise<DestinationListData> => {
  const response = await apiClient.get<
    ApiResponse<{
      destinations: RawDestination[];
      pagination?: DestinationPagination;
    }>
  >("/destinations", { params });

  const result = response.data.data;

  return {
    destinations: (result.destinations ?? []).map(normalizeDestination),

    pagination: {
      currentPage: result.pagination?.currentPage ?? params.page ?? 1,
      totalPages: result.pagination?.totalPages ?? 1,
      totalItems: result.pagination?.totalItems ?? 0,
      limit: result.pagination?.limit ?? params.limit ?? 9,
      hasNextPage: result.pagination?.hasNextPage,
      hasPreviousPage: result.pagination?.hasPreviousPage,
    },
  };
};

/* -------------------------------------------------------------------------- */
/*                       PUBLIC DESTINATION DETAILS                           */
/* -------------------------------------------------------------------------- */

export const getDestinationBySlug = async (
  slug: string
): Promise<DestinationDetailsData> => {
  const response = await apiClient.get<
    ApiResponse<RawDestinationDetailsResponse>
  >(`/destinations/slug/${encodeURIComponent(slug)}`);

  const result = response.data.data;

  // Supports nested and flat destination responses.
  const rawDestination: RawDestination =
    result.destination ?? result;

  const rawPackages: RawRelatedPackage[] =
    Array.isArray(result.relatedPackages)
      ? result.relatedPackages
      : [];

  return {
    destination: normalizeDestination(rawDestination),
    relatedPackages: rawPackages.map(normalizeRelatedPackage),
  };
};

/* -------------------------------------------------------------------------- */
/*                          ADMIN DESTINATIONS                                */
/* -------------------------------------------------------------------------- */

export const getAdminDestinations = async (
  params: DestinationQueryParams = {}
): Promise<DestinationListResponse> => {
  const response = await apiClient.get<
    ApiResponse<DestinationListResponse>
  >("/destinations/admin", { params });

  return response.data.data;
};

export const getAdminDestination = async (
  destinationId: string
): Promise<Destination> => {
  const response = await apiClient.get<ApiResponse<Destination>>(
    `/destinations/admin/${destinationId}`
  );

  return response.data.data;
};

export const createDestination = async (
  payload: DestinationPayload
): Promise<Destination> => {
  const response = await apiClient.post<ApiResponse<Destination>>(
    "/destinations/admin",
    payload
  );

  return response.data.data;
};

export const updateDestination = async (
  destinationId: string,
  payload: Partial<DestinationPayload>
): Promise<Destination> => {
  const response = await apiClient.patch<ApiResponse<Destination>>(
    `/destinations/admin/${destinationId}`,
    payload
  );

  return response.data.data;
};

export const deactivateDestination = async (
  destinationId: string
): Promise<void> => {
  await apiClient.delete(`/destinations/admin/${destinationId}`);
};