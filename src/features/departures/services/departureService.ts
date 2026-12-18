
import axios from "axios";

import type {
  Departure,
  DepartureApiResponse,
  DepartureFilters,
  DepartureListResponse,
  DeparturePackage,
  CreateDeparturePayload,
  UpdateDepartureStatusPayload,
} from "../types/departure.types";

const API_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

const departureApi = axios.create({
  baseURL: `${API_URL}/departures`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
  timeout: 15000,
});

interface RawDeparturePackage
  extends Omit<DeparturePackage, "id"> {
  _id: string;
  id?: string;
}

interface RawDeparture
  extends Omit<Departure, "id" | "packageId"> {
  _id: string;
  id?: string;
  packageId: string | RawDeparturePackage;
}

function normalizePackage(
  packageData: RawDeparturePackage,
): DeparturePackage {
  return {
    ...packageData,
    id: packageData.id || packageData._id,
  };
}

function normalizeDeparture(
  departure: RawDeparture,
): Departure {
  return {
    ...departure,
    id: departure.id || departure._id,
    packageId:
      typeof departure.packageId === "string"
        ? departure.packageId
        : normalizePackage(departure.packageId),
  };
}

function normalizeList(
  responseData:
    | RawDeparture[]
    | { departures: RawDeparture[] },
  pagination?: DepartureListResponse["pagination"],
): DepartureListResponse {
  const rawDepartures = Array.isArray(responseData)
    ? responseData
    : responseData.departures;

  return {
    departures: rawDepartures.map(normalizeDeparture),
    pagination,
  };
}

const departureService = {
  // Public departures for customer booking.
  async getDepartures(
    filters: DepartureFilters = {},
  ): Promise<DepartureListResponse> {
    const response = await departureApi.get<
      DepartureApiResponse<
        RawDeparture[] | { departures: RawDeparture[] }
      >
    >("/", {
      params: filters,
    });

    return normalizeList(
      response.data.data,
      response.data.pagination,
    );
  },

  // All departures for admin management.
  async getAdminDepartures(
    filters: DepartureFilters = {},
  ): Promise<DepartureListResponse> {
    const response = await departureApi.get<
      DepartureApiResponse<
        RawDeparture[] | { departures: RawDeparture[] }
      >
    >("/admin/all", {
      params: filters,
    });

    return normalizeList(
      response.data.data,
      response.data.pagination,
    );
  },

  async getDepartureById(
    departureId: string,
  ): Promise<Departure> {
    const response = await departureApi.get<
      DepartureApiResponse<RawDeparture>
    >(`/${departureId}`);

    return normalizeDeparture(response.data.data);
  },

  async createDeparture(
    payload: CreateDeparturePayload,
  ): Promise<Departure> {
    const response = await departureApi.post<
      DepartureApiResponse<RawDeparture>
    >("/", payload);

    return normalizeDeparture(response.data.data);
  },

  async updateDeparture(
    departureId: string,
    values: Partial<Omit<CreateDeparturePayload, "packageId">>,
  ): Promise<Departure> {
    const response = await departureApi.patch<
      DepartureApiResponse<RawDeparture>
    >(`/${departureId}`, values);

    return normalizeDeparture(response.data.data);
  },

  async updateDepartureStatus(
    payload: UpdateDepartureStatusPayload,
  ): Promise<Departure> {
    const { departureId, ...statusPayload } = payload;

    if (statusPayload.status === "cancelled") {
      const reason = statusPayload.cancellationReason.trim();

      if (reason.length < 5 || reason.length > 1000) {
        throw new Error(
          "Cancellation reason must be between 5 and 1000 characters.",
        );
      }

      const response = await departureApi.patch<
        DepartureApiResponse<RawDeparture>
      >(`/${departureId}/status`, {
        status: statusPayload.status,
        cancellationReason: reason,
      });

      return normalizeDeparture(response.data.data);
    }

    const response = await departureApi.patch<
      DepartureApiResponse<RawDeparture>
    >(`/${departureId}/status`, {
      status: statusPayload.status,
    });

    return normalizeDeparture(response.data.data);
  },

  async deleteDeparture(
    departureId: string,
  ): Promise<void> {
    await departureApi.delete(`/${departureId}`);
  },
};

export default departureService;
