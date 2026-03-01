import axios, { type AxiosError, type InternalAxiosRequestConfig } from 'axios';
import { env } from '@config/env';
import { logger } from '@utils/logger';

/** Normalized API error for UI consumption. UI must never handle raw axios errors. */
export type ApiError = {
  message: string;
  code?: string;
  status?: number;
};

const baseURL = env.API_BASE_URL;

export const api = axios.create({
  baseURL,
  timeout: 15000,
  headers: { 'Content-Type': 'application/json' },
});

function normalizeError(error: unknown): ApiError {
  if (axios.isAxiosError(error)) {
    const ax = error as AxiosError<{ message?: string; error?: string }>;
    const message =
      ax.response?.data?.message ??
      ax.response?.data?.error ??
      ax.message ??
      'Request failed';
    return {
      message,
      code: ax.code,
      status: ax.response?.status,
    };
  }
  if (error instanceof Error) {
    return { message: error.message };
  }
  return { message: 'An unexpected error occurred' };
}

api.interceptors.request.use(
  (config: InternalAxiosRequestConfig) => {
    // Attach auth token etc. when available.
    return config;
  },
  (error) => {
    logger.error('API request error', error);
    return Promise.reject(normalizeError(error));
  },
);

api.interceptors.response.use(
  (response) => response,
  (error) => {
    const normalized = normalizeError(error);
    logger.error('API response error', normalized);
    return Promise.reject(normalized);
  },
);
