import axios from "axios";
import { jwtDecode } from "jwt-decode";
import dayjs from "dayjs";
import { useContext } from "react";
import AuthContext from "@libs/Antoanvesinhlaodong/Context/AuthContext_1";
import Cookies from "js-cookie";
import { JwtResponse } from "@libs/shared/core/models/auth/jwt.model";

const API_BASE_URL = process.env.NEXT_PUBLIC_API_URL ?? "";

const TOKEN = Cookies.get("accessToken") ?? "";

const authTokens = TOKEN ? `Bearer ${TOKEN}` : "";

const useAxios = () => {
  // const context = useContext(AuthContext);

  // if (!context) throw new Error("AuthContext chưa được cung cấp");

  // const { user, logoutUser } = context;

  const axiosInstance = axios.create({
    baseURL,
    headers: { Authorization: authTokens },
  });

  axiosInstance.interceptors.request.use(async (req) => {
    const user = jwtDecode(TOKEN);
    const isExpired = dayjs.unix(user.exp ?? 0).diff(dayjs()) < 1;

    if (!isExpired) return req;

    const response: JwtResponse = await axiosInstance.post(
      `${API_BASE_URL}/api/auth/refresh-token`
    );

    Cookies.set("accessToken", response.access_token);

    setAuthTokens(response.access_token);
    setUser(jwt_decode(rresponse.access_token));

    req.headers.Authorization = `Bearer ${response.access_token}`;
    return req;
  });

  return axiosInstance;
};

export default useAxios;
