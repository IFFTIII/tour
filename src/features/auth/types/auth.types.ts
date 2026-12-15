
export type UserRole = "admin" | "staff" | "customer";

export interface AuthUser {
  id: string;
  name: string;
  email: string;
  role: UserRole;
  avatarUrl?: string;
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

export interface LogoutResponse {
  success: boolean;
  message: string;
}
