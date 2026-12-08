
import axios from "axios";

import type {
  StaffFilters,
  StaffFormValues,
  StaffListResponse,
  StaffMember,
  StaffResponse,
} from "../types/staff.types";

const API_URL =
  import.meta.env.VITE_API_URL || "http://localhost:5000/api";

const staffApi = axios.create({
  baseURL: `${API_URL}/staff`,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

const staffService = {
  async getStaff(filters?: StaffFilters): Promise<StaffMember[]> {
    const response = await staffApi.get<StaffListResponse>("/", {
      params: filters,
    });

    return response.data.data;
  },

  async getStaffMember(id: string): Promise<StaffMember> {
    const response = await staffApi.get<StaffResponse>(`/${id}`);

    return response.data.data;
  },

  async createStaff(values: StaffFormValues): Promise<StaffMember> {
    const response = await staffApi.post<StaffResponse>("/", values);

    return response.data.data;
  },

  async updateStaff(
    id: string,
    values: StaffFormValues
  ): Promise<StaffMember> {
    const payload = {
      name: values.name,
      email: values.email,
      phone: values.phone,
      role: values.role,
      ...(values.password ? { password: values.password } : {}),
    };

    const response = await staffApi.patch<StaffResponse>(
      `/${id}`,
      payload
    );

    return response.data.data;
  },

  async updateStaffStatus(
    id: string,
    isActive: boolean
  ): Promise<StaffMember> {
    const response = await staffApi.patch<StaffResponse>(
      `/${id}/status`,
      { isActive }
    );

    return response.data.data;
  },
};

export default staffService;
