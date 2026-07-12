import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: import.meta.env.MODE === "development" ? `${import.meta.env.VITE_BACKEND_URL || "http://localhost:3000"}/api` : "/api",
  withCredentials: true,
});
