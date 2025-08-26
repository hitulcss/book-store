// import { CookieHelper } from "@/lib/cookie";
import { BACKEND_URL } from "@/lib/utils";
import axios, { AxiosInstance, AxiosRequestConfig } from "axios";

const BASE_URL = BACKEND_URL;

const axiosInstance: AxiosInstance = axios.create({
  baseURL: BASE_URL,
});

axiosInstance.interceptors.request.use(
  async (reqConfig: AxiosRequestConfig) => {
    let headers: any;
    const token = getLoggedInUserToken();
    headers = {
      "Content-Type": "application/json",
    };
    if (token) {
      headers["Authorization"] = `Bearer ${token}`;
    }

    // Check if the request is form-data
    if (reqConfig.data instanceof FormData) {
      headers["Content-Type"] = "multipart/form-data";
    }
    
    return { ...reqConfig, headers };
  },
  (error: any) => {
    return Promise.reject(error);
  }
);

export default axiosInstance;

function getLoggedInUserToken(): string | null {
    let  tokenString = localStorage.getItem("token");
  const token =
    tokenString !== null && tokenString !== undefined ? tokenString : null;
  return token;
}
