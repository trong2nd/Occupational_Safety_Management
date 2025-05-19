import axios, { AxiosInstance, AxiosRequestConfig } from "axios";
import { DepartmentModel } from "../../shared/core/models/department.model";


const proxy = "https://be-sample-b2z3.onrender.com/";
const url = "api/departments";

// const apiSeacrh = `search`;

const axiosInstance: AxiosInstance = axios.create({
  baseURL: `${proxy}`,
  headers: {
    "Content-Type": "application/json",
  },
  withCredentials: true,
});
async function request<T>(
  config: AxiosRequestConfig
): Promise<T> {
  try {
    const response = await axiosInstance.request<T>(config);
    return response.data;
  } catch (error: unknown) {
    let message: string;
    if (axios.isAxiosError(error)) {
      const data = error.response?.data;
      if (
        data &&
        typeof data === "object" &&
        "message" in data &&
        typeof (data as { message: unknown }).message === "string"
      ) {
        message = (data as { message: string }).message;
      } else {
        message = error.message;
      }
    } else if (error instanceof Error) {
      message = error.message;
    } else {
      message = "API request failed";
    }
    throw new Error(message);
  }
}
export const DepartmentService = {
  getAll:():Promise<DepartmentModel[]> =>
    request<DepartmentModel[]>({
      url: url,
      method: "GET",
    }),
}
