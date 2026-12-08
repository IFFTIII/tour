
export type StaffRole = "admin" | "staff";

export interface StaffMember {
  id: string;
  name: string;
  email: string;
  phone?: string;
  role: StaffRole;
  isActive: boolean;
  createdAt: string;
  updatedAt?: string;
}

export interface StaffFormValues {
  name: string;
  email: string;
  phone: string;
  role: StaffRole;
  password: string;
}

export interface StaffFilters {
  search: string;
  role: StaffRole | "";
  status: "active" | "inactive" | "";
}

export interface StaffListResponse {
  success: boolean;
  message?: string;
  data: StaffMember[];
}

export interface StaffResponse {
  success: boolean;
  message?: string;
  data: StaffMember;
}
