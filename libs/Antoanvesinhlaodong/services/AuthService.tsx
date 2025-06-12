import axios, { AxiosInstance } from "axios";
import { ForgotPasswordModel } from "@libs/shared/core/models/auth/forgot-pw.model";
import { LoginModel } from "@libs/shared/core/models/auth/login.model";

const API_BASE_URL =
  process.env.REACT_APP_API_BASE_URL ||
  "https://be-sample-b2z3.onrender.com/api/";

const axiosInstance: AxiosInstance = axios.create({
  baseURL: API_BASE_URL,
  headers: { "Content-Type": "application/json" },
  withCredentials: true,
});

export const AuthService = {
  forgotPassword: async (payload: ForgotPasswordModel): Promise<void> => {
    try {
      // Sử dụng void thay vì empty object type
      await axiosInstance.post<void>("/auth/forgot-password", payload);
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
  login: async (data: LoginModel) => {
    // console.log(data);
    try {
      const response = await axios.post(API_BASE_URL + "auth/login", data);

      // console.log(response.data);

      return response.data;
    } catch (error) {
      console.error(error);
      return false;
    }
  },
};
