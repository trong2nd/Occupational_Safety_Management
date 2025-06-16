"use client";
import axios from "axios";
// import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";
import Cookies from "js-cookie";

// Pz6_m(Yl  - admin
// Nq5%7E6T  - userimport1

// Bus | Qh5$g%Io - adminaa

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Authorization: `Bearer ${Cookies.get("accessToken")}`,
  },
});

axiosInstance.interceptors.request.use(async (req) => {
  const TOKEN = Cookies.get("accessToken") ?? "";

  const authTokens = TOKEN ? `Bearer ${TOKEN}` : "";
  // check token
  if (!authTokens) req.headers.Authorization = authTokens;

  if (!TOKEN || !authTokens) return req;

  // console.log("token axios 1 ", TOKEN);

  const user = jwtDecode(TOKEN);

  // Kiểm tra token đã hết hạn chưa nếu < 1 là đã hết hạn => true
  const isExpired = dayjs.unix(user.exp ?? 0).diff(dayjs()) < 1;

  // console.log("CHuaw het hanj");

  if (!isExpired) return req;

  const refreshToken = Cookies.get("refresh_token");

  const response = await axiosInstance.post(
    `${API_BASE_URL}/api/auth/refresh-token`,
    {
      refreshToken,
    }
  );

  Cookies.set("accessToken", response.data.access_Token);

  req.headers.Authorization = `Bearer ${response.data.access_Token}`;

  // console.log("Da het han");

  return req;
});

// Axios riêng để gọi refresh-token, tránh interceptor chạy lại
// const refreshInstance = axios.create({
//   baseURL: API_BASE_URL,
// });

// Biến để tránh gọi nhiều lần refresh token cùng lúc
// interface FailedRequest {
//   resolve: (token: string) => void;
//   reject: (error: AxiosError) => void;
// }

// let isRefreshing = false;
// let failedQueue: FailedRequest[] = [];

// const processQueue = (error: AxiosError | null, token: string | null) => {
//   failedQueue.forEach(({ resolve, reject }) => {
//     if (error || !token) {
//       reject(error as AxiosError);
//     } else {
//       resolve(token);
//     }
//   });
//   failedQueue = [];
// };

// axiosInstance.interceptors.response.use(
//   (response: AxiosResponse) => response,
//   async (error: AxiosError): Promise<AxiosResponse | never> => {
//     const originalRequest = error.config as AxiosRequestConfig & {
//       _retry?: boolean;
//     };

//     if (error.response?.status === 401 && !originalRequest._retry) {
//       if (isRefreshing) {
//         return new Promise((resolve, reject) => {
//           failedQueue.push({
//             resolve: (token: string) => {
//               if (originalRequest.headers) {
//                 originalRequest.headers["Authorization"] = `Bearer ${token}`;
//               }
//               resolve(axiosInstance(originalRequest));
//             },
//             reject,
//           });
//         });
//       }

//       originalRequest._retry = true;
//       isRefreshing = true;

//       try {
//         const response = await refreshInstance.post<JwtResponse>(
//           "/api/auth/refresh-token"
//         );
//         const newToken = response.data.access_token;

//         // Cập nhật lại token
//         Cookies.set("accessToken", newToken, {
//           expires: 1,
//           path: "/",
//           sameSite: "Lax",
//           secure: false,
//         });

//         processQueue(null, newToken);
//         isRefreshing = false;

//         if (originalRequest.headers) {
//           originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
//         }

//         return axiosInstance(originalRequest);
//       } catch (refreshError) {
//         processQueue(refreshError as AxiosError, null);
//         isRefreshing = false;

//         Cookies.remove("accessToken");
//         window.location.href = "/login";

//         return Promise.reject(refreshError);
//       }
//     }

//     return Promise.reject(error);
//   }
// );
