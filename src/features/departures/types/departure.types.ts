
import type { PackageCurrency } from "../../packages/types/package.types";

export type DepartureStatus =
  | "scheduled"
  | "cancelled"
  | "completed";

export interface DeparturePackage {
  id: string;
  _id?: string;
  name: string;
  destination: string;
  price: number;
  currency: PackageCurrency;
  image?: string | null;
}

export interface Departure {
  id: string;
  packageId: string | DeparturePackage;
  departureDate: string;
  endDate: string;
  capacity: number;
  remainingSeats: number;
  status: DepartureStatus;
  notes?: string;
  createdAt: string;
  updatedAt: string;
}

export interface DepartureFilters {
  page?: number;
  limit?: number;
  packageId?: string;
  status?: DepartureStatus;
  startDate?: string;
  endDate?: string;
  sortOrder?: "asc" | "desc";
}

export interface DeparturePagination {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
}

export interface DepartureListResponse {
  departures: Departure[];
  pagination?: DeparturePagination;
}

export interface DepartureApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
  pagination?: DeparturePagination;
}

export interface CreateDeparturePayload {
  packageId: string;
  departureDate: string;
  endDate: string;
  capacity: number;
  notes?: string;
}

export interface UpdateDeparturePayload {
  departureId: string;
  values: Partial<Omit<CreateDeparturePayload, "packageId">>;
}

export type UpdateDepartureStatusPayload =
  | {
      departureId: string;
      status: "cancelled";
      cancellationReason: string;
    }
  | {
      departureId: string;
      status: "scheduled" | "completed";
      cancellationReason?: never;
    };
