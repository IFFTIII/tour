
export type ID = string;

export type SortDirection = "asc" | "desc";

export type LoadingState =
  | "idle"
  | "loading"
  | "success"
  | "error";

export interface SelectOption {
  label: string;
  value: string;
  disabled?: boolean;
}

export interface PaginationParams {
  page: number;
  limit: number;
}

export interface PaginationMeta {
  page: number;
  limit: number;
  total: number;
  totalPages: number;
  hasNextPage?: boolean;
  hasPreviousPage?: boolean;
}

export interface DateRange {
  startDate: string;
  endDate: string;
}

export interface SearchParams {
  search?: string;
  sortBy?: string;
  sortDirection?: SortDirection;
}

export interface BaseEntity {
  id: ID;
  createdAt: string;
  updatedAt: string;
}

export interface ApiError {
  message: string;
  statusCode?: number;
  errors?: Record<string, string>;
}
