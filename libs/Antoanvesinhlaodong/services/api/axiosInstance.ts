import axios, { AxiosError, AxiosRequestConfig, AxiosResponse } from "axios";
import Cookies from "js-cookie";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";
import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";
// import { useRouter } from "next/navigation";

// Pz6_m(Yl
// Li8#CA&Y  - import user 1

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

const TOKEN = Cookies.get("accessToken") ?? "";

const authTokens = TOKEN ? `Bearer ${TOKEN}` : "";

export const axiosInstance = axios.create({
  baseURL: API_BASE_URL,
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    Authorization: authTokens,
  },
});

// Axios riêng để gọi refresh-token, tránh interceptor chạy lại
const refreshInstance = axios.create({
  baseURL: API_BASE_URL,
});

axiosInstance.interceptors.request.use(async (req) => {
  // check token
  if (!authTokens) req.headers.Authorization = authTokens;

  if (!TOKEN || !authTokens) return req;

  const user = jwtDecode(TOKEN);

  // Kiểm tra token đã hết hạn chưa nếu < 1 là đã hết hạn => true
  const isExpired = dayjs.unix(user.exp ?? 0).diff(dayjs()) < 1;

  if (!isExpired) return req;

  const response = await axiosInstance.post(
    `${API_BASE_URL}/api/auth/refresh-token`
  );

  Cookies.set("accessToken", response.data.access_Token);

  req.headers.Authorization = `Bearer ${response.data.access_Token}`;

  return req;
});

// axiosInstance.interceptors.response.use(
//   (response) => response,
//   async (error) => {
//     const router = useRouter();
//     const originalRequest = error.config;

//     // Nếu đã thử rồi hoặc không phải lỗi 401, trả về lỗi luôn
//     if (error.response?.status !== 401 || originalRequest._retry) {
//       return Promise.reject(error);
//     }

//     originalRequest._retry = true;

//     try {
//       // Gọi refresh token bằng refreshInstance (để tránh interceptor)
//       const response = await refreshInstance.post<JwtResponse>(
//         "/api/auth/refresh-token"
//       );

//       const newAccessToken = response.data.access_token;

//       // Lưu token mới vào cookie
//       Cookies.set("accessToken", newAccessToken);

//       // Gắn token mới vào header của request cũ
//       originalRequest.headers.Authorization = `Bearer ${newAccessToken}`;

//       // Gửi lại request với token mới
//       return axiosInstance(originalRequest);
//     } catch (refreshError) {
//       // Có thể logout người dùng tại đây nếu refresh cũng lỗi
//       Cookies.remove("accessToken");
//       // redirectToLoginPage();
//       router.push("/login");

//       return Promise.reject(refreshError);
//     }
//   }
// );

// Biến để tránh gọi nhiều lần refresh token cùng lúc
interface FailedRequest {
  resolve: (token: string) => void;
  reject: (error: AxiosError) => void;
}

let isRefreshing = false;
let failedQueue: FailedRequest[] = [];

const processQueue = (error: AxiosError | null, token: string | null) => {
  failedQueue.forEach(({ resolve, reject }) => {
    if (error || !token) {
      reject(error as AxiosError);
    } else {
      resolve(token);
    }
  });
  failedQueue = [];
};

axiosInstance.interceptors.response.use(
  (response: AxiosResponse) => response,
  async (error: AxiosError): Promise<AxiosResponse | never> => {
    const originalRequest = error.config as AxiosRequestConfig & {
      _retry?: boolean;
    };

    if (error.response?.status === 401 && !originalRequest._retry) {
      if (isRefreshing) {
        return new Promise((resolve, reject) => {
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

      originalRequest._retry = true;
      isRefreshing = true;

      try {
        const response = await refreshInstance.post<JwtResponse>(
          "/api/auth/refresh-token"
        );
        const newToken = response.data.access_token;

        // Cập nhật lại token
        Cookies.set("accessToken", newToken, {
          expires: 1,
          path: "/",
          sameSite: "Lax",
          secure: false,
        });

        processQueue(null, newToken);
        isRefreshing = false;

        if (originalRequest.headers) {
          originalRequest.headers["Authorization"] = `Bearer ${newToken}`;
        }

        return axiosInstance(originalRequest);
      } catch (refreshError) {
        processQueue(refreshError as AxiosError, null);
        isRefreshing = false;

        Cookies.remove("accessToken");
        window.location.href = "/login";

        return Promise.reject(refreshError);
      }
    }

    return Promise.reject(error);
  }
);
