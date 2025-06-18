"use client";
import axios from "axios";
// import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";
import Cookies from "js-cookie";

// Pz6_m(Yl  - admin
// Nq5%7E6T  - userimport1

// Bus | Qh5$g%Io - adminaa
// Bus | doanhnghiepa - Cf7)Esh8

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

  // Kiểm tra token hết hạn
  const user = jwtDecode(TOKEN);

  const isExpired = dayjs.unix(user.exp ?? 0).diff(dayjs()) < 1;

  if (!isExpired) return req;

  // Nếu hết hạn, gọi API refresh token
  const refreshToken = Cookies.get("refresh_token");

  const response = await axios.post(
    `${API_BASE_URL}/api/auth/refresh-token`,
    {
      refreshToken,
    },
    { withCredentials: true } // dùng axios gốc để tránh lặp interceptor
  );

  const newToken = response.data.access_Token;

  Cookies.set("accessToken", newToken);

  req.headers.Authorization = `Bearer ${newToken}`;

  return req;
});
