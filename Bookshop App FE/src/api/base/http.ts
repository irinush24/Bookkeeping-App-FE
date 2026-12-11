import axios from "axios";

const api = axios.create({
  baseURL: "https://localhost:7105/api", // Replace with your backend API URL
  // Send the bookshop.auth cookie cross-site
  withCredentials: true,
  headers: {
    "Content-Type": "application/json",
    // Required by the backend's CSRF check on non-GET requests
    "X-Requested-With": "XMLHttpRequest",
  },
});

api.interceptors.request.use(
    (response) => (response),
    (error) => {
        const data = error.response?.data;

        const message = typeof data === "string" && data != ''? data : error.message || "Request failed"
        return Promise.reject(new Error(message))
    },
);

export const http = {
    get: async<T> (path: string): Promise<T> => {
        const response = await api.get<T>(path);
        return response.data;
    },
    post: async<T> (path: string, body: unknown): Promise<T> => {
        const response = await api.post<T>(path, body);
        return response.data;
    },
    put: async<T> (path: string, body: unknown): Promise<T> => {
        const response = await api.put<T>(path, body);
        return response.data;
    },
    remove: async<T> (path: string): Promise<T> => {
        const response = await api.delete<T>(path);
        return response.data;
    }
}