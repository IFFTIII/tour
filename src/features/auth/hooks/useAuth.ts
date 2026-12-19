
import { useCallback, useEffect } from "react";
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
  UpdateProfilePayload,
  ProfileResponse,
} from "../types/auth.types";

export const AUTH_QUERY_KEY = ["auth", "user"] as const;
export const PROFILE_QUERY_KEY = ["profile", "current"] as const;

const INACTIVITY_TIMEOUT = 15 * 60 * 1000;

export function useAuth() {
  const queryClient = useQueryClient();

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

  const syncUserCache = useCallback(
    (response: ProfileResponse) => {
      const updatedUser = response.data.user;

      queryClient.setQueryData<AuthUser | null>(
        AUTH_QUERY_KEY,
        updatedUser
      );

      queryClient.setQueryData<ProfileResponse>(
        PROFILE_QUERY_KEY,
        response
      );
    },
    [queryClient]
  );

  const loginMutation = useMutation<AuthResponse, Error, LoginCredentials>({
    mutationFn: (credentials) => authService.login(credentials),
    onSuccess: (response) => {
      queryClient.setQueryData<AuthUser | null>(
        AUTH_QUERY_KEY,
        response.data.user
      );
    },
  });

  const updateProfileMutation = useMutation<
    ProfileResponse,
    Error,
    UpdateProfilePayload
  >({
    mutationFn: (payload) => authService.updateProfile(payload),
    onSuccess: syncUserCache,
  });

  const uploadProfilePhotoMutation = useMutation<
    ProfileResponse,
    Error,
    File
  >({
    mutationFn: (file) => authService.uploadProfilePhoto(file),
    onSuccess: syncUserCache,
  });

  const clearAuthenticationLocally = useCallback(async () => {
    await queryClient.cancelQueries({
      queryKey: AUTH_QUERY_KEY,
    });

    await queryClient.cancelQueries({
      predicate: (query) => query.queryKey.includes("mine"),
    });

    queryClient.setQueryData<AuthUser | null>(
      AUTH_QUERY_KEY,
      null
    );

    queryClient.removeQueries({
      predicate: (query) => query.queryKey.includes("mine"),
    });
  }, [queryClient]);

  const logoutMutation = useMutation({
    mutationFn: () => authService.logout(),
    onSuccess: clearAuthenticationLocally,
  });

  useEffect(() => {
    if (!userQuery.data) {
      return;
    }

    let inactivityTimer: ReturnType<typeof setTimeout>;
    let isLoggingOutAutomatically = false;

    const handleInactivityLogout = async () => {
      if (isLoggingOutAutomatically) {
        return;
      }

      isLoggingOutAutomatically = true;

      try {
        await logoutMutation.mutateAsync();
      } catch (error) {
        console.error("Automatic logout request failed:", error);
        await clearAuthenticationLocally();
      }
    };

    const resetInactivityTimer = () => {
      if (isLoggingOutAutomatically) {
        return;
      }

      clearTimeout(inactivityTimer);

      inactivityTimer = setTimeout(() => {
        void handleInactivityLogout();
      }, INACTIVITY_TIMEOUT);
    };

    const activityEvents: (keyof WindowEventMap)[] = [
      "mousedown",
      "mousemove",
      "keydown",
      "scroll",
      "touchstart",
      "click",
    ];

    activityEvents.forEach((event) => {
      window.addEventListener(event, resetInactivityTimer, {
        passive: true,
      });
    });

    resetInactivityTimer();

    return () => {
      clearTimeout(inactivityTimer);

      activityEvents.forEach((event) => {
        window.removeEventListener(event, resetInactivityTimer);
      });
    };
  }, [
    Boolean(userQuery.data),
    logoutMutation.mutateAsync,
    clearAuthenticationLocally,
  ]);

  return {
    user: userQuery.data ?? null,
    isAuthenticated: Boolean(userQuery.data),
    isLoading: userQuery.isPending,

    isLoggingIn: loginMutation.isPending,
    isLoggingOut: logoutMutation.isPending,
    isUpdatingProfile: updateProfileMutation.isPending,
    isUploadingProfilePhoto: uploadProfilePhotoMutation.isPending,

    login: loginMutation.mutateAsync,
    logout: logoutMutation.mutateAsync,
    updateProfile: updateProfileMutation.mutateAsync,
    uploadProfilePhoto: uploadProfilePhotoMutation.mutateAsync,

    loginError: loginMutation.error,
    authError: userQuery.error,
    profileUpdateError: updateProfileMutation.error,
    profilePhotoUploadError: uploadProfilePhotoMutation.error,

    refetchUser: userQuery.refetch,
  };
}

export default useAuth;
