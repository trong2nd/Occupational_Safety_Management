import axios from "axios";

import axiosInstance from "@libs/Antoanvesinhlaodong/services/api/axiosInstance";

import { ForgotPasswordModel } from "@libs/shared/core/models/auth/forgot-pw.model";
import { LoginModel } from "@libs/shared/core/models/auth/login.model";
import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL;

export const AuthService = {
  forgotPassword: async (payload: ForgotPasswordModel): Promise<void> => {
    try {
      // Sử dụng void thay vì empty object type
      await axiosInstance.post<void>("/api/auth/forgot-password", payload);
    } catch (error: unknown) {
      // chỉ throw hoặc xử lý Error phù hợp
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(
          typeof error.response.data === "string"
            ? error.response.data
            : JSON.stringify(error.response.data)
        );
      }
      if (error instanceof Error) throw error;
      throw new Error("Unknown error");
    }
  },
  login: async (
    data: LoginModel
  ): Promise<JwtResponse | { message: string }> => {
    // console.log(API_BASE_URL);
    try {
      const response = await axios.post(`${API_BASE_URL}/api/auth/login`, data);

      // console.log(response.data);

      return response.data;
    } catch (error: unknown) {
      if (axios.isAxiosError(error)) {
        return { message: error.response?.data?.message };
      }
      return { message: "Unknown error" };
    }
  },

  refeshToken: async (): Promise<JwtResponse> => {
    try {
      const response = await axios.post(
        API_BASE_URL + "/api/auth/refresh-token",
        {}
      );
      return response.data;
    } catch (error) {
      console.error(error);
      return {} as JwtResponse;
    }
  },

  getUserInfo: async () => {
    try {
      const response = await axiosInstance.get(API_BASE_URL + "/api/auth/me");

      return response.data;
    } catch (error) {
      console.error(error);
      return false;
    }
  },
};
