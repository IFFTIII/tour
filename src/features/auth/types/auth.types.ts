
export type UserRole = "admin" | "staff" | "customer";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  phone?: string | null;
  avatarUrl?: string | null;
}

export interface LoginCredentials {
  email: string;
  password: string;
}

export interface AdminSetupCredentials {
  name: string;
  email: string;
  password: string;
  setupSecret: string;
}

export interface UpdateProfilePayload {
  name?: string;
  phone?: string | null;
}

export interface AuthResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

export interface CurrentUserResponse {
  success: boolean;
  data: {
    user: AuthUser;
  };
}

export interface ProfileResponse {
  success: boolean;
  message: string;
  data: {
    user: AuthUser;
  };
}

export interface LogoutResponse {
  success: boolean;
  message: string;
}
