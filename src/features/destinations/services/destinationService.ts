import apiClient from "../../../services/apiClient";
import type { ApiResponse } from "../../../services/api.types";

import type {
  Destination,
  DestinationDetailsData,
  DestinationListData,
} from "../types/destination.types";

export interface DestinationQuery {
  search?: string;
  page?: number;
  limit?: number;
}

const normalizeDestination = (
  destination: Destination
): Destination => ({
  ...destination,
  id: destination.id || destination._id || "",
  gallery: destination.gallery || [],
  highlights: destination.highlights || [],
});

export const getDestinations = async (
  params: DestinationQuery = {}
): Promise<DestinationListData> => {
  const response = await apiClient.get<
    ApiResponse<DestinationListData>
  >("/destinations", { params });

  return {
    ...response.data.data,
    destinations: response.data.data.destinations.map(
      normalizeDestination
    ),
  };
};

export const getDestinationBySlug = async (
  slug: string
): Promise<DestinationDetailsData> => {
  const response = await apiClient.get<
    ApiResponse<DestinationDetailsData>
  >(`/destinations/${encodeURIComponent(slug)}`);

  const data = response.data.data;

  return {
    destination: normalizeDestination(data.destination),
    relatedPackages: (data.relatedPackages || []).map((item) => ({
      ...item,
      id: item.id || item._id || "",
    })),
  };
};