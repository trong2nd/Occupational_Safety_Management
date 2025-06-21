"use client";
import axios, { AxiosError, AxiosResponse } from "axios";
import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";
import Cookies from "js-cookie";
import { AxiosRequestConfig } from "axios";

interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retry: boolean;
}

// Định nghĩa hàm resolve / reject cho hàng đợi
interface FailedRequest {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (error: unknown, token: string | null = null) => {
  failedQueue.forEach((prom) => {
    if (error) {
      prom.reject(error);
    } else if (token) {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
  },
});

axiosInstance.interceptors.request.use(async (req) => {
  const TOKEN = Cookies.get("accessToken") ?? "";

  if (TOKEN === "undefined") {
    Cookies.remove("accessToken");
    return req;
  }

  if (TOKEN) {
    req.headers.Authorization = `Bearer ${TOKEN}`;
  }

  return req;
});

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError) => {
    const originalRequest = error.config as RetryAxiosRequestConfig;

    if (error.response?.status === 401 && !originalRequest._retry) {
      originalRequest._retry = true;

      if (isRefreshing) {
        return new Promise<AxiosResponse>((resolve, reject) => {
          failedQueue.push({
            resolve: (token: string) => {
              if (originalRequest.headers) {
                originalRequest.headers["Authorization"] = "Bearer " + token;
              }
              resolve(axiosInstance(originalRequest));
            },
            reject,
          });
        });
      }

      isRefreshing = true;

      try {
        const response = await axios.post<JwtResponse>(
          `${API_BASE_URL}/api/auth/refresh-token`,
          {},
          { withCredentials: true }
        );

        const newToken = response.data.access_token;

        // console.log("Token refreshed:", newToken);

        // localStorage.setItem("accessToken", newToken);

        Cookies.set("accessToken", newToken, {
          path: "/",
          secure: process.env.NODE_ENV === "production", // false for localhost
          sameSite: "lax",
        });
        processQueue(null, newToken);

        if (originalRequest.headers) {
          originalRequest.headers["Authorization"] = "Bearer " + newToken;
        }

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        console.error("Failed to refresh token:", refreshError);

        // Cookies.remove("accessToken");

        // window.location.href = "/login";

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);
