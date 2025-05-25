import axios, { AxiosInstance } from "axios";
import { ForgotPasswordModel } from "../../shared/core/models/forgot-pw.model";
import { LoginModel } from "@libs/shared/core/models/login.model";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ||
  "https://be-sample-b2z3.onrender.com/api";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

export const AuthService = {
  forgotPassword: async (
    payload: ForgotPasswordModel
  ): Promise<void> => {
    try {
      // Sử dụng void thay vì empty object type
      await axiosInstance.post<void>("/auth/forgot-password", payload);
    } catch (error: unknown) {
      // chỉ throw hoặc xử lý Error phù hợp
      if (axios.isAxiosError(error) && error.response) {
        throw new Error(
          typeof error.response.data === 'string'
            ? error.response.data
            : JSON.stringify(error.response.data)
        );
      }
      if (error instanceof Error) throw error;
      throw new Error("Unknown error");
    }
  },
  login: async (data: LoginModel) => {
    try {
      const response = await axios.post("/auth/login", data);
      return response.data;
    } catch (error) {
      throw error;
    }
  }
};


