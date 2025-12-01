// http.ts
import axios from "axios";

const API_URL = import.meta.env.VITE_API_URL;

const http = axios.create({
  baseURL: API_URL,
  headers: {
    "Content-Type": "application/json",
  },
});

// Interceptor para agregar el token a todas las peticiones
http.interceptors.request.use(
  (config) => {
    const token = localStorage.getItem("token"); // o donde guardes el token
    if (token) {
      config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default http;