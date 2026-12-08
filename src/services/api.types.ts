
import type { PaginationMeta } from "../types/common.types";

export interface ApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}

export interface ApiListResponse<T> {
  success: boolean;
  message?: string;
  data: T[];
  pagination?: PaginationMeta;
}

export interface ApiErrorResponse {
  success: false;
  message: string;
  errors?: Record<string, string>;
  statusCode?: number;
}

export interface ApiValidationError {
  field: string;
  message: string;
}

export interface ApiRequestOptions {
  signal?: AbortSignal;
}

export interface PaginatedApiResponse<T> {
  success: boolean;
  message?: string;
  data: {
    items: T[];
    pagination: PaginationMeta;
  };
}
