import type { SocialLinks } from "./leadership.types";

export interface TeamMember {
  id: string;
  name: string;
  designation: string;
  department: string | null;
  photoUrl: string | null;
  biography: string;
  email: string | null;
  phone: string | null;
  socialLinks: SocialLinks;
  displayOrder: number;
  isPublished: boolean;
  createdAt: string;
  updatedAt: string;
}

export interface TeamMemberFormValues {
  name: string;
  designation: string;
  department?: string | null;
  photoUrl?: string | null;
  biography: string;
  email?: string | null;
  phone?: string | null;
  socialLinks?: SocialLinks;
  displayOrder?: number;
  isPublished?: boolean;
}

export type CreateTeamMemberPayload = TeamMemberFormValues;

export type UpdateTeamMemberPayload =
  Partial<TeamMemberFormValues>;

export interface TeamFilters {
  page?: number;
  limit?: number;
  search?: string;
  isPublished?: boolean;
  sortOrder?: "asc" | "desc";
}

export interface TeamPagination {
  currentPage: number;
  totalPages: number;
  totalItems: number;
  itemsPerPage: number;
  hasNextPage: boolean;
  hasPreviousPage: boolean;
}

export interface TeamListResponse {
  members: TeamMember[];
  pagination: TeamPagination;
}

export interface TeamApiResponse<T> {
  success: boolean;
  message?: string;
  data: T;
}