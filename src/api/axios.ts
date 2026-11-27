import {
  AxiosRequestConfig,
  AxiosResponse,
  InternalAxiosRequestConfig,
  create,
  isAxiosError,
} from "axios";

interface ApiResponse<T> {
  data?: T;
  status: boolean;
  message: string;
}

export interface ApiErrorResponse {
  statusCode: number;
  message: string;
  code: string;
  error?: {
    code: string;
    message?: string;
    issues?: Record<string, any>[];
  };
}

export interface AppError {
  status: number | null;
  message: string;
  errors?: string[];
}

export function getApiErrorMessage(
  error: AppError,
  fallback = "An unexpected error occurred.",
): string {
  if (
    typeof error === "object" &&
    error !== null &&
    "message" in error &&
    typeof error.message === "string"
  ) {
    return error?.errors?.length ? error.errors.join(", ") : error.message;
  }

  return fallback;
}

const axiosInstance = create({
  baseURL: process.env.EXPO_PUBLIC_API_URL,
  timeout: 15000,
  headers: {
    Accept: "application/json",
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use((config: InternalAxiosRequestConfig) => {
  const token = "";
  if (token) {
    config.headers.Authorization = `Bearer ${token}`;
  }

  return config;
});

axiosInstance.interceptors.response.use((response: AxiosResponse) => {
  return response.data;
});

function errorHandler(error: unknown) {
  if (isAxiosError<ApiErrorResponse>(error)) {
    const status = error.response?.status ?? null;
    const data = error.response?.data;

    if (!error.response) {
      return {
        status: null,
        message:
          error.code === "ECONNABORTED"
            ? "Request timed out. Please try again."
            : "Network error. Please check your connection.",
      };
    }
    const defaultMessages: Record<number, string> = {
      400: "Invalid request.",
      401: "Your session has expired. Please log in again.",
      403: "You don't have permission to perform this action.",
      404: "Resource not found.",
      409: "This resource already exists.",
      422: "Validation failed.",
      429: "Too many requests. Please try again later.",
      500: "Something went wrong on our server.",
      503: "Service temporarily unavailable.",
    };

    return {
      status,
      message:
        data?.message ||
        (data?.error && data?.error?.message) ||
        defaultMessages[status ?? 0] ||
        "Something went wrong.",
      errors: data?.error?.issues?.length
        ? data?.error?.issues?.map(
            (error: Record<string, any>) =>
              `${error.path.join(", ")} is ${error.message}`,
          )
        : [],
    };
  }

  return {
    status: null,
    message:
      error instanceof Error ? error.message : "An unexpected error occurred.",
  };
}

export async function apiGet<T>(
  url: string,
  config?: AxiosRequestConfig,
): Promise<ApiResponse<T>> {
  try {
    const { data } = await axiosInstance.get<ApiResponse<T>>(url, config);
    return data;
  } catch (error) {
    return Promise.reject(errorHandler(error));
  }
}

export async function apiPost<T, D = unknown>(
  url: string,
  body?: D,
  config?: AxiosRequestConfig,
): Promise<ApiResponse<T>> {
  try {
    const { data } = await axiosInstance.post<ApiResponse<T>>(
      url,
      body,
      config,
    );
    return data;
  } catch (error) {
    return Promise.reject(errorHandler(error));
  }
}

export async function apiPut<T, D = unknown>(
  url: string,
  body: D,
  config: AxiosRequestConfig,
): Promise<ApiResponse<T>> {
  try {
    const { data } = await axiosInstance.put<ApiResponse<T>>(url, body, config);
    return data;
  } catch (error) {
    return Promise.reject(errorHandler(error));
  }
}

export async function apiPatch<T, D = unknown>(
  url: string,
  body: D,
  config: AxiosRequestConfig,
) {
  try {
    const { data } = await axiosInstance.patch<ApiResponse<T>>(
      url,
      body,
      config,
    );
    return data;
  } catch (error) {
    return Promise.reject(errorHandler(error));
  }
}

export async function apiDelete<T>(
  url: string,
  config: AxiosRequestConfig,
): Promise<ApiResponse<T>> {
  try {
    const { data } = await axiosInstance.delete<ApiResponse<T>>(url, config);
    return data;
  } catch (error) {
    return Promise.reject(errorHandler(error));
  }
}
