
import {
  useMutation,
  useQuery,
  useQueryClient,
} from "@tanstack/react-query";

import { authService } from "../services/authService";

import type {
  AuthUser,
  AuthResponse,
  LoginCredentials,
} from "../types/auth.types";

export const AUTH_QUERY_KEY = ["auth", "user"] as const;

export function useAuth() {
  const queryClient = useQueryClient();

  // Get the currently authenticated user.
  const userQuery = useQuery<AuthUser | null, Error>({
    queryKey: AUTH_QUERY_KEY,

    queryFn: async (): Promise<AuthUser> => {
      const response = await authService.getCurrentUser();
      return response.data.user;
    },

    retry: false,
    staleTime: 5 * 60 * 1000,
    refetchOnWindowFocus: false,
  });

  // Login mutation.
  const loginMutation = useMutation<
    AuthResponse,
    Error,
    LoginCredentials
  >({
    mutationFn: (credentials: LoginCredentials) =>
      authService.login(credentials),

    onSuccess: (response) => {
      queryClient.setQueryData<AuthUser | null>(
        AUTH_QUERY_KEY,
        response.data.user
      );
    },
  });

  // Logout mutation.
  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),

    onSuccess: async () => {
      // Cancel pending authentication requests.
      await queryClient.cancelQueries({
        queryKey: AUTH_QUERY_KEY,
      });

      // Cancel all customer "my bookings" requests.
      await queryClient.cancelQueries({
        predicate: (query) =>
          query.queryKey.includes("mine"),
      });

      // Clear the authenticated user from the cache.
      queryClient.setQueryData<AuthUser | null>(
        AUTH_QUERY_KEY,
        null
      );

      // Remove cached customer booking queries.
      queryClient.removeQueries({
        predicate: (query) =>
          query.queryKey.includes("mine"),
      });
    },
  });

  return {
    user: userQuery.data ?? null,
    isAuthenticated: Boolean(userQuery.data),
    isLoading: userQuery.isPending,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    loginError: loginMutation.error,
    authError: userQuery.error,
    refetchUser: userQuery.refetch,
  };
}

export default useAuth;
