
import axios, {
  type AxiosError,
  type InternalAxiosRequestConfig,
} from "axios";

export const API_BASE_URL = (
  import.meta.env.VITE_API_URL || "http://localhost:5000/api"
).replace(/\/+$/, "");

export const API_ORIGIN = new URL(API_BASE_URL).origin;

export function getApiAssetUrl(
  assetPath?: string | null
): string | undefined {
  if (!assetPath) {
    return undefined;
  }

  if (/^https?:\/\//i.test(assetPath)) {
    return assetPath;
  }

  return new URL(assetPath, `${API_ORIGIN}/`).toString();
}

const apiClient = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    Accept: "application/json",
  },
  timeout: 15000,
});

apiClient.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => config,
  (error: AxiosError) => Promise.reject(error)
);

apiClient.interceptors.response.use(
  (response) => response,
  (error: AxiosError) => {
    if (error.response?.status === 401) {
      // Authentication state is handled by AuthContext.
    }

    return Promise.reject(error);
  }
);

export default apiClient;
