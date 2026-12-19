
import apiClient from "../../../services/apiClient";

import type {
  AdminSetupCredentials,
  AuthResponse,
  CurrentUserResponse,
  LoginCredentials,
  LogoutResponse,
  ProfileResponse,
  UpdateProfilePayload,
} from "../types/auth.types";

export const authService = {
  async login(credentials: LoginCredentials): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      "/auth/login",
      credentials
    );

    return response.data;
  },

  async setupFirstAdmin(
    credentials: AdminSetupCredentials
  ): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      "/auth/setup-admin",
      credentials
    );

    return response.data;
  },

  async getCurrentUser(): Promise<CurrentUserResponse> {
    const response = await apiClient.get<CurrentUserResponse>("/auth/me");

    return response.data;
  },

  async getProfile(): Promise<ProfileResponse> {
    const response = await apiClient.get<ProfileResponse>("/profile/");

    return response.data;
  },

  async updateProfile(
    payload: UpdateProfilePayload
  ): Promise<ProfileResponse> {
    const response = await apiClient.patch<ProfileResponse>(
      "/profile/",
      payload
    );

    return response.data;
  },

  async uploadProfilePhoto(file: File): Promise<ProfileResponse> {
    const formData = new FormData();

    formData.append("avatar", file);

    const response = await apiClient.patch<ProfileResponse>(
      "/profile/photo",
      formData
    );

    return response.data;
  },

  async logout(): Promise<LogoutResponse> {
    const response = await apiClient.post<LogoutResponse>("/auth/logout");

    return response.data;
  },
};

export default authService;
