import { useAuthStore } from "@/store/authStore";
import axios from "axios";

const api = axios.create({
  baseURL: "http://localhost:8080/api",
  withCredentials: true,
});

api.interceptors.response.use(
  (response) => response,
  (error) => {

    if (error.response?.status === 401) {

      useAuthStore.setState({
        user: null,
        isAuthenticated: false,
      });

      window.location.href = "/login";
    }

    return Promise.reject(error);
  }
);


export default api;