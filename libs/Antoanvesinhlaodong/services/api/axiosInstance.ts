"use client";

import axios, { AxiosError, AxiosResponse, AxiosRequestConfig } from "axios";
import Cookies from "js-cookie";
import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";

// Mở rộng Axios config để có `_retry` flag
interface RetryAxiosRequestConfig extends AxiosRequestConfig {
  _retry?: boolean;
}

// Cấu trúc hàng đợi khi token đang được làm mới
interface FailedRequest {
  resolve: (token: string) => void;
  reject: (error: unknown) => void;
}

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (error: unknown, token: string | null) => {
  failedQueue.forEach((prom) => {
    if (error || !token) {
      prom.reject(error);
    } else {
      prom.resolve(token);
    }
  });
  failedQueue = [];
};

// Khởi tạo Axios instance
const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,

  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor cho request → gắn access token vào header
axiosInstance.interceptors.request.use((request) => {
  const accessToken = Cookies.get("accessToken");
  if (accessToken && accessToken !== "undefined") {
    request.headers.Authorization = `Bearer ${accessToken}`;
  } else if (accessToken === "undefined") {
    Cookies.remove("accessToken");
  }
  return request;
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
                originalRequest.headers["Authorization"] = `Bearer ${token}`;
              }
              resolve(axiosInstance(originalRequest));
            },
            reject,
          });
        });
      }

      isRefreshing = true;

      // console.log(Cookies.get("refresh_token"));

      try {
        console.log(`${API_BASE_URL}/api/auth/refresh-token`);

        const refreshResponse = await axios.post<JwtResponse>(
          `${API_BASE_URL}/api/auth/refresh-token`,
          {},
          {
            withCredentials: true,
            headers: {
              "Content-Type": "application/json",
            },
          }
        );

        const newAccessToken = refreshResponse.data.access_token;

        if (!newAccessToken) throw new Error("No access token received");

        Cookies.set("accessToken", newAccessToken);

        processQueue(null, newAccessToken);

        if (originalRequest.headers) {
          originalRequest.headers["Authorization"] = `Bearer ${newAccessToken}`;
        }

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError, null);

        console.error("Refresh token failed:", refreshError);

        // Cookies.remove("accessToken");
        // Cookies.remove("refreshToken");

        // Optional: redirect về login nếu cần
        // window.location.href = "/login";

        return Promise.reject(refreshError);
      } finally {
        isRefreshing = false;
      }
    }

    return Promise.reject(error);
  }
);

export default axiosInstance;
