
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
  const userQuery = useQuery<AuthUser, Error>({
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
      const authenticatedUser = response.data.user;

      queryClient.setQueryData<AuthUser>(
        AUTH_QUERY_KEY,
        authenticatedUser
      );
    },
  });

  // Logout mutation.
  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),

    onSuccess: async () => {
      await queryClient.cancelQueries({
        queryKey: AUTH_QUERY_KEY,
      });

      queryClient.setQueryData(AUTH_QUERY_KEY, null);

      queryClient.removeQueries({
        queryKey: AUTH_QUERY_KEY,
        exact: true,
      });
    },
  });

  return {
    // Authenticated user.
    user: userQuery.data ?? null,

    // Authentication status.
    isAuthenticated: Boolean(userQuery.data),

    // Loading states.
    isLoading: userQuery.isPending,
    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,

    // Authentication actions.
    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,

    // Errors.
    loginError: loginMutation.error,
    authError: userQuery.error,

    // Refresh authenticated user.
    refetchUser: userQuery.refetch,
  };
}

export default useAuth;
