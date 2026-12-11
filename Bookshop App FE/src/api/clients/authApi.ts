import { http } from "../base/http";
import type { UserModel } from "../models/UserModel";

export const authApi = {
	verifyGoogleToken: (token: string) => http.post<UserModel>("/auth/verify", { token }),
	me: () => http.get<UserModel>("/auth/me"),
	logout: () => http.post<void>("/auth/logout"),
};
