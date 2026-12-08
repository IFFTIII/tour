
import apiClient from "../../../services/apiClient";

import type {
  AuthResponse,
  CurrentUserResponse,
  LoginCredentials,
  LogoutResponse,
} from "../types/auth.types";

export const authService = {
  async login(
    credentials: LoginCredentials
  ): Promise<AuthResponse> {
    const response = await apiClient.post<AuthResponse>(
      "/auth/login",
      credentials
    );

    return response.data;
  },

  async getCurrentUser(): Promise<CurrentUserResponse> {
    const response = await apiClient.get<CurrentUserResponse>(
      "/auth/me"
    );

    return response.data;
  },

  async logout(): Promise<LogoutResponse> {
    const response = await apiClient.post<LogoutResponse>(
      "/auth/logout"
    );

    return response.data;
  },
};

export default authService;
