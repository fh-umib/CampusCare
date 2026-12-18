import axios, { AxiosError } from 'axios';
import { sq } from '../i18n/sq';

const TOKEN_KEY = 'campuscare_token';
export const AUTH_INVALID_EVENT = 'campuscare:auth-invalid';
const API_URL =
  import.meta.env.VITE_API_URL ??
  import.meta.env.VITE_API_BASE_URL ??
  'http://localhost:5000/api';

export type ApiResponse<T> = {
  success: boolean;
  message: string;
  data: T;
  errors?: unknown[];
};

type ApiErrorBody = { message?: string; code?: string; errors?: string[] };

export const apiClient = axios.create({
  baseURL: API_URL
});

export function getStoredToken() {
  return localStorage.getItem(TOKEN_KEY);
}

export function storeToken(token: string) {
  localStorage.setItem(TOKEN_KEY, token);
}

export function clearStoredToken() {
  localStorage.removeItem(TOKEN_KEY);
}

/**
 * The message a person sees when a request fails, in Albanian (A7). Server messages are
 * mostly English, so we show our own text for the common cases and keep the server's
 * text only for form checks (400), where it says which field is wrong.
 */
export function getApiErrorMessage(error: unknown) {
  if (axios.isAxiosError(error)) {
    const axiosError = error as AxiosError<ApiErrorBody>;
    const status = axiosError.response?.status;
    const code = axiosError.response?.data?.code;
    if (code === 'EVENTS_SCHEMA_REQUIRED') return sq.errors.events;
    if (code === 'AI_PROVIDER_QUOTA_UNAVAILABLE') return sq.errors.ai;
    if (!axiosError.response) return sq.errors.offline;
    if (status && status >= 500) return sq.errors.server;
    // A 401 on login means a wrong password; anywhere else the session has ended.
    if (status === 401) return axiosError.config?.url?.includes('/auth/login') ? sq.errors.invalidLogin : sq.errors.session;
    if (status === 403) return sq.errors.forbidden;
    if (status === 404) return sq.errors.notFound;
    if (status === 429) return sq.errors.tooMany;
    return axiosError.response.data?.message ?? sq.errors.unknown;
  }

  return sq.errors.unknown;
}

export function getApiErrorCode(error: unknown) {
  return axios.isAxiosError<ApiErrorBody>(error) ? error.response?.data?.code : undefined;
}

apiClient.interceptors.request.use((config) => {
  const token = getStoredToken();

  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

apiClient.interceptors.response.use(
  (response) => response,
  (error: unknown) => {
    if (axios.isAxiosError(error) && error.response?.status === 401 && getStoredToken()) {
      clearStoredToken();
      window.dispatchEvent(new Event(AUTH_INVALID_EVENT));
    }
    return Promise.reject(error);
  }
);
