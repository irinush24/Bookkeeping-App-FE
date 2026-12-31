import axios from "axios";

const api = axios.create({
	// Locally the API runs on its own port (see .env.development). When hosted, Firebase Hosting
	// forwards /api/** on the app's own address to Cloud Run, so a relative path is enough.
	baseURL: import.meta.env.VITE_API_BASE_URL || "/api",
	// The BE signs users in with an HttpOnly cookie and rejects unsafe requests without X-Requested-With.
	withCredentials: true,
	headers: {
		"Content-Type": "application/json",
		"X-Requested-With": "XMLHttpRequest",
	},
});

api.interceptors.response.use(
	(response) => response,
	(error) => {
		const data = error.response?.data;
		// The BE answers with a plain string or ProblemDetails ({ title, detail }).
		const message =
			(typeof data === "string" && data !== "" ? data : data?.detail ?? data?.title) ||
			error.message ||
			"Request failed";
		return Promise.reject(new Error(message));
	},
);

export const http = {
	get: async <T>(path: string, params?: Record<string, unknown>): Promise<T> =>
		(await api.get<T>(path, { params })).data,
	post: async <T>(path: string, body?: unknown): Promise<T> =>
		(await api.post<T>(path, body)).data,
	put: async <T>(path: string, body: unknown): Promise<T> =>
		(await api.put<T>(path, body)).data,
	remove: async <T>(path: string): Promise<T> => (await api.delete<T>(path)).data,
};
